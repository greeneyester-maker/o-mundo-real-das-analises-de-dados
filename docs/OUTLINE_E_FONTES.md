# OUTLINE E FONTES — Livro 3: "O Mundo Real das Análises de Dados"

> Mapa de referências da obra. Todo capítulo se apoia em uma ou mais fontes desta lista;
> conceitos são adaptados (nunca copiados) para a realidade brasileira de BI, comercial e
> FP&A. Este documento é a bússola das Etapas 2 a 7 e da curadoria do "Aprenda Mais".

---

## 1. AS FONTES OBRIGATÓRIAS E ONDE CADA UMA ENTRA

| # | Fonte | Autor(es) | Conceitos-chave a adaptar | Capítulos |
|---|---|---|---|---|
| F1 | **Data Mesh** | Zhamak Dehghani | dados como produto; domínios por área; plataforma self-service; computação federada; o dilema centralização (gargalo de BI) x descentralização (caos de métricas) | 6 (núcleo), 7, 12 (Aprenda Mais) |
| F2 | **DAMA-DMBOK** | DAMA International | papéis: Dono do Dado (Data Owner), Guardião do Dado (Data Steward); qualidade de dados; governança; linhagem | 6, 7, 9, 11, Glossário |
| F3 | **Competing on Analytics** | Thomas H. Davenport | cultura analítica x teatro de métricas; estágios de maturidade; analista como ativo estratégico | 1, 5, 7, 10 |
| F4 | **Lean Analytics** | Alistair Croll & Benjamin Yoskovitz | a única métrica que importa por fase; evitar o quadro de 40 KPIs; ciclo construir-medir-aprender | 4, 5, 10 |
| F5 | **The Phoenix Project** | Gene Kim, Kevin Behr, George Spafford | fluxo de trabalho; identificação do gargalo; handoffs entre áreas; incêndio diário x trabalho planejado | 2, 5, 10 |
| F6 | **Team Topologies** | Matthew Skelton & Manuel Pais | sobrecarga cognitiva; times de fluxo vs. plataforma; interrupções como inimigodo fluxo; fronteiras de time | 5, 10, 11 |
| F7 | **Fundamentals of Data Engineering** | Joe Reis & Matt Housley | camada semântica; contratos de dados (data contracts); ciclo de vida do dado; arquitetura sob demanda | 4, 6, 8, 9 |
| F8 | **Radical Candor** | Kim Scott | feedback direto com cuidado pessoal; dizer "não" sem destruir relação; reuniões 1:1 | 5, 11 |
| F9 | **High Output Management** | Andy S. Grove | alavancagem gerencial; delegação com output definido; reuniões como instrumento; microgerenciamento como vício | 5, 10, 11 |

**Regra de honestidade (herdada do Livro 2):** nenhum fato sem fonte no dossiê. Os 4 casos
dos bastidores são **relatos composites** — ficção marcada, construída sobre experiências reais
do autor (Stanley Black & Decker 2017–2025, Newell 2012–2017, Kimberly-Clark 2006–2012).
"Da Minha Trajetória" = fatos reais. Livros e frameworks são citados com autor e ano.

---

## 2. OS 4 CASOS DOS BASTIDORES E SEUS CAPÍTULOS

| Caso | Título | Capítulo | Fontes que alimentam | Setores atravessados |
|---|---|---|---|---|
| Caso 1 | O Telefone Sem Fio e o Bypass Hierárquico | 2 | F5 (handoff/gargalo), F8 (conversa difícil), F2 (RACI como dono do processo) | Varejo (demanda do VP), Finanças (retrabalho), TI/BI (pingue-pongue) |
| Caso 2 | O Sell-Out no Ciclo de S&OP | 3 | F4 (métrica certa vs. dados precários), F2 (qualidade/selos), F3 (verdade absoluta) | Indústria/CP (S&OP clássico), Varejo (sell-out), Tecnologia (canal) |
| Caso 3 | A Construção do Sales Cockpit | 4 | F1 (domínio vs. centro), F7 (camada semântica/contratos), F4 (KPIs), F2 (fonte única) | Bens de consumo (cadeiras, mix), Finanças (FP&A), SaaS (política comercial) |
| Caso 4 | O Microgerenciamento sob Pressão de Prazo | 5 | F6 (sobrecarga cognitiva), F9 (microgerenciamento/delegação), F8 (Radical Candor), F5 (incêndio) | Todos — o pânico executivo é setor-agnóstico |

