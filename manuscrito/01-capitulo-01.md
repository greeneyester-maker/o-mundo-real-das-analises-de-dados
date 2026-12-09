# Capítulo 1 — O Fluxo Real da Decisão e a Política dos Dados

**O organograma diz quem manda. O mapa real diz quem decide — e ele raramente é o mesmo.**

**OBJETIVO:** aprender a ler os dois mapas de qualquer empresa — o formal e o real —; entender como as decisões sobre dados são realmente tomadas (e por quem); e desenhar o "fluxograma da culpa" da sua própria área, o primeiro passo para trocar culpa por processo.

---

## Os dois mapas: o organograma e o mapa real

### O organograma diz quem manda. O mapa real diz quem decide. Por que os dois quase nunca coincidem?

*Pergunta para você: Na sua empresa, a última decisão importante sobre dados foi tomada por quem estava no topo do organograma?*

Todo mundo já viu o organograma: caixinhas arrumadas, linhas retas, uma pirâmide limpa que sobe do analista até o presidente. Ele é honesto sobre reporte e dishonest sobre poder. Foi desenhado para o RH, para o relatório anual e para o crachá de visita — não para explicar por que uma demanda morreu numa quinta-feira sem que ninguém a negasse formalmente. Conhecê-lo é necessário; confiar nele é ingênuo.

O mapa real tem outras linhas. Ele liga quem segura o orçamento, quem a diretoria consulta antes da reunião, quem sobreviveu à última reestruturação e quem tem o celular do presidente. Nesse mapa, a gerente de projetos pode ter mais peso que o diretor, e o analista que ninguém conhece pode ser a única fonte de verdade de uma métrica — o que, curiosamente, lhe dá uma influência que o organograma nunca registrou. A resposta curta para a pergunta que abre esta seção: quase nunca.

A confusão entre os dois mapas é onde nasce a maior parte do sofrimento desnecessário. O profissional entrega o número para o chefe direto, confia na cadeia de comando e descobre, dias depois, que a decisão já tinha sido tomada por outra pessoa, com outro número, em outra reunião. Não foi traição: foi cartografia. Ele leu o mapa errado — e mapas errados não levam a lugar nenhum, apenas a culpas.

| Pergunta | O organograma responde | O mapa real responde |
|---|---|---|
| Quem decide o escopo da análise? | O VP que pediu | Quem controla a agenda e a paciência do VP |
| Quem define o prazo? | O diretor | Quem pode encurtar o prazo sem consultar ninguém |
| Quem valida o número? | O gerente da área | Quem o presidente ouve no corredor antes da reunião |
| Quem responde pelo erro? | O analista que entregou | O mensageiro — sempre o mensageiro |
| Quem sobrevive à reestruturação? | Todos, no papel | Quem tem acesso direto a quem decide |

> Regra de Ouro — antes de entregar qualquer número, pergunte: quem vai usá-lo, com quem essa pessoa fala antes de usá-lo, e o que acontece comigo se o número estiver errado. Três respostas e um parágrafo de conversa valem mais que uma query perfeita entregada à pessoa errada.

E um aviso aos puros: ler o mapa real não é fazer política. É cartografia. O analista que se recusa a entender o poder da empresa não está sendo ético — está sendo inútil, porque vai continuar entregando o número certo para a cadeia errada, na hora errada, e vai ver o resultado ruim cair no seu colo. A neutralidade política não existe em empresa nenhuma; o que existe é a escolha entre entender o terreno e ser atropelado por ele.

## Como a decisão realmente acontece

### Se a decisão não nasce na sala de reunião, onde ela nasce?

*Pergunta para você: Onde, concretamente, nasceu a última decisão de dados que você viu ser tomada — na reunião ou antes dela?*

A decisão nasce antes. Nasce no corredor entre uma reunião e outra, na conversa de cinco minutos antes do diretor entrar na sala, no e-mail das 23h que só duas pessoas leram, no alinhamento por mensagem que o grupo inteiro finge não existir. A reunião oficial é o batismo: ela celebra uma decisão que já foi tomada em outro lugar. Quem não entende isso chega à reunião preparado para convencer — e chega tarde.

A cadeia de comando, quando respeitada, é o que faz a informação sobreviver à travessia. A demanda desce com o contexto: o VP sabe o que está em jogo, o diretor sabe o que o VP quis dizer, o gerente sabe o que o diretor entendeu e o analista sabe o que o gerente pediu. São quatro leituras da mesma frase — e cada leitura perde uma camada. Quando a cadeia é furada, a demanda chega ao analista sem o contexto que a justifica, e ele devolve um númerotecnicamente correto e politicamente inútil.

