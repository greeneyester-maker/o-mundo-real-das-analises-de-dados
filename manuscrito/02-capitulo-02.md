# Capítulo 2 — O Telefone Sem Fio, o Bypass e o Jogo de Empurra

**Como uma exigência vira outro número no caminho — e por que a culpa nunca é do processo.**

**OBJETIVO:** dissecar o Caso 1 dos bastidores — a demanda que desce distorcida pela escada hierárquica, o atalho do diretor que fura a cadeia e o pingue-pongue entre áreas que termina no jogo de empurra — e instalar as três defesas: Briefing de 3 Perguntas, Matriz RACI e Comunicação Blindada.

---

## O telefone sem fio: como uma exigência virou outra na escada

### Se a mesma frase passa por quatro pessoas antes de virar número, o que chega ao analista ainda é o que o VP pediu?

*Pergunta para você: Segundo a cena que abre o capítulo, o que cada degrau da escada acrescentou ou removeu da exigência original?*

A cena é sempre a mesma. O VP pede ao diretor "uma visão consolidada das vendas do trimestre, por região, para a reunião de resultado". O diretor, que precisa parecer no controle, traduz ao gerente: "o VP quer comparar o realizado com o plano por região e por gerente". O gerente, filtrando o que acha exequível, passa ao analista: "monta uma planilha com realizado versus plano por região, gerente e produto, com variação do mês". O analista entrega exatamente isso — tecnicamente impecável. Na reunião, o VP olha a terceira linha e pergunta: "onde está o consolidado do trimestre que eu pedi?" A sala inteira ouve a pergunta errada e ninguém entende por que o analista errou.

O que aconteceu não foi erro do analista: foi falha de elicitação de requisitos. Ninguém escreveu o que a demanda significava, e cada degrau da escada completou os vazios com a própria pressa. O diretor adicionou o recorte que o VP costuma aprovar; o gerente removeu o que não daria tempo; o analista somou o que a planilha permitia. Quando a exigência desce sem escritura, ela desce com quatro autores — e o último autor é quem assina.

O sintoma mais caro desse mecanismo é o retrabalho em cadeia. O analista refaz, o gerente revisa de novo, o diretor apresenta outra coisa e o VP espera o que pediu originalmente. Cada rodada consome horas que ninguém contabilizou, e a credibilidade do time se esfarela em público. A regra que encerra o ciclo é simples e cruel: exigência sem destinatário escrito é exigência sem dono — e o último a recebê-la paga a conta sozinho.

| Quem | O que disse | O que a exigência virou |
|---|---|---|
| VP | "Visão consolidada das vendas do trimestre, por região" | Consolidado por região |
| Diretor | "Comparar realizado com plano por região e gerente" | Dois recortes somados |
| Gerente | "Planeja com realizado, plano, gerente e produto" | Quatro recortes, prazo menor |
| Analista | Entregou o que a planilha permitia | Um número que ninguém pediu exatamente |

> Regra de Ouro — antes de abrir a ferramenta, escreva a exigência em uma frase: o que o solicitante vai decidir com esse número. Se a frase não fecha, a demanda não está pronta — e o retrabalho já tem data marcada.

## O bypass: quando o diretor fura a cadeia

### Se o diretor cobra o analista direto e o analista responde sem alinhar o gerente, quem está errado no dia em que o número sai torto?

*Pergunta para você: Segundo a seção, o que o bypass resolve no minuto e o que ele destrói no mês?*

O bypass hierárquico é o atalho que parece eficiência. O diretor, com a reunião chegando, chama o analista no corredor: "preciso desse número agora, sem passar pelo gerente, ele está em outra call". O analista, lisonjeado com a confiança e pressionado pelo prazo, entrega. Os dois ganham quinze minutos. E a empresa perde o mês.

O que o bypass destrói não é formalidade: é a rastreabilidade da informação. O gerente descobre, depois, que o número que ele não validou já circulou; o diretor assume um compromisso com base em um dado que ninguém conferiu; e o analista fica sem o escudo do gerente justamente no dia em que o número errado aparece na tela do VP. A cadeia de comando furada deixa cada nível sem a condição de responder pelo que não sabia — e a pessoa visível na sala é sempre a que apertou o enter.

