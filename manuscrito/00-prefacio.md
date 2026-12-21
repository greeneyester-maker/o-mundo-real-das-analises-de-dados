# Prefácio — O que ninguém te conta na faculdade nem nos cursos de BI

**Nem tudo é o que parece. O mundo real é bem diferente da teoria. Existe uma distância gritante entre o que aprendemos nas aulas e o que acontece de fato nos bastidores do mundo corporativo.**

**OBJETIVO:** entender por que a análise de dados, do jeito que é ensinada, prepara você para ser um bom teórico — mas não te prepara para o campo de batalha que é a empresa; conhecer o compromisso deste livro (diagnóstico honesto, solução aplicável e zero vitimização); e saber como aplicar a teoria no mundo real desde os próximos capítulos.

---

## O dataset da aula e a segunda-feira às 8h

### Na faculdade o dado vem limpinho. Na empresa, ele chega às 8h de segunda com três donos diferentes. Qual dos dois prepara você para o emprego?

*Pergunta para você: Segundo a tabela desta seção, quais são as três diferenças entre o dado do exercício e o dado que chega às 8h de segunda?*

No curso ou na faculdade, normalmente os dados vêm organizados, limpos e prontos para você estruturar painéis, análises e gráficos. As colunas já têm nome claro, as linhas estão completas e existe um gabarito no fim do exercício para conferir se você acertou. Isso ajuda bastante a aprender a ferramenta — ninguém começa a dirigir no meio de um congestionamento. O problema é sair da aula achando que a rotina de trabalho vai ser parecida com aquilo.

Na empresa, às 8h de uma segunda-feira qualquer, a realidade é outra. Você quase nunca recebe um dataset pronto. O que cai no seu colo é um quebra-cabeça espalhado por três sistemas que não conversam entre si, colunas com nomes diferentes para a mesma informação, duas versões da tabela de clientes e um campo de status que ninguém sabe ao certo quem ainda preenche. Metade disso vive em um data warehouse documentado pela metade, e o modelo dimensional que sustenta a consulta foi montado às pressas por alguém que já saiu da empresa. Na prática, o dado deixa de ser um exercício de estudo e passa a ser um terreno de negociação.

No exercício da aula, alguém já decidiu qual é a verdade. Na empresa, essa verdade está em disputa. O comercial olha um recorte; o financeiro fecha com outra regra; a operação acompanha um terceiro número. Cada área enxerga bem a parte pela qual é cobrada e ignora o que está fora do seu radar. Quando você senta na cadeira de analista, descobre cedo que o trabalho vai muito além de puxar dados: você precisa ajudar a empresa a combinar qual régua vai valer para a decisão de hoje.

O relógio também funciona ao contrário. No curso, você recebe a base primeiro e tem uma semana para entregar. Na segunda-feira de manhã, o pedido chega às 8h04, a reunião é às 9h e ninguém perguntou se os dados já estavam fechados. O prazo nasce antes da matéria-prima. Essa inversão é a rotina dos bastidores e atravessa todos os capítulos deste livro.

| Na faculdade e no curso | Na empresa, às 8h de segunda |
|---|---|
| O dataset vem limpo e documentado | O dado vem sujo, em três sistemas, sem dono declarado |
| Uma pergunta por exercício, escrita e clara | Dez perguntas, nenhuma escrita, todas "para ontem" |
| O número está certo ou errado | O mesmo número parece certo para uma área e errado para outra |
| Existe gabarito | O gabarito é a reunião de sexta com o diretor |
| Você entrega um exercício | Você coloca sua credibilidade na mesa |

> Regra de Ouro — quem espera o dado perfeito nunca começa. Descubra qual nível de dado sustenta a decisão de hoje e deixe claro o que ele não sustenta.

Há ainda uma diferença que nenhum currículo ensina: para onde o número vai depois de pronto. Na faculdade, o exercício termina quando você salva o arquivo. Na empresa, o número vira decisão — e decisão mexe em gente, preço, estoque e bônus. Quando um dado errado passa despercebido e vira decisão, o estrago não fica escondido no banco de dados: ele cai na conta de alguém. Por isso, alinhar definição de métrica antes da reunião não é preciosismo técnico; é a defesa mais básica de quem vai responder pelo resultado.

