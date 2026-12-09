/**
 * Mapa das 36 ilustracoes oficiais do livro (32 em SVG vetorial + 4 novas em PNG 4K).
 * Arquivos publicos em /images/figuras.
 * Caminhos relativos via import.meta.env.BASE_URL: funcionam em npm run dev
 * e no GitHub Pages (subdiretorio /desvendando-analise-de-dados/).
 * As chaves das novas figuras incluem a extensao (.png) para diferenciar do padrao SVG.
 */

const BASE = import.meta.env.BASE_URL;

export const FIGURE_SOURCES: Record<string, string> = {
  "cap02-fig01-star-schema.png": `${BASE}images/figuras/cap02-fig01-star-schema.png`,
  "cap02-fig02-resumo-vs-detalhada.png": `${BASE}images/figuras/cap02-fig02-resumo-vs-detalhada.png`,
  "cap02-fig04-histograma-boxplot.png": `${BASE}images/figuras/cap02-fig04-histograma-boxplot.png`,
  "cap08-fig02-5-porques.png": `${BASE}images/figuras/cap08-fig02-5-porques.png`,
  "fig-08-01-arquitetura-coesao-visual": `${BASE}images/figuras/fig-08-01-arquitetura-coesao-visual.svg`,
  "fig-01-01-ciclo-vida-analise-dados": `${BASE}images/figuras/fig-01-01-ciclo-vida-analise-dados.svg`,
  "fig-01-02-maturidade-analitica": `${BASE}images/figuras/fig-01-02-maturidade-analitica.svg`,
  "fig-02-01-cinco-tipos-graficos": `${BASE}images/figuras/fig-02-01-cinco-tipos-graficos.svg`,
  "fig-02-02-pizza-vs-barras": `${BASE}images/figuras/fig-02-02-pizza-vs-barras.svg`,
  "fig-03-01-carga-cognitiva-sweller": `${BASE}images/figuras/fig-03-01-carga-cognitiva-sweller.svg`,
  "fig-03-02-leis-gestalt": `${BASE}images/figuras/fig-03-02-leis-gestalt.svg`,
  "fig-03-03-razon-dados-tinta-antes-depois": `${BASE}images/figuras/fig-03-03-razon-dados-tinta-antes-depois.svg`,
  "fig-04-01-atributos-pre-atentivos": `${BASE}images/figuras/fig-04-01-atributos-pre-atentivos.svg`,
  "fig-04-02-poder-do-cinza": `${BASE}images/figuras/fig-04-02-poder-do-cinza.svg`,
  "fig-04-03-roi-regiao-sul-redesign": `${BASE}images/figuras/fig-04-03-roi-regiao-sul-redesign.svg`,
  "fig-05-01-tres-filosofos-design": `${BASE}images/figuras/fig-05-01-tres-filosofos-design.svg`,
  "fig-05-02-exploratorio-vs-explicativo": `${BASE}images/figuras/fig-05-02-exploratorio-vs-explicativo.svg`,
  "fig-05-02-norman-anatomia-interacao": `${BASE}images/figuras/fig-05-02-norman-anatomia-interacao.svg`,
  "fig-05-03-stephen-few-contexto-kpi": `${BASE}images/figuras/fig-05-03-stephen-few-contexto-kpi.svg`,
  "fig-06-01-anatomia-grafico-eficaz": `${BASE}images/figuras/fig-06-01-anatomia-grafico-eficaz.svg`,
  "fig-06-02-variacoes-barras-linhas": `${BASE}images/figuras/fig-06-02-variacoes-barras-linhas.svg`,
  "fig-06-03-histograma-bins-caso-dealers": `${BASE}images/figuras/fig-06-03-histograma-bins-caso-dealers.svg`,
  "fig-07-01-grande-ideia-storyboard": `${BASE}images/figuras/fig-07-01-grande-ideia-storyboard.svg`,
  "fig-07-02-estruturas-narrativas-aristoteles-duarte": `${BASE}images/figuras/fig-07-02-estruturas-narrativas-aristoteles-duarte.svg`,
  "fig-07-03-caso-board-47-slides-vs-3-atos": `${BASE}images/figuras/fig-07-03-caso-board-47-slides-vs-3-atos.svg`,
  "fig-08-03-acessibilidade-daltonismo-contraste": `${BASE}images/figuras/fig-08-03-acessibilidade-daltonismo-contraste.svg`,
  "fig-09-01-piramide-minto-vs-tradicional": `${BASE}images/figuras/fig-09-01-piramide-minto-vs-tradicional.svg`,
  "fig-09-02-jornada-daily-sales-8-etapas": `${BASE}images/figuras/fig-09-02-jornada-daily-sales-8-etapas.svg`,
  "fig-10-01-arquitetura-ia-bi-camada-semantica": `${BASE}images/figuras/fig-10-01-arquitetura-ia-bi-camada-semantica.svg`,
  "fig-10-02-cinco-testes-governanca-ia": `${BASE}images/figuras/fig-10-02-cinco-testes-governanca-ia.svg`,
  "fig-10-03-autonomia-agentes-plano-90-dias": `${BASE}images/figuras/fig-10-03-autonomia-agentes-plano-90-dias.svg`,
  "fig-11-01-ia-vs-humano-fronteira-valor": `${BASE}images/figuras/fig-11-01-ia-vs-humano-fronteira-valor.svg`,
  "fig-11-02-perfil-t-analista-futuro": `${BASE}images/figuras/fig-11-02-perfil-t-analista-futuro.svg`,
  "fig-ap-01-arvore-escolha-grafico": `${BASE}images/figuras/fig-ap-01-arvore-escolha-grafico.svg`,
};