Há um detalhe que quase nenhuma diretoria percebe: o bypass não nasce da maldade, nasce do pânico de prazo. O diretor não quis desautorizar o gerente; quis resolver antes da reunião. Mas o remédio aplicado no calor do momento cobra juros na semana seguinte — em duplicidade de pedido, em validação refeita, em reunião concedida para consertar o que o atalho criou. A paciência de escrever três linhas antes do atalho custa menos que a diplomacia de consertar depois.

> Armadilha dos Bastidores — aceitar o atalho "só desta vez". A exceção vira precedente, e da próxima vez o diretor cobra o analista direto de novo — mas agora o gerente também não sabe, e os dois números aparecem juntos na reunião.

```figura
file: Livro03-cap02.jpeg
caption: Figura 2.1 — Do telefone sem fio ao bypass na cadeia de comando
alt: Ilustração conceitual mostrando uma exigência se distorcendo degrau a degrau na hierarquia e o atalho do bypass que fura a cadeia e gera retrabalho.
explanation: Quando o pedido desce sem registro escrito — ou quando o atalho pula níveis da cadeia — a demanda chega ao analista sem contexto e a conta do desalinhamento volta para quem entregou.
question: Qual foi a última vez em que um pedido "rápido" fora da cadeia acabou custando duas rodadas de retrabalho?
```

## O pingue-pongue: BI, negócio e TI empurrando a responsabilidade

### Quando o número sai errado e cada área aponta para a outra, o que o analista deveria fazer para sair do meio do pingue-pongue?

*Pergunta para você: Segundo a seção, qual é a jogada que tira o analista do meio do pingue-pongue?*

O jogo de empurra tem três jogadores e uma rotina previsível. O analista diz que faltou prazo; a cobrança passa para o gestor, que diz que faltou ferramenta; a cobrança passa para a TI, que devolve: "a query está pronta, o parâmetro de negócio é de quem pediu". A bola volta para o analista, que não tem parâmetro para devolver — e fica com a posse no pior momento, segundos antes de o VP perguntar de quem é a próxima ação.

O que segura o analista nesse meio não é fraqueza: é ausência de combinação. Ninguém definiu, por escrito, quem responde pelo quê — quem aprova o parâmetro, quem valida o resultado, quem apresenta. Sem essa divisão, toda cobrança encontra o caminho mais curto, e o caminho mais curto é sempre o mensageiro. É por isso que área de dados sem papéis definidos funciona como mesa de bilhar: a bola só para quando alguém a segura.

A jogada que tira o analista do meio é deslocar a conversa de "quem errou" para "o que não estava combinado". Uma pergunta muda o jogo: "qual parâmetro de negócio devemos usar, e quem o aprova?" — dita na hora, na frente de todos, devolve a bola para o campo dela. O analista não precisa gritar para não ser o bode expiatório: precisa apenas recusar, com educação, a posse de uma decisão que nunca foi dele.

## O novo bode expiatório: a culpa foi da IA

### Quando a ferramenta nova produz um número absurdo, por que dizer "a IA errou" não protege ninguém — e o que protege?

*Pergunta para você: Segundo a seção, por que "a culpa foi da IA" escala o erro em vez de encerrá-lo?*

Chegou o bode expiatório moderno: a inteligência artificial. O analista pede um cruzamento, a ferramenta devolve um número estranho, ele confia na pressa, apresenta — e a reunião descobre o absurdo. A defesa sai automática: "a IA errou". E a sala respira aliviada, porque agora a culpa tem endereço que não é pessoa. Só que o alívio é falso, e caro.

Dizer "a IA errou" sem explicar onde protege o operador por uma semana e condena o time por um mês. Se ninguém mostra onde a máquina errou — o parâmetro que ninguém deu, a tabela que ninguém conferiu, a definição que ninguém assinou — a empresa aprende apenas que a ferramenta não é confiável. E ferramenta não confiável, em time de dados, vira shadow AI: cada um monta a sua própria solução por fora, e a empresa para de ter número único. O erro escala, silencioso, para todas as planilhas.

