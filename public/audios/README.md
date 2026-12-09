# Áudios do Site-Livro — "A Revolução dos Dados na Era da IA"

Coloque os arquivos **nesta pasta** (`public/audios/`). O mapa em
`src/components/book/ChapterAudioPlayer.tsx` já aponta para eles.

Enquanto um arquivo não existir, o player mostra o aviso discreto
"Áudio resumo em breve" / "Podcast em breve" — a interface não quebra.

## Faixa "Resumo" (síntese rápida, < 2 min) — **entregue**

| Seção do site | Arquivo |
|---|---|
| Prefácio | `resumo_revolucao_dados_cap00_prefacio.m4a` |
| Capítulo 1 | `resumo_revolucao_dados_cap01.m4a` |
| Capítulo 2 | `resumo_revolucao_dados_cap02.m4a` |
| Capítulo 3 | `resumo_revolucao_dados_cap03.m4a` |
| Capítulo 4 | `resumo_revolucao_dados_cap04.m4a` |
| Capítulo 5 | `resumo_revolucao_dados_cap05.m4a` |
| Capítulo 6 | `resumo_revolucao_dados_cap06.m4a` |
| Capítulo 7 | `resumo_revolucao_dados_cap07.m4a` |
| Capítulo 8 | `resumo_revolucao_dados_cap08.m4a` |
| Capítulo 9 | `resumo_revolucao_dados_cap09.m4a` |
| Capítulo 10 | `resumo_revolucao_dados_cap10.m4a` |
| Capítulo 11 | `resumo_revolucao_dados_cap11.m4a` |
| Capítulo Final (Aprenda Mais) | `resumo_revolucao_dados_cap12_final.m4a` |

## Faixa "Podcast" (conversa com exemplos e metáforas extras) — **em entrega gradual**

Mesmo padrão, troque `resumo_` por `podcast_`:

| Seção do site | Arquivo |
|---|---|
| Prefácio | `podcast_revolucao_dados_cap00_prefacio.m4a` |
| Capítulo 1 | `podcast_revolucao_dados_cap01.m4a` |
| … | … |
| Capítulo 11 | `podcast_revolucao_dados_cap11.m4a` |
| Capítulo Final | `podcast_revolucao_dados_cap12_final.m4a` |

Se uma seção ficar sem podcast, o player mostra a pílula **Podcast** desabilitada,
com o título "Podcast deste capítulo em breve" — a interface não quebra.

## Como publicar

1. Salve os arquivos nesta pasta com os nomes das tabelas.
2. Rode `python publicar.py` (ou me avise — eu rodo e subo).
3. O player aparece sozinho no capítulo, com as duas faixas.

## Notas

- Formato **M4A (AAC)** — toca em todos os navegadores modernos.
- Para trocar um áudio depois: substitua o arquivo mantendo o mesmo nome e repita o passo 2.
- Ao alternar entre Resumo e Podcast, o player pausa a faixa anterior, zera o tempo e
  atualiza a duração exibida — nunca dispara reprodução automática.