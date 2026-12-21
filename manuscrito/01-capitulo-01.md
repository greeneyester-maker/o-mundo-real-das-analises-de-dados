# Capítulo 1 — O Fluxo Real da Decisão e a Política dos Dados

**O organograma mostra quem reporta para quem. Mas quem realmente decide na empresa raramente está só nas caixinhas do papel.**

**OBJETIVO:** aprender a enxergar os dois mapas de qualquer empresa — o formal e o real —, entender onde as decisões sobre dados realmente acontecem e desenhar o "fluxograma da culpa" da sua área para começar a trocar culpa por processo.

---

## Os dois mapas: o organograma e o mapa real

### O organograma diz quem manda. O mapa real diz quem decide. Por que os dois quase nunca coincidem?

*Pergunta para você: Segundo a seção, quais são as cinco perguntas em que o organograma e o mapa real dão respostas diferentes?*

Todo mundo conhece o organograma oficial. Caixinhas bem alinhadas, linhas retas, uma pirâmide limpa que sobe do analista até a presidência. Ele cumpre bem o papel de dizer quem aprova férias, quem assina a folha e a quem você responde formalmente. Só que ele falha feio na hora de explicar por que uma análise que você passou a semana inteira montando foi engavetada numa quinta-feira sem que ninguém dissesse um único "não". Conhecer o organograma é básico; achar que a empresa funciona só por ele é ingenuidade que custa caro.

O mapa real corre por outras linhas. Ele conecta quem segura o orçamento, quem a diretoria chama para conversar antes da reunião oficial, quem sobreviveu às últimas reestruturações e quem tem acesso direto à presidência. Nesse mapa paralelo, uma gerente de projetos bem conectada pode ter muito mais peso numa decisão do que um diretor de área. E um analista que quase ninguém conhece fora do departamento pode concentrar a única base confiável de uma métrica crítica — ganhando uma influência silenciosa que nunca apareceu em nenhum desenho do RH. Por isso os dois mapas quase nunca coincidem.

Boa parte do desgaste no começo e no meio da carreira nasce exatamente de confundir um mapa com o outro. Você recebe um pedido, entrega um trabalho caprichado para o seu chefe direto, confia que a cadeia de comando vai levar aquilo adiante e descobre, dias depois, que a decisão já foi tomada por outra pessoa, usando outro número, em uma conversa para a qual você nem foi chamado. Quase nunca isso acontece por má-fé. Acontece porque você leu o mapa errado — e quem se guia pelo mapa errado gasta energia para chegar no lugar onde a decisão já acabou.

| Pergunta | O organograma responde | O mapa real responde |
|---|---|---|
| Quem decide o escopo da análise? | O VP que pediu | Quem controla a agenda e a atenção do VP |
| Quem define o prazo? | O diretor | Quem consegue encurtar o prazo sem consultar ninguém |
| Quem valida o número? | O gerente da área | Quem o presidente escuta no corredor antes da reunião |
| Quem responde pelo erro? | O analista que entregou | O mensageiro — quase sempre o mensageiro |
| Quem sobrevive à reestruturação? | Todos, no papel | Quem tem acesso direto a quem decide |

> Regra de Ouro — antes de abrir o banco de dados, descubra quem vai usar o número, com quem essa pessoa conversa antes da reunião e o que sobra para você se o dado sair errado.

Vale tirar um peso da cabeça de quem torce o nariz para esse assunto: ler o mapa real não tem nada a ver com fazer fofoca ou bajular chefe. É leitura de terreno. O analista que se recusa a entender como o poder circula dentro da empresa continua entregando o número certo para a pessoa errada, na hora errada — e depois não entende por que o esforço não gera resultado. Não existe neutralidade total dentro de uma organização; o que existe é escolher entre entender o campo onde você joga ou ser atropelado por ele.

```figura
file: Livro03-cap01.jpeg
caption: Figura 1.1 — O organograma formal e o mapa real da decisão
alt: Ilustração conceitual comparando o organograma formal em caixas alinhadas com o mapa real de influência e decisão nos bastidores de uma empresa.
explanation: O organograma mostra quem reporta para quem; o mapa real revela quem segura o orçamento, quem a diretoria ouve antes da reunião e onde a decisão de fato nasce.
question: Na sua área hoje, quem decide o escopo antes de o pedido chegar na reunião oficial?
```

## Como a decisão realmente acontece

### Se a decisão não nasce na sala de reunião, onde ela nasce?

*Pergunta para você: Segundo a seção, onde nasce a decisão de dados — e o que a reunião oficial representa?*

