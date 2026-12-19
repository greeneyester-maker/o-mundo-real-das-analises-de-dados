# Capítulo 6 — Com Quem Fica o Dado?

**Centralização engasga no gargalo; descentralização solta multiplica o caos. A saída não é escolher um lado: é nomear quem responde por cada número.**

**OBJETIVO:** dissecar o dilema entre BI centralizado e self-service sem regra, mostrar o que a abordagem de domínios (Data Mesh) resolve de verdade — e o que ela não resolve — e separar, sem briga, os três papéis que faltavam: quem aprova a definição, quem zela pela qualidade e quem constrói a entrega.

---

## O gargalo central e o caos solto

### O que o time de BI centralizado promete e o que ele entrega quando a empresa cresce?

*Pergunta para você: Segundo a seção, o que o BI centralizado promete e o que ele entrega quando a empresa cresce?*

A conversa se repete em toda empresa que cresce. O diretor comercial bate na mesa do BI e pergunta por que uma simples quebra por região leva três semanas de fila; na semana seguinte, o analista dele sobe uma planilha própria, e a empresa descobre na reunião de resultado que existem dois números para o mesmo mês. O BI centralizado nasce com uma promessa justa: um time só, um modelo só, um número só. E cumpre bem essa promessa enquanto a empresa cabe na fila. A partir do momento em que vinte áreas pedem quarenta recortes diferentes, o gargalo aparece — e ele não é técnico, é de capacidade: tudo passa pelo mesmo funil, e o funil tem horário de gente.

Do outro lado, o self-service BI solto cumpre a promessa oposta: ninguém espera ninguém. Cada área monta a sua análise, e a empresa descobre, meses depois, que tem trinta números diferentes para a mesma venda. O sintoma desse estágio tem nome e endereço: Shadow BI — o conjunto de planilhas e bases paralelas que as áreas mantêm silenciosamente porque não confiam no relatório oficial.

O que pouca gente enxerga é que os dois extremos são o mesmo problema com sinal trocado. O centralizado concentra a confiança em um time que não escala; o solto distribui a confiança em quinhentas planilhas que não conversam. Em nenhum dos dois existe alguém nomeado para responder pelo número — e é exatamente essa ausência, não a ferramenta, que produz a guerra.

| Estágio | O que promete | O que entrega | Quem responde pelo número |
|---|---|---|---|
| BI centralizado | Um modelo, um número, uma fila | Gargalo e fila de meses | O time de BI, por tudo e por todos |
| Self-service solto | Velocidade para cada área | Trinta números da mesma venda | Ninguém |
| Domínios federados | Velocidade com definição comum | Dono por domínio, padrão comum | O dono do domínio, por área |

A tabela ajuda a enterrar uma discussão estéril: a escolha nunca é entre centralizar e federar. É entre ter alguém respondendo pelo número ou continuar discutindo qual dos vários é o certo.

## O que a abordagem de domínios resolve — e o que não resolve

### O que a abordagem de domínios resolve, e qual problema ela deixa de fora?

*Pergunta para você: Segundo a seção, o que a abordagem de domínios resolve e o que ela deixa de fora?*

A abordagem de domínios trata cada área como dona do seu pedaço de dado, servindo esse dado como produto para o resto da empresa, conectados por um padrão comum. Resolve três coisas de verdade. A primeira é a escala: quem conhece a venda define a venda, sem esperar o funil. A segunda é a responsabilidade: cada domínio tem um dono que responde pela qualidade do que publica. A terceira é a interoperabilidade: o padrão comum permite que os domínios se encaixem sem que ninguém vire cola humana entre eles.

O que ela não resolve é mais importante de saber. Não resolve a falta de liderança: domínio sem patrocínio da diretoria vira silo com nome bonito. Não resolve a qualidade por decreto: publicar não é certificar, e o primeiro mês de qualquer domínio é uma fila de número questionado. E não resolve a cultura: time que decide no achismo continua decidindo no achismo, agora com dashboard novo.

> Armadilha dos Bastidores — comprar a arquitetura antes de nomear os donos. Domínio sem dono nomeado é apenas uma nova forma de planilha paralela, com reunião semanal e nome em inglês.

A lição prática é de sequência: primeiro os papéis, depois o padrão, por último a plataforma. Empresa que inverte essa ordem ganha uma arquitetura bonita alimentando números de ninguém — e o desperdício mais caro de todos, que é o de governar o caos com elegância.

## Os três papéis: quem aprova, quem zela e quem constrói

### Qual é a diferença entre quem aprova a definição, quem zela pela qualidade e quem constrói a entrega?

*Pergunta para você: Segundo a seção, qual é a diferença entre os três papéis do dado e o que cada um responde?*