Pense numa linha de montagem. Se a peça chega empenada na última estação, o operador pode montar com todo o capricho do mundo, mas o produto vai sair torto — e com o carimbo de quem fechou a embalagem. Na área de dados acontece exatamente assim: a informação nasce torta lá atrás, atravessa várias mãos e, quando a diretoria aponta o erro, quem está com o nome assinado embaixo é o analista. Ao longo deste livro, vamos olhar de frente para essa distância entre quem gera o problema na entrada e quem paga a conta na saída.

```fluxo: A distância entre o exercício e a decisão

## Dado do exercício
Limpo, documentado e com uma única versão
O gabarito existe e vem no fim do capítulo
O dado chega antes do prazo
Termina no arquivo — ninguém decide nada

## Dado da empresa
Três sistemas que não se falam, dois donos e zero gabarito
O prazo nasce antes de o dado ficar pronto
Mexe em reunião, preço, estoque e bônus
A reunião decide — e quem entregou responde pelo número
```

## O choque de realidade: quando o dado encontra gente

Quase ninguém avisa que a parte difícil do nosso trabalho não é escrever SQL. A consulta tem lógica, documentação e resposta certa. O que realmente pesa no dia a dia é tudo o que cerca a tela: a reunião tensa em que o número é contestado, o e-mail que você enviou para se resguardar e ninguém leu, o gerente que foi pulado por um pedido "urgente", o prazo cortado pela metade na véspera. A análise corporativa é cerca de 20% técnica e 80% leitura de gente e contexto — e a gente passa anos treinando só os 20%.

Veja o que acontece numa tarde comum de terça-feira, em qualquer setor. Na indústria de bens de consumo, o gerente de vendas precisa do número de saída do canal para justificar uma reposição, mas o dado oficial ainda não chegou e a estimativa manual acaba entrando no slide como se fosse fechada. No varejo, a diretora de loja questiona a falta de produto na prateleira porque a contagem física do fim de semana desmentiu o sistema. No banco, o gerente de relacionamento discute o valor médio por cliente com o planejamento financeiro, e os dois têm razão dentro das próprias regras. Na logística, o prazo prometido por três fornecedores não bate com o painel da transportadora. No SaaS, a liderança de vendas compara a perda de clientes em duas ferramentas que definem "cliente ativo" de jeitos diferentes.

Em nenhuma dessas cinco cenas faltou conhecimento técnico. O que faltou foi combinar qual régua estava valendo. O stakeholder que pediu o número não deixou clara a pergunta; quem guarda o dado não sabe que decisão ele vai sustentar; e o analista, pressionado pelos dois lados, acaba escolhendo um critério sozinho para entregar no prazo. Quando você entra numa sala assim sem um protocolo mínimo, entra achando que vai apresentar uma solução e sai tendo que se defender como réu. A empresa inteira participou da construção daquele problema, mas a conta da divergência quase sempre cai no mensageiro.

É nesse ponto que bate o choque de realidade. Quem sai da faculdade acredita que basta ser excelente tecnicamente. Só que, na prática, vê gente com menos técnica e mais leitura de ambiente crescer mais rápido; vê um painel bem feito ser ignorado porque "o comercial não confia"; e sente o peso de responder por falhas de um processo que já estava quebrado. Sem regras claras, o self-service BI vira um monte de planilhas paralelas, e a empresa só descobre que existem cinco números diferentes na hora em que o projetor acende.

> Armadilha dos Bastidores — achar que uma query perfeita vence briga de definição. Se a régua não foi combinada antes, a reunião inteira vira debate sobre a régua.

A saída não é virar político de corredor. É desenvolver a habilidade de servir como ponte entre as áreas: traduzir o que vendas conta, o que finanças reconhece e o que a operação sente, colocando tudo em uma mesma página que os três entendam e assinem. Esse trabalho de tradução é o fio condutor deste livro. Ele não substitui o rigor técnico — ele é o que permite que o seu rigor sobreviva ao encontro com a empresa real.

## A trilogia: do verde da clareza ao âmbar dos bastidores

