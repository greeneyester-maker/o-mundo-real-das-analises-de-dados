# Capítulo 6 — Com Quem Fica o Dado?

**Centralizar tudo cria fila e gargalo; liberar tudo sem regra multiplica planilhas paralelas. A saída está em nomear quem responde por cada número.**

**OBJETIVO:** destrinchar o impasse entre BI centralizado e self-service sem regra, mostrar o que a abordagem de domínios (Data Mesh) resolve na prática — e o que ela não resolve — e separar com clareza três papéis essenciais: quem aprova a definição, quem cuida da qualidade e quem constrói a entrega.

---

## O gargalo central e o caos solto

### O que o time de BI centralizado promete e o que ele entrega quando a empresa cresce?

*Pergunta para você: Segundo a seção, o que o BI centralizado promete e o que acontece com ele quando a empresa cresce?*

Essa cena se repete em quase toda empresa que cresce rápido. O diretor comercial entra na sala do BI irritado porque uma simples abertura por região está parada há três semanas na fila. Na semana seguinte, cansado de esperar, o analista dele monta uma planilha por conta própria — e na reunião de resultado a diretoria descobre que existem dois faturamentos diferentes para o mesmo mês. O BI centralizado nasce com uma ótima intenção: um único time, um único modelo e um único número oficial. Isso funciona muito bem enquanto a empresa é pequena e cabe na fila. Quando vinte áreas começam a pedir quarenta recortes ao mesmo tempo, o gargalo estoura — não por falta de competência técnica, mas porque o funil tem limite humano.

Quando o cansaço da fila bate, a empresa costuma pular para o outro extremo: o self-service BI completamente solto. A promessa agora é velocidade total — ninguém mais espera ninguém. Cada área constrói suas próprias visões e, poucos meses depois, a empresa descobre que circulam trinta números diferentes para a mesma venda. Esse fenômeno tem nome conhecido nos bastidores: Shadow BI, o conjunto de planilhas e bases paralelas que as equipes mantêm por fora porque o relatório oficial demora demais ou não inspira confiança.

Olhando de perto, os dois extremos sofrem da mesma doença. No modelo centralizado demais, um único time tenta responder por tudo e não dá conta de escalar. No modelo solto demais, a responsabilidade se dilui em centenas de arquivos que não conversam entre si. Nos dois casos, falta alguém claramente nomeado no negócio para responder por cada indicador — e é essa lacuna, muito mais do que a ferramenta escolhida, que alimenta a confusão.

| Estágio | O que promete | O que entrega | Quem responde pelo número |
|---|---|---|---|
| BI centralizado | Um modelo, um número, uma fila | Gargalo e fila de meses | O time de BI, por tudo e por todos |
| Self-service solto | Velocidade para cada área | Trinta números da mesma venda | Ninguém |
| Domínios federados | Velocidade com definição comum | Dono por domínio, padrão comum | O dono do domínio, por área |

Essa comparação ajuda a encerrar um debate que consome meses em muitas empresas: o foco real nunca foi escolher entre centralizar ou descentralizar, mas garantir que exista uma pessoa responsável por cada número importante.

## O que a abordagem de domínios resolve — e o que não resolve

### O que a abordagem de domínios resolve, e qual problema ela deixa de fora?

*Pergunta para você: Segundo a seção, quais são os três avanços reais da abordagem de domínios e os três problemas que ela não resolve sozinha?*

A ideia por trás da abordagem de domínios (popularizada como Data Mesh) é direta: cada área passa a cuidar do seu próprio pedaço de informação e a entregá-lo como um produto confiável para o restante da empresa, seguindo um padrão comum. Quando bem aplicada, ela resolve três dores reais. Primeiro, destrava a **escala**: quem vive vendas no dia a dia ajuda a definir as regras de vendas sem ficar preso meses no funil central. Segundo, traz **responsabilidade**: cada domínio tem um dono claro que responde pela qualidade do que publica. Terceiro, facilita a **integração**: com regras padronizadas, os dados de áreas diferentes se encaixam sem exigir um analista remendando planilhas toda semana.

