# Capítulo 9 — Como a IA Ajuda e Como Ela Atrapalha

**Sem hype e sem negação: onde a máquina acelera o trabalho de dados e onde ela multiplica o caos.**

**OBJETIVO:** separar, com régua, o que a IA faz melhor que gente do que ela faz pior — e mostrar como usá-la como exoesqueleto do analista, sem perder o rigor que a credibilidade exige.

---

## O que a máquina faz melhor que a gente

### Em quais três tarefas a IA já é, de fato, melhor que o analista?

*Pergunta para você: Segundo a seção, em quais três tarefas a IA já é melhor que o analista?*

Existe uma discussão estéril sobre se a IA é boa ou ruim para dados. A resposta honesta é: depende da tarefa, e em três delas a máquina já ganha com folga. A primeira é a exploração de base: varrer uma tabela de milhões de linhas, procurar padrão, quebra e outliers, e devolver a lista do que merece atenção humana. A segunda é a tradução de formato: converter uma planilha bagunçada em texto de premissas, um relatório em duas linhas de impacto, uma query em explicação para o comercial.

A terceira é a redação do protocolo: dado o problema, escrever o checklist, a matriz, o contrato, a página de abertura. Não é pouco: essas três tarefas consumiam a maior parte do tempo do analista e quase nenhuma da sua inteligência. A máquina assumiu o trabalho pesado, e o analista foi promovido — não de posto, de função: de executor a revisor.

O detalhe que muda tudo é que revisor é um cargo mais exigente, não menos. Quem apenas executa erra no detalhe; quem revisa erra no juízo. E juízo errado passa por todos os controles, porque vem com formato de certo. É por isso que a ajuda da máquina vem sempre acompanhada de uma exigência: a de conferir.

E há uma quarta tarefa, a mais importante, em que a máquina não apenas não ajuda: ela atrapalha se deixarem. É a tarefa de decidir o que não calcular — qual pergunta merece resposta, qual número não deve ser apresentado, qual silêncio é a resposta certa. Isso é governo de negócio, e governo de negócio não se delega. O analista que terceiriza essa escolha para a máquina ganha velocidade e perde a única coisa que o tornava insubstituível: o critério.

| Tarefa | A máquina faz | A gente faz | Risco se inverter |
|---|---|---|---|
| Varrer base e achar padrão | Varre milhões de linhas em minutos | Decide o que importa olhar | Analista vira filtro humano de ruído |
| Traduzir formato e régua | Converte, resume, redige | Assina a régua e o recorte | Número sem dono vira verdade de tela |
| Redigir protocolo e checklist | Escreve o esqueleto completo | Adapta ao contexto e aprova | Protocolo genérico aplicado a caso errado |
| Responder pelo número | Nunca | Sempre | A culpa recair em quem não decidiu |

## Onde ela multiplica o caos

### Em que situação a IA transforma um problema de dado em problema de decisão?

*Pergunta para você: Segundo a seção, em que situação a IA transforma um problema de dado em problema de decisão?*

A IA multiplica o caos exatamente onde a empresa já era fraca. Onde a definição não é certificada, ela inventa uma — com palavras convincentes. Onde a fonte não tem linhagem, ela preenche a lacuna com o plausível. Onde ninguém sabe o que o número mede, ela entrega três números bonitos, nenhum conferível, e a reunião escolhe o que combina com a intuição de quem manda.

Ela agrava um problema antigo, não cria um novo: o de time que nunca teve contrato de dados com quem produz. Sem o acordo escrito entre produtor e consumidor — colunas, formato, frequência, regra de qualidade e o que acontece quando falha — a máquina consulta o que encontra, e o que encontra é justamente o que ninguém assinou. A ausência de contrato, que já era problema, passa a ser multiplicada por mil consultas por dia.

O mecanismo tem nome: alucinação analítica — a resposta que parece número sólido e está errada. E o estrago não é o erro, é o erro verossímil. O absurdo gera discussão, e discussão salva; o plausível gera decisão, e decisão errada em cima de número bonito é o desperdício mais caro de uma área de dados. Não porque o modelo de linguagem mentiu — o LLM não mente, ele completa o padrão mais provável — mas porque ninguém conferiu o que ele completou.

Some a isso o efeito em escala. Antes, um analista produzia dez números por semana, todos revisáveis. Agora, uma área inteira produz mil, e a revisão não escalou junto. O gargalo mudou de lugar: antes era produzir, agora é conferir. E time que não enxerga a mudança de gargalo continua investindo no que já ficou fácil.

