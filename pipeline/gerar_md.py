#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Gera LIVRO-3-TEXTO-COMPLETO.md — o livro inteiro em UM arquivo markdown, para revisão."""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from marcar import marcar, ler_glossario
from numerar import numerar_texto

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXTO = os.path.join(BASE, "livro-3", "texto")
OUT = os.path.join(BASE, "LIVRO-3-TEXTO-COMPLETO.md")

ORDEM = [
    ("00-prefacio.md", "Prefácio"),
    ("01-capitulo-01.md", "Capítulo 1"),
    ("02-capitulo-02.md", "Capítulo 2"),
    ("03-capitulo-03.md", "Capítulo 3"),
    ("04-capitulo-04.md", "Capítulo 4"),
    ("05-capitulo-05.md", "Capítulo 5"),
    ("06-capitulo-06.md", "Capítulo 6"),
    ("07-capitulo-07.md", "Capítulo 7"),
    ("08-capitulo-08.md", "Capítulo 8"),
    ("09-capitulo-09.md", "Capítulo 9"),
    ("10-capitulo-10.md", "Capítulo 10"),
    ("11-capitulo-11.md", "Capítulo 11"),
    ("12-capitulo-12-aprenda-mais.md", "Capítulo 12 — Aprenda Mais"),
    ("13-glossario.md", "Glossário"),
    ("14-sobre-o-autor.md", "Sobre o Autor"),
]

CABECALHO = """<!--
# LIVRO 3 — O MUNDO REAL DAS ANÁLISES DE DADOS
Desmistificando o que acontece nos bastidores das empresas — Autor: José Cabral · São Paulo, 2026

Exportado a partir de livro-3/texto/ (fonte do site-livro-3).

Estrutura: prefácio + 11 capítulos + Aprenda Mais + Glossário + Sobre o Autor.

Observações para o revisor:
- Todos os fatos, números e citações têm fonte verificável (dossie-fontes-pesquisa.md).
- Os 4 casos dos bastidores são relatos composites baseados em experiências reais do autor.
- Perguntas em itálico ao fim de cada seção fazem parte do método de leitura.
- Inclui as 11 ilustrações conceituais (uma por capítulo, de 1 a 11).
-->

---
"""

def _fmt_figura_md(m: re.Match) -> str:
    dados = {}
    for ln in m.group(1).splitlines():
        if ":" in ln:
            k, v = ln.split(":", 1)
            dados[k.strip().lower()] = v.strip()
    cap = dados.get("caption", "")
    arq = dados.get("file", "")
    exp = dados.get("explanation", "")
    linhas = []
    if arq and cap:
        linhas.append(f"![{cap}](site-livro-3/public/images/figuras/{arq})")
    elif cap:
        linhas.append(f"**{cap}**")
    if exp:
        linhas.append(f"*{exp}*")
    return "\n".join(linhas)


def limpar_export(raw: str) -> str:
    """Remove marcadores '>' (viram box no site; no export ficam como texto puro)
    e formata blocos ```figura para leitura limpa em Markdown."""
    raw = re.sub(r"```figura\s*\n(.*?)\n```", _fmt_figura_md, raw, flags=re.S)
    raw = re.sub(r"^>\s?", "", raw, flags=re.M)
    raw = re.sub(r"\n{3,}", "\n\n", raw)
    return raw


GLOSS = ler_glossario()
# 07/12/2026: asteriscos de glossário removidos do texto (os tooltips do site já explicam).
MARCAR_ASTERISCOS = False

partes = []
total = 0
for fname, rotulo in ORDEM:
    path = os.path.join(TEXTO, fname)
    if not os.path.exists(path):
        continue
    raw = open(path, encoding="utf-8-sig").read()  # utf-8-sig: tolera BOM
    if "glossario" not in fname and MARCAR_ASTERISCOS:
        raw = marcar(raw, GLOSS)
    total += len([w for w in raw.split() if w.strip()])
    partes.append(limpar_export(raw).strip())

with open(OUT, "w", encoding="utf-8") as f:
    f.write(CABECALHO + "\n" + "\n\n---\n\n".join(partes) + "\n")

kb = os.path.getsize(OUT) / 1024
print("Gerado: %s (%.0f KB, ~%d palavras)" % (OUT, kb, total))