# Documentação do Livro 3 — "O Mundo Real das Análises de Dados"

> ⚖️ **Cânon ativo:** bios, anos de experiência, cargo e cronologia do autor são decididos em
> `Meus Projetos\03-Canon\BIO-CANONICA.md`. Leia-o antes de editar qualquer um desses temas.

> José Cabral · São Paulo, 2026 · edição digital interativa
> Subtítulo: Desmistificando o que acontece nos bastidores das empresas
> Última atualização desta documentação: 15/12/2026 (ressincronização de caminhos e estado)

---

## 1. Onde tudo mora

```
C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\
├── 01-Desvendando o Mundo da Análise de Dados\     <- Livro 1
│   └── site-livro\                                (repo: desvendando-analise-de-dados)
│
├── 02-A Revolução dos Dados na Era da IA\         <- Livro 2
│   └── site-livro-2\                              (repo: revolucao-dos-dados)
│
└── 03-O Mundo Real das Análises de Dados\         <- Livro 3  ← este documento
    ├── livro-3\                                   FONTES DO LIVRO (a fonte da verdade)
    │   ├── texto\                                 os 15 markdowns (prefácio + 11 capítulos +
    │   │                                          Aprenda Mais + glossário + sobre o autor)
    │   ├── gerar_bookdata.py                      markdown -> site (bookData.ts)
    │   ├── gerar_txt.py / gerar_md.py             markdown -> exports .txt / .md
    │   ├── marcar.py / numerar.py                 marcadores de glossário / numeração (inativa)
    │   ├── termos.py                              lista curada de termos com asterisco
    │   ├── empresas.py                            etiquetas de empresa (tooltip)
    │   ├── auditar_asteriscos.py                  auditoria automática de asteriscos
    │   ├── medir_caps.py                          palavras por capítulo (meta 2.000–3.000)
    │   ├── publicar.py                            pipeline completo (ver seção 3)
    │   ├── pipeline\                              espelho dos scripts .py dentro do repo (backup)
    │   ├── RETOMAR-AQUI.md                        guia de retomada (estado, pipeline, pendências)
    │   ├── OUTLINE_E_FONTES.md                    mapa de fontes e cobertura setorial
    │   └── DOCUMENTACAO.md                        este arquivo
    │
    ├── site-livro-3\                              O SITE (repo: o-mundo-real-das-analises-de-dados)
    │   ├── manuscrito\                            espelho dos markdowns (versionado = backup)
    │   ├── docs\                                  espelho da documentação, exports e ABRIR-O-LIVRO-3-AQUI.html
    │   ├── pipeline\                              cópia dos scripts .py (versionado = backup)
    │   ├── public\audios\                         áudios (ainda sem arquivos; nomes no README)
    │   ├── public\hero-bg.jpeg                    ilustração da capa (JPEG 2688×1512)
    │   ├── .github\workflows\deploy.yml           build + publicação no GitHub Pages
    │   └── src\                                   código React do site
    │
    ├── ABRIR-O-LIVRO-3-AQUI.html                  livro inteiro num arquivo só (duplo-clique)
    ├── LIVRO-3-TEXTO-COMPLETO.md / .txt           export completo do livro
    ├── hero-bg.jpeg                               imagem de capa enviada pelo autor (origem)
    └── _resgate-historico\                        backup da conversa de escrita (transcrição + JSONL)
```

**Regra de ouro:** o markdown em `livro-3/texto/` é a única fonte da verdade. O site e os exports são **gerados** — nunca editados à mão.

---

## 2. O formato de matéria de estudo (padrão "Sentinela")

Cada capítulo segue esta anatomia, nesta ordem:

| # | Elemento | Como é |
|---|---|---|
| 1 | **Título** | `# Capítulo N — Título` + tagline em negrito na linha seguinte |
| 2 | **OBJETIVO** | um parágrafo: o que o leitor vai dominar |
| 3 | **Tópico** | `## Título` — barra lateral âmbar + fundo `bg-primary/5` |
| 4 | **Pergunta-chave** | `### Pergunta?` — cinza, médio, sem numeração |
| 5 | **Caixa branca** | campo de uma linha abaixo de cada pergunta; cresce ao escrever; resposta salva no navegador |
| 6 | **Parágrafos** | texto corrido, 3–4 linhas por parágrafo |
| 7 | **Tabela comparativa** | 1 por capítulo (comparação de leituras, papéis, estágios) |
| 8 | **Fluxo nativo** | bloco ` ```fluxo ` com 2 colunas (problema × solução) |
| 9 | **Da Minha Trajetória** | memória real do autor + `Conexão com o capítulo:` |
| 10 | **IA em Ação** | 4 itens (rótulo em negrito + aplicação prática), sempre fechando com `Limite crítico` |
| 11 | **Na prática** | `**Checklist de ação:**` + 5 passos de segunda-feira |
| 12 | **Como responderia?** | perguntas de recapitulação, cada uma citando a seção onde a resposta está |
| 13 | **O que vamos ver no próximo capítulo?** | 3–4 linhas ligando a dor resolvida ao gancho do próximo |
| 14 | **Referências** | fontes numeradas — **recolhida**: "Referências (N fontes)" com chevron |
| 15 | **Glossário** | 5–8 termos marcados por capítulo, 100% cobertos pelo glossário |

**Regras editoriais fixas:**
- **Densidade:** Prefácio até o Capítulo 11 com **2.000–3.000 palavras** cada; ~400–550 por bloco temático.
- **Respostas na própria caixa:** toda pergunta tem a resposta literal nos parágrafos imediatamente anteriores.
- **Cabeçalho real:** badge + H1 + "X min de leitura" + "N palavras" + "N termos explicados" — todos calculados pelo build.
- **Sem diagrama ASCII:** fluxos e comparações usam o bloco ` ```fluxo ` (componente nativo). O pipeline avisa e descarta qualquer bloco ` ```diagrama `.
- **Glossário:** 5–8 termos marcados por capítulo; a auditoria precisa fechar com `orfaos: 0`.
- **Voz:** primeira pessoa; diagnóstico honesto sem vitimização; solução aplicável.
- **Nomenclatura:** sempre **"capítulo"**. O último é **"Capítulo Final — Aprenda mais: da leitura à prática"**.

---

## 3. O pipeline (`python publicar.py`)

```
1. gerar_bookdata.py      -> site-livro-3/src/data/bookData.ts   (marca termos, etiquetas de empresa)
2. gerar_txt.py           -> LIVRO-3-TEXTO-COMPLETO.txt
3. gerar_md.py            -> LIVRO-3-TEXTO-COMPLETO.md
4. auditar_asteriscos.py  -> precisa dar "orfaos: 0"
5. espelha livro-3/texto/*.md   -> site-livro-3/manuscrito/
   espelha livro-3/*.py         -> site-livro-3/pipeline/
   espelha docs/exports         -> site-livro-3/docs/
6. npm run build          -> site-livro-3/dist/index.html
   copia                  -> ABRIR-O-LIVRO-3-AQUI.html
7. (opcional) --git "mensagem"  -> commit + push
```

**Como a publicação acontece hoje:**

- O push na branch **`master`** dispara o workflow `.github/workflows/deploy.yml`
  (Node 20 → `npm ci` → `npm run build` → publica a pasta `dist/` no GitHub Pages).
- O `dist/` **também está versionado** de propósito: o Pages serve a raiz do repo, e ter o
  bundle no git garante que a raiz nunca fique sem `index.html`. Quando você rodar
  `publicar.py`, o build é regerado e commitado junto.
- O deploy usa a branch `master` por causa da regra de proteção do ambiente `github-pages`;
  a `main` é a branch de trabalho. **Atenção:** o `publicar.py --git` commita e pusha na
  branch local (`main`) — depois de um push em `main`, sincronize com
  `git push origin main:master` (fast-forward, sem force), senão o deploy não roda.
  Em 15/12/2026 as duas estavam 1 commit fora de sincronia e foram alinhadas assim.
- Propagação de 1 a 3 minutos. Para conferir: `Ctrl+F5` ou abrir a URL com `?z=`.

Site: **https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/**

---

## 4. Como editar o livro

1. Edite o markdown em `livro-3/texto/NN-capitulo-NN.md` (nunca o `.ts`, nunca o `.txt`).
2. Rode `python publicar.py`.
3. Confira no preview (seção 5).
4. Rode `python publicar.py --git "o que mudou"`.

### Convenções do markdown

```markdown
# Capítulo 4 — Título do capítulo          <- título + tagline em negrito na linha seguinte

**OBJETIVO:** uma frase do que o leitor vai dominar.

---

## Tópico em caixa normal                  <- h2: barra lateral âmbar

### Pergunta-chave que abre o bloco?      <- h3: sem numeração

*Pergunta para você: Pergunta de reflexão? (na seção "Título da ## que responde")*

Parágrafo de corpo...

---

| Coluna A | Coluna B |                  <- tabela comparativa (1 por capítulo)
|---|---|
| a | b |

```fluxo: Título do fluxo                  <- bloco nativo: 2 colunas
## Problema
passo 1
## Solução
passo 2
```

## Da Minha Trajetória

**TÍTULO DO QUADRO**

Texto da memória real...

**Conexão com o capítulo:** ...

## IA em Ação — como a máquina acelera esta etapa
- **Rótulo:** aplicação prática concreta.

## Na prática — o que fazer na segunda-feira

**Checklist de ação:**

passo 1

## Como responderia?

*Pergunta para você: Pergunta? (na seção "Tópico")*

## O que vamos ver no próximo capítulo?

3–4 linhas de gancho.

## Referências

[1] Fonte. data. (comentário do que a fonte sustenta.)
```

**Links** usam sintaxe markdown `[texto](https://...)` — o renderizador (`src/lib/richText.ts`)
converte em link clicável; nos exports `.txt` viram `texto (url)`.

**Áudios:** os caminhos ficam em `CHAPTER_AUDIO` (capítulos) e `EXTRA_AUDIO` (capa e
encerramento), ambos em `src/components/book/ChapterAudioPlayer.tsx`. **Ainda não há arquivos
de áudio do livro 3** — o mapa está comentado; sem o arquivo, o player mostra
"Áudio resumo em breve" / "Podcast em breve" e a interface não quebra. Nomes sugeridos
em `public/audios/README.md`.

---

## 5. Comandos do dia a dia

```powershell
# publicar tudo (sem git)
cd "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\03-O Mundo Real das Análises de Dados\livro-3"
python publicar.py

# publicar e subir para o GitHub (dispara o deploy automaticamente)
python publicar.py --git "o que mudou"

# medir palavras por capítulo (meta: 2.000–3.000)
python medir_caps.py

# auditoria rápida de asteriscos (precisa fechar com "orfaos: 0")
python auditar_asteriscos.py

# ver o livro no computador (preview, porta 4173)
cd "..\site-livro-3"
npm.cmd run preview

# livro sem servidor nenhum (duplo-clique)
..\ABRIR-O-LIVRO-3-AQUI.html
```

**Imprimir o site para auditoria** (PDF com texto selecionável, via Edge headless):
```
msedge --headless --disable-gpu --virtual-time-budget=20000 --print-to-pdf=saida.pdf "https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/#/capitulo-4"
```

---

## 6. Identidade visual e funcionalidades

| Uso | Cor |
|---|---|
| Cor principal (destaque, links, bordas) | âmbar `#d97706` (claro) / `#f59e0b` (escuro) |
| Fundo | branco / `#09090b` no escuro |
| Texto | escuro de alto contraste |
| Categorias dos quadros | família âmbar (`caso #d97706`, `ia #b45309`, `trajetória #475569`, `desafio #09090b`, `referências #64748b`) |
| Termo de glossário | âmbar + sublinhado pontilhado + tooltip (o asterisco aparece na impressão) |
| Etiqueta de empresa | mesmo estilo, ícone de prédio |
| Superfície do hero | `#eceff1` no claro, `#17120c` no escuro |

**Capa (HeroCover):** `<img className="hero-capa-img" src={HERO_BG}>` dentro da
`<section className="hero-capa">`, com `HERO_BG = ${import.meta.env.BASE_URL}hero-bg.jpeg`
(JPEG de 2688×1512, 1,5 MB). A imagem cobre a lateral direita (`object-position: right center`);
no modo escuro recebe `brightness(0.62) saturate(1.15)` mais gradientes que dissolvem o fundo.
Tablet: imagem recua para 45% × 78%. Mobile: tela cheia com véu vertical.

**Botões:** base com `transition-colors duration-150 ease-out` (sem escala).
**Exceção — botão de apoio (Pix):** `transition-colors duration-300 ease-out` com
`!scale-100` em todos os estados (`src/components/book/SupportButton.tsx`).
**Referências recolhidas:** lógica em `src/components/book/BoxCard.tsx` (`isRefs`); a contagem
de fontes vem de `block.rows`.

**Funcionalidades do leitor:** barra lateral com progresso (salvo no navegador), busca
(`Ctrl K`), tamanho de fonte P/M/G, tema claro/escuro, modo foco, checklists com persistência,
glossário completo, apoio via Pix, botão Compartilhar no topo e no fim de cada capítulo e
Cloudflare Web Analytics (beacon sem cookies).

---

## 7. Estado do trabalho (10/12/2026)

**Formato:** as 13 seções no formato Sentinela (prefácio + capítulos 1–11 + Capítulo Final)
estão **todas** escritas e validadas. Glossário com 83 verbetes. As recapitulações citam a
seção onde a resposta está — nada quebra quando o texto muda.

**Contagem real (calculada pelo build):**

| Seção | Palavras | Termos | Min |
|---|---|---|---|
| Prefácio | 2.861 | 8 | 14 |
| Cap. 1 — O Fluxo Real da Decisão | 2.825 | 6 | 14 |
| Cap. 2 — Telefone Sem Fio e Bypass | 2.330 | 7 | 12 |
| Cap. 3 — O Mensageiro no Fogo Cruzado | 2.301 | 6 | 12 |
| Cap. 4 — A Guerra das Múltiplas Verdades | 2.227 | 8 | 11 |
| Cap. 5 — Microgerenciamento e Urgência | 2.206 | 7 | 11 |
| Cap. 6 — Com Quem Fica o Dado? | 2.145 | 7 | 11 |
| Cap. 7 — Ser a Ponte Entre Departamentos | 2.111 | 7 | 11 |
| Cap. 8 — O Futuro das Ferramentas | 2.054 | 7 | 10 |
| Cap. 9 — Como a IA Ajuda e Atrapalha | 2.050 | 7 | 10 |
| Cap. 10 — Gestão de Prazos e o Manual | 2.031 | 6 | 10 |
| Cap. 11 — Do Zero à Coordenação | 2.191 | 5 | 11 |
| Cap. Final — Aprenda Mais | 1.422 | 6 | 7 |
| **Total** | **29.091** | — | — |

**Rodadas já aplicadas e publicadas:**

| Rodada | Conteúdo |
|---|---|
| Estrutura | pipeline do livro 3 montado (gerar_bookdata, exports, auditoria, espelhos) |
| Caps. 1–3 | escritos e validados (2.000–3.000 palavras, 6–7 termos, orfãos 0) |
| Caps. 4–7 | escritos e validados; bug do `chapter_notes` (alias) corrigido |
| Caps. 8–11 + Aprenda Mais | livro completo; CAPA publicada no GitHub Pages |
| Formato | perguntas e recapitulação alinhadas ao livro 2 (`AnswerBox`); `QuestionBlock` e `BoxCard` idênticos ao livro 2 |
| Capa | nova `hero-bg.jpeg` (2688×1512) em `public/` e no build |
| Pipeline | `publicar.py` corrigido (git no repo certo, push por `HEAD`) e `deploy.yml` criado |
| Capa canônica | 13/12/2026 — cargo no passado ("foi coordenador de BI, Analytics e Data Delivery"), verificada no ar |
| Apoio Pix | 14/12/2026 — botões "Apoie via Pix" (card de capítulo, sidebar e modal), verificados no ar |
| Infra | 15/12/2026 — `publicar-l3.bat` corrigido para a estrutura nova (`Meus Projetos\02-Livros\`); branches `main`/`master` sincronizadas por fast-forward |

**Pendências:**

| # | Item | Estado |
|---|---|---|
| 1 | Áudios do livro 3 (resumo + podcast) | aguardando os arquivos do autor em `public/audios/` (nomes no README da pasta) |
| 2 | Imagens/figuras dos capítulos | a serem enviadas pelo autor |
| 3 | Revisão de leitura completa | reler as 13 seções em sequência no site |
| 4 | Painel de analytics | construir quando o Cloudflare acumular ~24h de dados |

Backups: `C:\Users\Note HP\OneDrive\Desktop\Cabral\Backup_Livros_2026-12-04\` — caminho antigo do Desktop, reorganizado em 14/12/2026; conferir `Meus Projetos\06-Material-Processos\Cabral\`.