> Armadilha dos Bastidores — usar a IA para tapar buraco de governança. A máquina acelera o que já é confiável; o que não é confiável, ela apenas torna mais rápido de dar errado.

```figura
file: Livro03-cap09.jpeg
caption: Figura 9.1 — A IA como exoesqueleto sob governança vs. o caos acelerado
alt: Ilustração conceitual comparando a inteligência artificial atuando como exoesqueleto amplificando um analista com régua e conferência contra a IA multiplicando erros verossímeis sem governança.
explanation: A IA amplia a força de quem já tem esqueleto — varrendo bases, traduzindo formatos e redigindo protocolos —, mas sem régua certificada e conferência humana ela apenas acelera a produção de erros plausíveis.
question: Na última análise que você acelerou com IA, você conferiu a origem e rodou a amostra manual de três linhas antes de enviar?
```

## A régua do exoesqueleto

### Quais são os três testes que decidem se a IA está ajudando ou atrapalhando na sua operação?

*Pergunta para você: Segundo a seção, quais são os três testes que decidem se a IA está ajudando ou atrapalhando?*

O exoesqueleto é a metáfora certa: os agentes de IA ampliam a força de quem já tem esqueleto — não substituem o esqueleto. E o teste para saber se ela está ajudando tem três perguntas. A primeira: o resultado é conferível? Se você não consegue rastrear o número até a fonte, a máquina não está ajudando: está produzindo confiança falsa.

A segunda: a régua é nossa? Se a definição veio pronta da máquina e ninguém no negócio assinou, ela vai inventar a régua de cada área — e cada área inventará uma diferente. A terceira: quem responde por isso está na sala? Se a resposta é "a IA", ninguém responde, e o primeiro erro caro vai descobrir isso no pior momento.

Os três testes, juntos, desenham o uso saudável: a máquina varre, traduz e redige; a gente define, confere e assina. Invertida essa divisão, a empresa tem um exoesqueleto sem gente dentro — força sem direção, e a direção é sempre de gente.

Há um quarto teste que resume os outros três: quanto tempo levaria para refazer essa análise sem a máquina? Se a resposta é horas, ela está agregando valor real. Se a resposta é minutos, ela está apenas colocando uma camada de risco sobre um trabalho que já era simples — e risco sem ganho é apenas ruído com aparência de modernidade.

```fluxo: O uso que ajuda e o uso que multiplica o caos

## Ajuda (exoesqueleto)
Máquina varre a base e aponta o que importa
Gente define a régua e o recorte antes
Resultado conferível, com linhagem exposta
Protocolo redigido pela máquina, assinado pela área
Erro aparece na revisão, antes da reunião

## Atrapalha (caos acelerado)
Máquina inventa a métrica que ninguém definiu
Gente cola o resultado sem abrir a fonte
Número sem linhagem, com cara de oficial
Protocolo genérico aplicado a caso que não conhece
Erro verossímil chega na reunião como decisão
```

## O protocolo de conferência em três minutos

### Quais são os quatro passos da conferência de três minutos antes de um número virar decisão?

*Pergunta para você: Segundo a seção, quais são os quatro passos da conferência de três minutos?*

Toda produção assistida por IA precisa de um ritual de passagem, e ele cabe em três minutos. O primeiro passo é a origem: de onde veio o número, e essa fonte é a mesma de sempre? Número de fonte nova entra com ressalva, não com selo.

O segundo passo é a régua: a definição é a certificada, ou a que a máquina achou melhor? Se for a segunda, volte uma casa. O terceiro é a amostra manual: pegue três linhas do resultado e confira uma a uma, na fonte. Amostra de três é o teste de honestidade mais barato que existe — e pega a maioria dos erros plausíveis.

O quarto passo é a assinatura: quem responde por esse número se ele for questionado amanhã? Se a resposta não é um nome, o número não está pronto. Os quatro passos não são burocracia: são a diferença entre a área que acelera e a área que acelera o erro. E o tempo que eles tomam é sempre menor que o tempo de consertar o estrago.

Vale dizer o que esse protocolo não é: não é desconfiança da máquina. É desconfiança do processo — a mesma que se aplica a um relatório humano, a uma planilha de estagiário e a um dado de sistema. A régua é una porque o risco é o mesmo, e risco uno não aceita tratamento dois.

O caminho técnico para manter a régua una tem nome e padrão: MCP, o protocolo aberto que permite ao assistente consultar sistemas e dados governados com segurança, em vez de improvisar sobre tabela bruta. Quando a máquina consulta a fonte certa, ela deixa de inventar — e a conferência passa a ser sobre o recorte, não sobre a existência do número. Essa é a única forma de escalar a ajuda sem escalar o caos.