O que protege de verdade é o protocolo de verificação: fonte, definição, amostra manual, cruzamento com outro sistema. Quando o analista apresenta o número dizendo onde ele pode estar errado — e o que conferiu antes de trazê-lo —, a eventual falha vira falha de processo, não de caráter. A máquina erra com elegância e na velocidade da luz; a única defesa é o hábito antigo de conferir, que nenhuma ferramenta absorveu.

## O protocolo: briefing, RACI e comunicação blindada

### Quais são as três defesas que quebram o ciclo do telefone sem fio, do bypass e do jogo de empurra?

*Pergunta para você: Segundo a seção, o que cada uma das três defesas resolve, e em que momento do fluxo ela entra?*

A primeira defesa é o briefing de 3 perguntas, e ela entra antes de qualquer clique. Qual decisão este número vai apoiar? Com que recorte, exatamente? Até quando, e para quem? Trinta segundos de conversa, três linhas escritas, e a exigência passa a ter dono. O briefing não é burocracia: é o seguro contra o retrabalho, e cabe num e-mail de duas linhas que qualquer gestor responde em um minuto.

A segunda é a Matriz RACI do entregável — quem faz, quem aprova, quem é consultado, quem é informado. RACI escrita por demanda elimina o pingue-pongue antes que ele comece: quando a cobrança aparece, ela já sabe o endereço. E quando o diretor fura a cadeia, a matriz mostra, sem ofensas, que o parâmetro tem dono aprovador — e o atalho perde o terreno.

A terceira é a comunicação blindada: toda exigência relevante passa por um único canal oficial, com cópia para todos os envolvidos e confirmação de recebimento. Blindada não é complicada — é à prova de "eu não sabia". Ela protege o analista dois metros à frente da cobrança, porque a exigência, o prazo e o recorte estão escritos antes de o número existir.

1. Briefing de 3 perguntas — antes de começar: decisão, recorte, prazo.
2. Matriz RACI — por entregável: quem faz, aprova, é consultado e é informado.
3. Comunicação blindada — durante: um canal oficial, cópia para todos, confirmação de leitura.

```fluxo: A cadeia furada e a cadeia blindada

## A cadeia furada (o que acontece hoje)
VP cobra o analista direto, pelo corredor
Analista entrega sem alinhar o gerente
Gerente descobre pelo PowerPoint, não pelo analista
Número sai errado — e a culpa para no mensageiro

## A defesa blindada (o protocolo)
Briefing de 3 perguntas escrito antes do pedido
Matriz RACI do entregável: dono do parâmetro declarado
Resposta pelo canal oficial, com cópia ao gerente
Cobrança encontra dono — e o número encontra escudo
```

Perceba o que as três defesas têm em comum: nenhuma exige autorização da diretoria. O analista instala o briefing na própria mesa na segunda-feira; o coordenador propõe a RACI na próxima reunião de planejamento; a blindagem começa com uma frase educada — "posso te responder por e-mail, com o [gerente] em cópia?" — dita na hora em que o atalho aparece. Proteção de gente não se pede: se constrói.

## Da Minha Trajetória

**O WHATSAPP DO DIRETOR**

Em 2019, na Stanley Black & Decker, eu era coordenador de BI e vivia a regra que eu mesmo tinha instituído: número sério se pedia por e-mail, com contexto. Numa quinta-feira, às 17h40, o diretor comercial me chamou no WhatsApp: "preciso do realizado do mês por região, rapidinho, é pra amanhã de manhã". Recebi o elogio fácil da confiança — e cometi o erro que hoje ensino a evitar: entreguei, sem abrir o gerente da área em cópia.