Tão importante quanto saber o que ela resolve é entender o que ela não conserta sozinha. Ela não substitui patrocínio da liderança — sem apoio real de cima, cada domínio vira só um silo antigo com nome moderno. Também não garante qualidade da noite para o dia: publicar uma tabela é rápido, mas validar e ganhar confiança leva tempo. E muito menos muda a cultura sozinha: uma diretoria acostumada a decidir no achismo continua decidindo no achismo, só que agora olhando para um painel mais bonito.

> Armadilha dos Bastidores — comprar arquitetura cara antes de nomear os donos. Domínio sem responsável declarado vira só planilha paralela com nome em inglês.

A ordem de implantação faz toda a diferença: primeiro defina os papéis, depois combine os padrões e só por último escolha a plataforma. Quem inverte essa sequência acaba pagando caro por uma estrutura sofisticada que continua entregando números sem dono.

## Os três papéis: quem aprova, quem zela e quem constrói

### Qual é a diferença entre quem aprova a definição, quem zela pela qualidade e quem constrói a entrega?

*Pergunta para você: Segundo a seção, qual é a responsabilidade de cada um dos três papéis — Dono do dado, Guardião do dado e Construtor?*

Grande parte do jogo de empurra que vimos nos capítulos anteriores nasce de misturar três funções que têm naturezas completamente diferentes.

O **Dono do dado** sempre mora na área de negócio. É quem usa o indicador no dia a dia, aprova a definição oficial, responde pela qualidade final e decide o que fazer diante de uma exceção. Esse papel não pertence ao BI nem à TI. O **Guardião do dado** cuida da rotina operacional daquela informação: testa as cargas, documenta mudanças, corrige desvios do dia a dia e aciona o dono sempre que uma regra precisa ser revista. Já o **Construtor** é o time de dados e engenharia: modela as tabelas, garante a publicação, mantém a linhagem de dados e transforma o combinado de negócio em entrega confiável.

Misturar esses papéis sempre dá ruim. Quando o time de BI assume o papel de aprovar regras de negócio, tende a escolher o que é mais fácil de programar. Quando o negócio tenta construir a arquitetura sozinho, tende a montar algo que apenas confirma o que já acreditava.

| Papel | De onde vem | O que responde | O que não faz |
|---|---|---|---|
| Dono do dado | Negócio que usa o número | Definição, qualidade e exceção | Construir, modelar ou publicar |
| Guardião do dado | Operação do domínio | Teste, documentação e correção | Aprovar definição ou decidir exceção |
| Construtor | Dados e engenharia | Modelo, entrega e linhagem | Assinar o que o número significa |

Quando essa divisão fica clara, o peso indevido sai das costas do analista. Se surgir dúvida na reunião, a discussão deixa de ser "por que o seu painel está errado?" e passa a ser "essa definição aprovada ainda reflete o negócio?" — uma conversa com dono, registro e encaminhamento claro.

```figura
file: Livro03-cap06.jpeg
caption: Figura 6.1 — Do gargalo central e do caos solto aos três papéis nomeados
alt: Ilustração conceitual contrastando o funil engasgado do BI centralizado e a dispersão do Shadow BI com o equilíbrio dos três papéis claros: Dono do Dado, Guardião do Dado e Construtor.
explanation: Nem gargalo central nem planilhas soltas sem regra: a governança que escala separa quem aprova a definição (Dono), quem zela pela qualidade (Guardião) e quem constrói e mantém a linhagem (Construtor).
question: Na sua empresa, quem assina a definição de uma métrica crítica hoje — o negócio que decide ou o time de BI que constrói?
```

## O teste do domínio: o que federar e o que manter no centro

### Quais são os três critérios que decidem o que deve ser federado e o que fica no centro?

