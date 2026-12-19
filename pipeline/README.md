# Livro 3 — "O Mundo Real das Análises de Dados"

> ⚖️ **Cânon ativo (11/12/2026):** bios, anos de experiência, cargo e cronologia do autor são decididos em `Meus Projetos\03-Canon\BIO-CANONICA.md`. Leia-o antes de editar qualquer um desses temas.

> José Cabral · São Paulo, 2026 · edição digital interativa
> Subtítulo: Desmistificando o que acontece nos bastidores das empresas

Terceiro livro da trilogia, depois de *"Desvendando o Mundo da Análise de Dados"* (tema verde)
e *"A Revolução dos Dados na Era da IA"* (tema azul). Este volume usa o tema **âmbar/dourado**.

## O que é este projeto

A fonte da verdade são os markdowns em `texto/`. Deles saem três coisas, todas geradas:

1. o **site** (`../site-livro-3/`) — app React/Vite, build de arquivo único;
2. os **exports** (`../LIVRO-3-TEXTO-COMPLETO.md` e `.txt`);
3. o **backup versionado** — `manuscrito/` (markdowns), `pipeline/` (scripts) e `docs/`
   (documentação e exports), espelhados dentro do repo do site.

## Estrutura do livro

15 seções: Prefácio + Capítulos 1 a 11 + Capítulo Final (Aprenda Mais) + Glossário + Sobre o Autor.
Formato "Sentinela": OBJETIVO, tópicos com barra âmbar, pergunta-chave, caixa branca de anotação,
tabela comparativa, fluxo nativo, Da Minha Trajetória, IA em Ação, checklist, recapitulação e
referências. Densidade de 2.000 a 3.000 palavras por capítulo, 5 a 8 termos de glossário marcados.

Os 4 casos dos bastidores (telefone sem fio, sell-out no S&OP, Sales Cockpit, microgerenciamento)
são relatos composites baseados em experiências reais do autor. "Da Minha Trajetória" são fatos reais.

## Como trabalhar aqui

```powershell
cd "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\03-O Mundo Real das Análises de Dados\livro-3"

python publicar.py                # regera tudo (site, exports, espelhos, build)
python publicar.py --git "o que"  # o mesmo + commit + push (publica sozinho)
python medir_caps.py               # palavras por capítulo (meta 2.000–3.000)
python auditar_asteriscos.py       # precisa fechar com "orfaos: 0"
```

Veja `DOCUMENTACAO.md` para o detalhe completo (formato, pipeline, identidade visual, estado).

## Site no ar

https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/

## Estado atual (10/12/2026)

- [x] Texto completo — prefácio + 11 capítulos + Aprenda Mais + glossário + sobre o autor
- [x] Site publicado no GitHub Pages (URL limpa, capa nova)
- [x] Perguntas e recapitulação no formato do livro 2
- [ ] Áudios (resumo + podcast) — aguardando arquivos do autor em `../site-livro-3/public/audios/`
- [ ] Figuras dos capítulos — a serem enviadas pelo autor
- [ ] Revisão de leitura completa