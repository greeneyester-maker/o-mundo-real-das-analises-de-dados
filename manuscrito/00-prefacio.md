# Prefácio — O que ninguém te conta na faculdade nem nos cursos de BI

**A distância entre o dataset limpo da aula e a realidade corporativa da segunda-feira às 8h.**

**OBJETIVO:** entender por que a análise de dados, do jeito que é ensinada, prepara você para o exercício — e não para a empresa; conhecer o contrato deste livro (diagnóstico honesto, solução aplicável, zero vitimização); e saber exatamente como extrair o máximo dos próximos capítulos.

---

## O dataset da aula e a segunda-feira às 8h

### Na faculdade o dado vem limpinho. Na empresa, ele chega às 8h de segunda com três donos diferentes. Qual dos dois prepara você para o emprego?

*Pergunta para você: O que muda, na prática, entre consultar um dataset de exercício e alimentar uma decisão real?*

Todo curso de BI começa pelo melhor momento da profissão: o dataset limpo. Linhas completas, colunas batizadas, uma única verdade, um gabarito no fim do capítulo. É um exercício honesto e necessário — ninguém aprende a andar sem corrimão. Mas ele é um espelho fiel do dia a dia? Não. E a distância entre os dois começa pontualmente às 8h de uma segunda-feira qualquer.

Na empresa, o dado que você recebe às 8h não é um dataset: é um amontoado de registros de três sistemas que não se falam, com apelidos diferentes para a mesma coluna, com duas versões da tabela de clientes e com um campo de status que ninguém sabe ao certo quem preenche. Metade dele vive em um data warehouse pela metade documentado, e o modelo dimensional que sustenta a consulta foi desenhado às pressas por alguém que já saiu da empresa. A resposta curta para a pergunta que abre esta seção: muda tudo — o dado deixa de ser objeto de estudo e passa a ser campo de negociação.

O dado de exercício tem uma característica que a empresa nunca terá: alguém já decidiu qual é a verdade. Na empresa, a verdade é disputada. Cada área tem sua versão, e cada versão está errada apenas nos pontos que a outra área enxerga. O comercial sabe o que o financeiro ignora; o financeiro sabe o que a cadeia desconhece; a cadeia sabe o que o comercial esquece. A análise, nesse terreno, não é busca da verdade: é construção do acordo sobre qual verdade vamos usar hoje.

E o relógio é outro. No exercício, você tem uma semana. Na segunda-feira, a demanda chega às 8h04, a reunião é às 9h e ninguém perguntou se a base estava pronta. O prazo nasceu antes do dado. Essa inversão — o prazo antes da matéria-prima — é a marca registrada dos bastidores, e ela atravessa todos os capítulos deste livro.

| Na faculdade e no curso | Na empresa, às 8h de segunda |
|---|---|
| O dataset vem limpo e documentado | O dado vem sujo, em três sistemas, sem dono declarado |
| Uma pergunta por exercício, escrita e clara | Dez perguntas, nenhuma escrita, todas "para ontem" |
| O número está certo ou errado | O número está certo, errado e útil ao mesmo tempo — depende de quem lê |
| Existe gabarito | O gabarito é a reunião de sexta com o diretor |
| Você entrega um exercício | Você entrega um pedaço da sua credibilidade |

> Regra de Ouro — quem espera o dado perfeito para começar a analisar nunca começa. O trabalho do analista não é esperar a verdade: é descobrir qual verdade aguenta a decisão de hoje e dizer, sem enfeitar, o que ela não aguenta.

Há ainda uma diferença que nenhum currículo ensina: o destino do número. No exercício, o número termina no arquivo. Na empresa, o número vira decisão — e decisão mexe em gente, em preço, em estoque, em bônus. Quando o número errado encontra uma decisão, o estrago não fica no banco de dados: fica na conta de alguém. É por isso que discutir definição de métrica em reunião não é preciosismo técnico. É a defesa mais básica do profissional que vai responder pelo resultado.

Pense numa linha de montagem. O operador que monta a peça errada recebe a peça errada e a monta com capricho — o erro não é dele, mas a peça torta sai com o nome dele estampado. A analítica corporativa funciona assim: o dado entra torto, sai torcido, e a assinatura embaixo é a do analista. Neste livro, vamos falar muito dessa distância entre quem erra a entrada e quem assina a saída.

