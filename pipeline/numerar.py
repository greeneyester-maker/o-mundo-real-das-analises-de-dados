#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Numeração formato Sentinela para os exports (txt/md): parágrafos de corpo
numerados (1., 2., ...) e perguntas ### com o range que introduzem (ex.: 7-11.)."""
import re

BOX = ("da minha trajet", "caso ilustrativo", "ia em a", "desafio do analista",
       "refer", "como responderia", "gloss", "sobre o autor", "objetivo")


def numerar_texto(text: str) -> str:
    linhas = text.split("\n")
    n = 0
    secao_box = False
    for idx, ln in enumerate(linhas):
        s = ln.strip()
        if s.startswith("#"):
            secao_box = any(b in s.lower() for b in BOX)
            continue
        if secao_box or not s:
            continue
        if s.startswith(("-", "---", ">", "*")) or re.match(r"^\d+\.", s):
            continue
        if s.upper().startswith("OBJETIVO"):
            continue
        n += 1
        linhas[idx] = "%d. %s" % (n, s)
    # perguntas ### recebem o range de parágrafos que introduzem
    for idx, ln in enumerate(linhas):
        s = ln.strip()
        if not s.startswith("### "):
            continue
        nums = []
        for j in range(idx + 1, len(linhas)):
            sj = linhas[j].strip()
            if sj.startswith("#"):
                break
            m = re.match(r"^(\d+)\. ", sj)
            if m:
                nums.append(int(m.group(1)))
        if nums:
            a, b = nums[0], nums[-1]
            pergunta = s[4:]
            if b > a:
                rotulo = "%d-%d. %s" % (a, b, pergunta)
            else:
                rotulo = "%d. %s" % (a, pergunta)
            linhas[idx] = "### " + rotulo
    return "\n".join(linhas)