Todos os casos têm desfecho comFramework/protocolo aplicado e checklist de segunda-feira.

---

## 3. MAPA CAPÍTULO A CAPÍTULO (15 SEÇÕES)

1. **Prefácio** (2.000–3.000 palavras) — a distância entre o dataset limpo da aula e a
   segunda-feira às 8h; a trilogia (Verde → Azul → Âmbar); o propósito: guia de sobrevivência
   e liderança. *Fontes: F3 (tom), vivência do autor.*
2. **Cap. 1 — O Fluxo Real da Decisão e a Política dos Dados** (2.000–3.000 palavras) —
   organograma formal vs. mapa real de influência; como as decisões são tomadas; o
   "fluxograma da culpa". *Fontes: F3, F9; casos setoriais (indústria, varejo, banco).*
3. **Cap. 2 — Telefone Sem Fio, Bypass e Jogo de Empurra** (2.000–3.000 palavras) —
   Caso 1 dissecado; elicitação de requisitos; quebra de cadeia de comando; pingue-pongue
   BI/Negócio/TI; novo bode expiatório ("a culpa foi da IA"). Saídas: Matriz RACI, Briefing
   de 3 Perguntas, Comunicação Blindada. *Fontes: F5, F8, F2.*
4. **Cap. 3 — O Mensageiro no Fogo Cruzado** (2.000–3.000 palavras) — Caso 2 (Sell-Out no
   S&OP); verniz oficial em dado precário; mito do "e-mail enviado = alinhado"; Selos de
   Confiabilidade do Dado (Data Quality Tiers). *Fontes: F4, F2, F3.*
5. **Cap. 4 — A Guerra das Múltiplas Verdades** (2.000–3.000 palavras) — Caso 3 (Sales
   Cockpit); por que o Excel vence Power BI e IA sem confiança; FP&A x comercial; Fonte
   Única da Verdade aplicada a cadeiras e política comercial. *Fontes: F7, F4, F1, F2.*
6. **Cap. 5 — Microgerenciamento e Urgência Artificial** (2.000–3.000 palavras) — Caso 4;
   efeito cascata do pânico; cobrança indevida; burnout; protocolos de blindagem
   (horários de foco, fila única, regra de parada). *Fontes: F6, F9, F8, F5.*
7. **Cap. 6 — Com Quem Fica o Dado?** (2.000–3.000 palavras) — BI centralizado (gargalo) x
   self-service (caos); Data Mesh na prática; Dono do Dado x Guardião x Construtor.
   *Fontes: F1 (núcleo), F2.*
8. **Cap. 7 — Ser a Ponte Entre Departamentos** (2.000–3.000 palavras) — BI como tradutor
   universal; transformação digital x cultural; por que comprar ferramenta não cria
   data-driven; liderança que decide no achismo e pune más notícias. *Fontes: F3, F8.*
9. **Cap. 8 — O Futuro das Ferramentas** (2.000–3.000 palavras) — Excel/Power BI/Tableau;
   interfaces geradas sob demanda (código/HTML por IA); dashboards efêmeros; por que
   governança e contexto valem mais que gráficos. *Fontes: F7, F1; mercado (Microsoft,
   ThoughtSpot, Gartner, Forrester).*
10. **Cap. 9 — Como a IA Ajuda e Atrapalha** (2.000–3.000 palavras) — onde acelera
    drasticamente; onde multiplica o caos (alucinação em base suja, métrica inventada sem
    governança); IA como exoesqueleto sem perder rigor. *Fontes: F7, F2; ecossistema (dbt
    Labs, Gartner, Forrester).*
11. **Cap. 10 — Gestão de Prazos, Entregas e o Manual do Excelente Analista** (2.000–3.000
    palavras) — recorrente x estratégico; negociar escopo sem atrito; hábitos invisíveis
    (validação, visão de negócio, comunicação executiva, postura de dono). *Fontes: F9, F6,
    F4, F3.*
12. **Cap. 11 — Do Zero à Coordenação** (2.000–3.000 palavras) — a travessia técnica →
    liderança; erros do coordenador de primeira viagem; delegar; desenvolver analistas;
    dizer "não" à diretoria com argumentos de negócio; construir área respeitada.
    *Fontes: F9, F8, F3.*
