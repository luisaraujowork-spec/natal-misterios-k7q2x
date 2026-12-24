/* Dados dos casos. Para adicionar um caso novo, copiar a estrutura de um existente (o caso 1 é o modelo).
   - pistas[].codigo = btoa do código que abre a pista (sem codigo = abre logo); o jogo ignora maiúsculas, acentos, espaços e pontuação
   - pistas[].emoji / pistas[].tipo ('msg','foto','audio','registo','testemunho','objeto') = aspeto visual da pista
   - suspeitos[].cor / suspeitos[].traco = cor da "polaroid" e frase do cartão de suspeito
   - perguntas[].certa está em base64 só para não se ler a solução a abrir o ficheiro à pressa */
window.MODOS = [
  { id: 'solo',  nome: 'Solo',  curto: 'SOLO',  emoji: '🧍', desc: '1 pessoa' },
  { id: 'dupla', nome: 'Dupla', curto: 'DUPLA', emoji: '👥', desc: '2 pessoas' },
  { id: 'trio',  nome: 'Trio',  curto: 'TRIO',  emoji: '🔺', desc: '3 pessoas' },
  { id: 'grupo', nome: 'Grupo', curto: 'GRUPO', emoji: '🎉', desc: '4 ou mais' }
];
window.MAX_NUM = 20; /* equipas por modo (ex.: Solo 1 a Solo 20) */
window.eqId = function (modo, num) { return modo + '-' + num; };
window.eqModo = function (modo) { return MODOS.filter(function (m) { return m.id === modo; })[0]; };
window.eqLabel = function (modo, num) { var m = eqModo(modo); return m ? m.curto + ' ' + num : ''; };
/* (Legado) esconderijo de uma pista para a equipa de ordem 'ord': só para casos antigos que ainda tenham local[] */
window.localDe = function (p, ord) { return p.local ? p.local[ord % p.local.length] : ''; };

