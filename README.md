# Site-Livro 3 — O Mundo Real das Análises de Dados

Edição digital interativa do **terceiro livro da trilogia** de **José Cabral** — *"O Mundo Real das
Análises de Dados — Desmistificando o que acontece nos bastidores das empresas"*. Mesma arquitetura,
mesma dinâmica e mesmos componentes dos livros 1 e 2; paleta própria **Âmbar / Dourado Executivo**
(Cristal Âmbar).

Trilogia:

| Volume | Obra | Tema / cor |
|---|---|---|
| 1 | Desvendando o Mundo da Análise de Dados | Verde Esmeralda |
| 2 | A Revolução dos Dados na Era da IA | Azul Cobalto |
| 3 | O Mundo Real das Análises de Dados | Âmbar / Dourado |

## Rodar localmente

```bash
cd site-livro-3
npm install
npm run dev      # http://localhost:5173
```

Build de produção:

```bash
npm run build    # tsc -b && vite build  ->  dist/
npm run preview  # servir o build localmente
```

> O build gera **um único `dist/index.html`** (JS + CSS inline, caminhos relativos) mais a pasta
> `dist/images/figuras/` com as ilustrações (referenciadas via `import.meta.env.BASE_URL`).
> A cópia pronta para duplo-clique fica na raiz do projeto: `ABRIR-O-LIVRO-3-AQUI.html`
> (mantenha a pasta `images/` ao lado do HTML — as ilustrações são carregadas por caminho relativo).
> Publicar: GitHub Pages (automático via `.github/workflows/deploy.yml`), Vercel ou Netlify.

## Stack

- **Vite 5** + **React 18** + **TypeScript** (strict)
- **Tailwind CSS v4** (`@tailwindcss/vite`) com tokens do design system do portfólio
- Componentes no padrão **shadcn/ui** (`cva` + `tailwind-merge` + `lucide-react`)
- Tipografia **Manrope** (Google Fonts), raio `0.5rem`
- **vite-plugin-singlefile**: livro inteiro em um único HTML

## Estrutura

```
src/
  data/
    bookData.ts        # obra completa (gerado por livro-3/gerar_bookdata.py)
    figures.ts         # mapa das ilustrações (preenchido quando o autor enviar as imagens)
    types.ts           # tipos do livro (blocos: parágrafo, lista, box, tabela, diagrama...)
  components/
    book/              # Header, Sidebar, ChapterView, HeroCover, GlossaryPage,
                       # SearchDialog, BoxCard, ChecklistBlock, BookFigure, PixModal...
    ui/                # primitivos (button, badge, card, input, checkbox, progress...)
  hooks/               # tema, fonte, rota hash, progresso de leitura, localStorage
  lib/                 # parser de termos (*), índice de busca, utils, config Pix,
                       # focusMode (Modo Foco em localStorage)
  public/
    audios/            # áudios-resumo + podcasts (M4A) mapeados em ChapterAudioPlayer
    images/figuras/    # ilustrações oficiais
    hero-bg.png        # ilustração da capa (enviada pelo autor)
```

## Pipeline de conteúdo (livro-3/)

Todo o conteúdo vive em markdown em `livro-3/texto/` e é convertido pelo pipeline:

```powershell
cd "..\livro-3"
python publicar.py                    # gera site + exports + espelha no repo + build
python publicar.py --git "mensagem"   # o mesmo + commit + push (publica sozinho)
python medir_caps.py                  # mede palavras por capítulo
python auditar_asteriscos.py          # precisa terminar com "orfaos: 0"
```

O `publicar.py` tem guardas que falham antes do commit: build com verificação de código de saída,
auditoria de asteriscos e espelhamento do manuscrito.

## Identidade visual (Âmbar / Dourado)

- Tokens em `src/index.css`: primária `#92400e` (claro) / `#f59e0b` (escuro), superfície suave
  `#fffbeb`, bordas e glossário `#b45309`, hero creme `#f9f1e4` (claro) / `#0f172a` (escuro).
- Os blocos H2, glossário, badges e barras herdam dos tokens — trocar a paleta é trocar os tokens.

## Recursos de leitura

- Capa digital com métricas da obra e navegação rápida pelo sumário
- Sumário fixo (desktop) / drawer (mobile) com capítulos lidos e progresso
- Barra de progresso de leitura + tempo estimado por capítulo (contagem real de palavras)
- Seletor de fonte **P / M / G** (persistido) e modo **Dark / Light** (persistido)
- **Glossário inteligente**: termos com `*` são interativos (hover no desktop, toque no mobile)
- **Checklists** dos quadros de ação com progresso salvo no navegador
- **Busca global** (`Ctrl+K`) em todos os capítulos e no glossário
- **Player de áudio** com seletor segmentado **Resumo / Podcast** (sem autoplay)
- **Tabelas comparativas** e **diagramas** (sintaxe de tabela `|coluna|coluna|` e blocos
  delimitados por ```` ```diagrama ```` no markdown de `livro-3/texto/`)
- **Apoiar o autor (Pix)**: botão com ícone de coração no topo da página e card de fim de capítulo
- **Modo Foco** (ocultar ilustrações), botão de compartilhar e progresso do leitor