Este é o terceiro volume de uma jornada que começou em 2024, e cada livro carrega uma cor ligada ao momento profissional que ele resolve. O primeiro, Desvendando o Mundo da Análise de Dados, é verde esmeralda: o livro dos fundamentos — como escolher o gráfico certo, contar a história por trás dos números e transformar dados em decisão com clareza. Ele nasceu da minha vivência na Stanley Black & Decker, montando o Daily Sales e o painel comercial para as equipes de campo, depois de muitas reuniões em que ficou claro que um painel bonito com dado errado não serve para nada.

O segundo, A Revolução dos Dados na Era da IA, é azul cobalto: o livro da virada. O que a máquina já faz com velocidade, o que continua sendo papel humano, por que a camada semântica virou peça central e como se posicionar quando a IA escreve uma consulta em segundos. Escrevi aquele livro olhando para o medo real de quem vê a profissão se transformar em tempo real.

Este terceiro volume é âmbar — a cor da luz de atenção acesa nos bastidores. Aqui, o tema não é a técnica que falta nem a ferramenta que acabou de sair. O tema é o que acontece quando análise e tecnologia encontram uma empresa de verdade: pessoas com metas, prazos curtos, pressões e réguas próprias. Se os dois primeiros livros responderam "como analisar" e "como trabalhar com a IA", este responde à pergunta que muita gente só aprende na prática: "como sobreviver — e liderar — nos bastidores do mundo real".

O âmbar lembra o sinal amarelo que pede leitura atenta antes de acelerar, e também o tom quente de quem atravessou a pressão e saiu de pé para contar. Os bastidores corporativos testam qualquer profissional de dados. Este livro reúne o que aprendi atravessando esse terreno e o método para você passar por ele sem perder a sanidade nem a credibilidade.

Escolhi o título O Mundo Real das Análises de Dados porque cansei de ver gente muito competente duvidar da própria capacidade ao enfrentar situações que ninguém ensina em sala de aula. O telefone sem fio que distorce o pedido, o diretor que pula a hierarquia, o e-mail que ninguém abriu e todo mundo jurou que leu, o número que muda conforme quem apresenta. Nada disso é sinal de fraqueza sua; é sintoma de um ambiente sem processo. E problema de processo se resolve com método, nunca com culpa.

## Como este livro funciona

Cada capítulo foi pensado para você ler em uma sentada e colocar em prática já na segunda-feira seguinte. A estrutura segue o mesmo ritmo do começo ao fim: um objetivo no topo deixando claro o que você vai dominar; seções curtas abertas por perguntas reais do dia a dia, com respostas diretas e aplicáveis. Em vez de te soterrar com dezenas de indicadores genéricos, o foco fica no KPI que a diretoria realmente cobra e nas regras que o comercial reconhece.

Na sequência, você encontra os quadros fixos da trilogia. Da Minha Trajetória traz episódios reais da minha carreira — Bristol-Myers, Kimberly-Clark, Newell Brands e Stanley Black & Decker — sempre conectados ao tema do capítulo. IA em Ação mostra onde a inteligência artificial economiza seu tempo naquela etapa e onde ela exige cuidado redobrado. Na Prática entrega um checklist enxuto de ações para testar no trabalho, e as perguntas finais ajudam a fixar o raciocínio antes de virar a página.

Quatro histórias reais de bastidor conduzem os Capítulos 2 a 5: o telefone sem fio e o atalho na hierarquia que viraram jogo de empurra; o dado de sell-out sem fonte confiável que colocou o analista na berlinda em uma reunião de S&OP; o painel comercial em que quatro sistemas mostravam quatro números diferentes; e o microgerenciamento sob pressão de prazo que multiplicou os erros do time. Todos são casos baseados em vivências reais, com nomes e números alterados para preservar pessoas e empresas. Se você já trabalhou em escritório, vai se enxergar em pelo menos um deles.

| Onde você está | O que este livro entrega |
|---|---|
| Analista, começo de carreira | Um guia de sobrevivência para quando o pedido chega torto e o prazo já venceu |
| Analista, carreira média | Os protocolos que separam quem é levado a sério de quem carrega a culpa |
| Coordenador / gestor de BI | A travessia para a liderança: proteger o time sem quebrar a relação com a diretoria |
| Diretor / VP de dados | O desenho de papéis e definições para o número da empresa parar de mudar conforme a sala |