A confusão de papéis é a raiz de boa parte do "jogo de empurra" dos capítulos anteriores. O dono do dado é a pessoa do negócio: aprova a definição, responde pela qualidade e decide a exceção. Não é o BI, não é a TI — é quem usa o número no dia a dia e assina o que ele significa. O guardião do dado zela pela qualidade no operacional: testa, documenta, corrige e devolve o dado quebrado para o dono decidir.

O construtor é o time de dados e engenharia: modela, publica, mantém a linhagem e garante que o acordo escrito vire entrega. São três naturezas diferentes de trabalho, e confundi-las tem consequência medível: quando o BI aprova definição, ele aprova o que é fácil de construir; quando o negócio constrói, ele constrói o que já acreditava.

| Papel | De onde vem | O que responde | O que não faz |
|---|---|---|---|
| Dono do dado | Negócio que usa o número | Definição, qualidade e exceção | Construir, modelar ou publicar |
| Guardião do dado | Operação do domínio | Teste, documentação e correção | Aprovar definição ou decidir exceção |
| Construtor | Dados e engenharia | Modelo, entrega e linhagem | Assinar o que o número significa |

A beleza da separação é que ela tira o analista do meio de uma cobrança que não é dele. Quando a definição está assinada e a entrega tem linhagem, a pergunta da reunião deixa de ser "esse número está certo?" e passa a ser "aprovamos a definição ou não?" — e aí a resposta tem dono, prazo e ata.

```figura
file: Livro03-cap06.jpeg
caption: Figura 6.1 — Do gargalo central e do caos solto aos três papéis nomeados
alt: Ilustração conceitual contrastando o funil engasgado do BI centralizado e a dispersão do Shadow BI com o equilíbrio dos três papéis claros: Dono do Dado, Guardião do Dado e Construtor.
explanation: Nem gargalo central nem planilhas soltas sem regra: a governança que escala separa quem aprova a definição (Dono), quem zela pela qualidade (Guardião) e quem constrói e mantém a linhagem (Construtor).
question: Na sua empresa, quem assina a definição de uma métrica crítica hoje — o negócio que decide ou o time de BI que constrói?
```

## O teste do domínio: o que federar e o que manter no centro

### Quais são os três critérios que decidem o que deve ser federado e o que fica no centro?

*Pergunta para você: Segundo a seção, quais são os três critérios que decidem o que federar e o que manter no centro?*

Federar tudo é receita de nova bagunça: trinta domínios publicando trinta definições da mesma venda. O teste tem três critérios. O primeiro é a cadência de mudança: o que muda toda semana, por decisão da área, pertence ao domínio; o que muda uma vez por ano, por política corporativa, pertence ao centro. O segundo é a criticalidade: o que alimenta decisão de conselho e fechamento de resultado pede centro, com auditoria; o que alimenta a operação do dia pede domínio, com velocidade.

O terceiro é a reutilização: o que todas as áreas leem igual — cliente, produto, período — precisa de uma definição única e soberana, ou a empresa volta a ter trinta números. Os três critérios, juntos, desenham um mapa simples: poucos ativos no centro, muitos ativos nos domínios, e uma lista escrita de quem é dono de cada um.

O que sobra fora do mapa é o que mais atrapalha: o ativo que ninguém federou e ninguém centralizou, porque todo mundo achou que era de outro. Esses órfãos de responsabilidade são a versão silenciosa do gargalo — não travam a fila, apenas garantem que ninguém consiga consertar o problema quando ele aparecer.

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

*Pergunta para você: Segundo a seção, o que separa a governança que acelera da governança que engessa?*

Governança de dados é o conjunto de regras, papéis e rotinas que garante que o dado certo chega à pessoa certa, na hora certa, com qualidade conhecida. Não é burocracia: é o que impede que cada reunião reinvente o número. A versão que engessa tem três marcas — exigência sem dono, aprovação sem prazo e regra criada para evitar erro em vez de permitir decisão.

A versão que acelera tem três marcas opostas. Toda regra tem um dono nomeado, que responde por ela e pode mudá-la. Toda exigência tem um prazo de resposta, medido como qualquer outro serviço. E toda regra nasce de um problema real ocorrido, não de um risco imaginado — regra sem histórico de incidente é controle de fantasma, e o time aprende a driblá-la em uma semana.

O teste final é a linhagem de dados: qualquer número da tela, em poucos cliques, precisa responder de onde veio e quais transformações ele sofreu. Sistema que não sustenta esse teste empurra o custo de volta para o analista, que volta a ser cola humana — agora com uma arquitetura inteira para justificar a cola.

## Da Minha Trajetória

