#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Marcação de glossário para os exports (txt/md): insere o asterisco (*) na
primeira ocorrência de cada termo, espelhando o que o site faz via bookData."""
import os
import re

BASE = os.path.dirname(os.path.abspath(__file__))
GLOSSARIO_MD = os.path.join(BASE, "texto", "13-glossario.md")
# meta-termos do próprio livro não recebem marca
META_TERMS = ("ia em ação", "desafio do analista", "pergunta para você", "aprenda mais")


def ler_glossario():
    """Lê o 13-glossario.md -> lista de (term, alias)."""
    entradas = []
    for line in open(GLOSSARIO_MD, encoding="utf-8-sig"):
        ln = line.strip()
        if not ln or ln.startswith(("#", ">", "---")):
            continue
        m = re.match(r"^\*\*(.+?)\*\*\s*—\s*(.+)$", ln)
        if m:
            term_full = m.group(1).strip()
            alias = re.split(r"\s*\(", term_full)[0].strip() or term_full
            if term_full.lower() in META_TERMS or alias.lower() in META_TERMS:
                continue
            entradas.append((term_full, alias))
    return entradas


def marcar(text: str, entradas) -> str:
    """Marca a 1ª ocorrência dos termos dificeis (lista curada em termos.py).
    Termos <=3 chars só em maiúsculas. Espelha o que o site faz via bookData."""
    from termos import MARK_LONG, MARK_SHORT
    spans = []

    def livre(s, e):
        return not any(s < e2 and s2 < e for s2, e2 in spans)

    termos = list(MARK_LONG)
    for term in MARK_SHORT:
        termos.append(term)
    for term in sorted(set(termos), key=len, reverse=True):
        if not term.strip():
            continue
        flags = 0 if len(term) <= 3 else re.IGNORECASE
        m = re.search(r"\b" + re.escape(term) + r"s?\b", text, flags)
        if m and livre(m.start(), m.end()):
            text = text[: m.end()] + "*" + text[m.end():]
            spans.append((m.start(), m.end() + 1))
    return text