# Áudios do Site-Livro — "O Mundo Real das Análises de Dados" (Livro 3)

Coloque os arquivos **nesta pasta** (`public/audios/`). O mapa em
`src/components/book/ChapterAudioPlayer.tsx` tem os nomes já comentados — basta
preencher quando o autor gravar.

Enquanto um arquivo não existir, o player mostra o aviso discreto
"Áudio resumo em breve" / "Podcast em breve" — a interface não quebra.

## Faixa "Resumo" (síntese rápida, < 2 min)

| Seção do site | Arquivo |
|---|---|
| Prefácio | `resumo_mundo_real_cap00_prefacio.m4a` |
| Capítulo 1 | `resumo_mundo_real_cap01.m4a` |
| Capítulo 2 | `resumo_mundo_real_cap02.m4a` |
| Capítulo 3 | `resumo_mundo_real_cap03.m4a` |
| Capítulo 4 | `resumo_mundo_real_cap04.m4a` |
| Capítulo 5 | `resumo_mundo_real_cap05.m4a` |
| Capítulo 6 | `resumo_mundo_real_cap06.m4a` |
| Capítulo 7 | `resumo_mundo_real_cap07.m4a` |
| Capítulo 8 | `resumo_mundo_real_cap08.m4a` |
| Capítulo 9 | `resumo_mundo_real_cap09.m4a` |
| Capítulo 10 | `resumo_mundo_real_cap10.m4a` |
| Capítulo 11 | `resumo_mundo_real_cap11.m4a` |

## Faixa "Podcast" (conversa com exemplos e metáforas extras)

Mesmo padrão, troque `resumo_` por `podcast_`. Se uma seção ficar sem podcast, o player
mostra a pílula **Podcast** desabilitada — a interface não quebra.

## Extras (faixa única)

| Seção | Arquivo |
|---|---|
| Capa (boas-vindas) | `capa_boas_vindas.m4a` |
| Encerramento (Aprenda Mais) | `encerramento.m4a` |

## Como publicar

1. Salve os arquivos nesta pasta com os nomes das tabelas.
2. Preencha as entradas em `src/components/book/ChapterAudioPlayer.tsx`
   (`CHAPTER_AUDIO` e `EXTRA_AUDIO`).
3. Rode `python publicar.py` — o player aparece sozinho no capítulo, com as duas faixas.

## Notas

- Formato **M4A (AAC)** — toca em todos os navegadores modernos.
- Para trocar um áudio depois: substitua o arquivo mantendo o mesmo nome e repita o passo 3.
- Ao alternar entre Resumo e Podcast, o player pausa a faixa anterior, zera o tempo e
  atualiza a duração exibida — nunca dispara reprodução automática.