**O DIA EM QUE EU ASSINEI A DEFINIÇÃO DE VENDA**

Em 2019, na Stanley Black & Decker, eu era o coordenador que segurava o funil. Todo painel, todo recorte, toda área passava por mim e por dois analistas — e a fila só crescia. Quando o time comercial criou a própria base paralela para não esperar, meu primeiro instinto foi proibir. Meu gerente fez a pergunta que mudou o jogo: "você quer que eles esperem três semanas, ou quer que a definição seja sua?".

Montamos então o acordo: o comercial publicaria o movimento de carteira com a definição que eu assinava, e eu manteria a linhagem até o número do centro. O guardião do lado deles testava antes de publicar. Em seis meses, a base paralela tinha sido absorvida — não por obrigação, mas porque o número deles passou a responder igual ao do centro.

A lição que carrego: governança não é muro ao redor do funil — é a assinatura que permite ao outro publicar sem esperar por mim. Quem segura a caneta da definição escolhe se é gargalo ou é ponte.

**Conexão com o capítulo:** com quem fica o dado não se decide por arquitetura — decide-se por nome, e o nome é sempre pessoa do negócio.

## IA em Ação — como a máquina acelera esta etapa

- **Inventariadora de ativos:** cole a lista de relatórios e planilhas que circulam; ela devolve o mapa de ativos com candidatos a centro, candidatos a domínio e os órfãos de responsabilidade.
- **Redatora de papel:** descreva a área e o dado; ela devolve a minuta do que o dono aprova, o que o guardião testa e o que o construtor entrega. Você só ajusta os nomes.
- **Testadora de regra:** submeta uma regra de governança; ela aponta onde há exigência sem dono, aprovação sem prazo e regra sem incidente que a justifique.
- **Limite crítico:** nomear dono é ato de autoridade, não de texto. A máquina organiza o mapa; quem assina é quem responde pelo número no negócio.

## Na prática — o que fazer na segunda-feira

**Checklist de ação:**

Liste os cinco ativos de dado mais discutidos na sua empresa e marque quem responde por cada um

Identifique o ativo que ninguém federou e ninguém centralizou — provavelmente é o que mais quebra

Escreva em três linhas a diferença entre quem aprova, quem zela e quem constrói na sua área

Escolha uma regra de governança e verifique se ela tem dono, prazo e incidente que a justifique

Pegue um número qualquer da tela e tente chegar na origem em três cliques — se não conseguir, temos trabalho

## Como responderia?

*Pergunta para você: O que o BI centralizado promete e o que ele entrega quando a empresa cresce? (na seção "O gargalo central e o caos solto")*

*Pergunta para você: O que a abordagem de domínios resolve e o que ela deixa de fora? (na seção "O que a abordagem de domínios resolve — e o que não resolve")*

*Pergunta para você: Qual é a diferença entre os três papéis do dado e o que cada um responde? (na seção "Os três papéis: quem aprova, quem zela e quem constrói")*

*Pergunta para você: Quais são os três critérios que decidem o que federar e o que manter no centro? (na seção "O teste do domínio: o que federar e o que manter no centro")*

## O que vamos ver no próximo capítulo?

O Capítulo 7 sai do organograma e vai para a tradução. Quando o BI é a ponte entre Vendas, Finanças, Supply Chain, Marketing e TI, o que está em jogo não é ferramenta: é sobrevivência cultural. Você vai ver por que comprar a ferramenta mais cara não cria cultura orientada a dados, o que fazer quando a liderança decide no achismo com o painel aberto, e como dar más notícias sem virar o próximo bode da reunião. Guarde deste capítulo uma só coisa: a pergunta "com quem fica o dado?" só tem resposta quando a resposta é um nome — e nome é gente, não arquitetura.

## Referências

[1] Zhamak Dehghani. Data Mesh. 2022. (Domínios, dados como produto e plataforma self-service: a base do dilema entre o gargalo central e o caos solto.)

[2] DAMA-DMBOK. Data Management Body of Knowledge. (Papéis de Dono e Guardião do Dado, qualidade e linhagem: a fonte da separação dos três papéis.)

[3] Joe Reis e Matt Housley. Fundamentals of Data Engineering. 2022. (Ciclo de vida do dado e arquitetura sob demanda: o que precisa existir para federar sem virar cola.)

[4] Thomas H. Davenport. Competing on Analytics. 2007. (Estágios de maturidade analítica: por que arquitetura não substitui cultura nem liderança.)

[5] Gene Kim, Kevin Behr e George Spafford. The Phoenix Project. 2013. (Gargalo, handoff e fluxo: o retrato do funil central que engasga e do custo de cada passe de mão.)