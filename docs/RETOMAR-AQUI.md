# RETOMAR AQUI — Livro 3 "O Mundo Real das Análises de Dados"

> ⚖️ **Cânon ativo:** bios, anos de experiência, cargo e cronologia do autor são decididos em
> `Meus Projetos\03-Canon\BIO-CANONICA.md`. Leia-o antes de editar qualquer um desses temas.

> Atualizado em 15/12/2026 (ressincronizado com a estrutura nova de pastas e o estado real).
> Este arquivo é o ponto de entrada quando você voltar ao projeto.

## Onde tudo está

- **Fonte da verdade:** `livro-3/texto/*.md` (15 arquivos: prefácio, caps. 1–11, Aprenda Mais, glossário, sobre o autor)
- **Site:** `site-livro-3/` (repo `o-mundo-real-das-analises-de-dados`)
- **No ar:** https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/
- **Detalhe completo:** `livro-3/DOCUMENTACAO.md`
- **Endereço no disco:** `Meus Projetos\02-Livros\03-O Mundo Real das Análises de Dados\`
  (a pasta antiga `Documentos\Livros\` deixou de existir na reorganização de 14/12/2026)

## Estado

O livro está **completo e publicado**. 13 seções no formato Sentinela, 29.091 palavras,
glossário com 83 verbetes, auditoria de asteriscos fechando com `orfaos: 0`.

## O pipeline (resumo)

```powershell
cd "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\03-O Mundo Real das Análises de Dados\livro-3"
python publicar.py                # regera site, exports, espelhos e build
python publicar.py --git "o que"  # o mesmo + commit + push (publica sozinho)
```

A publicação funciona assim: o push na branch **`master`** dispara o workflow
`.github/workflows/deploy.yml`, que builda e publica a pasta `dist/`. O `dist/` também está
versionado de propósito (o Pages serve a raiz do repo) — para commitar build novo: `git add -f dist`.

## Para escrever um capítulo novo

1. Edite `texto/NN-capitulo-NN.md` seguindo o formato Sentinela (ver seção 2 da DOCUMENTACAO.md).
2. Rode `python publicar.py`.
3. Confira em `http://localhost:4173/` (precisa do `npm run preview` rodando em `site-livro-3`).
4. Rode `python publicar.py --git "..."`.

## Pendências (atualizado em 15/12/2026)

1. **Áudios** — resumo e podcast por capítulo, em `site-livro-3/public/audios/` (nomes no README da pasta). O mapa `CHAPTER_AUDIO` está comentado em `ChapterAudioPlayer.tsx`. **Aguardando os arquivos do autor** (o livro 2 já recebeu os seus).
2. **Figuras** — ilustrações dos capítulos, a serem enviadas pelo autor.
3. **Revisão de leitura completa** — reler as 13 seções em sequência no site.

## Feito depois de 10/12/2026 (não refazer)

- **13/12/2026:** capa canônica (cargo no passado, cônon da bio) — verificada no ar.
- **14/12/2026:** botões "Apoie via Pix" (card de capítulo, sidebar e modal), verificados no ar.
- **15/12/2026:** `publicar-l3.bat` corrigido para a estrutura nova de pastas (commit `df2eb15`);
  branches `main`/`master` sincronizadas por fast-forward.

## Armadilhas conhecidas (já resolvidas, não repita)

- **Dois `index.html`:** o repo tem o da raiz (entrada de desenvolvimento, aponta para `/src/main.tsx`) e o do `dist/` (bundle). O Pages serve o da raiz — é por isso que o `dist/` precisa estar versionado.
- **Deploy pela `master`:** o workflow `.github/workflows/deploy.yml` dispara na branch **`master`**; a `main` é a branch de trabalho. Depois de um push em `main`, sincronize com
  `git push origin main:master` (fast-forward, sem force) — em 15/12/2026 as duas estavam
  1 commit fora de sincronia e foram alinhadas assim.
- **`chapter_notes` por alias:** o gerador indexa o glossário por termo **e** por alias, senão verbetes como "Guardião do dado" (alias) são marcados no texto mas não entram na contagem do cabeçalho.
- **`publicar.py` e o git:** os comandos de git rodam em `site-livro-3` (onde está o `.git`), não em `livro-3`; o push usa `HEAD` porque a branch local é `master`.
- **Termos acidentais:** palavras como "cadeira", "política comercial", "S&OP" e "ERP" são verbetes do glossário — se aparecerem sem intenção, viram marca e estouram o limite de 8 termos por capítulo.