Há um sintoma que denuncia a cadeia quebrada antes de qualquer falha de número: a duplicidade de pedido. Dois gestores cobram o mesmo entregável, com recortes diferentes e prazos diferentes, e ninguém sabe que o outro também pediu. O analista, pressionado pelos dois, entrega duas versões do mesmo número — e a reunião em que os dois números aparecem juntos é a constrangedora comemoração da desorganização. Preparar-se para isso é simples: perguntar, sempre, quem mais está esperando o mesmo número.

```diagrama: A cadeia formal e a cadeia real da decisão

  ORGANOGRAMA FORMAL                 MAPA REAL DE DECISÃO
  +---------------------+           +------------------------+
  | VP pede o número    |           | quem SEGURA o          |
  |        |            |           |   orçamento da área    |
  | Diretor traduz      |           | quem a diretoria       |
  |        |            |           |   consulta ANTES       |
  | Gerente filtra      |           | quem sobreviveu à      |
  |        |            |           |   última reestruturação|
  | Analista entrega    |           | quem decide no         |
  +---------------------+           |   corredor             |
          |                        +------------------------+
          v                                  |
  número nasce com 4 leituras                v
  e 0 contexto oficial          A DECISÃO NASCE AQUI —
                                 a reunião só assina
```

O mapa real também explica o fenômeno mais frustrante da profissão: a demanda que morre sem ser negada. Ninguém disse não. O gerente não respondeu, o diretor não priorizou, o VP esqueceu — e o analista fica meses cobrando uma aprovação que nunca existiu. A demanda não morreu por incapacidade: morreu porque o mapa real mostrou, para quem decide, que ela não valia o custo político de ser priorizada. Ler esse sinal cedo economiza o recurso mais escasso do analista: a credibilidade gasta em trabalho que ninguém queria.

## O mapa de influência: acesso, sobrevivência e alianças

### Como se lê, na prática, o mapa de influência de uma empresa?

*Pergunta para você: Quem, na sua empresa, consegue fazer uma demanda atravessar três áreas em uma tarde?*

Existem três pistas confiáveis para ler o mapa real, e nenhuma delas está no organograma. A primeira é o orçamento: quem aprova gasto sem comitê tem poder de decisão, não importa o cargo. A segunda é a informação: quem recebe o relatório antes de todos, ou sabe do resultado antes da publicação, está mais perto do centro. A terceira é a crise: numa reestruturação, quem manteve a equipe e o assento revela onde a empresa realmente apostou — o organograma mentirá, a crise não.

Os setores desenham esses mapas de formas previsíveis, e conhecê-las encurta a sua leitura. Na indústria de bens de consumo, o poder costuma morar em quem controla o custo do produto e a relação com o varejo — a fábrica dita o ritmo, e o comercial aprende a negociar com ela. No varejo, ele mora em quem decide o sortimento: a categoria que some da prateleira por decisão de comprador não volta por campanha nenhuma. No banco, mora em risco e compliance: nenhum projeto de dados sobrevive a um parecer contrário, por mais brilhante que seja. Na logística, mora em quem acumula a operação e o transporte no mesmo guarda-chuva. No SaaS, mora em quem fecha a meta do trimestre — e a prova é que toda métrica do produto, de repente, ganha um recorte por receita.

> Armadilha dos Bastidores — tratar influência como hierarquia. O estagiário que monta a planilha do presidente tem mais poder de agenda que o gerente que assina o pedido. Identifique, no seu mapa, quem é essa pessoa — e trate bem.

A leitura errada do mapa cobra um preço alto e silencioso. O analista que ignora o centro de poder entrega o relatório mais completo do mês para quem não decide nada, e recebe como retorno o silêncio. O analista que lê o mapa entrega o mesmo relatório, com uma página a menos, para a pessoa certa, na véspera da reunião em que a decisão vai ser tomada — e colhe o crédito por uma análise que nem era a melhor. Competência técnica abre a porta; leitura de mapa faz você entrar pela sala certa.

E há um dever que vem com a leitura: nunca usar o mapa para culpar o mensageiro de baixo. Quem entendeu o poder sabe que a culpa nunca foi do analista — foi de quem desenhou o fluxo. Essa lucidez é o que separa o profissional que sobrevive dos bastidores do que se alimenta deles.

## O fluxograma da culpa

### Quando o número sai errado, por que a culpa nunca sobe nem desce — ela sempre para no mensageiro?

*Pergunta para você: Na última vez que um número errado apareceu numa reunião, quem foi cobrado — quem criou a condição do erro ou quem o entregou?*

