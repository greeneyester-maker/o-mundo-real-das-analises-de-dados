#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Auditoria v3: replica a lógica do site para achar asteriscos órfãos de verdade."""
import os
import re

BASE = r"C:\Users\Note HP\OneDrive\Documents\Livros\03-O Mundo Real das Análises de Dados"
BD = os.path.join(BASE, "site-livro-3", "src", "data", "bookData.ts")

src = open(BD, encoding="utf-8").read()

ents = re.findall(r'\{ term: "((?:[^"\\]|\\.)*)", alias: "((?:[^"\\]|\\.)*)"', src)
terms = []
for t, a in ents:
    terms.append(t)
    if a != t:
        terms.append(a)
pattern = "|".join(re.escape(t) for t in sorted(set(terms), key=len, reverse=True))

# blocos: extrai textos de paragraph/quote/list/heading e rows/items de boxes
blocks = re.findall(r'\{ type: "(paragraph|quote|list|box|question|heading)",(.*?)\},\n', src, re.S)
texts = []
for kind, body in blocks:
    if kind == "box":
        for m in re.finditer(r'"(?:rows|items)": \[(.*?)\]', body, re.S):
            for s in re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(1)):
                texts.append(("box-row", s))
        continue
    if kind == "question":
        m = re.search(r'text: "((?:[^"\\]|\\.)*)"', body)
        if m:
            texts.append(("question", m.group(1)))
        continue
    for key in ("text", "items"):
        for m in re.finditer(r'%s: "((?:[^"\\]|\\.)*)"' % key, body):
            texts.append((kind, m.group(1)))

strays = []
marked = {}
for kind, t in texts:
    for m in re.finditer(r"\*", t):
        # livro 3: marcadores de negrito **...** sobrevivem no bookData (o site
        # renderiza via parseRichText) — nao sao marcas de glossario.
        if m.start() > 0 and t[m.start() - 1] == "*":
            continue
        if m.start() + 1 < len(t) and t[m.start() + 1] == "*":
            continue
        sub = t[max(0, m.start() - 60):m.start()]
        hit = re.search(r"\b(?:%s)s?\)?$" % pattern, sub, re.IGNORECASE)
        if hit:
            mt = hit.group(0).rstrip("*").rstrip(")").rstrip("s").strip()
            marked[mt] = marked.get(mt, 0) + 1
        else:
            # convenção explicada no próprio texto: "asterisco (*)"
            if sub.rstrip().endswith("(") and kind in ("paragraph", "quote"):
                continue
            strays.append((kind, sub[-55:], t[m.start():m.start() + 25]))

print("=== TERMOS MARCADOS RECONHECIDOS PELO SITE (%d) ===" % len(marked))
for t, n in sorted(marked.items(), key=lambda kv: -kv[1]):
    print("  OK  x%d %s" % (n, t))
print()
print("=== ASTERISCOS ORFAOS ===")
print("  nenhum" if not strays else "")
for kind, ctx, nxt in strays:
    print("  [%s] ...%s || %s" % (kind, ctx, nxt))

dups = [t for kind, t in texts if kind == "question" and re.match(r"^\**\s*Pergunta para voc", t, re.I)]
print()
print("=== PERGUNTAS COM PREFIXO DUPLICADO ===")
print("  nenhuma" if not dups else dups)

refs = re.findall(r'"category": "referencias".*?"rows": \[(.*?)\]', src, re.S)
bad = [r for grp in refs for r in re.findall(r'"((?:[^"\\]|\\.)*)"', grp) if "*" in r]
print()
print("=== MARCAS DENTRO DE REFERENCIAS ===")
print("  nenhuma" if not bad else bad[:5])
print()
print("=== TOtaL de asteriscos no texto: %d | orfaos: %d ===" % (sum(1 for k, t in texts for _ in re.findall(r"\*", t)), len(strays)))