Na maioria das empresas, a decisão nasce bem antes de o projetor ligar. Ela ganha forma no corredor entre uma agenda e outra, na conversa de cinco minutos antes do diretor entrar na sala, na mensagem de fim de noite que só duas pessoas leram ou no alinhamento paralelo que ninguém registra em ata. A reunião oficial costuma ser o momento de carimbar o que já foi amadurecido fora dela. Quem chega na sala achando que vai virar o jogo só na força de um gráfico bonito quase sempre chega atrasado.

Quando a cadeia de comando funciona do jeito certo, o contexto consegue atravessar todos os níveis sem se perder. O VP sabe qual decisão de negócio está na mesa; o diretor entende a intenção por trás do pedido; o gerente traduz isso em prioridade; e o analista recebe clareza sobre o que precisa construir. O problema é que, a cada repasse apressado, uma camada de contexto fica pelo caminho. E quando alguém fura essa cadeia, o pedido cai no colo do analista sem o "porquê" — e ele acaba devolvendo um número tecnicamente correto, mas completamente desconectado do que a diretoria precisava decidir.

Existe um sinal clássico de que a cadeia quebrou antes mesmo de qualquer erro aparecer: a duplicidade de pedido. Dois gestores cobram a mesma análise, com recortes diferentes e prazos diferentes, sem saber que o outro também pediu. Pressionado pelos dois lados, o analista acaba soltando duas versões do mesmo indicador. Quando os dois números aparecem na mesma reunião, o clima pesa na hora — e ninguém lembra quem pediu primeiro. Um hábito simples evita boa parte desse estrago: sempre que chegar uma demanda relevante, pergunte quem mais está esperando aquele número.

```fluxo: A cadeia formal e a cadeia real da decisão

## Organograma formal
VP pede o número
Diretor traduz
Gerente filtra
Analista entrega

## Mapa real de decisão
Quem segura o orçamento da área
Quem a diretoria consulta antes
Quem sobreviveu à reestruturação
Quem decide no corredor
```

O mapa real também explica uma das frustrações mais comuns da nossa área: a demanda que morre em silêncio. Ninguém cancelou, ninguém disse não. O gerente deixou de responder, o diretor parou de cobrar, o VP mudou de assunto — e você fica semanas insistindo numa aprovação que nunca vem. Na prática, aquilo não travou por falta de capacidade técnica; travou porque, nos bastidores, quem decide concluiu que o tema não valia o desgaste político de ser priorizado. Perceber esse sinal cedo economiza tempo e protege sua credibilidade de ser gasta em projeto que ninguém quer bancar.

## O mapa de influência: acesso, sobrevivência e alianças

### Como se lê, na prática, o mapa de influência de uma empresa?

*Pergunta para você: Segundo a seção, quais são os três sinais confiáveis que revelam o mapa real de influência fora do organograma?*

Três sinais simples revelam onde o poder realmente mora, e nenhum deles aparece no organograma. O primeiro é o orçamento: quem consegue aprovar gasto ou contratar recurso sem passar por três comitês tem peso real de decisão, independentemente do título na assinatura de e-mail. O segundo é o acesso à informação: quem recebe os resultados antes da publicação oficial está muito mais perto do centro do que o cargo sugere. O terceiro é a crise: em toda reestruturação, quem mantém a equipe e o assento mostra onde a empresa realmente apostou suas fichas. O discurso corporativo às vezes disfarça; a crise sempre mostra a verdade.

Cada setor também desenha esse mapa de um jeito bem previsível, e conhecer o terreno do seu mercado encurta muito a curva de aprendizado. Na indústria de bens de consumo, o peso costuma se concentrar em quem controla o custo do produto e a relação com o grande varejo — a fábrica dita o ritmo e o comercial negocia dentro dessa margem. No varejo, quem decide o sortimento manda no jogo: se uma categoria perde espaço na gôndola, nenhuma campanha recupera sozinha. Em bancos, risco e compliance têm poder de veto sobre qualquer iniciativa de dados, por mais brilhante que seja. Na logística, o centro de gravidade fica em quem une operação e transporte sob o mesmo comando. E em empresas de tecnologia e SaaS, o poder acompanha quem fecha a meta do trimestre — tanto que qualquer métrica de produto logo ganha um recorte ligado à receita.

> Armadilha dos Bastidores — confundir influência com cargo. Quem prepara a planilha que o presidente abre toda segunda tem mais peso de agenda do que muito gerente.

Errar a leitura desse mapa custa caro e quase não faz barulho. Você pode passar dias montando a análise mais completa do mês, entregar para quem não tem poder de decisão e receber de volta apenas silêncio. Enquanto isso, alguém que leu melhor o ambiente entrega um material mais curto, direto para a pessoa certa, na véspera da reunião — e vê o trabalho virar pauta. Competência técnica abre a porta; saber ler o terreno garante que você entre na sala certa.

