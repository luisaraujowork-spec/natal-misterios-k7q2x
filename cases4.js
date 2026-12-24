/* Casos 9 e 10 */
CASOS.push(

/* =====================================================================
   CASO 9 - O Menino Jesus Desaparecido (culpado: Quim)
   Linha A (provas): 1 -> 2 -> 4 -> 8 -> 9 (precisa da 6) -> 10
   Linha B (pessoas): 1 -> 3 -> 5 -> 6 -> 7
   ===================================================================== */
{
  id: 'c9',
  titulo: 'O Menino Jesus Desaparecido',
  icone: '👼',
  duracao: '60 a 90 min',
  resumo: 'Faltam 57 minutos para a meia-noite e a manjedoura do presépio está vazia. Sem Menino, não há Natal.',
  intro: `
    <p><b>24 de dezembro, 23h03, loja da Tia Maria.</b> O presépio da montra é o orgulho da Maria (Lindex): musgo da horta, Reis Magos, burro, vaca e um <b>Menino Jesus</b> de barro que já tem mais anos do que muitos primos.</p>
    <p>É tradição: <b>à meia-noite em ponto</b>, o mais novo da família põe o Menino na manjedoura. Este ano é a Alice, ao colo do Claudio. (O Tiago já avisou que, para o ano, é o Tomé. Ninguém comentou.)</p>
    <p>Mas às 23h03 a Maria olhou para a montra e gelou: <b>a manjedoura está vazia</b>. Alguém levou o Menino Jesus. <b>A vossa missão:</b> descobrir <b>quem</b> o levou, <b>como</b> e <b>porquê</b>, antes da meia-noite.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id: 'quim', nome: 'Quim', alcunha: 'Serrote', emoji: '🧱', cor: '#8d6e63',
      traco: 'Visto pela última vez: "a ir buscar lenha", há 40 minutos.',
      desc: 'Ex-fuzileiro, trolha, sabe a data de todas as batalhas de Portugal.',
      dito: '"Fui buscar lenha à garagem. Demorei porque nesta família ninguém sabe empilhar lenha. Nem História, já agora. Aposto que nenhum de vocês sabe em que ano foi Aljubarrota."' },
    { id: 'ze', nome: 'Zé', alcunha: 'Matrículas', emoji: '🚗', cor: '#546e7a',
      traco: 'Sabe de cor 300 matrículas. Não sabe onde pôs os óculos.',
      desc: 'Ex-paraquedista, ex-mecânico, ex-presidente da Junta. Ex-tudo, menos ex-falador.',
      dito: '"Não saí da mesa. Estive a contar à Isabel as matrículas de todos os carros da Junta, de 1998 a 2013. Por ordem alfabética e depois por cilindrada, que é como se deve."' },
    { id: 'isabel', nome: 'Isabel', alcunha: 'Bli Ba Ba', emoji: '📣', cor: '#ec407a',
      traco: 'Fala baixo: nunca. Ouvida em Fafe: duas vezes esta noite.',
      desc: 'A mais expressiva da família. Casou este ano e ainda conta o casamento a quem passa.',
      dito: '"EU VI O MENINO! Às 22h30 estava lá, deitadinho na palha! Juro pelo meu bouquet!"' },
    { id: 'fabio', nome: 'Fábio', alcunha: 'Cavalinho', emoji: '💎', cor: '#7e57c2',
      traco: 'Piercings: muitos. Mensagens por responder: mais ainda.',
      desc: 'O homem dos piercings, parte-corações oficial da família.',
      dito: '"Passei a noite no pátio ao telemóvel. Não é fácil ser eu, tenho muita gente para responder. Até o Menino Jesus me deixou em visto."' },
    { id: 'nelo', nome: 'Nelo', alcunha: 'Gatinha Lambona', emoji: '🪚', cor: '#ffb300',
      traco: 'Cheira a serradura e a frango da Póvoa. Ao mesmo tempo.',
      desc: 'Carpinteiro. Se for de madeira, ele faz. Se for frango, ele come.',
      dito: '"Estive na churrasqueira com o frango. O frango não sai sozinho do lume, ao contrário de certos Meninos."' },
    { id: 'tiago', nome: 'Tiago', alcunha: 'Joed', emoji: '🍼', cor: '#43a047',
      traco: 'Frase da noite: "Para o ano é o Tomé."',
      desc: 'Engenheiro mecânico, pai do Tomé. Rival do Claudio no padel e agora também na paternidade.',
      dito: '"Eu só disse que o Tomé tem mais jeito para pôr o Menino. Isso não é crime, é ciência."' },
    { id: 'claudio', nome: 'Claudio', alcunha: 'Lau Lau', emoji: '📺', cor: '#1e88e5',
      traco: 'Pai da Alice. Já tem 400 fotos dela. Só hoje.',
      desc: 'O homem da informática e das TVs "alternativas". Pai babado a tempo inteiro.',
      dito: '"A Alice só nasce uma igual de 100 em 100 anos. Ela merece pôr o Menino. Eu não toquei em nada! E se quiserem ver a Missa do Galo em 4K, eu tenho um canal… alternativo."' },
    { id: 'leo', nome: 'Leo', alcunha: '', emoji: '⚽', cor: '#e53935',
      traco: 'Herói: Cristiano Ronaldo. Segundo herói: Cristiano Ronaldo.',
      desc: 'O craque da família, futuro jogador da seleção.',
      dito: '"Eu não levei Menino nenhum! Quer dizer… não levei. Pus. É diferente."' }
  ],
  pistas: [
    { id: 1, titulo: 'O alerta da Tia Maria', emoji: '📱', tipo: 'msg',
      texto: `<p>Mensagem no grupo da família, 23h04, toda em maiúsculas:</p>
        <blockquote><b>Maria:</b> QUEM LEVOU O MENINO JESUS?? Tirei a foto ao presépio às <b>21h30</b> e estava TUDO: o Menino, a Nossa Senhora, o São José, os <b>3</b> Reis Magos, os <b>2</b> pastores, as <b>4</b> ovelhas, o burro e a vaca. Agora falta o Menino. Ninguém sai da mesa até ele aparecer!!</blockquote>
        <blockquote><b>Pedro:</b> Eu não fui. Mas se tivesse sido, tinha-o escondido melhor. Sou o melhor a esconder coisas.</blockquote>
        <blockquote><b>Maria:</b> Tu só és o melhor a esconder cheiros, Pedro. E nem isso.</blockquote>
        <blockquote><b>Zé:</b> Alguém viu um carro a fugir? Deem-me só a matrícula, que eu trato do resto.</blockquote>
        <blockquote><b>Paulo:</b> 👍 <i>(enviado a dormir)</i></blockquote>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> quantas figuras ficaram no presépio depois de o Menino desaparecer?</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> a que horas tirou a Maria a foto ao presépio completo? (4 dígitos, sem os dois-pontos)</div>` },
    { id: 2, titulo: 'A cena do crime: o presépio', codigo: 'MTM=', /* 13 */ emoji: '🐑', tipo: 'objeto',
      texto: `<p>A manjedoura está vazia, mas a palhinha está intacta: quem levou o Menino fê-lo com calma. Ao lado, o <b>paninho branco</b> do Menino foi <b>dobrado em quatro, cantos certinhos</b>, à maneira da tropa.</p>
        <p>À volta da manjedoura há um <b>pó cinzento e áspero</b>, que não é musgo nem areia: onde caiu uma gota da rega do musgo, o pó ficou <b>rijo como pedra</b>.</p>
        <p>No cartão do estábulo, alguém escreveu a lápis grosso, mesmo ao lado da manjedoura: <b>"7 x 4"</b>.</p>
        <p>E no musgo, quase escondida, brilha uma <b>argolinha prateada</b>.</p>
        <p class="nota">O burro e a vaca foram interrogados e recusaram-se a prestar declarações sem advogado. Típico.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> faz a conta que está escrita a lápis no cartão do estábulo.</div>` },
    { id: 3, titulo: 'As duas fotografias', codigo: 'MjEzMA==', /* 2130 */ emoji: '📸', tipo: 'foto',
      texto: `<p><b>Foto 1 (Maria, 21h30):</b> o presépio completo, Menino na manjedoura. Ao fundo, a lareira com <b>3 achas</b> a arder.</p>
        <p><b>Foto 2 (selfie da Isabel, 22h15):</b> a Isabel e o pai, o Zé, à mesa, a fazer caretas. Atrás deles, a montra do presépio, bem nítida: a <b>manjedoura já está vazia</b>.</p>
        <p class="nota">Ou seja, o Menino desapareceu entre as duas fotos. E o Zé estava à mesa às 22h15, de boca aberta (a dizer uma matrícula, presume-se).</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> quantos minutos passaram entre a foto 1 e a foto 2?</div>`,
      revela: { ze: 'Está na selfie das 22h15, à mesa, com a Isabel.' } },
    { id: 4, titulo: 'A argola no musgo', codigo: 'Mjg=', /* 7 x 4 = 28 */ emoji: '💍', tipo: 'objeto',
      texto: `<p>A argolinha prateada do musgo é um <b>piercing</b>. Na família só há um suspeito com mais furos do que um passador.</p>
        <p>Por dentro da argola está gravado: <b>6 · 1 · 2 · 9 · 15</b></p>
        <p>Mas a Maria lembra-se: <i>"Às 16h o Fábio ajudou-me a pôr o musgo e queixou-se que tinha perdido uma argola. Andámos meia hora à procura!"</i> Há até uma foto da montagem das 16h12: o Fábio, de musgo na mão, com uma orelha com menos brilho do que a outra.</p>
        <p class="nota">A argola está lá desde a tarde. Às 21h30 o Menino ainda estava na manjedoura, por isso ela não prova nada. (O Fábio, aliviado: "Ainda bem, já me estava a faltar a argola da sorte. Agora sim, posso voltar a partir corações.")</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> decifra o que está gravado na argola (A=1, B=2, C=3…).</div>`,
      revela: { fabio: 'A argola caiu às 16h, quando ajudou a montar o presépio. Pista falsa.' } },
    { id: 5, titulo: 'O testemunho da Isabel', codigo: 'NDU=', /* 45 */ emoji: '🗣️', tipo: 'testemunho',
      texto: `<p>A Isabel, num tom que se ouve na Câmara de Guimarães:</p>
        <blockquote>"Às <b>22h30</b> fui à montra e VI O MENINO! Deitadinho na palha, de <b>braços abertos</b>, todo contente! E o meu pai não se levantou da mesa desde as nove e meia: recitou-me <b>37 matrículas</b> dos carros da Junta. Eu contei. Foi a noite mais longa da minha vida, e olhem que eu casei este ano!"</blockquote>
        <p class="nota">Mas a selfie das 22h15 mostra a manjedoura vazia… Alguém está enganado. Ou alguma coisa estava na manjedoura que não era o Menino.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> soma o número de matrículas que o Zé recitou com os minutos da hora a que a Isabel diz ter visto o Menino.</div>`,
      revela: { isabel: 'Esteve à mesa com o pai. É testemunha, não culpada (embora tenha visto mal).', ze: 'A Isabel confirma: não saiu da mesa desde as 21h30.' } },
    { id: 6, titulo: 'A confissão do Leo', codigo: 'Njc=', /* 37 + 30 = 67 */ emoji: '🧒', tipo: 'testemunho',
      texto: `<p>O Leo, a olhar para os sapatos:</p>
        <blockquote>"Pronto, fui eu… mas não fui eu! Às <b>22h05</b> fui ao carro buscar a minha figurinha do Cristiano Ronaldo. Quando voltei, às <b>22h20</b>, a manjedoura <b>já estava vazia</b>. Achei piada e pus lá o CR7, deitado na palha, de braços abertos a fazer o <i>SIUUU</i>. Tem o <b>7</b> nas costas. Às <b>22h45</b> ouvi a Tia Maria a vir e tirei-o à pressa."</blockquote>
        <blockquote>"Ah, e às 22h05, quando ia para o carro, cruzei-me no corredor com um tio que vinha <b>da porta da garagem</b>, com um balde, a <b>cantarolar um hino da tropa</b> e a sacudir das mãos um <b>pó cinzento</b>. Estava de costas, não vi qual era."</blockquote>
        <p class="nota">Está resolvido o mistério da Isabel: às 22h30 ela viu o CR7, não o Menino. (Ouvido em declarações, o CR7 limitou-se a dizer "SIUUU". O advogado dele não comenta.)</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> multiplica os minutos que o CR7 esteve na manjedoura pelo número que ele tem nas costas.</div>`,
      revela: { leo: 'Pôs o CR7 na manjedoura às 22h20, quando ela JÁ estava vazia. Brincalhão, não ladrão.' } },
    { id: 7, titulo: 'A videochamada dos pais babados', codigo: 'MTc1', /* 25 x 7 = 175 */ emoji: '👶', tipo: 'registo',
      texto: `<p>Das <b>21h50 às 22h25</b>, o Claudio e o Tiago estiveram no quarto dos fundos numa videochamada com a Tita e a Teira, que não puderam vir. A chamada ficou gravada inteira:</p>
        <blockquote><b>Claudio:</b> Olhem a Alice a dormir, parece um anjo.<br><b>Tiago:</b> O Tomé também está a dormir. Melhor. Com mais técnica.<br><b>Tita:</b> Vocês estão a competir a ver qual bebé dorme melhor?<br><b>Os dois:</b> Sim.<br><b>Teira:</b> E quem está a ganhar?<br><b>Claudio:</b> A Alice.<br><b>Tiago:</b> O Tomé. Por pontos.</blockquote>
        <p class="nota">O Tiago queria mesmo que fosse o Tomé a pôr o Menino, mas é difícil roubar um Menino Jesus com um bebé ao colo e a Tita a filmar. Os dois nunca saíram do ecrã.</p>`,
      revela: { tiago: 'Na videochamada das 21h50 às 22h25, com o Tomé ao colo. A rivalidade é real, o roubo não.', claudio: 'Na videochamada das 21h50 às 22h25, com a Alice ao colo.' } },
    { id: 8, titulo: 'O saco do Nelo', codigo: 'ZmFiaW8=', /* fabio */ emoji: '🪵', tipo: 'objeto',
      texto: `<p>No saco do Nelo, debaixo da mesa, há uma coisa muito suspeita: uma <b>manjedoura de madeira</b> pequenina, feita à mão! Ainda tem <b>serradura</b>.</p>
        <p>O Nelo, ofendido: <i>"São <b>dois berços</b> iguais para os bonecos da Alice e do Tomé. Iguais! Para não haver guerras."</i> E é verdade: há dois, embrulhados, com os nomes.</p>
        <p>Além disso, o Pedro jura (e há uma foto do frango às 22h10 a provar) que o Nelo esteve na churrasqueira das 21h40 às 22h40, sem largar o frango. ("Eu teria assado melhor, mas pronto, o álibi é dele.")</p>
        <p class="nota">A serradura é <b>amarela, fina e leve</b>. O pó do presépio era cinzento, áspero e endurecia com água. Não é o mesmo pó.</p>
        <p>O Nelo acrescenta: <i>"Se querem a lenha, está na garagem. Mas a porta tem cadeado de 4 dígitos, e o código muda sempre para a hora a que alguém foi visto a sair de lá pela última vez. Manias do Zé."</i></p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> a que horas foi alguém visto a sair da garagem? (4 dígitos; a resposta está na outra linha de investigação)</div>`,
      revela: { nelo: 'Na churrasqueira das 21h40 às 22h40. A manjedoura de madeira são berços para os bebés.' } },
    { id: 9, titulo: 'A garagem', codigo: 'MjIwNQ==', /* 2205 */ emoji: '🏚️', tipo: 'foto',
      texto: `<p>Na bancada da garagem, ainda húmida, está uma <b>manjedoura nova em cimento e tijolo burro</b>, feita com perfeição. Ao lado: um balde, uma colher de trolha, um nível e um molde de cartão onde se lê <b>"7 x 4"</b>.</p>
        <p>O monte de <b>lenha está intacto</b>, coberto de teias. Ninguém lhe tocou hoje (e na sala a lareira continua com as mesmas 3 achas da foto das 21h30).</p>
        <p>Aberto na bancada, um livro: <i>"Tradições de Natal em Portugal"</i>. Uma frase sublinhada três vezes: <b>"O Menino Jesus só se deita na manjedoura à meia-noite. Antes disso, a manjedoura fica vazia."</b></p>
        <p>No saco do cimento, uma lista de obra:</p>
        <blockquote>Massa rápida (1 saco)<br>Esquadro<br>Ir molhar os tijolos<br>Água (2 baldes)<br>Nível de bolha<br>Ovelha a mais? Não, deixar estar<br>Ir à sala sem ninguém ver<br>Tijolo burro (6)<br>Espátula</blockquote>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> junta as primeiras letras de cada linha da lista de obra.</div>` },
    { id: 10, titulo: 'O bolso do casaco camuflado', codigo: 'bWVpYW5vaXRl', /* meianoite */ emoji: '🧥', tipo: 'objeto',
      texto: `<p>No cabide da entrada, um casaco com o emblema dos <b>Fuzileiros</b>. No bolso de dentro, embrulhado num lenço: <b>o Menino Jesus</b>, são e salvo. E um bilhete, em letra de quem aprendeu a escrever na tropa:</p>
        <blockquote>"Nesta família ninguém sabe História. O Menino só nasce à meia-noite! Até lá, manjedoura VAZIA, como manda a tradição. Às 23h59 entro com o Menino e com a manjedoura nova, em cimento, à prova de bebés e de primos. Vai ser uma obra. — Q."</blockquote>
        <p class="nota">Medidas da manjedoura velha tiradas a lápis, cimento nas mãos, hino da tropa, paninho dobrado à militar e uma lenha que nunca foi buscada. (O pó cinzento era cimento. O dono do casaco chama-lhe "pó de Natal".)</p>` }
  ],
  perguntas: [
    { id: 'quem', texto: 'Quem levou o Menino Jesus?', opcoes: [
      { id: 'quim', t: 'Quim (Serrote)' }, { id: 'ze', t: 'Zé (Matrículas)' }, { id: 'isabel', t: 'Isabel (Bli Ba Ba)' },
      { id: 'fabio', t: 'Fábio (Cavalinho)' }, { id: 'nelo', t: 'Nelo (Gatinha Lambona)' }, { id: 'tiago', t: 'Tiago (Joed)' },
      { id: 'claudio', t: 'Claudio (Lau Lau)' }, { id: 'leo', t: 'Leo' } ], certa: 'cXVpbQ==' },
    { id: 'como', texto: 'Como o fez?', opcoes: [
      { id: 'a', t: 'Trocou-o pela figurinha do Cristiano Ronaldo' },
      { id: 'b', t: 'Tirou as medidas à manjedoura, levou o Menino no bolso do casaco e foi para a garagem fazer uma manjedoura nova em cimento' },
      { id: 'c', t: 'Escondeu-o dentro de um dos berços de madeira para os bebés' },
      { id: 'd', t: 'Enterrou-o no musgo, debaixo da argola' } ], certa: 'Yg==' },
    { id: 'porque', texto: 'Porquê?', opcoes: [
      { id: 'a', t: 'Para que fosse o Tomé, e não a Alice, a pôr o Menino' },
      { id: 'b', t: 'Para o levar para Fafe como recordação' },
      { id: 'c', t: 'Para vingar a derrota no padel' },
      { id: 'd', t: 'Porque, segundo a tradição, o Menino só vai para a manjedoura à meia-noite, e queria estreá-lo numa manjedoura nova feita por ele' } ], certa: 'ZA==' }
  ],
  dicas: [
    'A Isabel e a selfie contradizem-se. Uma das duas viu outra coisa na manjedoura: quem é que tinha uma figurinha consigo?',
    'O pó cinzento endurece com água. Isso não é serradura nem pó de bebé. Que profissão anda sempre com esse pó nas mãos?',
    'Dois tios ex-militares dobram panos à tropa. Um tem álibi (está numa foto e foi vigiado pela filha). O outro foi "buscar lenha"… e a lenha está intacta.'
  ],
  epilogo: `
    <p>🧱 <b>Foi o Quim (Serrote)!</b></p>
    <p>Grande apreciador de História, o Quim decidiu que este ano o presépio ia ser <b>como manda a tradição</b>: manjedoura vazia até à meia-noite. E já que estava com a mão na massa (literalmente), mediu a manjedoura velha (<b>7 x 4</b>), meteu o Menino no bolso do casaco camuflado e foi para a garagem fazer uma <b>manjedoura nova em cimento e tijolo burro</b>, "à prova de bebés".</p>
    <p>Desculpa oficial: "fui buscar lenha". A lenha ficou intacta. Pelo caminho, o Leo pôs o CR7 na palha e a Isabel jurou que tinha visto o Menino "de braços abertos". Pistas falsas: a argola do Fábio (caiu às 16h) e os berços do Nelo (são prendas para os bebés).</p>
    <p class="castigo">⚖️ <b>Castigo sugerido:</b> à meia-noite, o Quim entra na sala em <b>marcha de fuzileiro</b>, a cantarolar o hino da tropa, com o Menino numa mão e a manjedoura de cimento na outra (o Leo faz de porta-estandarte com o CR7). Ajuda a Alice <b>e o Tomé</b> (os dois, para não haver guerras) a pôr o Menino no sítio e dá uma <b>aula de História de 2 minutos</b> sobre a tradição. <b>Sem falar de batalhas.</b> Por cada batalha que lhe escapar, faz 5 flexões à moda da tropa. No fim, toda a família responde em coro: <i>"Sim, meu Comandante!"</i></p>
    <p>🏆 <b>Prémio especial:</b> a equipa mais rápida recebe o <b>Troféu Sherlock de Cimento Armado</b>, "à prova de bebés e de primos". A equipa com mais acusações falhadas leva a <b>Medalha Leo de Mérito: acusou toda a gente, mas com muita convicção</b>, e tem de fazer o <i>SIUUU</i> em grupo.</p>`
},

/* =====================================================================
   CASO 10 - O Bolo-Rei Sem Fava (culpada: Isabel)  [NÍVEL DIFÍCIL]
   Linha A (o bolo):   1 -> 2 -> 4 -> 6 -> 8
   Linha B (pessoas):  1 -> 3 -> 5 -> 7 -> 9 -> 10 (precisa da 6) -> 11
   ===================================================================== */
{
  id: 'c10',
  titulo: 'O Bolo-Rei Sem Fava',
  icone: '👑',
  duracao: '75 a 90 min',
  resumo: '⭐ Nível difícil. Quem tiver a fava recebe o Natal de 2027. Cortou-se o bolo-rei… e não havia fava.',
  intro: `
    <p><b>24 de dezembro, 23h40, loja da Tia Maria.</b> Ao jantar, a Maria (Lindex) anunciou a grande novidade: <i>"Faço o Natal há 20 anos. Este ano decide o bolo-rei: <b>quem apanhar a fava recebe a família no Natal de 2027</b>!"</i> O Pedro aplaudiu ("vai calhar ao melhor, ou seja, a mim").</p>
    <p>O bolo-rei foi feito pela Mariana (Marionota), a melhor pasteleira da família. Às 23h40 cortou-se à frente de todos. Saiu o brinde. <b>A fava não saiu.</b> Ninguém a encontrou.</p>
    <p>A Mariana jura que a pôs. Alguém tirou a fava do bolo. <b>A vossa missão:</b> descobrir <b>quem</b>, <b>como</b> e <b>porquê</b>. Atenção: <b>este caso é mais difícil</b>. Leiam cada palavra e desconfiem de quem fala alto… e de quem fala baixo.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id: 'isabel', nome: 'Isabel', alcunha: 'Bli Ba Ba', emoji: '📣', cor: '#ec407a',
      traco: 'Casou este ano. Casa nova. Voz de estádio.',
      desc: 'A mais expressiva da família. Trabalha na Câmara de Guimarães e fala alto como quem respira.',
      dito: '"Eu estive LÁ FORA ao telefone com o meu mano Guito das 22h30 às 22h50! Toda a gente me deve ter ouvido!"' },
    { id: 'pedro', nome: 'Pedro', alcunha: 'Lampa', emoji: '💨', cor: '#8e24aa',
      traco: 'Quer receber o Natal de 2027. "Vai ser o melhor de sempre."',
      desc: 'Diz que é o melhor em tudo. Rival oficial da Maria. Deixa rasto aromático.',
      dito: '"Se eu quisesse a fava, a fava vinha ter comigo. Sou o melhor a ter sorte. E a fazer bolo-rei. E a comer bolo-rei. E a digerir bolo-rei… isso já é outra conversa."' },
    { id: 'maria', nome: 'Maria', alcunha: 'Lindex', emoji: '👩‍🍳', cor: '#d81b60',
      traco: 'Anfitriã há 20 anos. Diz que quer descansar. Ninguém acredita.',
      desc: 'Empresária da confeção, dona da casa e das regras.',
      dito: '"Fui eu que inventei a regra, ia agora tirar a fava? Eu quero é ir a casa de alguém, para variar!"' },
    { id: 'mariana', nome: 'Mariana', alcunha: 'Marionota', emoji: '🎂', cor: '#fdd835',
      traco: 'Única loira da família. Casa para o ano. Nunca falha uma receita.',
      desc: 'A melhor pasteleira da família. Fez o bolo-rei de raiz.',
      dito: '"Eu pus a fava! Tirei foto! Isto é um ataque à minha reputação de pasteleira!"' },
    { id: 'danny', nome: 'Danny', alcunha: 'Fintaz', emoji: '✈️', cor: '#00897b',
      traco: 'Bilhete Porto–Luanda no bolso. Raquete de padel na mala.',
      desc: 'Ex-paraquedista, empresário em Angola, dos melhores no padel.',
      dito: '"Se a fava me calhar, o Natal de 2027 é em Luanda! Tragam calções."' },
    { id: 'catarina', nome: 'Catarina', alcunha: 'Zota', emoji: '🏋️', cor: '#fb8c00',
      traco: 'Faz flexões entre o bacalhau e o bolo-rei.',
      desc: 'Crossfit, trabalho remoto, dieta em constante mudança.',
      dito: '"Eu nem como bolo-rei, tem frutas cristalizadas. Quer dizer… só uma fatia. Pequena. Duas. E se houver arroz de cabidela a seguir, ninguém precisa de saber."' },
    { id: 'bruno', nome: 'Bruno', alcunha: 'Secas', emoji: '🌲', cor: '#5d4037',
      traco: 'Vegan. Não come bolo-rei. Por isso fez a autópsia.',
      desc: 'Alto como uma estaca, cansa-se mentalmente. Escreve com números para poupar energia.',
      dito: '"Eu não toco em bolo-rei, tem ovos e manteiga. Mas sei contar fatias. Cansa, mas sei. Depois desta autópsia preciso de uma sesta. Mental."' },
    { id: 'paulo', nome: 'Paulo', alcunha: 'Baresi / Fantasma', emoji: '👻', cor: '#90a4ae',
      traco: 'Adormeceu na cozinha às 22h00, ao lado do bolo.',
      desc: 'Sapateiro. Adormece em todos os convívios, de preferência perto da comida.',
      dito: '"Zzz… hã? Bolo? Eu só sonhei com ovelhas. E com o Pai Natal a provar o bolo."' }
  ],
  pistas: [
    { id: 1, titulo: 'O escândalo da fava', emoji: '📱', tipo: 'msg',
      texto: `<p>Grupo da família, 23h52:</p>
        <blockquote><b>Maria:</b> Cortei o bolo-rei às <b>23h40</b>, em <b>16 fatias</b>, à frente de toda a gente. O brinde saiu ao Leo, na fatia nº <b>9</b> (o miúdo tem sorte para tudo). FAVA: NINGUÉM!! Alguém está a fazer batota.</blockquote>
        <blockquote><b>Mariana:</b> Pus a fava e o brinde na massa às <b>18h00</b> e tirei foto. Eu não falho.</blockquote>
        <blockquote><b>Pedro:</b> Isto é um complô para eu não receber o Natal. Toda a gente sabe que eu era o melhor anfitrião.</blockquote>
        <blockquote><b>Maria:</b> Melhor anfitrião? Tu ias receber a família e ninguém aguentava lá estar por causa do cheiro.</blockquote>
        <blockquote><b>Pedro:</b> Olha quem fala. 💨</blockquote>
        <blockquote><b>Paulo:</b> Que fava? Acordei agora. Já é Ano Novo?</blockquote>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> escreve o número da fatia onde saiu o brinde, seguido do número total de fatias (ex.: fatia 3 de 12 → 312).</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> a que horas pôs a Mariana a fava na massa? (4 dígitos)</div>` },
    { id: 2, titulo: 'A autópsia do bolo-rei', codigo: 'OTE2', /* 916 */ emoji: '🔪', tipo: 'objeto',
      texto: `<p>O Bruno, que é vegan e não come bolo-rei, foi nomeado legista. Esfarelou as 16 fatias, uma a uma, de luvas de lavar a loiça e cara de quem está a mexer em lixo tóxico. Teve de se deitar a meio, cansado mentalmente. Nada de fava.</p>
        <p>Mas na <b>base</b> do bolo, entre a fatia 4 e a 5, encontrou um <b>buraquinho redondo</b> do tamanho de uma fava, tapado por baixo com uma <b>cereja cristalizada</b> colada. Por cima, o bolo estava perfeito.</p>
        <p>As bordas do buraco estão <b>secas e duras</b>: foi feito muito antes do corte, enquanto o bolo arrefecia na cozinha.</p>
        <p>As notas do Bruno (escreve com números, diz que cansa menos):</p>
        <blockquote>Fatias: 16. Fava: 0. Buraco: 1. Ferramenta usada: <b>6 - 1 - 3 - 1</b> (pela marca do corte).</blockquote>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> que ferramenta usou quem fez o buraco? Decifra as notas do Bruno (A=1, B=2…).</div>` },
    { id: 3, titulo: 'A foto das 18h00 da Mariana', codigo: 'MTgwMA==', /* 1800 */ emoji: '📸', tipo: 'foto',
      texto: `<p>Foto da Mariana, 18h00: a massa do bolo-rei e, bem visíveis, <b>1 fava</b> e <b>1 brinde</b> (um sapatinho de loiça) a entrar na massa. Prova de que a fava foi mesmo posta.</p>
        <p>Segunda foto, <b>19h30</b>: o bolo acabado de sair do forno, a arrefecer no balcão da <b>cozinha</b>, ao lado da cadeira onde o Tio Paulo já bocejava.</p>
        <p class="nota">Mariana: "Avisei toda a gente: o bolo fica na cozinha e NINGUÉM lhe mexe até ao corte."</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> quantos minutos esteve o bolo desde que saiu do forno até ser cortado?</div>` },
    { id: 4, titulo: 'A gaveta das facas', codigo: 'ZmFjYQ==', /* faca */ emoji: '🍴', tipo: 'objeto',
      texto: `<p>O faqueiro da Maria tem <b>12 facas de manteiga</b>. Na gaveta estão <b>11</b>.</p>
        <p>A 12.ª está no fundo do lava-loiça, com migalhas de bolo-rei. Na ponta da lâmina ficou colado um <b>lasquinho de verniz de unhas cor de bordeaux, com brilhantes</b>.</p>
        <p class="nota">Quem esgravatou o bolo estragou o verniz de uma unha. (A Maria está mais escandalizada com a faca no lava-loiça por lavar do que com a fava desaparecida.)</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> multiplica o número total de facas do faqueiro pelo número de facas que estavam na gaveta.</div>` },
    { id: 5, titulo: 'A folha da sueca', codigo: 'MjUw', /* 19h30 -> 23h40 = 250 min */ emoji: '🃏', tipo: 'registo',
      texto: `<p>Na mesa grande jogou-se sueca das <b>22h15 às 23h05</b>: <b>Maria e Pedro</b> contra <b>Zé e Nelo</b>. O Bruno não jogou (cansa-se mentalmente) mas apontou tudo, com a hora de cada jogo.</p>
        <blockquote>Maria/Pedro: <b>4 jogos</b> · Zé/Nelo: <b>3 jogos</b><br>Ninguém se levantou. (O Pedro levantou-se uma vez, mas foi só para festejar.)</blockquote>
        <p>Entre jogos, o Pedro mostrou a toda a gente uma encomenda no telemóvel: <i>"3 favas de loiça, entrega prevista: 27 de dezembro"</i>. "Para o ano faço batota como deve ser", disse. "Sou o melhor a fazer batota." (A Maria: "Isso ninguém contesta.")</p>
        <p class="nota">O Pedro tem vontade de batota, mas as favas dele ainda nem chegaram, e quem queria a fava ia querer pô-la, não tirá-la. E esteve sempre à mesa.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> multiplica os jogos ganhos pela dupla vencedora pelos da perdedora e soma os minutos que durou a sueca.</div>`,
      revela: { maria: 'A jogar sueca das 22h15 às 23h05, sem se levantar.', pedro: 'A jogar sueca. As favas falsas dele só chegam dia 27. Pista falsa.', bruno: 'A apontar a sueca das 22h15 às 23h05.' } },
    { id: 6, titulo: 'O sonho do Fantasma', codigo: 'MTMy', /* 12 x 11 = 132 */ emoji: '😴', tipo: 'audio',
      texto: `<p>O Paulo adormeceu às 22h00 na cadeira da cozinha, ao lado do bolo. O smartwatch regista: sono profundo das 22h00 às 23h30, com <b>um despertar de 1 minuto às 22h37</b>.</p>
        <blockquote>"Abri um olho e vi uma mão a esgravatar o bolo <b>por baixo</b>, com uma faquinha. Unhas escuras e um <b>anel liso, sem pedra nenhuma, novinho, a brilhar</b>. E uma voz muito baixinha: <i>'shhh… não acordes o Fantasma…'</i>. Contei <b>48 ovelhas</b> e voltei a dormir. Pensei que era o Pai Natal a provar o bolo."</blockquote>
        <p>O smartwatch, no fim da noite, atribuiu-lhe a medalha <i>"Dorminhoco do Ano"</i>. Pela sexta vez seguida.</p>
        <p class="nota">O Paulo não fez nada: esteve a dormir, e a voz falou dele na terceira pessoa.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> quantas ovelhas contou o Paulo para voltar a adormecer?</div>`,
      revela: { paulo: 'A dormir na cozinha (smartwatch). É a testemunha, não o culpado.' } },
    { id: 7, titulo: 'O desafio das flexões no pátio', codigo: 'NjI=', /* 4 x 3 + 50 = 62 */ emoji: '💪', tipo: 'foto',
      texto: `<p>Das <b>22h25 às 22h55</b>, no pátio, os irmãos Danny e Catarina fizeram um "desafio de flexões". A Mariana filmou tudo, sem cortes; o Zé Pedro (triatleta) foi o árbitro.</p>
        <blockquote>Resultado final: Danny <b>57</b> flexões · Catarina <b>64</b> flexões. (O Danny pediu recontagem. Foi negada. Pediu VAR. Também foi negado.)</blockquote>
        <p>O Danny confessa: "Se a fava me calhasse, até gostava. Natal em Luanda! Para quê tirá-la?" Tem o bilhete de avião para dia 26 no bolso, nada mais.</p>
        <p>E o Zé Pedro acrescenta: <i>"Estive no pátio das 22h25 às 22h55 e a Isabel <b>não</b> esteve lá fora ao telefone. A Isabel! Ouve-se de Guimarães a Fafe. Se ela tivesse falado ao telefone no pátio, eu sabia o assunto de cor."</i></p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> quantas flexões fizeram os dois irmãos, ao todo?</div>`,
      revela: { danny: 'No pátio a fazer flexões das 22h25 às 22h55 (vídeo). E até queria a fava. Pista falsa.', catarina: 'No pátio a fazer flexões das 22h25 às 22h55 (vídeo).', mariana: 'A filmar as flexões no pátio das 22h25 às 22h55.' } },
    { id: 8, titulo: 'A manicure de Natal', codigo: 'NDg=', /* 48 */ emoji: '💅', tipo: 'foto',
      texto: `<p>Publicação da Mariana às 17h, com uma foto de duas mãos lado a lado:</p>
        <blockquote>"Eu e a prima Isabel fizemos as unhas <b>iguais</b> para a consoada: <b>bordeaux com brilhantes</b> 💅 Mais ninguém quis, azar o deles!"</blockquote>
        <p>Na foto vê-se bem: a mão da <b>Mariana</b> tem o <b>anel de noivado, com uma pedrinha</b> (casa para o ano). A mão da <b>Isabel</b> tem a <b>aliança lisa</b>, novinha (casou este ano).</p>
        <p>Comentário do Pedro na publicação: <i>"Se eu pintasse as unhas, ficavam melhores."</i> Comentário da Maria: <i>"Pinta, pinta. Ao menos ficas com as mãos ocupadas e paras com os cheirinhos."</i></p>
        <p class="nota">Só duas pessoas na família têm unhas bordeaux com brilhantes esta noite.</p>` },
    { id: 9, titulo: 'O registo de chamadas do Guito', codigo: 'MTIx', /* 57 + 64 = 121 */ emoji: '📞', tipo: 'registo',
      texto: `<p>O Guito, de África, manda uma captura de ecrã do registo de chamadas:</p>
        <blockquote>📞 <b>Isabel</b> · chamada de voz · <b>22h35 – 22h40</b> (5 min)</blockquote>
        <blockquote><b>Guito:</b> Malta, a mana falou <b>baixinho</b> a chamada toda!! Nunca na vida a ouvi falar baixo. Disse: "não posso falar alto, tenho aqui o Fantasma a dormir ao meu lado". Pensei que era código militar. Aqui em África, quando a mana liga, até os leões baixam o volume. Hoje fui eu que tive de pôr o telemóvel em alta voz.</blockquote>
        <p class="nota">A Isabel disse que esteve lá fora ao telefone das 22h30 às 22h50. O registo diz 5 minutos, não 20. E onde estava o Fantasma a dormir?</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> a que hora exata (hhmm) se ouviu o "shhh… não acordes o Fantasma"? A resposta está na outra linha de investigação.</div>` },
    { id: 10, titulo: 'A TV do Claudio', codigo: 'MjIzNw==', /* 2237 */ emoji: '📺', tipo: 'foto',
      texto: `<p>Às 23h20, sem querer, um telemóvel ligou-se à TV grande (o sistema do Claudio "liga-se a tudo, é uma maravilha"). Antes de alguém desligar, apareceu no ecrã uma nota:</p>
        <blockquote>🏡 <b>NATAL 2027 NA CASA NOVA</b><br>- mesa para 22<br>- 2 cadeirinhas de bebé (Alice e Tomé LADO A LADO, para não haver guerras)<br>- pedir ao pai para não recitar matrículas<br>- Plano: tirar a fava antes do corte e "encontrá-la" na minha fatia 😇<br>- <b>Plano F: HVBSEBS OB DBQB</b></blockquote>
        <p>O Claudio, orgulhoso: <i>"Estão a ver? O sistema não está avariado, está a <b>colaborar com a investigação</b>."</i></p>
        <p class="nota">O telemóvel tinha uma capa cor-de-rosa com brilhantes. A nota foi escrita "em código da Câmara": cada letra foi trocada pela <b>seguinte</b> do alfabeto.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 11:</b> decifra o Plano F (B=A, C=B, D=C…). Escreve só a última palavra.</div>` },
    { id: 11, titulo: 'A capa do telemóvel', codigo: 'Y2FwYQ==', /* capa */ emoji: '🫘', tipo: 'objeto',
      texto: `<p>A Maria pede, com toda a calma, para ver a capa do telemóvel cor-de-rosa. Lá dentro, entre a capa e o telemóvel: <b>a fava</b>, com migalhas de bolo-rei agarradas.</p>
        <p>E a dona do telemóvel, no volume mais alto da noite:</p>
        <blockquote>"EU SÓ QUERIA RECEBER A FAMÍLIA NA MINHA CASA NOVA! Ia pô-la na minha fatia na hora do corte… mas a Tia Maria cortou o bolo na sala e estava TODA A GENTE a olhar para mim!"</blockquote>
        <p class="nota">Problema de quem é a mais expressiva da família: toda a gente olha sempre para ela. (Ouviu-se a confissão em Fafe. O João pausou o GTA para perguntar o que se passava.)</p>` }
  ],
  perguntas: [
    { id: 'quem', texto: 'Quem tirou a fava do bolo-rei?', opcoes: [
      { id: 'isabel', t: 'Isabel (Bli Ba Ba)' }, { id: 'pedro', t: 'Pedro (Lampa)' }, { id: 'maria', t: 'Maria (Lindex)' },
      { id: 'mariana', t: 'Mariana (Marionota)' }, { id: 'danny', t: 'Danny (Fintaz)' }, { id: 'catarina', t: 'Catarina (Zota)' },
      { id: 'bruno', t: 'Bruno (Secas)' }, { id: 'paulo', t: 'Paulo (Baresi / Fantasma)' } ], certa: 'aXNhYmVs' },
    { id: 'como', texto: 'Como o fez?', opcoes: [
      { id: 'a', t: 'Engoliu a fava sem querer na fatia dela' },
      { id: 'b', t: 'Trocou o bolo-rei da Mariana por um comprado' },
      { id: 'c', t: 'Enquanto o bolo arrefecia na cozinha, tirou a fava por baixo com uma faca de manteiga e tapou o buraco com uma cereja cristalizada' },
      { id: 'd', t: 'Encomendou favas falsas para baralhar a família' } ], certa: 'Yw==' },
    { id: 'porque', texto: 'Porquê?', opcoes: [
      { id: 'a', t: 'Para não ter de receber o Natal de 2027' },
      { id: 'b', t: 'Para "encontrar" a fava na sua própria fatia e receber o Natal de 2027 na casa nova' },
      { id: 'c', t: 'Para vingar a derrota na sueca' },
      { id: 'd', t: 'Para mandar a fava ao Guito, para África' } ], certa: 'Yg==' }
  ],
  dicas: [
    'A fava foi tirada <b>antes</b> do corte, na cozinha, enquanto o bolo arrefecia. Quem é que NÃO tem álibi entre as 22h15 e as 23h05? Vejam a sueca e as flexões.',
    'O verniz bordeaux só aponta para duas pessoas. O Paulo viu um anel <b>sem pedra</b>, novinho. Qual das duas tem um anel assim?',
    'Comparem o que a Isabel diz (lá fora, 20 minutos, alto) com o Zé Pedro e o registo do Guito (5 minutos, BAIXINHO, "ao lado do Fantasma"). E onde é que o Fantasma estava a dormir?'
  ],
  epilogo: `
    <p>👑 <b>Foi a Isabel (Bli Ba Ba)!</b></p>
    <p>Recém-casada e de casa nova, a Isabel queria a todo o custo receber a família no Natal de 2027. Às 22h35 foi à cozinha, onde o bolo arrefecia ao lado do Paulo a dormir. Ao telefone com o Guito, falou <b>baixinho pela primeira vez na vida</b>, "para não acordar o Fantasma". Com uma faca de manteiga tirou a fava por baixo, estragou o verniz bordeaux na lâmina e tapou o buraco com uma cereja cristalizada. Escondeu a fava na <b>capa do telemóvel</b> e ficou à espera de a "encontrar" na sua fatia.</p>
    <p>O plano falhou por uma razão simples: quando a Isabel está na sala, <b>toda a gente olha para ela</b>. Pistas falsas: as favas encomendadas pelo Pedro (só chegam dia 27) e o bilhete para Luanda do Danny (até queria a fava). A contradição: a Isabel disse que esteve "lá fora, ao telefone, 20 minutos". Ninguém a ouviu, e foi a única vez que falou baixo.</p>
    <p class="castigo">⚖️ <b>Castigo sugerido:</b> a Isabel fica com a fava (e com o Natal de 2027!), mas tem de fazer o <b>convite oficial a toda a família a sussurrar</b>, durante 1 minuto inteiro, como se o Fantasma estivesse a dormir ao lado (e o Tio Paulo senta-se mesmo ao lado dela, de olhos fechados). Se levantar a voz, recomeça. O Pedro, como "melhor anfitrião que nunca foi", tem de se levantar e dizer em voz alta: <i>"A Isabel vai ser melhor anfitriã do que eu"</i>, sem se rir e sem largar nenhum "cheirinho" de protesto.</p>
    <p>🏆 <b>Prémio especial:</b> a equipa mais rápida ganha o <b>Troféu Fava de Ouro de Detetive Pasteleiro</b> (e o direito a escolher a primeira fatia do próximo bolo-rei). A equipa com mais acusações falhadas leva a <b>Medalha Fantasma de Participação: esteve lá a noite toda, mas não viu nada</b>.</p>`
}

);
