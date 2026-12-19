#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Gera LIVRO-3-TEXTO-COMPLETO.txt (texto puro, sem markdown) a partir de livro-3/texto/."""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from marcar import marcar, ler_glossario
from numerar import numerar_texto

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXTO = os.path.join(BASE, "livro-3", "texto")
OUT = os.path.join(BASE, "LIVRO-3-TEXTO-COMPLETO.txt")
HOJE = __import__("datetime").date.today().strftime("%d/%m/%Y")
# 07/12/2026: asteriscos de glossário removidos do texto (os tooltips do site já explicam).
MARCAR_ASTERISCOS = False

ORDEM = [
    ("00-prefacio.md", "PREFÁCIO"),
    ("01-capitulo-01.md", "CAPÍTULO 1"),
    ("02-capitulo-02.md", "CAPÍTULO 2"),
    ("03-capitulo-03.md", "CAPÍTULO 3"),
    ("04-capitulo-04.md", "CAPÍTULO 4"),
    ("05-capitulo-05.md", "CAPÍTULO 5"),
    ("06-capitulo-06.md", "CAPÍTULO 6"),
    ("07-capitulo-07.md", "CAPÍTULO 7"),
    ("08-capitulo-08.md", "CAPÍTULO 8"),
    ("09-capitulo-09.md", "CAPÍTULO 9"),
    ("10-capitulo-10.md", "CAPÍTULO 10"),
    ("11-capitulo-11.md", "CAPÍTULO 11"),
    ("12-capitulo-12-aprenda-mais.md", "CAPÍTULO FINAL — APRENDA MAIS: DA LEITURA À PRÁTICA"),
    ("13-glossario.md", "GLOSSÁRIO"),
    ("14-sobre-o-autor.md", "SOBRE O AUTOR"),
]


def limpar(linha: str) -> str:
    s = linha
    s = s.replace("**", "")
    s = re.sub(r"^#{1,6}\s*", "", s)
    s = re.sub(r"^>\s?", "", s)
    # links markdown [texto](url) -> texto (url) no texto puro
    s = re.sub(r"\[([^\]\n]+)\]\((https?://[^)\s]+)\)", r"\1 (\2)", s)
    s = re.sub(r"^[-*]\s+", "  - ", s)
    s = re.sub(r"^(\d+)\.\s+", r"  \1) ", s)
    s = re.sub(r"^---+\s*$", "", s)
    return s.rstrip()


def palavras(t: str) -> int:
    return len([w for w in t.split() if w.strip()])


GLOSS = ler_glossario()

partes = []
total = 0
for fname, rotulo in ORDEM:
    path = os.path.join(TEXTO, fname)
    if not os.path.exists(path):
        continue
    raw = open(path, encoding="utf-8-sig").read()
    # formata blocos ```figura para leitura limpa em texto puro
    def _fmt_fig_txt(m):
        dados = {}
        for ln in m.group(1).splitlines():
            if ":" in ln:
                k, v = ln.split(":", 1)
                dados[k.strip().lower()] = v.strip()
        partes_f = []
        if dados.get("caption"):
            partes_f.append("[%s]" % dados["caption"])
        if dados.get("explanation"):
            partes_f.append(dados["explanation"])
        return "\n".join(partes_f)
    raw = re.sub(r"```figura\s*\n(.*?)\n```", _fmt_fig_txt, raw, flags=re.S)
    # itálico do markdown sai ANTES de marcar: senão o removedor de pares **
    # comeria os asteriscos dos marcados quando dois termos caem na mesma linha
    raw = re.sub(r"\*([^*\n]+)\*", r"\1", raw)
    if "glossario" not in fname and MARCAR_ASTERISCOS:
        raw = marcar(raw, GLOSS)
    linhas = [limpar(l) for l in raw.split("\n")]
    corpo = [l for l in linhas if l.strip()]
    # primeira linha costuma ser o título -> vira o cabeçalho da seção
    titulo = corpo[0] if corpo else rotulo
    restante = corpo[1:]
    total += palavras("\n".join(corpo))
    bloco = []
    bloco.append("=" * 78)
    bloco.append("%s — %s" % (rotulo, titulo))
    bloco.append("=" * 78)
    bloco.append("")
    bloco.extend(restante)
    bloco.append("")
    bloco.append("-" * 78)
    bloco.append("")
    partes.append("\n".join(bloco))

cabecalho = [
    "LIVRO 3 — O MUNDO REAL DAS ANÁLISES DE DADOS",
    "Desmistificando o que acontece nos bastidores das empresas",
    "Autor: José Cabral · São Paulo, 2026",
    "",
    "Exportado em %s a partir de livro-3/texto/ (fonte do site-livro-3)." % HOJE,
    "Estrutura: prefácio + 11 capítulos + Capítulo Final (Aprenda Mais) + Glossário (%d termos) + Sobre o Autor." % len(GLOSS) + "",
    "Total aproximado: %d palavras." % total,
    "",
    "Observações para o revisor:",
    "- Todos os fatos, números e citações têm fonte verificável (dossiê separado).",
    "- Os 4 casos dos bastidores (telefone sem fio, sell-out no S&OP, Sales Cockpit, microgerenciamento) são relatos composites baseados em experiências reais do autor.",
    "- Perguntas em itálico ao fim de cada seção fazem parte do método de leitura.",
    "- Inclui as 11 ilustrações conceituais (uma por capítulo, de 1 a 11).",
    "",
    "=" * 78,
    "",
]

with open(OUT, "w", encoding="utf-8") as f:
    f.write("\n".join(cabecalho) + "\n".join(partes))

kb = os.path.getsize(OUT) / 1024
linhas_n = sum(1 for _ in open(OUT, encoding="utf-8"))
print("Gerado: %s (%.0f KB, %d linhas, ~%d palavras)" % (OUT, kb, linhas_n, total))