Desenhe o fluxo. A reunião começa, o número está errado, e a culpa viaja por um caminho previsível: se falta prazo, a culpa é do analista; se falta ferramenta, a culpa é do analista, que cobra a TI; se a ferramenta é nova e o resultado é absurdo, a culpa é da própria ferramenta — e, modernamente, da inteligência artificial que a alimenta; se o dado de entrada veio torto, a culpa é da área de negócio, que só descobre que era dona do dado quando ele quebra. Em nenhum desses caminhos a culpa pousa onde deveria: no processo que permitiu que um número sem dono chegasse a uma reunião com poder de decisão.

Esse fluxo tem um nome clássico em toda organização: o mensageiro é o bode expiatório. Ele é a única pessoa visível no momento do erro — o gestor que criou a urgência artificial saiu da sala, a área que não mandou o dado já foi para a próxima reunião, e o analista ainda está ali, com o número na tela. A empresa não é cruel por estrutura: ela é econômica. Culpar o mensageiro resolve o minuto, encerra a reunião e protege todo mundo que realmente decidiu. Só não resolve nada para a próxima vez.

O silo é o combustível desse fluxo. Cada área defende o seu número como se defendesse um filho — e, na prática, defende mesmo: o número da área é a prova do trabalho da área. Quando duas áreas trazem dois números para a mesma reunião, ninguém está mentindo: cada uma está certa dentro da sua própria régua. O problema é que a reunião transforma divergência de régua em julgamento de caráter, e a pessoa que está no meio — o analista — paga pela régua que ela não escolheu.

```diagrama: O fluxograma da culpa — para onde ela vai quando o número sai errado

  número errado na reunião
        |
        +--> "faltou prazo" .............. culpa do ANALISTA
        +--> "faltou ferramenta" ......... culpa do ANALISTA + TI
        +--> "a IA errou" ................ culpa da FERRAMENTA
        +--> "o negócio mandou torto" .... culpa da ÁREA (some na próxima reunião)
        +--> "ninguém foi avisado" ....... culpa de TODOS = culpa de NINGUÉM
        |
        v
  onde a culpa NUNCA pousa:
  no processo que deixou um número sem dono
  chegar a uma reunião com poder de decisão
```

A saída não é inocência coletiva — é desenho. O antídoto para o fluxograma da culpa é fazer a culpa pousar em algo que possa ser consertado: uma definição sem dono, um prazo sem negociação, um dado sem selo de confiabilidade. Quando o erro volta a ser tratado como falha de processo, o mensageiro para de ser réu e volta a ser o profissional que entrega a má notícia mais cedo — que é o único jeito de a má notícia chegar a tempo de ser útil.

> Regra de Ouro — se você é o mensageiro, proteja-se por escrito: número com selo, prazo combinado, exigência declarada no canal oficial. Se você é o gestor, proteja o mensageiro: a culpa que sobe para você não precisa descer para ele.

## O que fazer na segunda-feira

### Como desenhar os dois mapas da sua área sem parecer que está fazendo política?

*Pergunta para você: O que você mudaria na sua entrega de amanhã se soubesse, com certeza, quem decide o quê antes da reunião começar?*

Desenhar os mapas leva uma tarde e não precisa de permissão de ninguém. Comece pelo organograma oficial — esse você já tem. Depois, numa folha ao lado, liste quem decide de fato: quem aprova prazo, quem aprova escopo, quem valida número, quem fala com quem manda. Quando os dois mapas divergirem, marque os pontos de divergência: são exatamente as falhas por onde as demandas morrem e as culpas nascem.

O protocolo tem cinco passos e cabe numa semana. Primeiro, mapeie as três últimas decisões de dados da sua área e descubra, em cada uma, onde a decisão realmente nasceu. Segundo, identifique quem é consultado antes de cada decisão — essa pessoa é o seu verdadeiro cliente. Terceiro, liste os pontos em que a cadeia de comando foi furada no último mês e calcule o custo: retrabalho, número duplicado, reunião perdida. Quarto, desenhe o fluxograma da culpa da sua área e marque onde a culpa pousa hoje. Quinto, escolha um ponto do fluxo e proponha uma mudança pequena — uma definição com dono, um prazo negociado, um selo no relatório.

E lembre-se do que está em jogo. Uma empresa orientada a dados não é a que tem mais relatório: é a que decide com o número que combinaram antes. O teatro de métricas é o oposto — dezenas de indicadores, nenhum acordo, e a decisão sempre no escuro. A diferença entre os dois não é tecnologia: é o mapa que a liderança lê. E você, que agora leu o seu, já é a pessoa mais perigosa da sala — no bom sentido.

## Da Minha Trajetória

**A DECISÃO NASCEU NO CORREDOR**