```diagrama: A distância entre o exercício e a decisão

  DADO DO EXERCÍCIO                DADO DA EMPRESA
  +------------------+             +------------------------+
  | limpo            |             | 3 sistemas, 2 donos,   |
  | 1 verdade        |   ---->     | 0 gabarito             |
  | prazo depois     |             | prazo ANTES do dado    |
  +------------------+             +------------------------+
           |                                  |
           v                                  v
  +------------------+             +------------------------+
  | arquivo .csv     |             | REUNIAO com o diretor  |
  | ninguem decide   |             | estoque/preco/bonus    |
  +------------------+             | alguem responde pelo   |
                                    | numero que nao criou   |
                                    +------------------------+
```

## O choque de realidade: quando o dado encontra gente

Ninguém explica que a parte difícil não é o SQL. A query é a parte fácil: é lógica, é ensinável, tem resposta certa. O difícil é o que cerca a query — a reunião em que o número vai ser questionado, o e-mail que não foi lido, o gerente que foi furado, o prazo que encurtou na véspera. A análise corporativa é 20% técnica e 80% leitura de gente, e nós treinamos os 20%.

Veja o que acontece numa tarde de terça-feira, em qualquer setor. Na indústria de bens de consumo, o gerente de vendas precisa do dado de saída do canal para justificar uma reposição; o número sai de uma planilha manual porque o dado sistêmico do canal ainda não chegou. No varejo, a diretora de loja questiona a falta de produto na prateleira porque a contagem física do fim de semana desmentiu o sistema. No banco, o gerente de relacionamento discute o valor médio por compra com a área de planejamento financeiro, e os dois têm razão — cada um dentro da sua regra. Na logística, o coordenador apresenta o tempo de entrega prometido por três fornecedores e nenhum dos três números bate com o painel da transportadora. No SaaS, o head de vendas compara a perda de clientes de duas plataformas porque cada uma conta "cliente ativo" de um jeito.

O que essas cinco cenas têm em comum? Em nenhuma delas o problema é técnico. Em todas, o problema é que cada pessoa carrega uma régua diferente — e ninguém combinou qual régua vale. O stakeholder que pediu o número não escreveu a pergunta; a área que tem o dado não sabe para que ele vai servir; e o analista, pressionado pelos dois lados, escolhe uma régua sozinho. Quando ele entra nessa sala sem um protocolo, não entra como resolvedor: entra como réu. O número é dele, o prazo é dele, a cobrança é dele. A empresa inteira colaborou para o número existir, mas a conta da divergência sempre cai no mensageiro.

E aí vive o choque de realidade. O analista que sai da faculdade acredita que bastará ser tecnicamente excelente. Ele é. E, ainda assim, vai ver passar na sua frente gente com menos query e mais conversa; vai ver seu número impecável ser descartado porque "o comercial não confia"; vai ver a culpa de um processo quebrado pousar na sua mesa. Não por incapacidade dele — por desenho. A organização não tem um lugar formal para a dúvida sobre o dado, então ela terceiriza essa dúvida para a pessoa que entregou o dado. E o dado nunca chega pronto também por um motivo simples: quase nenhuma empresa oferece self-service BI com regra — cada área monta a sua própria solução, e a empresa descobre a diferença na hora da reunião.

> Armadilha dos Bastidores — achar que excelência técnica resolve conflito de régua. Query boa não ganha discussão de definição; no máximo, perde educadamente. Quem não combina a régua antes da reunião vai discutir a régua durante a reunião — e a reunião não é lugar de aprender régua.

A saída não é virar político. É entender que fazer a ponte entre áreas é uma habilidade técnica de segunda ordem, tão necessária quanto a primeira: traduzir o que o comercial conta, o que o financeiro mede e o que a cadeia sente, em uma página que os três assinam. Esse ofício de tradução é o assunto deste livro. Ele não substitui o rigor — ele é o que faz o rigor sobreviver ao encontro com a empresa.

## A trilogia: do verde da clareza ao âmbar dos bastidores

Este é o terceiro volume de uma travessia que começou em 2024, e cada um teve uma cor. O primeiro, Desvendando o Mundo da Análise de Dados, é verde esmeralda: é o livro dos fundamentos — como escolher o gráfico certo, como contar a história do número, como transformar dados em decisão com clareza. Ele nasceu da minha jornada na Stanley Black & Decker, do Daily Sales e do painel comercial que construí para as equipes de campo, das centenas de reuniões em que aprendi que um painel bonito com número errado é um painel inútil.

O segundo, A Revolução dos Dados na Era da IA, é azul cobalto: é o livro da virada. O que a máquina absorve, o que sobra para você, por que a camada semântica virou infraestrutura e não luxo, e como um profissional de dados se reposiciona quando o agente de IA escreve a query em quarenta segundos. Aquele livro foi escrito para o medo — o medo real de quem vê a própria função sendo redefinida em tempo real.

