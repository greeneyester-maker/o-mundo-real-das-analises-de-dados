#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
termos.py - lista unica de termos que recebem asterisco no texto (livro 3).

Regra editorial: so entra aqui o termo que um leitor de fora da area teria
dificuldade de entender. Palavras do dia a dia (BI, dashboard, metrica,
copiloto, planilha) e nomes triviais de produto (Excel) NAO sao marcados - o
glossario continua completo, com todos os verbetes.

Usado por gerar_bookdata.py (site) e marcar.py (exports txt/md).
Cada termo precisa existir no glossario (13-glossario.md) como verbete ou alias,
senao o site nao consegue ligar o tooltip.
"""

# Termos longos: sigla/expressao tecnica, jargao de negocio ou conceito do livro.
# A marcacao pega a PRIMEIRA ocorrencia de cada capitulo (o site explica via tooltip).
MARK_LONG = [
    # --- base de dados e BI ---
    "Dataset", "Data Warehouse", "Modelo dimensional",
    "Self-service BI", "Shadow BI", "Camada semântica", "Linhagem de dados",
    "Data Quality", "Qualidade de dados", "Governança de dados",
    "Single Source of Truth", "Fonte única da verdade",
    "Data Owner", "Dono do dado",
    "Data Steward", "Guardião do dado", "Data Contract", "Contrato de dados",
    "Selos de Confiabilidade do Dado",
    # --- politica e bastidores ---
    "Stakeholder", "Bypass hierárquico", "Matriz RACI", "Silo",
    "Cadeia de comando", "Elicitação de requisitos", "Fluxograma da culpa",
    "Bode expiatório", "Briefing de 3 perguntas", "Comunicação blindada",
    "Microgerenciamento", "Sobrecarga cognitiva",
    "Sobrecarga de trabalho", "Urgência artificial", "Data-driven",
    "Teatro de métricas", "Verdade absoluta",
    # titulos de obra e nomes de framework NAO sao marcados (sao citados por nome
    # no texto e explicados em "Aprenda Mais"); seguem no glossario como referencia.
    # --- comercial, S&OP, FP&A ---
    "S&OP", "FP&A", "Sell-in", "Sell-out", "Sales Cockpit",
    "Cadeira", "Ticket médio", "Margem bruta", "Ruptura", "Giro",
    "Cobertura de estoque", "Lead time", "Churn", "Rotatividade",
    "Rateio", "Política comercial", "Plano de incentivo",
    # --- ferramentas e futuro ---
    "Power BI", "Dashboard efêmero", "Agentes de IA",
    "Alucinação analítica", "Auditoria de números",
    "Backlog", "Escopo negociado", "Perfil em T", "Grande Ideia",
    # --- gestao ---
    "Burnout", "OKR",
]

# Siglas curtas (<= 3 caracteres): so batem em maiusculas, para nao pegar
# "sql" no meio de uma palavra ou "ia" como sufixo.
MARK_SHORT = [
    "KPI", "SQL", "ERP", "LLM", "MCP", "P&L",
]

# Termos que existem no glossario mas ficam de fora da marcacao de proposito:
# faceis para qualquer leitor ou nomes de produto.
SEM_ASTERISCO = [
    "IA", "BI", "Dashboard", "Métrica", "Copiloto", "Planilha",
    "Dado confidencial", "Excel",
]