*Pergunta para você: Segundo a seção, quais são os três critérios práticos para decidir o que fica no centro e o que vai para os domínios?*

Descentralizar tudo de uma vez só cria uma bagunça nova, com dezenas de áreas publicando visões conflitantes da mesma venda. Para acertar o equilíbrio, vale passar cada base por três critérios simples. O primeiro é a **frequência de mudança**: o que muda toda semana por ajuste da operação funciona melhor perto do domínio; o que muda uma vez por ano por regra corporativa deve ficar no centro. O segundo é a **criticidade**: números que vão para o conselho, fechamento contábil ou auditoria pedem controle central; acompanhamentos táticos do dia a dia ganham agilidade no domínio.

O terceiro critério é a **reutilização**: cadastros que a empresa inteira precisa ler igual — como cliente, produto e calendário fiscal — exigem uma definição única no centro, senão nenhuma área consegue cruzar informações depois. Juntando os três filtros, o desenho fica limpo: poucos ativos críticos sob controle central, vários ativos ágeis nos domínios e uma lista clara dizendo quem responde por cada um.

Fique atento também ao que costuma sobrar fora desse mapa: os dados "órfãos", que ninguém centralizou nem assumiu no domínio porque cada área achava que era responsabilidade da outra. Eles passam despercebidos na rotina normal, mas viram dor de cabeça garantida no primeiro fechamento em que quebram.

```fluxo: Antes e depois dos papéis nomeados

## Antes (sem dono)
Todas as áreas pedem ao mesmo funil central
Funil engasga — áreas montam base paralela
Trinta definições da mesma venda circulam
Ninguém assina; reunião discute qual número é o certo
Cobrança desce para quem entregou, não para quem definiu

## Depois (com dono)
Ativo crítico fica no centro, com auditoria
Domínio publica com definição e dono assinados
Guardião testa, corrige e devolve para o dono decidir
Construtor mantém a linhagem do número até a tela
Discussão muda de "qual número" para "qual definição"
```

## A governança que não engessa

### O que separa a governança que acelera da governança que engessa?

*Pergunta para você: Segundo a seção, quais são as três marcas da governança que trava a empresa em contraste com a governança que acelera?*

Muita gente ouve falar em governança de dados e já imagina formulários intermináveis e comitês lentos. Na verdade, governança é simplesmente o conjunto de regras, papéis e rotinas que garante que a informação certa chegue a quem precisa, na hora certa e com qualidade conhecida. O modelo que trava a operação tem sempre três defeitos: exigência sem dono claro, fila de aprovação sem prazo de resposta e regra inventada para evitar riscos imaginários em vez de facilitar decisões reais.

A governança que destrava o negócio faz exatamente o contrário. Toda regra tem um responsável nomeado que responde por ela e pode ajustá-la quando necessário. Todo pedido de validação tem prazo combinado, tratado como um acordo de serviço real. E cada controle nasce de um problema concreto que já aconteceu — porque burocracia criada para combater fantasmas faz o time procurar atalhos na primeira semana.

O teste prático de que a governança funciona está na linhagem de dados: diante de qualquer indicador na tela, você deveria conseguir rastrear em poucos cliques de onde ele veio e por quais cálculos passou. Se ninguém consegue fazer esse caminho rápido, o custo volta direto para o colo do analista — que acaba remendando planilhas de novo, agora no meio de uma arquitetura cheia de nomes bonitos.

## Da Minha Trajetória

**O DIA EM QUE EU ASSINEI A DEFINIÇÃO DE VENDA**

Em 2019, na Stanley Black & Decker, eu era o coordenador que segurava o funil central. Todo painel e todo recorte passavam por mim e por dois analistas, e a fila só crescia. Quando o time comercial montou uma base paralela para não esperar, meu primeiro impulso foi tentar barrar. Meu gerente fez a pergunta que virou a chave: "você prefere que eles esperem três semanas na fila ou prefere que eles publiquem usando a definição que você validou?".