Este terceiro é âmbar — a cor do cristal que só se vê sob pressão. Ele não trata da técnica que falta, nem da máquina que avança. Trata do que acontece quando as duas coisas encontram uma empresa real: gente com poder, prazo, bônus, medo e una régua própria para cada palavra. Se os dois primeiros livros responderam "como analisar" e "como não ser substituído", este responde "como sobreviver — e liderar — quando a análise encontra os bastidores".

Por que âmbar? Porque âmbar é o tom do resíduo: o que sobra quando a pressão passa. Cristal âmbar se forma devagar, sob condições adversas, e guarda dentro dele o registro do que atravessou. Os bastidores corporativos são a câmara de pressão onde o profissional de dados é forjado ou consumido. Este livro é o registro do que atravessa essa câmara — e o manual de quem decide atravessar de pé.

E por que "mundo real"? Porque cansei de ver gente excelente duvidar da própria competência ao enfrentar o que não é ensinado em lugar nenhum. O telefone sem fio que distorce a demanda, o diretor que fura a hierarquia, o e-mail que ninguém leu e todo mundo jurou que leu, o número que muda de valor dependendo de quem aperta o enter. Isso não é fraqueza de ninguém: é estrutura. E estrutura se desmonta com método — nunca com culpa.

## Como este livro funciona

Cada capítulo foi desenhado para ser lido em uma sentada e aplicado na segunda-feira. A anatomia é sempre a mesma, e você vai reconhecê-la a partir da próxima página: um objetivo no topo, dizendo o que você vai dominar ao final; cinco ou seis seções, cada uma aberta por uma pergunta real — do tipo que você vive no dia a dia — com a resposta construída nos parágrafos seguintes. Nenhum capítulo vai te entregar quarenta indicadores para você não saber qual usar: o foco está no KPI que a diretoria acompanha e na régua que o comercial reconhece.

Depois de cada bloco, você encontra os quadros que já são marca da trilogia. Da Minha Trajetória traz situações reais da minha carreira — Bristol-Myers, Kimberly-Clark, Newell, Stanley — sempre fechadas com a conexão ao capítulo. IA em Ação mostra onde a máquina acelera aquela etapa e onde ela para, com o limite crítico declarado. Na Prática entrega o checklist de ação: quatro ou cinco passos para a segunda-feira. As perguntas de recapitulação fecham o capítulo fixando o raciocínio que você acabou de construir.

Os quatro casos que estruturam a obra aparecem ao longo dos Capítulos 2 a 5: o telefone sem fio e o atalho na hierarquia que gerou o jogo de empurra; o dado de saída do canal sem fonte confiável que transformou o mensageiro em réu na reunião mensal de vendas e operações; a construção do painel comercial, onde quatro sistemas mostraram quatro números e o analista virou a cola humana; e a cobrança excessiva do gestor sob pressão de prazo, que multiplicou o erro que tentava evitar. Todos são relatos composites — casos construídos sobre experiências reais, com nomes e números trocados. Se você já trabalhou em empresa de qualquer porte, vai reconhecer pelo menos um.

| Onde você está | O que este livro entrega |
|---|---|
| Analista, começo de carreira | Um manual de sobrevivência: o que fazer quando a demanda chega torta e o prazo já venceu |
| Analista, carreira média | O protocolo que separa quem é levado a sério de quem é levado a culpa |
| Coordenador / gestor de BI | A travessia para a liderança: como blindar o time sem quebrar a relação com a diretoria |
| Diretor / VP de dados | O desenho organizacional que faz o número da empresa sobreviver a seis leituras diferentes |

E uma palavra sobre os termos técnicos. Ao longo do texto, eles aparecem sublinhados, com cor âmbar: passe o mouse (ou toque, no celular) para ver a explicação em português claro, sem sair da página. Todos estão também no Glossário, ao final. Não escrevi este livro para quem já sabe: escrevi para a fila inteira — o estagiário, o analista, o coordenador e o diretor que, em momentos diferentes da própria carreira, já sentiu o frio na barriga da segunda-feira.

> Regra de Ouro — este livro não se lê: se executa. Um capítulo por semana, o checklist aplicado na segunda-feira seguinte, uma conversa de corredor com alguém da sua equipe sobre o que você aplicou. Livro que não gera conversa é apenas papel com tinta.

## O compromisso: honestidade sem vitimização