Sobre os termos técnicos: sempre que um termo aparecer sublinhado em âmbar, passe o mouse (ou toque na tela, no celular) para ler a explicação em português claro, sem sair do texto. Todos eles também estão reunidos no Glossário no final. Escrevi pensando na fila inteira — do estagiário que acabou de abrir o primeiro painel ao gestor que já passou por dezenas de fechamentos tensos.

> Regra de Ouro — leia um capítulo por semana, teste o checklist na segunda-feira e converse com alguém do time sobre o resultado.

## O compromisso: honestidade sem vitimização

Antes de avançar, quero firmar um combinado claro com você. Sempre que a história for minha, vou falar em primeira pessoa. Sempre que o bastidor doer, vou descrever sem anestesia. E sempre que houver uma saída prática, vou entregar o passo a passo — deixando claro também quando o limite não está nas suas mãos, para você não gastar energia tentando consertar sozinho o que só a diretoria resolve.

Você não vai encontrar vitimização por aqui. Aquele discurso pronto do analista coitado, da empresa cruel e do chefe incapaz até rende conversa de corredor, mas não muda a sua segunda-feira. Os bastidores são duros, sim, e exigem casca grossa — mas também são o ambiente onde a gente cresce de verdade. Cada capítulo termina olhando para o que depende de você, porque é ali que você ganha respeito e autonomia.

Também deixei de fora receitas mágicas de palco. As bases do livro vêm de referências sólidas de mercado — Data Mesh, DAMA-DMBOK, Davenport, Skelton e Pais, Reis e Housley, Kim Scott e Andy Grove — trazidas para o chão da nossa realidade em BI, comercial e finanças, onde o orçamento é curto, o prazo aperta e a reunião é amanhã.

E fica um convite aberto. Este livro fecha a trilogia, mas não encerra a conversa. Se você viveu uma situação de bastidor que não apareceu aqui, me escreva. O que divido nas próximas páginas é o mapa que eu gostaria de ter tido lá atrás, reunido em vinte anos entre áreas de negócio, tecnologia e salas de reunião.

## Da Minha Trajetória

**DOIS NÚMEROS, UMA TARDE E UMA LIÇÃO**

Em 2015, na Newell Brands, eu achava que estava no auge como analista de BI: painel bonito, atualização automática e elogios no projeto. Numa quinta à tarde, o VP de vendas me mandou mensagem perguntando por que o faturamento da minha tela não batia com o relatório do financeiro. Mandei a query, a fonte e o horário da atualização. A resposta veio seca: "Interessante. Mas o relatório do financeiro é o que vai para o conselho na segunda."

Levei dois dias para digerir aquilo: eu estava tentando provar que o meu número estava certo, enquanto ele decidia em qual número ia confiar. Anos depois, na Stanley Black & Decker, quando unificamos as regras de negócio numa base comum, o clima das reuniões mudou completamente porque a empresa passou a olhar pela mesma régua.

**Conexão com o capítulo:** a faculdade ensina a defender o número com técnica; a empresa precisa de quem constrói o acordo antes de o número ir para a tela.

## Na prática — como extrair o máximo desta leitura

**Checklist de ação:**

Leia um capítulo por semana, na ordem — cada protocolo apoia o seguinte

Teste o checklist em uma demanda real sua antes de passar para o próximo capítulo

Explique um conceito do capítulo para um colega de outra área em dois minutos

Anote o que você vai fazer diferente na próxima segunda-feira

Registre os episódios de bastidor que viver no trabalho para consulta futura

## Como responderia?

*Pergunta para você: Por que a análise ensinada na faculdade prepara para o exercício e não para a reunião? (na seção "O dataset da aula e a segunda-feira às 8h")*

*Pergunta para você: Qual é a diferença entre defender um número e escolher um número? (na seção "Da Minha Trajetória")*

*Pergunta para você: Qual é o compromisso de honestidade que abre este livro? (na seção "O compromisso: honestidade sem vitimização")*

## O que vamos ver no próximo capítulo?

No Capítulo 1, vamos descer o primeiro degrau dos bastidores: entender como as decisões realmente acontecem dentro de uma empresa — não pelo organograma oficial, mas pelo mapa real de influência e acesso. Você vai aprender a ler os dois mapas, identificar quem decide o quê antes de a reunião começar e desenhar o fluxo da culpa da sua área, dando o primeiro passo para trocar culpa por processo.