window.CASOS = [

/* =====================================================================
   CASO 1
   ===================================================================== */
{
  id: 'c1',
  titulo: 'O Fantasma da Videochamada',
  icone: '📵',
  duracao: '60 a 90 min',
  resumo: 'Alguém deitou abaixo a net no momento exato em que o Guito ligava de África. O bacalhau ficou sem público.',
  intro: `
    <p><b>24 de dezembro, 20h50, loja da Tia Maria.</b> O Guito (Pokeguito), paraquedista em missão de paz em África, tinha 10 minutos de rede para ver a família na consoada. O Claudio montou tudo: telemóvel, TV grande, bacalhau no ecrã.</p>
    <p>Às <b>20h48</b>, antes de o Guito ligar, o ecrã ficou preto: <i>"Sem ligação à Internet"</i>. O Guito ligou 6 vezes. Ninguém atendeu. Ficou a ver o vazio, de boina na cabeça, a gastar os seus 10 minutos.</p>
    <p>Reações imediatas: o Tio Pedro garantiu que, se tivesse sido ele a montar aquilo, nunca falhava. O Claudio garantiu que foi sabotagem. O Tio Paulo não garantiu nada: estava a dormir.</p>
    <p>A net só voltou às 21h03. Alguém a tirou e tentou apagar o rasto. <b>A vossa missão:</b> descobrir <b>quem</b> foi, <b>como</b> o fez e <b>porquê</b>.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id: 'claudio',  nome: 'Claudio',  alcunha: 'Lau Lau',     emoji: '📺', cor: '#3b82f6', desc: 'O homem da informática e das TVs "digamos assim, alternativas". Apanha canais que nem os próprios canais sabem que existem.',
      traco: 'Visto pela última vez: a jurar que a box "nunca falha", com três comandos na mão.',
      dito: '"Isto foi sabotagem! O meu sistema nunca falha. As minhas TVs… quer dizer, as TVs que eu instalo… nunca falham! Até a liga de futebol da Mongólia apanham!"' },
    { id: 'pedro',    nome: 'Pedro',    alcunha: 'Lampa',       emoji: '💨', cor: '#ca8a04', desc: 'Diz que é o melhor em tudo. Deixa um rasto aromático por onde passa.',
      traco: 'Visto pela última vez: na churrasqueira, a ensinar o frango a ser frango.',
      dito: '"Eu avisei que ia correr mal, sou o melhor a prever desastres. E se houve um cheirinho estranho, não fui eu. Perguntem à Maria, ela é que é a anfitriã."' },
    { id: 'leo',      nome: 'Leo',      alcunha: '',            emoji: '⚽', cor: '#16a34a', desc: 'O craque da família, futura estrela da seleção.',
      traco: 'Visto pela última vez: a fazer toques. Ainda os está a fazer.',
      dito: '"Eu? Estava a treinar para a seleção. Perguntem ao meu pé direito. O esquerdo estava de folga."' },
    { id: 'joao',     nome: 'João',     alcunha: 'Balão',       emoji: '🎮', cor: '#7c3aed', desc: 'Engenheiro, vive em Fafe, joga GTA como outros respiram.',
      traco: 'Visto pela última vez: no carro, a fugir à polícia (no GTA, esperemos).',
      dito: '"Estava no carro a roubar um helicóptero. Tudo legal. No jogo, claro. Em Fafe ninguém tem helicóptero."' },
    { id: 'bruno',    nome: 'Bruno',    alcunha: 'Secas',       emoji: '🌲', cor: '#0d9488', desc: 'Vegan, alto como uma estaca, cansa-se mentalmente.',
      traco: 'Visto pela última vez: num pufe, a descansar a cabeça de tanto pensar em qual pufe escolher.',
      dito: '"Estava só a descansar a cabeça. Pensar cansa. Não vi nada. Ou vi pouco. Ou vi de mais, já não sei. Posso ir deitar-me?"' },
    { id: 'paulo',    nome: 'Paulo',    alcunha: 'Baresi / Fantasma', emoji: '👻', cor: '#64748b', desc: 'Dorme sempre nos convívios. Há quem diga que é o primeiro a chegar e o primeiro a adormecer.',
      traco: 'Visto pela última vez: no sofá. Ainda lá está.',
      dito: '"Zzz… hã? Quê? Eu não saí do sofá! Já comemos? Acordem-me para as rabanadas."' },
    { id: 'paulinho', nome: 'Paulinho', alcunha: 'Paulinésio',  emoji: '📱', cor: '#db2777', desc: 'Lisboeta, freelancer, influencer de culinária.',
      traco: 'Visto pela última vez: a dizer "olá meus queridos" para ninguém.',
      dito: '"Estava a ver mensagens de trabalho. Sou freelancer, vivo ocupado. Lisboa não dorme. Ao contrário do meu pai."' }
  ],
  pistas: [
    { id: 1, titulo: 'A mensagem do Guito', emoji: '💬', tipo: 'msg',
      texto: `<p>Captura de ecrã do grupo da família, enviada às 18h12:</p>
        <blockquote><b>Guito:</b> Família! Ligo às <b>20h50 em ponto</b>, só tenho 10 minutos de rede. Quero ver o bacalhau, a árvore e o Tio Pedro a dizer que é o melhor. Beijinhos! PS: não deixem o Paulo adormecer.<br>
        <b>Pedro:</b> Vou dizer que sou o melhor. E vou ter razão.<br>
        <b>Paulo:</b> 👍 <i>(enviado a dormir, de certeza)</i></blockquote>
        <p>Portanto: a chamada era às 20h50 e a net caiu às 20h48. <b>Quem sabia disto? Toda a gente.</b> O grupo é de todos.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> a que horas ficou a loja sem net? (4 dígitos, hora e minutos, sem os dois-pontos)</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> a que horas ia o Guito ligar? (4 dígitos)</div>` },
    { id: 2, titulo: 'O router (cena do crime)', codigo: 'MjA0OA==',  /* 2048 */ emoji: '🔌', tipo: 'objeto',
      texto: `<p>O router fica no escritório das traseiras, ligado ao extensor. Está desligado e a ficha foi retirada <b>com cuidado</b>: o cabo foi enrolado e encostado, não arrancado à pressa.</p>
        <p>Na tomada ao lado há uma ficha de uma coisa que esteve ligada até há pouco: <b>está morna</b>. E no pó do chão ficaram <b>três pontinhos em triângulo</b>, como se ali tivesse estado um tripé.</p>
        <p class="nota">Quem fez isto não queria sabotar a net. Queria a <b>ficha</b>. (O Claudio, comovido com o cabo tão bem enrolado: "Isto não foi um amador. Um amador arrancava.")</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> multiplica o número de pontinhos no pó pelo número de minutos que a loja ficou sem net.</div>` },
    { id: 3, titulo: 'Os registos da box do Claudio', codigo: 'NDU=',  /* 3 x 15 = 45 */ emoji: '📶', tipo: 'registo',
      texto: `<p>O Claudio, orgulhoso, mostra o registo da box:</p>
        <blockquote>20:48:12 - Ligação perdida. Motivo: <b>sem energia no router</b>.<br>21:03:40 - Ligação restabelecida.</blockquote>
        <p>Não foi hacker, não foi pirataria, não foi "o sinal". Foi alguém a <b>desligar o router da corrente</b>.</p>
        <p class="nota">Claudio: "Eu disse que o meu sistema nunca falha. Só falha com humanos."<br>Tio Zé, ex-presidente da Junta: "No meu tempo, a net da freguesia nunca caía." (No tempo dele não havia net na freguesia.)</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> quanto tempo durou o apagão neste registo? Minutos e segundos juntos (4 dígitos, mmss).</div>` },
    { id: 4, titulo: 'A gravação do Fantasma', codigo: 'MjA1MA==',  /* 2050 */ emoji: '😴', tipo: 'audio',
      texto: `<p>O Paulo tem a mania de se gravar a dormir para provar que não ronca. Hoje, para azar dele, tem prova de que ronca. Muito.</p>
        <p>O áudio vai das 20h30 às 21h15 sem interrupção: roncos ritmados, um "<i>mais um bocadinho de bacalhau</i>" a meio, e nada mais. <b>O Paulo não saiu do sofá.</b></p>
        <p class="nota">Álibi do Paulo: confirmado. Dos 7 suspeitos, é o único que tem uma banda sonora. Já há quem queira pô-la no Spotify como "Sons relaxantes de Natal".</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> que palavra diz o Paulo a dormir, a pedir "mais um bocadinho de…"? (uma palavra)</div>`,
      revela: { paulo: 'Álibi confirmado pela própria gravação: roncou 45 minutos seguidos.' } },
    { id: 5, titulo: 'A foto do churrasco', codigo: 'YmFjYWxoYXU=',  /* bacalhau */ emoji: '📸', tipo: 'foto',
      texto: `<p>Foto tirada pelo Zé às <b>20h49</b> junto à churrasqueira. Em primeiro plano, o Pedro a explicar como se vira um frango (mal). Atrás, uma nuvem de fumo (do frango, esperemos).</p>
        <p>Os metadados não mentem: <b>20h49, a 25 metros do router</b>, com o Zé e o Quim a ouvir a lição de grelhados.</p>
        <p class="nota">Pedro: "Eu disse que ia vigiar o frango. E vigiei. E o frango ficou ótimo."  Zé: "Ficou preto."  Quim, que adora História: "O Nero também dizia que Roma estava controlada."</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> escreve a distância ao router (só os metros) seguida dos minutos da hora da foto (4 dígitos).</div>`,
      revela: { pedro: 'Estava na churrasqueira às 20h49 com o Zé e o Quim. Álibi confirmado (infelizmente para o frango).' } },
    { id: 6, titulo: 'O vídeo dos toques do Leo', codigo: 'MjU0OQ==',  /* 25 e 49 juntos = 2549 */ emoji: '⚽', tipo: 'foto',
      texto: `<p>O Leo filma sempre os seus treinos. Hoje: <b>83 toques seguidos</b>, das 20h40 às 20h55, no pátio da frente, sem uma única interrupção, até que a bola foi parar ao telhado.</p>
        <p>Quem o filmou foi o Tano ("Tarreco"), que garante que o Leo não saiu do pátio nem para beber água.</p>
        <p class="nota">Leo: "Eu disse que o pé direito é testemunha." Tano: "E eu fui o operador de câmara. Quero o meu nome nos créditos."</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> soma o número de toques com os minutos que durou o vídeo.</div>`,
      revela: { leo: 'Estava a fazer toques no pátio das 20h40 às 20h55. O pai, o Tano, filmou tudo.' } },
    { id: 7, titulo: 'O jogo do João', codigo: 'OTg=',  /* 83 + 15 = 98 */ emoji: '🎮', tipo: 'registo',
      texto: `<p>O João estava no carro a jogar GTA online no telemóvel, <b>com dados móveis</b> (o Wi-Fi do telemóvel está desligado desde as 17h, por causa da bateria).</p>
        <p>O registo do jogo mostra a sessão ligada das 20h30 às 21h10, sem uma única desconexão. Ou seja, <b>nem sequer usava a rede da loja</b>. Se o router caísse, o João nem notava.</p>
        <p class="nota">Palavras do João: "Roubei o helicóptero, acabei a missão e ganhei 12 mil. No jogo, claro." Comentário do Tiago, o irmão: "Ao menos no GTA ganha alguma coisa. No padel…"</p>`,
      revela: { joao: 'Estava no carro a jogar com dados móveis. Sem motivo nenhum para mexer no router.' } },
    { id: 8, titulo: 'A testemunha sonolenta', codigo: 'MTUyOA==',  /* 15m28s = 1528 */ emoji: '🥱', tipo: 'testemunho',
      texto: `<p>O Bruno estava a descansar num pufe, <b>mesmo ao lado do router</b>. Conta, a bocejar:</p>
        <blockquote>"Acordei às 20h46 com alguém a tropeçar no meu pufe e a montar um <b>tripezinho</b>. Vi umas mãos a desligar o router, <b>com muito cuidado</b>, e logo a seguir acendeu-se uma <b>luz redonda e fortíssima</b>, tipo um sol de bolso. A pessoa começou a sussurrar para o telemóvel: percebi 'olá meus queridos' e <i>'bué de fixe'</i>… Tinha <b>um avental lilás</b> e cheirava a <b>alho e coentros</b>. Pensei que era um sonho e voltei a dormir."</blockquote>
        <p class="nota">O smartwatch do Bruno confirma: sono profundo das 20h35 às 20h55, interrompido às 20h46 ("movimento brusco") e às 20h48 ("luminosidade excessiva"). Bruno, no fim do depoimento: "Fiquei tão cansado de contar isto que preciso de outro pufe."</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> a que horas acordou o Bruno pela <b>primeira</b> vez? (4 dígitos)</div>`,
      revela: { bruno: 'Testemunha, não culpado: o smartwatch prova que dormia (só acordou uns instantes).' } },
    { id: 9, titulo: 'O rascunho que sobrou', codigo: 'MjA0Ng==',  /* 2046 */ emoji: '🎬', tipo: 'foto',
      texto: `<p>O Claudio recuperou os <b>rascunhos</b> guardados na conta partilhada de redes sociais do telemóvel de teste. Há um vídeo de <b>3 takes</b>, gravado das <b>20h49 às 20h58</b>, ainda por publicar:</p>
        <blockquote><b>"Bacalhau de Natal da Família 🎄"</b> #receitas #natal #cozinhadefamilia</blockquote>
        <p>Uma pessoa de avental lilás, sob uma luz redonda, a falar para a câmara com o bacalhau (ainda cru) numa travessa. Atrás, numa prateleira: <b>o router, desligado, de luzes apagadas</b>.</p>
        <p class="nota">E o seu "Olá meus queridos seguidores, hoje vamos fazer…" ficou a meio. O último take acaba com "...ah, a net!" No fim da legenda, por apagar, ainda lá estava um lembrete: <i>"não esquecer de voltar a ligar a cena 🙏"</i>. Esqueceu.</p>` }
  ],
  perguntas: [
    { id: 'quem', texto: 'Quem desligou o router?', opcoes: [
      { id: 'claudio', t: 'Claudio (Lau Lau)' }, { id: 'pedro', t: 'Pedro (Lampa)' }, { id: 'leo', t: 'Leo' },
      { id: 'joao', t: 'João (Balão)' }, { id: 'bruno', t: 'Bruno (Secas)' }, { id: 'paulo', t: 'Paulo (Baresi / Fantasma)' },
      { id: 'paulinho', t: 'Paulinho (Paulinésio)' } ], certa: 'cGF1bGluaG8=' },
    { id: 'como', texto: 'Como o fez?', opcoes: [
      { id: 'a', t: 'Cortou o cabo de fibra com uma tesoura de costura' },
      { id: 'b', t: 'Mudou a palavra-passe do Wi-Fi' },
      { id: 'c', t: 'Tirou o router da ficha para ligar um anel de luz no lugar dele' },
      { id: 'd', t: 'Pôs a box do Claudio em modo avião' } ], certa: 'Yw==' },
    { id: 'porque', texto: 'Porquê?', opcoes: [
      { id: 'a', t: 'Para o Guito não ver que o bacalhau estava queimado' },
      { id: 'b', t: 'Para gravar um vídeo de culinária para as redes sociais, com boa luz' },
      { id: 'c', t: 'Para o Tio Pedro não fazer o discurso' },
      { id: 'd', t: 'Por vingança contra as TVs piratas do Claudio' } ], certa: 'Yg==' }
  ],
  dicas: [
    'A net não foi abaixo por hackers: alguém tirou a ficha. Concentrem-se em quem estava <b>perto do router</b> às 20h48, não em quem percebe de internet. (Sim, Claudio, o teu sistema está ilibado.)',
    'Há 2 pistas a falar de <b>luz</b> e de <b>tripé</b>. Quem precisa de luz e de tripé para trabalhar? (Não, o Tio Paulo não precisa de luz para dormir.)',
    'Quem na família faz <b>conteúdo para redes sociais</b>? E quem fala "bué" e é lisboeta?'
  ],
  epilogo: `
    <p>🎬 <b>Foi o Paulinho (Paulinésio)!</b></p>
    <p>Precisava de uma ficha para o <b>anel de luz</b> do vídeo "Bacalhau de Natal da Família". A única livre estava ocupada pelo router. "Só vou demorar 5 minutos", pensou. Gravou 3 takes, o bacalhau ainda estava cru, e <b>esqueceu-se de voltar a ligar o router</b>. 15 minutos de apagão e um Guito de boina a olhar para o vazio.</p>
    <p>O vídeo nunca foi publicado, e agora os seguidores nunca saberão como se faz o bacalhau da família. O Tio Pedro já disse que o dele ficava melhor. Ninguém perguntou.</p>
    <p class="castigo">⚖️ <b>Castigo sugerido:</b> o Paulinho faz, ao vivo e em pé na cadeira, o <b>"tutorial completo do bacalhau de Natal"</b> em modo influencer: começa com "Olá meus queridos!", tem de dizer "bué" pelo menos 5 vezes, o Claudio segura a lanterna do telemóvel como anel de luz e, no fim, pede à família para "deixar o gosto e subscrever". Se o Guito estiver contactável, manda-se-lhe o vídeo. Se o Tio Paulo adormecer durante o tutorial, repete-se o take.</p>
    <p>🏆 <b>Prémios especiais:</b> a equipa mais rápida ganha o <b>"Troféu Router de Ouro"</b> e o direito de escolher quem lava a loiça. A equipa com mais acusações falhadas leva a <b>"Medalha Fantasma de Participação"</b>: dorme no sofá ao lado do Tio Paulo (opcional, mas recomendado).</p>`
},

/* =====================================================================
   CASO 2
   Mapa dos cadeados (2 linhas que convergem):
     1 (abre) ─┬─> 2 ─┬─> 3 ──> 4           (linha A: o rasto do gel)
               │      └─> 9  (FALSA)
               └─> 5 ─┬─> 6 ──┐             (linha B: os álibis)
                      └─> 7 ──> 8
     10 pede info do 4 + 6 (contradição do relógio); 11 pede info do 10 + 8 + 1
   ===================================================================== */
{
  id: 'c2',
  titulo: 'O Crime do Bolo da Mariana',
  icone: '🎂',
  duracao: '60 a 90 min',
  resumo: 'Faltam um pedaço do 3.º andar e sete cerejas. A pasteleira exige justiça (e de preferência com chantilly).',
  intro: `
    <p><b>24 de dezembro, 22h30.</b> A Mariana (Marionota), a melhor pasteleira da família, apresenta a sua obra-prima: um <b>bolo de Natal de 3 andares</b>, massa de laranja, chantilly, cerejas e flocos de coco. Fica guardado no provador grande da loja, para ser cortado à meia-noite. O Tio Pedro comenta logo que o dele seria maior. Ninguém lhe pediu opinião.</p>
    <p>Às <b>23h40</b>, a Mariana vai buscá-lo. Do 3.º andar falta <b>um pedaço do tamanho de um punho</b>, desapareceram <b>7 cerejas</b>, e o chantilly tem marcas de dedos. Ouviu-se o grito até na horta. Nenhum Natal em paz sobrevive a isto.</p>
    <p><b>A vossa missão:</b> descobrir <b>quem</b> foi, <b>por onde</b> entrou e <b>porquê</b>, se havia bolo para todos à meia-noite. Cuidado: há quem esteja a tentar baralhar a investigação.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id: 'pedro',  nome: 'Pedro',  alcunha: 'Lampa',      emoji: '💨', cor: '#ca8a04', desc: 'Pai da Mariana. Diz que é o melhor em tudo, incluindo pastelaria.',
      traco: 'Visto pela última vez: a explicar ao Quim como faria um bolo melhor. Há 40 minutos.',
      dito: '"Fui eu que ensinei a Mariana a fazer bolos! (Não ensinou.) Se eu tivesse comido, ficava melhor."' },
    { id: 'leo',    nome: 'Leo',    alcunha: '',           emoji: '⚽', cor: '#16a34a', desc: 'O craque da família. Come como joga: muito e depressa.',
      traco: 'Visto pela última vez: a olhar para uma bola presa no telhado.',
      dito: '"Craques não comem bolo antes do jogo. Comem depois. E durante. Mas hoje não houve jogo."' },
    { id: 'fabio',  nome: 'Fábio',  alcunha: 'Cavalinho',  emoji: '🐴', cor: '#9333ea', desc: 'O homem dos piercings, parte-corações oficial.',
      traco: 'Visto pela última vez: às voltas à horta, ao telefone com "uma amiga".',
      dito: '"Estava ocupado com… assuntos do coração. O coração também é um músculo, estava a treiná-lo. Não me chateiem."' },
    { id: 'catarina', nome: 'Catarina', alcunha: 'Zota',   emoji: '🏋️', cor: '#f97316', desc: 'Crossfit, trabalho remoto, ex-vegan, agora vegetariana (por pouco tempo, dizem).',
      traco: 'Vista pela última vez: no burpee n.º 150, a sonhar com arroz de cabidela.',
      dito: '"Sou vegetariana de coração! O bolo tem ovos e manteiga… estou a pensar nisso. Mas não comi. Hoje."' },
    { id: 'isabel', nome: 'Isabel', alcunha: 'Bli Ba Ba',  emoji: '📢', cor: '#dc2626', desc: 'A mais expressiva da família. Fala alto, como sempre.',
      traco: 'Vista pela última vez: ninguém a viu. Mas ouviu-se a 200 metros.',
      dito: '"O BOLO! (Volume normal.) Eu não comi nada! (Isto ouviu-se na Câmara de Guimarães.)"' },
    { id: 'paulinho', nome: 'Paulinho', alcunha: 'Paulinésio', emoji: '📱', cor: '#db2777', desc: 'Influencer de culinária. Come primeiro com os olhos, depois filma.',
      traco: 'Visto pela última vez: a filmar o bolo como se fosse um casamento.',
      dito: '"Eu filmei o bolo. Não o comi. É conteúdo, não comida. Olá meus queridos, hoje vamos fazer… justiça."' },
    { id: 'zepedro', nome: 'Zé Pedro', alcunha: 'Zé Kalanga', emoji: '🏃', cor: '#0284c7', desc: 'Atleta de triatlo da família. Irmão da Mariana. Trocou a Lameirinho pela carpintaria.',
      traco: 'Visto pela última vez: a sair para "uma corridinha leve de Natal".',
      dito: '"Eu? Hoje só massa e batata-doce, estou em fase de treino. Não toquei no bolo. Bolo? O que é isso? Nunca ouvi falar."' },
    { id: 'bruno',  nome: 'Bruno',  alcunha: 'Secas',      emoji: '🌲', cor: '#0d9488', desc: 'Vegan, alto como uma estaca, joga de tudo. Chega ao 3.º andar de um bolo sem se pôr em bicos de pés.',
      traco: 'Visto pela última vez: a perder à sueca e a dizer que o bolo "tem ovos, que horror".',
      dito: '"Eu sou vegan. Aquilo tem ovos, manteiga e natas. Para mim é uma cena de crime desde que foi feito."' }
  ],
  pistas: [
    { id: 1, titulo: 'A cena do crime', emoji: '🎂', tipo: 'foto',
      texto: `<p>O bolo, no provador grande. Do 3.º andar falta um pedaço do tamanho de um punho, desapareceram <b>7 cerejas</b> e há marcas de <b>4 dedos</b> no chantilly (só quatro: o polegar não deixou marca).</p>
        <p>No chão, um rasto de migalhas vai até à <b>porta das traseiras</b>, a que dá para a horta. No corredor, uma gota verde-amarela, pegajosa, com <b>cheiro a lima</b>. E junto ao bolo, um montinho de <b>pó branco</b>… A Catarina andou a noite toda com magnésio do crossfit nas mãos. Hmm.</p>
        <p>O Paulinho publicou nos stories uma foto do bolo às <b>23h09</b>: estava intacto. A Mariana descobriu o desastre às <b>23h40</b>.</p>
        <p class="nota">Janela do crime: entre as 23h09 e as 23h40. O bolo tem 3 andares, e só o de cima foi atacado. (A Isabel, ao ver o bolo: "QUEM FOI?!" Os vizinhos responderam que não foram eles.)</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> multiplica o número de cerejas desaparecidas pelo número de andares do bolo.</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> a que horas estava o bolo ainda intacto, na foto do Paulinho? (4 dígitos)</div>` },
    { id: 2, titulo: 'A embalagem na horta', codigo: 'MjE=',  /* 7 cerejas x 3 andares = 21 */ emoji: '🍋', tipo: 'objeto',
      texto: `<p>Junto às couves, a Mariana encontrou uma embalagem vazia, <b>rasgada com os dentes</b>: <b>"TRI-BOOST Gel Energético, lima-limão"</b>. Está pegajosa, o cheiro bate certo com a gota do corredor e tem <b>migalhas de bolo coladas</b>. No verso, o rótulo:</p>
        <blockquote>Cada saqueta: 40 g de gel, 25 g de hidratos<br>Abre-se com os dentes, sem parar de correr<br>Recomendado a cada 30 min de esforço<br>Gostinho intenso a lima-limão<br>Antes, durante e depois do treino</blockquote>
        <p class="nota">Quem come gel energético a meio da consoada? Quem precisa de energia rápida… e não de sobremesa. (O Tio Pedro cheirou a embalagem e decretou: "Lima-limão? Eu fazia de pera-rocha. Muito melhor.")</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> o rótulo esconde uma palavra. Lê só a primeira letra de cada linha.</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> multiplica os gramas de hidratos de uma saqueta pelo número de dedos marcados no chantilly (pista 1).</div>` },
    { id: 3, titulo: 'O inventário do gel', codigo: 'Q0FSR0E=',  /* CARGA (acróstico do rótulo) */ emoji: '📱', tipo: 'msg',
      texto: `<p>A Mariana pergunta no grupo da família:</p>
        <blockquote><b>Mariana:</b> QUEM É QUE COMPRA GEL TRI-BOOST?? 😡🎂<br>
        <b>Zé Pedro:</b> É a minha vida 💪 Porquê?<br>
        <b>Leo:</b> Provei uma vez. Sabia a detergente da loiça 🤢<br>
        <b>Pedro:</b> Eu fazia um gel melhor.<br>
        <b>Catarina:</b> Isso é vegan? 👀<br>
        <b>Claudio:</b> Se quiserem, arranjo-vos uma versão… alternativa 📺<br>
        <b>Isabel:</b> O QUE É ISSO?</blockquote>
        <p>Mais ninguém na família compra aquilo. E não se encontra em qualquer lado: só numa loja de triatlo a <b>40 minutos</b> de carro.</p>
        <p class="nota">Quem tem Tri-Boost à mão não o tem por acaso.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> soma os minutos até à loja de triatlo com os gramas de hidratos de uma saqueta (pista 2).</div>`,
      revela: { zepedro: 'Compra gel Tri-Boost habitualmente: "É a minha vida". Tem acesso à "arma do crime".', leo: 'Provou gel Tri-Boost uma vez e odiou ("detergente da loiça").' } },
    { id: 4, titulo: 'O vídeo do Leo', codigo: 'NjU=',  /* 40 + 25 = 65 */ emoji: '⚽', tipo: 'foto',
      texto: `<p>O Leo filmou o treino das <b>23h05 às 23h30</b>, no pátio da frente: 57 toques, até a bola ficar presa no telhado às 23h22. Ficou a olhar para ela até o Tano chegar com um escadote às 23h32, e os dois ainda lá estavam quando se ouviu o grito da Mariana, às 23h40.</p>
        <p>Mas atenção ao <b>fundo do vídeo</b>: às <b>23h12</b>, no canto direito, passa um <b>vulto de roupa justa fluorescente</b>, a correr <b>em direção</b> à porta das traseiras. A chegar, não a sair.</p>
        <p class="nota">O Leo está sempre no ecrã, e depois sempre com o Tano. Não saiu do pátio. (Tano, já em cima do escadote: "Antes de tirar a bola… alguém alinha num padel?")</p>`,
      revela: { leo: 'Álibi por vídeo (23h05-23h30) e depois com o Tano até às 23h40. E gravou, sem querer, um vulto fluorescente a chegar às 23h12.' } },
    { id: 5, titulo: 'O direto da Catarina', codigo: 'MjMwOQ==',  /* 2309 */ emoji: '🏋️', tipo: 'foto',
      texto: `<p>A Catarina fez, em direto nos stories, o <b>"Desafio de Natal: 150 burpees"</b> no jardim, das <b>23h00 às 23h30</b>, e depois ficou em direto a responder a comentários até às 23h40. <b>120 pessoas</b> viram.</p>
        <p>Nos comentários: <i>"MAIS! MAIS!"</i> (a Isabel, em maiúsculas, claro) e <i>"Dá-lhe, Zota!"</i> (o Tiago). Vestida de cinzento, <b>não de fluorescente</b>. O direto termina com a legenda <b>#26·15·20·1</b>.</p>
        <p>E o pó branco do provador? A Catarina usa <b>magnésio líquido</b>, que não deixa pó. A Mariana provou o montinho: é <b>açúcar em pó com coco ralado</b>, caiu do próprio bolo.</p>
        <p class="nota">Catarina: "Não faço burpees para depois comer bolo. Faço burpees para… ok, talvez para comer bolo. Mas depois. Ou um arrozinho de cabidela. Esqueçam o que eu disse."</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> soma os burpees do desafio com o número de pessoas que viram o direto.</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> com A=1, B=2, C=3…, que palavra esconde a legenda do fim do direto?</div>`,
      revela: { catarina: 'Em direto com 120 espetadores das 23h00 às 23h40. E o "pó branco" era açúcar e coco do bolo, não magnésio.' } },
    { id: 6, titulo: 'A chamada do Fábio', codigo: 'Mjcw',  /* 150 + 120 = 270 */ emoji: '📞', tipo: 'testemunho',
      texto: `<p>Registo da operadora: chamada com "uma amiga" das <b>23h02 às 23h38</b> (36 minutos). Quando fala ao telemóvel anda em círculos: o contador de passos marca 4 km, sempre à volta da horta, <b>sem uma única paragem</b>, e ele estava de casaco preto. Às 23h38 sentou-se à mesa, ao lado do Tio Nelo.</p>
        <p>O Fábio jura:</p>
        <blockquote>"Às <b>23h12 em ponto</b>, vi no meu relógio, um vulto fluorescente <b>saiu</b> a correr pela porta das traseiras, a mastigar e a rir. Não reconheci, estava concentrado nas razões do coração."</blockquote>
        <p>Pormenor: o relógio de pulso do Fábio (comprado na feira, "mas parece suíço") guardou o início da chamada às <b>22h58</b>. O pai, o Tano, que é ourives, olhou de relance e foi seco: "Suíço? Isso é de Barcelos, filho."</p>
        <p class="nota">Saiu ou chegou? Antes de confiar numa hora, confirmem de onde ela vem.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> o vulto chegou à hora que aparece no vídeo do Leo e saiu à hora <b>real</b> a que o Fábio o viu (corrige o relógio dele!). Escreve só os minutos das duas horas, um a seguir ao outro (4 dígitos).</div>`,
      revela: { fabio: 'Ao telefone das 23h02 às 23h38, às voltas à horta. Viu o vulto fluorescente a sair (o relógio dele está atrasado).' } },
    { id: 7, titulo: 'Os álibis da Isabel, do Paulinho e do Bruno', codigo: 'Wk9UQQ==',  /* 26-15-20-1 = ZOTA */ emoji: '📢', tipo: 'testemunho',
      texto: `<p><b>Isabel:</b> das 23h05 às 23h45 ao telefone com o marido, em alta voz (a dela, normal). Os vizinhos da frente queixaram-se às 23h15 e outra vez às 23h35. "Ninguém assalta um bolo em silêncio quando está a falar com a Isabel." E ainda teve tempo de comentar o direto da Catarina.</p>
        <p><b>Paulinho:</b> das 23h10 às 23h45 em direto, "Bolos que vi hoje", com <b>38 espetadores</b> (os mesmos de sempre, incluindo a avó de um amigo), sempre na mesma cadeira.</p>
        <p><b>Bruno:</b> das 23h00 às 23h45 à sueca com o João, o Danny e o Claudio. Perdeu todas e não saiu da mesa "por orgulho". E é vegan: "Ovos, manteiga e natas? Nem que me pagassem."</p>
        <p class="nota">Três álibis: um por decibéis, outro por visualizações e outro por derrotas à sueca.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> quantos espetadores a mais teve o direto da Catarina do que o do Paulinho?</div>`,
      revela: { isabel: 'Ao telefone tão alto que os vizinhos se queixaram duas vezes. Impossível ser discreta.', paulinho: 'Em direto com 38 espetadores das 23h10 às 23h45.', bruno: 'À sueca das 23h00 às 23h45, com 3 testemunhas. E vegan: o bolo tem ovos e natas.' } },
    { id: 8, titulo: 'O discurso do Pedro', codigo: 'ODI=',  /* 120 - 38 = 82 */ emoji: '🗣️', tipo: 'testemunho',
      texto: `<p>O Quim conta, ainda de olhos esbugalhados: o Pedro esteve <b>das 23h00 às 23h40</b> a explicar-lhe, na churrasqueira, <b>como faria um bolo melhor</b>. 40 minutos. Seguidos. O Zé e o Tiago confirmam; o Tano também, até às 23h30, quando fugiu "para ir buscar um escadote".</p>
        <p>A meio, o Pedro gabou-se do filho:</p>
        <blockquote>"O meu Zé Pedro é como eu, o melhor! Amanhã às 7h faz <b>120 km de bicicleta</b>. Até me disse que hoje à noite ia <b>encher o depósito</b>!"</blockquote>
        <p class="nota">Quim: "Foi a conversa mais longa da minha vida. E olhem que eu estive nos fuzileiros." Tiago acrescenta: "A certa altura cheirou mal. O Tio Pedro jurou que era o carvão."</p>`,
      revela: { pedro: 'Esteve 40 minutos a "ensinar" pastelaria ao Quim. Testemunhas desesperadas confirmam.', zepedro: 'O pai conta que amanhã faz 120 km de bicicleta e que hoje ia "encher o depósito".' } },
    { id: 9, titulo: 'O bilhete anónimo', codigo: 'MTAw',  /* 25 x 4 = 100 */ emoji: '✉️', tipo: 'objeto',
      /* RED HERRING: plantado pelo Zé Pedro (dedada de gel, talão da loja de triatlo, e o Leo está no vídeo às 23h15) */
      texto: `<p>Enfiado debaixo da porta do provador, um bilhete escrito à pressa, em maiúsculas:</p>
        <blockquote>FOI O LEO. VI-O NA HORTA ÀS 23H15 COM A BOCA CHEIA DE CEREJAS. ASSINADO: UM AMIGO.</blockquote>
        <p>O papel é o verso de um talão de uma <b>loja de triatlo</b> ("1x caixa Tri-Boost lima-limão") e tem uma <b>dedada verde, pegajosa, a cheirar a lima</b>.</p>
        <p class="nota">Um bilhete anónimo que aponta o dedo… com um dedo cheio de gel. Confiram a hora com as outras provas antes de acreditar. (Leo, ofendido: "Eu, com a boca cheia de cerejas? A única coisa que eu encho é a baliza.")</p>`,
      revela: { leo: 'Um bilhete anónimo diz que estava na horta às 23h15. Confiram com o vídeo dele.' } },
    { id: 10, titulo: 'O Strava do Zé Pedro', codigo: 'MTIxNg==',  /* entrou 23h12 (vídeo do Leo), saiu 23h16 (Fábio: 23h12 + 4 min de atraso) = 1216 */ emoji: '🏃', tipo: 'registo',
      texto: `<p>O Zé Pedro registou, como todas as noites, a sua atividade no Strava, com localização pública:</p>
        <blockquote><b>"Corrida noturna de Natal 🎅"</b><br>23h04 → 23h26 · 4,2 km · Equipamento: camisola <b>fluorescente</b> ("para os carros me verem")<br>⏸️ Paragem: <b>23h12 → 23h16</b>, nas coordenadas da <b>porta das traseiras</b> da loja · Pace: 0:00/km</blockquote>
        <p>Comentário do Tio Pedro, às 23h41: <i>"O melhor! Sai ao pai! 🏆"</i></p>
        <p class="nota">Quatro minutos parados à porta do bolo. É tempo de sobra para um pedaço do tamanho de um punho e 7 cerejas. O Strava até lhe deu um troféu novo: <i>"Segmento mais doce da freguesia"</i>.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 11:</b> multiplica os minutos que o Strava ficou parado à porta pelo número de cerejas roubadas e soma os km de bicicleta que o Zé Pedro vai fazer amanhã (alguém se gabou disso).</div>`,
      revela: { zepedro: 'O Strava põe-no parado 4 minutos à porta das traseiras (23h12-23h16), de camisola fluorescente, em plena janela do crime.' } },
    { id: 11, titulo: 'O plano de treino', codigo: 'MTQ4',  /* 4 x 7 + 120 = 148 */ emoji: '📋', tipo: 'msg',
      texto: `<p>A Mariana (irmã, sabe o PIN de cor) abre as notas do telemóvel do Zé Pedro. Nota <b>"PLANO NATAL 🎄"</b>:</p>
        <blockquote>25/12, 7h00 → 120 km de bicicleta (sim, no dia de Natal)<br>
        24/12 à noite → <b>CARGA DE HIDRATOS</b> 🍝<br>
        massa ✔ · batata-doce ✔ · gel ✔<br>
        bolo da Mariana?? → só um bocadinho do 3.º andar, à volta da corrida, ninguém repara 🤫<br>
        23h50 → arranjar culpado. O Leo? Ele já provou o gel 😬<br>
        PS: apagar esta nota 🙈</blockquote>
        <p class="nota">"Ninguém repara." A Mariana reparou. E a nota não foi apagada.</p>`,
      revela: { zepedro: 'A nota do telemóvel confessa: "carga de hidratos", "só um bocadinho do 3.º andar" e "arranjar culpado: o Leo?".' } }
  ],
  perguntas: [
    { id: 'quem', texto: 'Quem comeu o bolo?', opcoes: [
      { id: 'pedro', t: 'Pedro (Lampa)' }, { id: 'leo', t: 'Leo' }, { id: 'fabio', t: 'Fábio (Cavalinho)' },
      { id: 'catarina', t: 'Catarina (Zota)' }, { id: 'isabel', t: 'Isabel (Bli Ba Ba)' },
      { id: 'paulinho', t: 'Paulinho (Paulinésio)' }, { id: 'zepedro', t: 'Zé Pedro (Zé Kalanga)' },
      { id: 'bruno', t: 'Bruno (Secas)' } ], certa: 'emVwZWRybw==' },
    { id: 'como', texto: 'Como entrou e saiu?', opcoes: [
      { id: 'a', t: 'Escondeu-se no provador desde as 22h' },
      { id: 'b', t: 'Parou a meio de uma corrida, entrou pela porta das traseiras e saiu pelo mesmo caminho' },
      { id: 'c', t: 'Alguém passou-lhe o bolo pela janela' },
      { id: 'd', t: 'Usou a chave de reserva do Tio Zé' } ], certa: 'Yg==' },
    { id: 'porque', texto: 'Porquê?', opcoes: [
      { id: 'a', t: 'Vingança por a Mariana ir casar primeiro' },
      { id: 'b', t: 'Aposta com o Leo' },
      { id: 'c', t: 'Para provar que o Tio Pedro tinha razão sobre pastelaria' },
      { id: 'd', t: 'Para carregar hidratos antes do treino de triatlo' } ], certa: 'ZA==' }
  ],
  dicas: [
    'O crime foi entre as 23h09 e as 23h40. Há 7 álibis para confirmar: vão riscando suspeitos. E desconfiem de quem acusa sem dar a cara.',
    'O Fábio diz que o vulto <b>saiu</b> às 23h12; o vídeo do Leo mostra-o a <b>chegar</b> às 23h12. Comparem a hora da chamada no relógio do Fábio e na operadora. (Relógios da feira: lindos, mas pouco pontuais.)',
    'Quem come <b>gel de lima-limão</b> e corre de roupa fluorescente? O Strava não mente, e o Tio Pedro também não se cala sobre o filho.'
  ],
  epilogo: `
    <p>🎬 <b>Foi o Zé Pedro (Zé Kalanga)!</b></p>
    <p>Amanhã às 7h tem <b>120 km de bicicleta</b> e decidiu que a "carga de hidratos" precisava de um reforço de luxo. Saiu para uma "corrida de Natal" às 23h04, chegou à porta das traseiras às <b>23h12</b> (o Leo filmou-o sem querer), comeu <b>um pedaço do 3.º andar e 7 cerejas</b> e saiu às <b>23h16</b>, a mastigar e a rir (o Fábio viu-o, só que o relógio da feira estava <b>4 minutos atrasado</b>). As marcas no chantilly são de <b>4 dedos</b> porque o polegar estava a segurar o gel Tri-Boost.</p>
    <p>As pistas falsas: o <b>bilhete anónimo</b> contra o Leo foi escrito pelo próprio Zé Pedro, no verso do talão da loja de triatlo e com uma dedada de gel (e o Leo estava no vídeo à hora "vista"). O <b>pó branco</b> nunca foi magnésio da Catarina: era açúcar em pó e coco do próprio bolo.</p>
    <p>A Mariana: "Eu fiz o bolo para 20 pessoas e tu consumiste a energia de 10."</p>
    <p>O Tio Pedro, orgulhoso: "Até a roubar bolos é o melhor. Sai ao pai!"</p>
    <p class="castigo">⚖️ <b>Castigo sugerido:</b> o Zé Pedro faz <b>uma volta à mesa em câmara lenta</b>, de braços no ar, enquanto o Leo a narra como um relato de futebol ("E ele aproxima-se do bolo… a Mariana não acredita!"). A seguir, <b>7 agachamentos</b>, um por cereja, com uma cereja (ou um bocadinho de chantilly) na ponta do nariz, sem a deixar cair. Para fechar, um <b>pedido de desculpas ao Leo</b> em forma de discurso de capitão de equipa, e a promessa solene de ajudar a decorar o bolo do casamento da Mariana no próximo ano, <b>sem provar nada</b>.</p>
    <p>🏆 <b>Prémios especiais:</b> a equipa mais rápida ganha a <b>"Cereja de Ouro"</b> e o direito à primeira fatia do bolo (verdadeiro). A equipa com mais acusações falhadas leva o <b>"Troféu Tri-Boost de Participação"</b>: até à meia-noite, tem de dizer "sai ao pai!" sempre que o Tio Pedro falar.</p>`
}

];
