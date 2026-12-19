#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Gera src/data/bookData.ts do site-livro-3 a partir dos markdowns de livro-3/texto/.
Uso: python gerar_bookdata.py
"""
import json
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXTO = os.path.join(BASE, "livro-3", "texto")
OUT = os.path.join(BASE, "site-livro-3", "src", "data", "bookData.ts")

META = {
    "title": "O Mundo Real das Análises de Dados",
    "subtitle": "Desmistificando o que acontece nos bastidores das empresas",
    "author": "José Cabral",
}

AUTOR_TEXT = (
    "José Cabral foi coordenador de BI, Analytics e Data Delivery, com mais de dez anos dedicados a BI e "
    "Analytics e uma trajetória que começou nas operações comerciais - Bristol-Myers Squibb (2005-2006) "
    "e Kimberly-Clark (2006-2012), analisando sell-in e sell-out em vendas B2B. Na Newell Brands "
    "(2012-2017), foi analista de BI LATAM e de marketing de canal; na Stanley Black & Decker "
    "(2017-2025), percorreu três funções - analista de BI sênior/pleno, coordenador de BI e inteligência "
    "de mercado e coordenador de BI, Analytics e Data Delivery -, implementando o Power BI corporativo, "
    "criando o Daily Sales, conduzindo a migração para o SAP S/4HANA e desenvolvendo o Sales Cockpit para "
    "mais de 400 representantes, sempre conectado a equipes globais nos EUA, na Índia e na América Latina. "
    "Seu trabalho devolveu cerca de 50 horas semanais à análise e ajudou a recuperar mais de 1.500 clientes "
    "por ano. É graduado em Gestão de Marketing (UNIP), tem extensão executiva em Big Data e Information "
    "Technology (FIA), cursa pós-graduação em Marketing Digital e E-commerce (Master D, Coimbra) e é autor "
    "da trilogia Desvendando o Mundo da Análise de Dados, A Revolução dos Dados na Era da IA e O Mundo Real "
    "das Análises de Dados."
)

AGRADECIMENTO_TEXT = (
    "Este livro fecha uma trilogia escrita para quem está na trincheira: o analista que recebe a demanda "
    "apertada, o coordenador que protege o time da pressão e o gestor que aprendeu a decidir com dados sem "
    "esquecer que decisão é coisa de gente. Se você chegou até aqui, obrigado - de verdade. A obra é 100% "
    "independente e gratuita, e continuará assim. Se ela te servir, compartilhe com quem está começando: o "
    "maior retorno que um livro como este pode dar é virar conversa de corredor, checklist de segunda-feira "
    "e uma reunião que não discutiu número errado. E se quiser apoiar a escrita do próximo volume, há um "
    "botão com um coração aqui no topo da página - conferindo os dados antes de enviar, a contribuição "
    "voluntária chega inteira ao autor. Obrigado por fazer parte desta travessia. - José Cabral"
)

# termos que viram link de glossário (marcados com * na 1a ocorrência do capítulo)

from termos import MARK_LONG, MARK_SHORT
from empresas import EMPRESAS


def clean(s: str) -> str:
    # negrito **...** e preservado (o site renderiza via parseRichText);
    # protege os spans antes de remover pares de italico
    s = re.sub(r"\*\*(.+?)\*\*", "\u0001\\1\u0002", s)
    s = re.sub(r"\*([^*\n]+)\*", r"\1", s)   # pares *italico* -> texto
    s = re.sub(r"\s+", " ", s)
    s = s.strip()
    s = s.replace("\u0001", "**").replace("\u0002", "**")
    return s


_empresas_vistas = set()


def reset_empresas():
    _empresas_vistas.clear()


def mark_empresas(text: str) -> str:
    """Marca a 1a ocorrencia de cada empresa NO ESTUDO com ~ (etiqueta no tooltip)."""
    spans = []

    def livre(s, e):
        return not any(s < e2 and s2 < e for s2, e2 in spans)

    for empresa, _rotulo in EMPRESAS:
        if empresa in _empresas_vistas:
            continue
        m = re.search(r"(?<![A-Za-zà-ÿ])" + re.escape(empresa) + r"(?![A-Za-zà-ÿ])", text, re.IGNORECASE)
        if m and livre(m.start(), m.end()):
            text = text[: m.end()] + "~" + text[m.end():]
            spans.append((m.start(), m.end() + 1))
            _empresas_vistas.add(empresa)
    return text


def mark_terms(text: str) -> str:
    """Marca a primeira ocorrência de termos técnicos com asterisco (glossário).
    Usa spans para não marcar um termo dentro de outro já marcado (ex.: BI* slop*).
    Se o termo fecha parêntese, a marca vai fora: "(RIPD)*" — padrão do site."""
    spans = []

    def livre(s, e):
        return not any(s < e2 and s2 < e for s2, e2 in spans)

    def marcar(m):
        end = m.end()
        if end < len(text) and text[end] == ")":
            end += 1  # marca depois do fecha-parênteses
        return text[:end] + "*" + text[end:], (m.start(), end + 1)

    for term in sorted(MARK_LONG, key=len, reverse=True):
        m = re.search(r"\b" + re.escape(term) + r"s?\b", text, re.IGNORECASE)
        if m and livre(m.start(), m.end()):
            text, span = marcar(m)
            spans.append(span)
    for term in MARK_SHORT:
        m = re.search(
            r"(?<![A-Za-zÀ-ÿ])" + re.escape(term) + r"s?(?![A-Za-zÀ-ÿ*])", text
        )
        if m and livre(m.start(), m.end()):
            text, span = marcar(m)
            spans.append(span)
    return text


def strip_marks(s: str) -> str:
    return s.replace("*", "")


# ---------------------------------------------------------------- parser
def parse_markdown(path, cid, kind):
    reset_empresas()
    lines = open(path, encoding="utf-8-sig").read().split("\n")
    i, title, tagline = 0, "", ""
    while i < len(lines):
        ln = lines[i].strip()
        if ln.startswith("# "):
            full = ln[2:].strip()
            body = re.sub(r"^(?:Capítulo\s+\d+\s+—\s*|Prefácio\s+—\s*)", "", full).strip()
            if kind == "prefacio":
                title, tagline = "Prefácio", clean(body)
            elif kind == "aprenda-mais":
                title = "Capítulo Final — Aprenda mais: da leitura à prática"
                tagline = tagline  # definida abaixo
            else:
                title = body
            i += 1
            break
        i += 1
    # tagline (linha inteira em negrito logo após o título)
    while i < len(lines):
        ln = lines[i].strip()
        if not ln or ln == "---":
            i += 1
            continue
        m = re.match(r"^\*\*(.+)\*\*$", ln)
        if m and not tagline:
            tagline = clean(m.group(1))
            i += 1
        break

    blocks, nb = [], [0]

    def add(block):
        nb[0] += 1
        block["id"] = "%s-b%d" % (cid, nb[0])
        blocks.append(block)

    section = None          # None | trajetoria | caso | ia | desafio | referencias
    box_title, box_sub = "", ""
    para, bullets, rows, checks = [], [], [], []
    in_check, qbuf, qn = False, [], [0]

    def flush_para():
        if para:
            add({"type": "paragraph", "text": mark_empresas(mark_terms(clean(" ".join(para))))})
            para.clear()

    def flush_bullets():
        if bullets:
            add({"type": "list", "items": [mark_empresas(mark_terms(clean(x))) for x in bullets]})
            bullets.clear()

    def flush_box():
        if section and (rows or checks):
            blk = {
                "type": "box",
                "category": section,
                "title": box_title,
                # referências não levam marcas de glossário (só citação limpa)
                "rows": [
                    clean(r) if section == "referencias" else mark_empresas(mark_terms(clean(r)))
                    for r in rows
                ],
            }
            if box_sub:
                blk["subtitle"] = box_sub
            if checks:
                blk["checklist"] = {
                    "label": "Checklist",
                    "items": [
                        {"id": "%s-c%d" % (cid, k + 1), "text": mark_terms(clean(t))}
                        for k, t in enumerate(checks)
                    ],
                }
            add(blk)
            rows.clear()
            checks.clear()

    def flush_all():
        flush_para()
        flush_bullets()
        flush_box()

    while i < len(lines):
        raw = lines[i]
        ln = raw.strip()
        if ln == "" or ln == "---":
            if section in ("trajetoria", "caso", "ia", "desafio", "referencias"):
                pass  # linhas em branco dentro de box nao quebram o box
            else:
                flush_para()
                flush_bullets()
            i += 1
            continue
        if ln.startswith("> "):  # blockquote
            flush_all()
            quote = []
            while i < len(lines) and lines[i].strip().startswith("> "):
                quote.append(lines[i].strip()[2:].strip())
                i += 1
            if blocks:  # blockquote de conteudo (apos o inicio) -> box
                title_q = clean(quote[0]) if quote else "Nota"
                rest = [q for q in quote[1:] if q]
                if rest:
                    add({
                        "type": "box", "category": "licao",
                        "title": title_q,
                        "rows": [mark_terms(clean(r)) for r in rest],
                    })
            continue  # blockquote inicial (nota editorial) -> descartado
        # bloco delimitado por cerca: ```fluxo``` (componente nativo) — ASCII foi
        # extinto do livro 3 por decisao editorial (nunca mais entra diagrama
        # em texto; se alguem escrever a cerca antiga, o pipeline avisa e descarta).
        if ln.startswith("```"):
            flush_all()
            info = ln.strip()[3:].strip()
            i += 1
            blines = []
            while i < len(lines) and not lines[i].strip().startswith("```"):
                blines.append(lines[i].rstrip("\r"))
                i += 1
            if i < len(lines):
                i += 1  # fecha a cerca
            if info.lower().startswith("diagrama"):
                print("AVISO: bloco 'diagrama' (ASCII) ignorado — use 'fluxo' (componente nativo).")
                continue
            if info.lower().startswith("fluxo"):
                titulo_f = info[len("fluxo"):].lstrip(":").strip() or None
                colunas = []
                for bl in blines:
                    s = bl.strip()
                    if not s:
                        continue
                    if s.startswith("## "):
                        colunas.append({"label": mark_empresas(mark_terms(clean(s[3:]))), "steps": []})
                    elif colunas:
                        colunas[-1]["steps"].append(mark_empresas(mark_terms(clean(s))))
                    else:  # passo solto antes do primeiro rotulo: ignora
                        continue
                blk = {"type": "fluxo", "columns": colunas}
                if titulo_f:
                    blk["title"] = clean(titulo_f)
                add(blk)
            elif info.lower().startswith("figura"):
                dados_fig = {}
                for bl in blines:
                    s = bl.strip()
                    if not s or ":" not in s:
                        continue
                    k, v = s.split(":", 1)
                    dados_fig[k.strip().lower()] = clean(v.strip())
                if dados_fig.get("file") and dados_fig.get("caption"):
                    blk = {
                        "type": "figure",
                        "file": dados_fig["file"],
                        "caption": dados_fig["caption"],
                        "alt": dados_fig.get("alt") or dados_fig["caption"],
                    }
                    if dados_fig.get("explanation"):
                        blk["explanation"] = dados_fig["explanation"]
                    if dados_fig.get("question"):
                        blk["question"] = dados_fig["question"]
                    add(blk)
            # cercas de outro tipo sao descartadas (reservado para uso futuro)
            continue
        # tabela markdown (linhas consecutivas começando com |)
        if ln.startswith("|"):
            flush_all()
            linhas_t = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                linhas_t.append(lines[i].strip())
                i += 1

            def split_row(r):
                return [c.strip() for c in r.strip().strip("|").split("|")]

            parsed = [
                split_row(r)
                for r in linhas_t
                if not re.match(r"^\|[\s:\-|]+\|?$", r)  # linha |---|---| de separação
            ]
            parsed = [r for r in parsed if any(c for c in r)]
            headers = [mark_empresas(mark_terms(clean(h))) for h in (parsed[0] if parsed else [])]
            body = [
                [mark_empresas(mark_terms(clean(c))) for c in row] for row in parsed[1:]
            ]
            add({"type": "table", "headers": headers, "rows": body})
            continue
        if ln.startswith("### "):
            flush_all()
            add({"type": "heading", "level": 3, "text": clean(ln[4:])})
            i += 1
            continue
        if ln.startswith("## "):
            flush_all()
            h = clean(ln[3:])
            low = h.lower()
            if low.startswith("da minha trajetória"):
                section, box_title, box_sub = "trajetoria", "Da Minha Trajetória", ""
            elif low.startswith("caso ilustrativo"):
                section, box_title, box_sub = "caso", "Caso Ilustrativo (Hipotético)", ""
            elif low.startswith("ia em ação"):
                section, box_title = "ia", "IA em Ação"
                box_sub = clean(h.split("—", 1)[1]) if "—" in h else ""
            elif low.startswith("na prática") or low.startswith("desafio do analista"):
                section, box_title = "desafio", "Na prática"
                box_sub = clean(h.split("—", 1)[1]) if "—" in h else ""
            elif low.startswith("referências"):
                section, box_title, box_sub = "referencias", "Referências", ""
            elif low.startswith("como responderia"):
                section, box_title, box_sub = "recapitulacao", "Como responderia?", ""
                add({"type": "heading", "level": 2, "text": "Como responderia?"})
            else:
                section, box_title, box_sub = None, "", ""
                add({"type": "heading", "level": 2, "text": mark_empresas(h)})
            i += 1
            continue
        if ln.startswith("# "):
            i += 1
            continue
        if ln.startswith("*Pergunta para você"):
            qbuf = [ln]
            i += 1
            while i < len(lines):
                nxt = lines[i].strip()
                if nxt == "" or nxt.startswith(("##", "# ", "- ", "> ", "---", "*Pergunta")):
                    break
                qbuf.append(nxt)
                if nxt.endswith("*"):
                    i += 1
                    break
                i += 1
            qn[0] += 1
            qtext = clean(" ".join(qbuf))
            # o título do bloco já é "Pergunta para você" — não repetir no texto
            qtext = re.sub(
                r"^\**\s*Pergunta para você\s*[:\-–]?\s*", "", qtext, flags=re.IGNORECASE
            ).strip()
            if section == "recapitulacao":
                add({
                    "type": "recap",
                    "text": qtext, "storageKey": "%s-r%d" % (cid, qn[0]),
                })
            else:
                add({
                    "type": "question", "title": "Pergunta para você",
                    "text": qtext, "storageKey": "%s-q%d" % (cid, qn[0]),
                })
            continue
        if ln.startswith("- "):
            flush_para()
            if section in ("trajetoria", "caso", "ia", "desafio", "referencias", "recapitulacao"):
                rows.append(ln[2:].strip())
            else:
                bullets.append(ln[2:].strip())
            i += 1
            continue
        m = re.match(r"^(\d+)\.\s+(.*)$", ln)
        if m:
            flush_para()
            item = "%s. %s" % (m.group(1), m.group(2))
            if section == "desafio":
                rows.append(item)
            else:
                bullets.append(item)
            i += 1
            continue
        m = re.match(r"^\*\*(Checklist[^*]*)\*\*:?$", ln)
        if m or ln.startswith("**Checklist"):
            in_check = True
            i += 1
            continue
        m = re.match(r"^\*\*(.+)\*\*$", ln)
        if m:
            txt = clean(m.group(1))
            if section == "trajetoria" and not box_sub:
                box_sub = txt
            elif section in ("caso", "ia", "desafio", "referencias"):
                rows.append(ln)
            elif kind == "prefacio" or txt == "José Cabral":
                para.append(ln)
            else:
                flush_para()
                add({"type": "heading", "level": 3, "text": txt})
            i += 1
            continue
        # linha comum
        if section in ("trajetoria", "caso", "ia", "desafio", "referencias", "recapitulacao"):
            if in_check and section == "desafio" and not ln.startswith("**"):
                checks.append(ln.lstrip("- ").strip())
            else:
                rows.append(ln)
        else:
            para.append(ln)
        i += 1

    flush_all()
    return title, tagline, blocks


# ---------------------------------------------------------------- glossário
def parse_glossary():
    entries = []
    for line in open(os.path.join(TEXTO, "13-glossario.md"), encoding="utf-8"):
        ln = line.strip()
        if not ln or ln.startswith(("#", ">", "---")):
            continue
        m = re.match(r"^\*\*(.+?)\*\*\s*—\s*(.+)$", ln)
        if m:
            term_full, definition = clean(m.group(1)), clean(m.group(2))
            alias = re.split(r"\s*\(", term_full)[0].strip() or term_full
            entries.append({"term": term_full, "alias": alias, "definition": definition})
    return entries


# meta-termos do próprio livro não viram nota de rodapé
META_TERMS = ("ia em ação", "desafio do analista", "pergunta para você", "aprenda mais", "ia em acao", "desafio do analista", "pergunta para voce", "aprenda mais")


def chapter_notes(blocks, glossary):
    """Notas do estudo: so os termos da lista curada que o texto marcou com *.
    Derivar da lista (e nao de alias solto) evita falso-positivo como 'BI*'
    dentro de 'self-service BI*'."""
    from termos import MARK_LONG, MARK_SHORT
    partes = []
    for b in blocks:
        if b["type"] == "table":
            for h in b.get("headers", []):
                partes.append(h)
            for row in b.get("rows", []):
                partes.extend(row)
            continue
        if b["type"] == "fluxo":
            if b.get("title"):
                partes.append(b["title"])
            for col in b.get("columns", []):
                partes.append(col["label"])
                partes.extend(col["steps"])
            continue
        partes.append(b.get("text", ""))
        partes.extend(b.get("items", []) or [])
        partes.extend(b.get("rows", []) or [])
    text = " ".join(partes)
    # índice por termo E por alias — o site (richText.ts) resolve a marca pelos
    # dois, e sem o alias um verbete como "Guardião do dado" (alias de
    # "Data Steward") era marcado no texto mas não entrava na contagem.
    por_termo = {}
    for g in glossary:
        por_termo[g["term"].lower()] = g
        por_termo.setdefault(g["alias"].lower(), g)
    notes = []
    for term in MARK_LONG + MARK_SHORT:
        padrao = r"(?<![a-zà-ÿ])" + re.escape(term) + r"s?\)?\*"
        if re.search(padrao, text, re.IGNORECASE):
            g = por_termo.get(term.lower())
            if g:
                notes.append({"term": g["term"], "definition": g["definition"]})
    return notes


def word_count(blocks):
    """Palavras de todos os blocos de texto."""
    partes = []
    for b in blocks:
        if b["type"] == "table":
            partes.extend(b.get("headers", []))
            for row in b.get("rows", []):
                partes.extend(row)
            continue
        if b["type"] == "fluxo":
            if b.get("title"):
                partes.append(b["title"])
            for col in b.get("columns", []):
                partes.append(col["label"])
                partes.extend(col["steps"])
            continue
        partes.append(b.get("text", ""))
        partes.extend(b.get("items", []) or [])
        partes.extend(b.get("rows", []) or [])
    text = " ".join(partes)
    return len([w for w in strip_marks(text).split() if w.strip()])


# ---------------------------------------------------------------- montagem
# numeração Sentinela: DESLIGADA (decisão editorial 05/12/2026 — substituída por
# referências a seções, que não quebram quando o texto muda). O código de
# numerar_sentinel fica preservado caso a numeração volte.
NUMERAR_SENTINEL = set()


def numerar_sentinel(blocks):
    """Formato Sentinela: numera os parágrafos (1., 2., ...) e as perguntas de
    nível 3 com o range de parágrafos que introduzem (ex.: '7-11.')."""
    n = 0
    for b in blocks:
        if b.get("type") == "paragraph":
            if b["text"].upper().startswith("OBJETIVO"):
                continue  # bloco-objetivo não é parágrafo numerado
            n += 1
            b["text"] = "%d. %s" % (n, b["text"])
    inicio = 1
    for i, b in enumerate(blocks):
        if b.get("type") == "heading" and b.get("level") == 3:
            fim = inicio
            for c in blocks[i + 1:]:
                if c.get("type") == "paragraph":
                    fim = int(c["text"].split(". ", 1)[0])
                if c.get("type") == "heading" and c.get("level") in (2, 3):
                    break
            if fim > inicio:
                rotulo = "%d-%d. %s" % (inicio, fim, b["text"])
            else:
                rotulo = "%d. %s" % (inicio, b["text"])
            b["text"] = rotulo
            inicio = fim + 1
    return n


def main():
    glossary = parse_glossary()
    specs = [
        ("00-prefacio.md", "prefacio", "prefacio", None, "Prefácio"),
        ("01-capitulo-01.md", "capitulo-1", "capitulo", 1, "Capítulo 1"),
        ("02-capitulo-02.md", "capitulo-2", "capitulo", 2, "Capítulo 2"),
        ("03-capitulo-03.md", "capitulo-3", "capitulo", 3, "Capítulo 3"),
        ("04-capitulo-04.md", "capitulo-4", "capitulo", 4, "Capítulo 4"),
        ("05-capitulo-05.md", "capitulo-5", "capitulo", 5, "Capítulo 5"),
        ("06-capitulo-06.md", "capitulo-6", "capitulo", 6, "Capítulo 6"),
        ("07-capitulo-07.md", "capitulo-7", "capitulo", 7, "Capítulo 7"),
        ("08-capitulo-08.md", "capitulo-8", "capitulo", 8, "Capítulo 8"),
        ("09-capitulo-09.md", "capitulo-9", "capitulo", 9, "Capítulo 9"),
        ("10-capitulo-10.md", "capitulo-10", "capitulo", 10, "Capítulo 10"),
        ("11-capitulo-11.md", "capitulo-11", "capitulo", 11, "Capítulo 11"),
        ("12-capitulo-12-aprenda-mais.md", "aprenda-mais", "aprenda-mais", None, "Aprenda Mais"),
    ]

    chapters = []
    for fname, cid, kind, number, label in specs:
        title, tagline, blocks = parse_markdown(os.path.join(TEXTO, fname), cid, kind)
        if cid in NUMERAR_SENTINEL:
            numerar_sentinel(blocks)
        if kind == "aprenda-mais":
            title, tagline = "Capítulo Final — Aprenda mais: da leitura à prática", tagline or "Da leitura à prática: quatro passos e o compromisso final"
        wc = word_count(blocks)
        # contagem real de termos do glossário marcados no capítulo (badge do header)
        termos_marcados = chapter_notes(blocks, glossary)
        chapters.append({
            "id": cid, "kind": kind, "number": number, "label": label,
            "title": title, "tagline": tagline,
            "wordCount": wc, "readingMinutes": max(1, round(wc / 200)),
            "blocks": blocks, "notes": [], "termCount": len(termos_marcados),
        })

    chapters.append({
        "id": "glossario", "kind": "glossario", "number": None, "label": "Glossário",
        "title": "Glossário", "wordCount": 0, "readingMinutes": 1, "blocks": [], "notes": [],
    })
    chapters.append({
        "id": "sobre-o-autor", "kind": "autor", "number": None, "label": "Sobre o Autor",
        "title": "Sobre o Autor",
        "wordCount": len((AUTOR_TEXT + " " + AGRADECIMENTO_TEXT).split()),
        "readingMinutes": max(1, round(len((AUTOR_TEXT + " " + AGRADECIMENTO_TEXT).split()) / 200)),
        "blocks": [
            {"type": "paragraph", "id": "sobre-o-autor-b1", "text": AUTOR_TEXT},
            {"type": "paragraph", "id": "sobre-o-autor-b2", "text": AGRADECIMENTO_TEXT},
        ],
        "notes": [], "termCount": 0,
    })

    sumario = ["Prefácio"]
    for c in chapters:
        if c["kind"] == "capitulo":
            sumario.append("Capítulo %d — %s" % (c["number"], c["title"]))
        elif c["kind"] == "aprenda-mais":
            sumario.append("Aprenda Mais — Da Leitura à Prática")
        elif c["kind"] == "glossario":
            sumario.append("Glossário")
        elif c["kind"] == "autor":
            sumario.append("Sobre o Autor")

    company_labels = [{"company": e, "label": l} for e, l in EMPRESAS]
    book = {"meta": META, "chapters": chapters, "glossary": glossary, "sumario": sumario,
            "companyLabels": company_labels}

    def ts(v):
        return json.dumps(v, ensure_ascii=False)

    out = [
        "// Arquivo gerado por livro-3/gerar_bookdata.py a partir de livro-3/texto/ (Markdown).",
        "// Livro 3 de José Cabral — mesma dinâmica e layout dos livros 1 e 2; conteúdo próprio.",
        'import type { Book } from "./types";',
        "",
        "export const BOOK: Book = {",
        "  meta: { title: %s, subtitle: %s, author: %s },"
        % (ts(META["title"]), ts(META["subtitle"]), ts(META["author"])),
        "  chapters: [",
    ]
    for c in chapters:
        out.append("    {")
        out.append('      id: %s,' % ts(c["id"]))
        out.append('      kind: %s,' % ts(c["kind"]))
        out.append("      number: %s," % ("null" if c["number"] is None else c["number"]))
        out.append('      label: %s,' % ts(c["label"]))
        out.append('      title: %s,' % ts(c["title"]))
        if c.get("tagline"):
            out.append('      tagline: %s,' % ts(c["tagline"]))
        out.append("      wordCount: %d, readingMinutes: %d, termCount: %d," % (c["wordCount"], c["readingMinutes"], c.get("termCount", 0)))
        out.append("      blocks: [")
        for b in c["blocks"]:
            parts = []
            for k in (
                "type", "id", "level", "text", "title", "subtitle", "category", "storageKey",
                "file", "caption", "alt", "explanation", "question",
            ):
                if k in b:
                    v = b[k]
                    parts.append("%s: %s" % (k, ts(v) if isinstance(v, str) else v))
            if b.get("type") == "table" and "headers" in b:
                parts.append("headers: [%s]" % ", ".join(ts(x) for x in b["headers"]))
            if b.get("type") == "fluxo":
                cols = []
                for col in b.get("columns", []):
                    steps = ", ".join(ts(s) for s in col["steps"])
                    cols.append("{ label: %s, steps: [%s] }" % (ts(col["label"]), steps))
                parts.append("columns: [%s]" % ", ".join(cols))
            if "items" in b:
                parts.append("items: [%s]" % ", ".join(ts(x) for x in b["items"]))
            if "rows" in b:
                parts.append("rows: [%s]" % ", ".join(ts(x) for x in b["rows"]))
            if "checklist" in b:
                items = ", ".join(
                    "{ id: %s, text: %s }" % (ts(it["id"]), ts(it["text"]))
                    for it in b["checklist"]["items"]
                )
                parts.append('checklist: { label: %s, items: [%s] }' % (ts(b["checklist"]["label"]), items))
            out.append("        { %s }," % ", ".join(parts))
        out.append("      ],")
        if c["notes"]:
            notes = ", ".join(
                "{ term: %s, definition: %s }" % (ts(n["term"]), ts(n["definition"]))
                for n in c["notes"]
            )
            out.append("      notes: [%s]," % notes)
        else:
            out.append("      notes: [],")
        out.append("    },")
    out.append("  ],")
    out.append("  companyLabels: [")
    for cl in company_labels:
        out.append('    { company: %s, label: %s },' % (ts(cl["company"]), ts(cl["label"])))
    out.append("  ],")
    out.append("  glossary: [")
    for g in glossary:
        out.append(
            "    { term: %s, alias: %s, definition: %s },"
            % (ts(g["term"]), ts(g["alias"]), ts(g["definition"]))
        )
    out.append("  ],")
    out.append("  sumario: [")
    for s in sumario:
        out.append("    %s," % ts(s))
    out.append("  ],")
    out.append("};")

    with open(OUT, "w", encoding="utf-8") as f:
        f.write("\n".join(out) + "\n")

    total_words = sum(c["wordCount"] for c in chapters)
    print("bookData.ts gerado: %d capítulos, %d entradas de glossário, %d palavras"
          % (len(chapters), len(glossary), total_words))
    for c in chapters:
        print("  %-14s %5d palavras  %2d min  %2d blocos  %d notas"
              % (c["id"], c["wordCount"], c["readingMinutes"], len(c["blocks"]), len(c["notes"])))


if __name__ == "__main__":
    main()