Montamos um combinado simples: o comercial passaria a atualizar a visão de carteira usando a regra que validamos juntos, com um guardião do lado deles conferindo antes de publicar, enquanto meu time garantia a linhagem até o fechamento oficial. Em seis meses, a planilha paralela sumiu sozinha porque o número deles finalmente fechava com o do centro. Governança de verdade não é um muro em volta da fila — é o acordo que permite à empresa andar mais rápido sem perder o rumo.

**Conexão com o capítulo:** a resposta para "com quem fica o dado" nunca é um software; é o nome de quem assina a definição no negócio.

## IA em Ação — como a máquina acelera esta etapa

- **Mapa de ativos:** cole a lista de relatórios e planilhas da empresa para sugerir o que deve ficar no centro, o que vai para os domínios e o que está sem dono.
- **Minuta de papéis:** descreva uma área e seus dados principais para gerar o rascunho de responsabilidades de Dono, Guardião e Construtor.
- **Auditoria de regras:** submeta normas internas de governança para identificar exigências sem dono ou aprovações sem prazo definido.
- **Limite crítico:** a IA organiza o inventário, mas nomear quem responde por cada número é decisão política e de liderança.

## Na prática — o que fazer na segunda-feira

**Checklist de ação:**

Liste os cinco indicadores mais discutidos na empresa e anote quem realmente responde por cada um

Identifique uma base "órfã" que ninguém assumiu — quase sempre é ali que nascem as surpresas

Resuma em três linhas quem aprova, quem zela e quem constrói os dados da sua área

Revise uma regra de governança atual para checar se ela tem dono, prazo e motivo real

Escolha um número da tela principal e veja quantos cliques leva para chegar à origem dele

## Como responderia?

*Pergunta para você: O que o BI centralizado promete e o que acontece com ele quando a empresa cresce? (na seção "O gargalo central e o caos solto")*

*Pergunta para você: Quais são os três avanços reais da abordagem de domínios e os três problemas que ela não resolve sozinha? (na seção "O que a abordagem de domínios resolve — e o que não resolve")*

*Pergunta para você: Qual é a responsabilidade de cada um dos três papéis — Dono do dado, Guardião do dado e Construtor? (na seção "Os três papéis: quem aprova, quem zela e quem constrói")*

*Pergunta para você: Quais são os três critérios práticos para decidir o que fica no centro e o que vai para os domínios? (na seção "O teste do domínio: o que federar e o que manter no centro")*

## O que vamos ver no próximo capítulo?

No Capítulo 7, saímos da estrutura organizacional e entramos no dia a dia das relações entre áreas: o papel do BI como ponte e tradutor universal entre Vendas, Finanças, Supply Chain, Marketing e TI. Você vai ver por que comprar ferramentas caras não cria cultura orientada a dados, como agir quando a liderança decide no achismo com o painel aberto e como dar más notícias sem virar o alvo da sala.

## Referências

[1] Zhamak Dehghani. Data Mesh. 2022. (Domínios, dados como produto e plataforma self-service: a base do dilema entre o gargalo central e o caos solto.)

[2] DAMA-DMBOK. Data Management Body of Knowledge. (Papéis de Dono e Guardião do Dado, qualidade e linhagem: a fonte da separação dos três papéis.)

[3] Joe Reis e Matt Housley. Fundamentals of Data Engineering. 2022. (Ciclo de vida do dado e arquitetura sob demanda: o que precisa existir para federar sem virar cola.)

[4] Thomas H. Davenport. Competing on Analytics. 2007. (Estágios de maturidade analítica: por que arquitetura não substitui cultura nem liderança.)

[5] Gene Kim, Kevin Behr e George Spafford. The Phoenix Project. 2013. (Gargalo, handoff e fluxo: o retrato do funil central que engasga e do custo de cada passe de mão.)