13. **Aprenda Mais** — curadoria comentada das nove fontes + frameworks por tema
    (Governança, Data Mesh, S&OP, FP&A, Engenharia de Dados, Liderança) + como estudar
    cada uma.
14. **Glossário Executivo e Técnico** — todos os termos marcados, em português claro.
15. **Sobre o Autor & Agradecimento** — mini-bio ligando os 3 livros; nota de
    agradecimento em primeira pessoa; obra independente e gratuita.

---

## 4. COBERTURA SETORIAL (PARALELOS OBRIGATÓRIOS AO LONGO DA OBRA)

| Setor | Onde aparece | Recurso usado no exemplo |
|---|---|---|
| Indústria / Bens de Consumo | Prefácio, Caps. 1, 3, 4, 6 | sell-in/sell-out, ruptura, cobertura de estoque, S&OP, cadeiras |
| Varejo | Caps. 1, 2, 4 | sortimento, mix, ticket médio, quebra de linha |
| Finanças / Bancos | Caps. 1, 4, 7 | P&L, rateio, compliance, risco de crédito, FP&A |
| Logística / Supply Chain | Caps. 3, 6, 8 | lead time, giro, handoff entre depósito e transporte |
| Tecnologia / SaaS | Caps. 4, 8, 9 | plano de incentivo, política comercial, agente de IA, contrato de dados |

---

## 5. REGRAS EDITORIAIS FIXAS DESTA OBRA

1. **Densidade:** Prefácio → Cap. 11 com 2.000–3.000 palavras cada; ~400–550 palavras por
   bloco temático (H2). Verificado por `medir_caps.py` e pelo `wordCount` real do build.
2. **Respostas na própria caixa:** toda pergunta de reflexão é respondida pelos parágrafos
   que a precedem — o leitor nunca adivinha.
3. **Cabeçalho real:** badge + H1 + "X min de leitura" + "N palavras" + "N termos explicados"
   (todos calculados pelo build).
4. **Escaneabilidade:** parágrafos de 3–4 linhas; 5–6 H2 por capítulo; listas em negrito;
   callouts (Regra de Ouro / Armadilha dos Bastidores / Na Prática); 1 tabela comparativa e
   1 **fluxo nativo** por capítulo.
5. **PROIBIDO diagrama ASCII:** nada de caixas `+---+`, `|`, `v` ou `monospace` no texto.
   Fluxos e comparações usam o bloco ```` ```fluxo ```` (componente HTML/Tailwind: grid de
   2 colunas no desktop, empilhado no mobile, setas vetoriais, Manrope, 1ª coluna neutra
   = formal/problema, 2ª coluna âmbar = real/solução). O pipeline **avisa e descarta**
   qualquer bloco ```diagrama``` — o ASCII nunca entra no livro.
6. **Perguntas-espelho:** toda pergunta de reflexão é objetiva e tem a resposta **literal**
   nos parágrafos imediatamente anteriores (ex.: "quais são as três pistas que diferenciam…").
   Zero perguntas genéricas de opinião; zero duplicidade de caixas — cada pergunta rende
   **uma única caixa** ("Pergunta para você" + um campo de anotação).
7. **Glossário:** 5–8 termos marcados por capítulo; 100% cobertos pelo glossário
   (`auditar_asteriscos.py` precisa fechar com "orfaos: 0").
8. **Fechamento prático:** Checklist de Ação (4–5 passos de segunda-feira) + Caixa de
   Reflexão interativa.
9. **Voz:** primeira pessoa; diagnóstico honesto sem vitimização; solução aplicável;
   empatia com quem está na trincheira.

---

## 6. DIA A DIA DO PIPELINE (LIVRO 3)

```powershell
cd "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\03-O Mundo Real das Análises de Dados\livro-3"
python medir_caps.py                  # palavras por capítulo (meta: 2.000–3.000)
python gerar_bookdata.py              # regera o bookData.ts do site (contagens reais)
python auditar_asteriscos.py          # precisa terminar "orfaos: 0"
python publicar.py                    # exports + espelho + build (guarda antes do push)
python publicar.py --git "mensagem"   # o mesmo + commit + push (publica sozinho)
```