Na manhã seguinte, o número que eu tinha mandado apareceu na reunião ao lado de um segundo número, da planilha do gerente, com outra regra de devolução. Os dois não batiam, e a reunião de trinta minutos virou quarenta minutos de forense. Saí da sala com o crédito intacto e o gerente com a mágoa instalada — porque eu tinha furado justamente a regra que eu escrevi. Nunca mais aceitei atalho sem cópia: "claro, diretor — te mando por e-mail em dez minutos, com o [gerente] copiado, para o número entrar no registro oficial".

**Conexão com o capítulo:** o bypass não poupa ninguém — ele apenas transfere o risco para depois. A comunicação blindada não desconfia do diretor: ela protege os dois de uma reunião que nenhum dos dois queria.

## IA em Ação — como a máquina acelera esta etapa

- **Rascunho do briefing:** peça ao modelo transformar a demanda recebida nas três perguntas do briefing, já com as respostas que o solicitante deu. Ele expõe os vazios em segundos.
- **Simulação da escada:** alimente o modelo com a exigência original e peça como ela chegaria distorcida após três níveis hierárquicos. É um raio-x do telefone sem fio antes de a demanda nascer.
- **Gerador de RACI:** descreva o entregável e os envolvidos; o modelo propõe a matriz com sugestões de aprovador e consultados. Você só confirma os nomes.
- **Limite crítico:** a máquina não sabe quem, na sua empresa, tem poder de aprovar o quê. RACI alucinada é pior que RACI nenhuma — confirmação de gente é ato humano.

## Na prática — o que fazer na segunda-feira

**Checklist de ação:**

Escreva, em uma frase, a decisão que a próxima demanda vai apoiar antes de abrir qualquer ferramenta

Liste os três últimos entregáveis seus e marque, em cada um, quem aprovou o parâmetro e quem foi consultado

Instale a regra do canal oficial com uma frase: "te respondo por e-mail, com cópia, em dez minutos"

Da próxima vez que um atalho aparecer, pergunte em voz alta: "combinamos o recorte com quem pediu?"

Se um número errado aparecer em reunião, desloque a conversa de quem errou para o que não estava combinado

## Como responderia?

*Pergunta para você: O que cada degrau da escada acrescentou ou removeu da exigência original, e qual é a falha técnica por trás disso? (na seção "O telefone sem fio: como uma exigência virou outra na escada")*

*Pergunta para você: O que o bypass resolve no minuto e o que ele destrói no mês? (na seção "O bypass: quando o diretor fura a cadeia")*

*Pergunta para você: Quais são as três defesas do protocolo e em que momento do fluxo cada uma entra? (na seção "O protocolo: briefing, RACI e comunicação blindada")*

## O que vamos ver no próximo capítulo?

O Capítulo 3 leva o mensageiro ao pior palco dos bastidores: a reunião mensal de vendas e operações, onde um dado sem fonte sistêmica ganha verniz oficial e o analista paga por um problema estrutural de captura. Você vai ver por que "e-mail enviado" não é "alinhamento feito", e vai receber a etiqueta que separa o dado que fecha do dado que apenas direciona. Guarde deste capítulo uma só coisa: exigência escrita, canal único e dono declarado são a blindagem do profissional — e elas se instalam sem pedir permissão.

## Referências

[1] Gene Kim, Kevin Behr e George Spafford. The Phoenix Project. 2013. (Fluxo e handoff: a exigência que atravessa áreas sem dono definido é o gargalo clássico — base da analogia do telefone sem fio.)

[2] Matthew Skelton e Manuel Pais. Team Topologies. 2019. (Fronteiras de time e sobrecarga cognitiva: o bypass hierárquico como interrupção que quebra o fluxo de quem trabalha.)

[3] Andy S. Grove. High Output Management. 1983. (Delegação com output definido e reuniões 1:1 como canal — a alternativa saudável ao atalho do corredor.)

[4] Kim Scott. Radical Candor. 2017. (Conversa direta com cuidado pessoal: como dizer "preciso disso por escrito" sem soar desconfiança.)

[5] DAMA-DMBOK. Data Management Body of Knowledge. (Papéis e responsabilidades: a linhagem da Matriz RACI aplicada a dados — Dono do Dado aprova, Guardião confirma.)