## Da Minha Trajetória

**O NÚMERO QUE A MÁQUINA ME DEU E QUE EU QUASE ASSINEI**

Em 2023, na Stanley Black & Decker, eu usava uma assistente para montar análises de canal e estava encantado com a velocidade. Numa manhã, pedi o consolidado de recuperação de clientes para uma reunião da tarde. A resposta veio em dois minutos, com tabela, variação e comentário. Levei para a reunião.

Na volta, meu guardião de dados — o analista que testava minhas entregas — perguntou de onde tinha saído o número. Abri a tela: a fonte era uma planilha que a própria assistente tinha montado a partir de um recorte antigo, sem a regra nova de território. O número estava errado em 12%, e errado para o lado que favorecia a minha tese. Se tivesse entrado na reunião, teria sido o número mais bonito e mais errado do ano.

Desde aquele dia, mantenho o ritual: origem, régua, amostra de três linhas e nome de quem assina. Leva três minutos. Já me salvou quatro vezes — e as quatro vezes o erro era plausível demais para eu pegar sozinho.

**Conexão com o capítulo:** a IA não tira o rigor do analista — ela cobra o rigor que a pressa fazia a gente pular.

## IA em Ação — como a máquina acelera esta etapa

- **Varredora de base:** aponte a tabela e a pergunta; ela devolve a lista de quebras, outliers e linhas que merecem olho humano. Você decide o que investigar.
- **Tradutora de régua:** cole duas definições da mesma métrica; ela devolve a diferença em linguagem das duas áreas, pronta para a reunião.
- **Sentinela de métrica inventada:** alimente uma análise nova e peça a lista de métricas que não existem na camada semântica. É auditoria de números antes da reunião, não depois do estrago.
- **Limite crítico:** conferência é ato de autoridade, não de prompt. A máquina propõe; quem assina o número é você — e essa assinatura não tem terceirização possível.

## Na prática — o que fazer na segunda-feira

**Checklist de ação:**

Pegue o último número que você apresentou e tente rastrear a origem em três cliques

Rode a amostra de três linhas na próxima análise assistida e veja quanto tempo ela leva

Liste as três métricas que a sua área mais usa e confira se a definição é certificada

Pergunte em voz alta, na próxima reunião: quem responde por este número?

Escreva o ritual de conferência em quatro linhas e cole ao lado da tela

## Como responderia?

*Pergunta para você: Em quais três tarefas a IA já é, de fato, melhor que o analista? (na seção "O que a máquina faz melhor que a gente")*

*Pergunta para você: Em que situação a IA transforma um problema de dado em problema de decisão? (na seção "Onde ela multiplica o caos")*

*Pergunta para você: Quais são os três testes que decidem se a IA está ajudando ou atrapalhando? (na seção "A régua do exoesqueleto")*

*Pergunta para você: Quais são os quatro passos da conferência de três minutos? (na seção "O protocolo de conferência em três minutos")*

## O que vamos ver no próximo capítulo?

O Capítulo 10 troca a régua do trabalho para a régua do tempo: como gerenciar demandas recorrentes e projetos estratégicos na mesma fila, negociar escopo sem criar atrito, e quais são os hábitos invisíveis dos analistas que se destacam — rigor na validação, visão de negócio, comunicação executiva e postura de dono. Guarde deste capítulo uma só coisa: a máquina amplia a força, não o juízo — e conferir continua sendo trabalho de gente, em três minutos, toda vez.

## Referências

[1] Joe Reis e Matt Housley. Fundamentals of Data Engineering. 2022. (Camada semântica e contratos de dados: o que impede a máquina de inventar a régua de cada área.)

[2] DAMA-DMBOK. Data Management Body of Knowledge. (Qualidade e linhagem: o teste de conferibilidade que separa o número assistido do número inventado.)

[3] Thomas H. Davenport. Competing on Analytics. 2007. (Cultura analítica: por que a velocidade da produção nunca foi o gargalo — a confiança sempre foi.)

[4] Alistair Croll e Benjamin Yoskovitz. Lean Analytics. 2013. (A única métrica que importa por fase: o antídoto para a máquina que responde tudo e decide nada.)

[5] Andy S. Grove. High Output Management. 1983. (Alavancagem: a máquina como amplificador de força de quem já tem esqueleto — nunca como substituto do esqueleto.)