Este livro tem um pacto de voz, e ele vale a partir desta linha. Primeira pessoa do singular, sempre que a memória for minha. Diagnóstico sem anestesia, sempre que o bastidor doer. Solução aplicável, sempre que houver saída — e quando não houver, a honestidade de dizer que a saída é mudar de posição, não de planeta.

O que você não vai encontrar aqui é vitimização. O analista coitado, a empresa cruel, o chefe burro, o sistema impossível: essa literatura existe, entretém e não move ninguém. Os bastidores são duros, sim — mas endurecem gente, não desculpa. Cada capítulo termina com o que está sob o seu controle, porque é lá que a alavancagem existe. O que não está sob seu controle, o livro nomeia — para você parar de gastar energia emocional tentando consertar o que só a diretoria conserta.

Você também não vai encontrar teoria de marketplace. Nenhum fato sem fonte no dossiê que acompanha a obra; nenhuma promessa de framework mágico. O que existe é literatura especializada — Data Mesh, DAMA-DMBOK, Davenport, Skelton e Pais, Reis e Housley, Kim Scott, Andy Grove — adaptada para a realidade brasileira de BI, comercial e planejamento financeiro, onde o orçamento é curto, o prazo é ontem e a reunião é amanhã.

E há um convite. Este livro fecha uma trilogia, mas não fecha a conversa. Se um capítulo seu não está aqui — e com certeza não está — escreva para mim. A próxima edição bebe das trincheiras dos leitores. Enquanto ela não sai, o que posso oferecer é o que aprendi em vinte anos de chão de fábrica, corredor de rede e sala de reunião: o mapa do terreno, as armadilhas marcadas e o protocolo de quem decidir atravessar.

## Da Minha Trajetória

**DOIS NÚMEROS, UMA TARDE E UMA LIÇÃO**

Em 2015, na Newell Brands, eu era o analista de BI mais feliz do prédio: tinha painel bonito, atualização automática, elogio da diretoria. Numa tarde de quinta, o VP de vendas me perguntou, por mensagem, por que o número de vendas da minha tela não batia com o do relatório do financeiro. Respondi com a query, a fonte e a data de atualização. Ele replicou: "Interessante. Mas o relatório do financeiro é o que vai para o conselho na segunda."

Levei dois dias para entender a lição, e ela mudou minha carreira: eu estava defendendo um número; ele estava escolhendo um número. Meu trabalho não era provar que o meu estava certo — era construir a condição para que os dois fossem o mesmo, ou para que a diferença fosse declarada, explicada e assinada antes de chegar no conselho. Anos depois, na Stanley Black & Decker, quando centralizamos as regras de negócio em uma arquitetura única, o clima das reuniões mudou da água para o vinho — porque finalmente existia uma régua só.

**Conexão com o capítulo:** a faculdade ensina a defender o número com técnica. A empresa precisa de alguém que construa o acordo antes do número existir. Esse alguém é você — e é esse alguém que este livro forma.

## Na prática — como extrair o máximo desta leitura

**Checklist de ação:**

Um capítulo por semana, na ordem — a obra foi encadeada para que cada protocolo apoie o próximo

Aplique o checklist de cada capítulo numa demanda real sua, ainda que pequena, antes de seguir para o próximo

Escolha um colega de uma área diferente da sua e teste nele a explicação de um conceito do capítulo

Anote, na caixa de reflexão de cada capítulo, o que você faria diferente na segunda-feira seguinte

Quando viver um caso dos bastidores que não está no livro, registre — é material da próxima edição

## Como responderia?

*Pergunta para você: Por que a análise ensinada na faculdade prepara para o exercício e não para a reunião? (na seção "O dataset da aula e a segunda-feira às 8h")*

*Pergunta para você: Qual é a diferença entre defender um número e escolher um número? (na seção "Da Minha Trajetória")*

*Pergunta para você: Qual é o pacto de voz deste livro? (na seção "O compromisso: honestidade sem vitimização")*

## O que vamos ver no próximo capítulo?

O Capítulo 1 desce o primeiro degrau dos bastidores: como as decisões são realmente tomadas dentro da empresa — não pelo organograma, mas pelo mapa real de influência, acesso e sobrevivência política. Você vai aprender a ler os dois mapas, a identificar quem decide o quê antes de a reunião começar, e a desenhar o fluxo da culpa da sua própria área — o primeiro passo para trocar culpa por processo. Guarde o hasteamento do Capítulo 0: a partir de agora, todo protocolo deste livro nasce de um mapa, não de um achismo.