Em 2018, na Stanley Black & Decker, eu preparava havia dias um relatório de resultado para a reunião mensal da diretoria. Cheguei à sala com o número consolidado, a linhagem documentada e três páginas de comentário. O VP agradeceu, olhou o relatório por trinta segundos e perguntou: "E o que o Carlos acha disso?" O Carlos era o gerente de uma região — não estava na mesa, não era o dono formal do relatório e tinha, sim, a opinião que já havia sido combinada na véspera, num corredor.

A reunião inteira girou em torno de confirmar o que já estava decidido antes de eu imprimir a primeira página. Aprendi, naquela hora, que meu trabalho não era entrar na sala com a melhor análise: era descobrir, antes, quem precisava estar de acordo para que a minha análise fosse usada. Mudei minha rotina a partir daquele dia: antes de fechar qualquer número, eu batia na porta do Carlos — quem quer que fosse o Carlos daquela reunião. O relatório não mudou de qualidade; mudou de destino.

**Conexão com o capítulo:** a análise não vence por perfeição — vence por timing e endereço. Ler o mapa real é o que faz o seu trabalho chegar ao lugar onde a decisão acontece.

## IA em Ação — como a máquina acelera esta etapa

- **Rascunho do mapa:** peça ao modelo organizar, a partir dos nomes e cargos da sua empresa, quem aprova o quê, quem consulta quem e onde a cadeia costuma furar. Ele devolve o esqueleto em minutos; você completa com o que só quem vive lá sabe.
- **Simulação de objeções:** alimente o modelo com o número que você vai apresentar e peça as dez perguntas que cada gestor faria — inclusive as políticas. É um ensaio de reunião sem plateia.
- **Detector de duplicidade:** peça ao modelo comparar três pedidos recentes e apontar onde dois gestores cobraram o mesmo entregável com recortes diferentes. Ele acha em segundos o que você levaria uma tarde para notar.
- **Limite crítico:** a máquina não sabe quem tem poder na sua empresa — ela alucina hierarquia com a mesma confiança com que alucina métrica. O mapa real se lê com gente, não com prompt.

## Na prática — desenhando os mapas da sua área

**Checklist de ação:**

Liste as três últimas decisões de dados da sua área e marque, em cada uma, onde a decisão realmente nasceu

Identifique a pessoa consultada antes de cada decisão importante — esse é o seu cliente verdadeiro

Conte quantas vezes a cadeia de comando foi furada no último mês e estime o custo em horas de retrabalho

Desenhe o fluxograma da culpa da sua área e marque onde a culpa pousa hoje

Escolha um ponto do fluxo e proponha uma mudança pequena: uma definição com dono, um prazo negociado ou um selo no relatório

## Como responderia?

*Pergunta para você: Qual é a diferença entre o organograma e o mapa real, e que pergunta cada um responde? (na seção "Os dois mapas: o organograma e o mapa real")*

*Pergunta para você: Onde nasce a decisão de dados — e o que isso muda na sua preparação? (na seção "Como a decisão realmente acontece")*

*Pergunta para você: Para onde vai a culpa quando o número sai errado, e onde ela deveria pousar? (na seção "O fluxograma da culpa")*

## O que vamos ver no próximo capítulo?

O Capítulo 2 desce um degrau no mesmo mapa: o que acontece quando a cadeia de comando é furada — o telefone sem fio que distorce a exigência, o diretor que cobra o analista direto, e o pingue-pongue entre BI, negócio e TI que termina no "jogo de empurra". Você vai ver o Caso 1 dissecado em quatro atos e receber as três ferramentas que quebram o ciclo: a Matriz RACI, o Briefing de 3 Perguntas e a Comunicação Blindada. Guarde deste capítulo só uma coisa: todo protocolo nasce de um mapa — e mapa a gente desenha antes de andar.

## Referências

[1] Andy S. Grove. High Output Management. 1983. (O gestor como criador de alavancagem: delegação com output definido, reuniões como instrumento e o vício do microgerenciamento — conceitos adaptados neste capítulo e no Capítulo 5.)

[2] Thomas H. Davenport. Competing on Analytics. 2007. (A empresa orientada a dados como cultura de decisão, não como acúmulo de relatórios — base da distinção entre mapa real e teatro de métricas.)

[3] Gene Kim, Kevin Behr e George Spafford. The Phoenix Project. 2013. (Fluxo, gargalo e handoff entre áreas: a origem da ideia de cadeia de comando como caminho por onde a informação sobrevive ou morre.)

[4] Matthew Skelton e Manuel Pais. Team Topologies. 2019. (Fronteiras de time, sobrecarga cognitiva e o custo das interrupções — fundamento do protocolo de blindagem do Capítulo 5.)

[5] Zhamak Dehghani. Data Mesh. 2022. (Domínios de dados por área de negócio: a razão pela qual cada área defende "o seu número" — e a solução estrutural do Capítulo 6.)