Só existe um limite ético importante aqui: entender como o poder funciona serve para proteger seu trabalho e melhorar o processo, nunca para empurrar a culpa para quem está abaixo de você. Quando você enxerga o fluxo real, percebe que quase todo erro nasce de um desenho torto, e não de falta de vontade de quem está executando.

## O fluxograma da culpa

### Quando o número sai errado, por que a culpa nunca sobe nem desce — ela sempre para no mensageiro?

*Pergunta para você: Segundo o texto, por onde a culpa viaja quando o número sai errado — e onde ela deveria pousar?*

Observe o caminho que a culpa percorre toda vez que um número quebra em reunião. Se faltou prazo para conferir, a culpa cai no analista. Se faltou ferramenta adequada, sobra para o analista e para a TI. Se uma solução nova de IA gerou um resultado absurdo, a culpa vai para a ferramenta. Se o dado já nasceu errado na origem, a culpa aponta para a área de negócio — que geralmente só descobre que era dona daquela informação no dia em que ela dá problema. Em quase nenhum cenário a culpa para onde deveria: no processo que permitiu que um número sem dono e sem validação chegasse até uma sala de decisão.

Na prática, o mensageiro acaba virando o bode expiatório natural. Ele é o rosto visível na hora do aperto. Quem criou a urgência artificial já mudou de assunto, a área que atrasou a base está em outra agenda, e quem continua diante da tela explicando a tabela é o analista. As empresas raramente fazem isso por maldade planejada; fazem por reflexo. Encontrar um culpado rápido encerra o desconforto da reunião e protege quem tomou as decisões lá atrás — só que deixa a porta aberta para o mesmo erro se repetir no mês seguinte.

O trabalho em silo alimenta esse ciclo o tempo todo. Cada departamento defende o próprio número como se defendesse a própria reputação, porque aquele indicador é a vitrine do esforço da equipe. Quando duas áreas trazem números diferentes para a mesma mesa, geralmente ninguém está inventando dados; cada uma está olhando por uma régua diferente. O estrago acontece quando a reunião transforma uma diferença de critério em julgamento pessoal — e quem fica no meio do fogo cruzado é o profissional de dados que não escolheu nenhuma das duas réguas.

```fluxo: O fluxograma da culpa

## O caminho que a culpa viaja hoje
Faltou prazo — culpa do analista
Faltou ferramenta — culpa do analista e da TI
A IA errou — culpa da ferramenta
O negócio mandou torto — culpa da área, que some na próxima reunião
Ninguém foi avisado — culpa de todos, que vira culpa de ninguém

## Onde ela deveria pousar
No processo que deixou um número sem dono chegar a uma reunião de decisão
Aí o mensageiro deixa de ser réu — e a má notícia chega a tempo de ajudar
```

A saída não é fingir que ninguém erra, mas redirecionar a cobrança para o que realmente pode ser consertado: uma métrica sem dono nomeado, um prazo imposto sem negociação ou uma estimativa apresentada sem selo de confiabilidade. Quando o erro volta a ser tratado como falha de processo, o mensageiro para de entrar na sala na defensiva e consegue trazer os problemas cedo — que é o único momento em que ainda dá tempo de corrigir o rumo.

> Regra de Ouro — se você entrega o número, registre por escrito o prazo, o escopo e a confiabilidade do dado. Se você lidera, não repasse para baixo uma culpa que pertence ao processo.

## O que fazer na segunda-feira

### Como desenhar os dois mapas da sua área sem parecer que está fazendo política?

*Pergunta para você: Quais são os cinco passos práticos para mapear decisões, influência e o fluxograma da culpa na sua área?*

Você não precisa de autorização nem de uma grande reunião para começar a mapear o terreno. Em uma tarde tranquila, coloque o organograma oficial de um lado e, em uma folha separada, anote quem decide na prática: quem bate o martelo no escopo, quem mexe no prazo, quem valida os números críticos e quem tem o ouvido de quem assina a decisão final. Onde os dois desenhos não baterem, marque um ponto de atenção — é exatamente nessas frestas que os pedidos somem e as culpas aparecem.

Para transformar isso em rotina, cinco passos cabem perfeitamente na sua próxima semana. Primeiro, pegue as três últimas decisões importantes ligadas a dados na sua área e reconstitua onde cada uma realmente nasceu. Segundo, identifique quem foi consultado antes da reunião oficial — essa pessoa é um dos seus clientes mais importantes, mesmo que o organograma não diga. Terceiro, conte quantas vezes a cadeia de comando foi furada no último mês e estime quantas horas de retrabalho isso gerou. Quarto, desenhe o fluxograma da culpa da sua área para enxergar onde o problema costuma parar hoje. Quinto, escolha um único ponto desse fluxo e proponha um ajuste simples: nomear um dono para uma métrica, alinhar um prazo por escrito ou colocar um selo de confiabilidade no relatório.

No fim das contas, uma empresa orientada a dados não é a que acumula mais dashboards; é a que consegue decidir usando um número combinado antes. O oposto disso é o teatro de métricas: dezenas de gráficos na tela, nenhum acordo sobre o que significam e decisões tomadas no escuro. A diferença entre os dois mundos está menos na tecnologia e mais no mapa que as pessoas usam para trabalhar.

## Da Minha Trajetória

**A DECISÃO NASCEU NO CORREDOR**

Em 2018, na Stanley Black & Decker, passei dias preparando um relatório consolidado para a reunião mensal da diretoria, com linhagem conferida e comentários detalhados. Cheguei confiante. O VP agradeceu, passou os olhos por trinta segundos e perguntou: "E o que o Carlos acha disso?" O Carlos era gerente de uma região, nem estava na sala e não era o dono formal daquele número — mas já tinha conversado com o VP na véspera, no corredor.

A reunião inteira serviu apenas para confirmar o que já estava alinhado antes de eu abrir o arquivo. A partir daquele dia, mudei meu jeito de trabalhar: antes de fechar qualquer entrega relevante, eu batia na porta do "Carlos" da vez para alinhar premissas. A qualidade técnica do meu relatório continuou a mesma, mas o peso dele na decisão mudou completamente.

**Conexão com o capítulo:** uma análise não ganha espaço só por ser bem feita; ganha espaço quando chega na hora certa, para quem realmente influencia a decisão.

## IA em Ação — como a máquina acelera esta etapa

- **Rascunho do mapa:** liste áreas e cargos e peça um esqueleto de aprovações e pontos de atrito; você completa com a realidade que só quem está dentro conhece.
- **Simulação de objeções:** mostre o número que vai apresentar e peça as perguntas mais prováveis — inclusive as políticas — para ensaiar antes da sala.
- **Detector de duplicidade:** compare pedidos recentes para flagrar demandas repetidas com recortes conflitantes.
- **Limite crítico:** a IA não conhece as relações reais de poder da sua empresa; mapa de influência se lê com gente, nunca só com prompt.

## Na prática — desenhando os mapas da sua área

**Checklist de ação:**

Reconstitua as três últimas decisões de dados da sua área e anote onde cada uma nasceu de fato

Identifique quem costuma ser consultado antes de cada decisão importante

Conte quantas vezes a cadeia foi furada no último mês e estime o retrabalho gerado

Desenhe o fluxograma da culpa da sua área e marque onde ela para hoje

Escolha um ponto desse fluxo e proponha um ajuste simples (dono de métrica, prazo alinhado ou selo de confiabilidade)

## Como responderia?

*Pergunta para você: Qual é a diferença entre o organograma e o mapa real, e que pergunta cada um responde? (na seção "Os dois mapas: o organograma e o mapa real")*

*Pergunta para você: Onde nasce a decisão de dados — e o que isso muda na sua preparação? (na seção "Como a decisão realmente acontece")*

*Pergunta para você: Para onde vai a culpa quando o número sai errado, e onde ela deveria pousar? (na seção "O fluxograma da culpa")*

## O que vamos ver no próximo capítulo?

No Capítulo 2, vamos descer um degrau nesse mesmo mapa para ver o que acontece quando a cadeia de comando quebra na prática: o telefone sem fio que distorce o pedido, o diretor que pula o gerente para cobrar o analista direto e o pingue-pongue entre BI, negócio e TI que termina em jogo de empurra. Você vai acompanhar o Caso 1 passo a passo e levar três defesas práticas para quebrar esse ciclo.

## Referências

[1] Andy S. Grove. High Output Management. 1983. (O gestor como criador de alavancagem: delegação com output definido, reuniões como instrumento e o vício do microgerenciamento — conceitos adaptados neste capítulo e no Capítulo 5.)

[2] Thomas H. Davenport. Competing on Analytics. 2007. (A empresa orientada a dados como cultura de decisão, não como acúmulo de relatórios — base da distinção entre mapa real e teatro de métricas.)

[3] Gene Kim, Kevin Behr e George Spafford. The Phoenix Project. 2013. (Fluxo, gargalo e handoff entre áreas: a origem da ideia de cadeia de comando como caminho por onde a informação sobrevive ou morre.)

[4] Matthew Skelton e Manuel Pais. Team Topologies. 2019. (Fronteiras de time, sobrecarga cognitiva e o custo das interrupções — fundamento do protocolo de blindagem do Capítulo 5.)

[5] Zhamak Dehghani. Data Mesh. 2022. (Domínios de dados por área de negócio: a razão pela qual cada área defende "o seu número" — e a solução estrutural do Capítulo 6.)
