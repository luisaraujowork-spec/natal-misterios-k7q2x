/* Casos 6, 7 e 8 (formato com códigos/cadeados; já não usam LOC nem esconderijos) */
CASOS.push(

/* =====================================================================
   CASO 6: O PAI NATAL DESAPARECIDO
   Linha A: 1 -> 2 -> 3 -> 4 -> 8      Linha B: 1 -> 5 -> 6 -> 7 -> 8
   Convergência: 8 (precisa da 4 e da 7) -> 9 -> 10
   Falsas: 3 (anúncio do Claudio), 4 (missão GTA do Balão)
   Contradição: 5 (Zé: "o Pedro esteve sempre na grelha") vs 6/7 (vulto nos provadores às 19h52) -> resolvida na 8 (espantalho)
   ===================================================================== */
{
  id: 'c6', titulo: 'O Pai Natal Desaparecido', icone: '🎅', duracao: '60 a 90 min',
  resumo: 'O fato do Pai Natal sumiu uma hora antes das prendas. O Quim está de camisola de alças, cheio de frio e com sede de vingança.',
  intro: `
    <p><b>24 de dezembro, 20h00.</b> Às 21h00 é a entrega oficial das prendas pelo Pai Natal, papel que há <b>12 anos</b> pertence ao <b>Quim (Serrote)</b>: voz grave, disciplina militar e uma barba "autêntica" (colada com cola quente). O fato, <b>cosido pela Maria na sua confeção</b>, estava pendurado no provador 3 às 18h45.</p>
    <p>Às 20h00 só restava no cabide <b>a barba</b>. O fato, o gorro e o saco desapareceram. O Quim, de camisola de alças, ficou em estado de choque. O <b>Balão</b> acusa o <b>Claudio</b>, e o <b>Claudio</b> acusa o <b>Balão</b>. Em coro e aos gritos. Entretanto, o <b>Pedro</b> já se ofereceu três vezes para substituir o Quim. Ninguém lhe pediu.</p>
    <p>Quem fez desaparecer o Pai Natal, como e porquê? Têm uma hora para salvar o Natal.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id:'pedro', nome:'Pedro', alcunha:'Lampa', emoji:'💨', cor:'#e74c3c', traco:'Visto pela última vez: a jurar que grelha melhor do que toda a gente.', desc:'Diz que é o melhor em tudo. Inclusive a ser Pai Natal (nunca o deixaram). Também se diz o melhor nos "cheirinhos", mas aí a Maria disputa o título.', dito:'"Eu? Estava na churrasqueira! Mas se o Quim está incapacitado, eu posso, é só dizer… não é para me oferecer, mas eu sou o melhor Pai Natal."' },
    { id:'claudio', nome:'Claudio', alcunha:'Lau Lau', emoji:'📺', cor:'#3498db', traco:'Visto pela última vez: a mostrar a árvore de Natal a quem está a 300 km (por uma ligação que ninguém sabe de onde vem).', desc:'Homem da informática. Acusado pelo Balão.', dito:'"Foi o Balão! Está sempre a jogar GTA e a roubar coisas! (É um jogo, eu sei, mas treina.)"' },
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', cor:'#9b59b6', traco:'Visto pela última vez: com uma travessa de batatas e cara de sofrimento.', desc:'O gamer de Fafe. Acusado pelo Claudio.', dito:'"Foi o Claudio! Quem instala TVs alternativas também vende fatos alternativos! É a mesma coisa!"' },
    { id:'quim', nome:'Quim', alcunha:'Serrote', emoji:'🪖', cor:'#2e7d32', traco:'Visto pela última vez: de camisola de alças, a jurar vingança.', desc:'O Pai Natal oficial há 12 anos, ex-fuzileiro.', dito:'"Quem me fez isto? Um fuzileiro nunca esquece. Nem perdoa. Nem o D. Afonso Henriques perdoou à própria mãe! A não ser que traga prendas."' },
    { id:'paulo', nome:'Paulo', alcunha:'Baresi / Fantasma', emoji:'👻', cor:'#7f8c8d', traco:'Visto pela última vez: no sofá. Como sempre.', desc:'Dorme em todos os convívios e talvez tenha visto algo em sonhos.', dito:'"Zzz… Pai Natal… hohoho… hã? Que horas são? Eu não estava a dormir, estava a descansar os olhos. Acordem-me para a sobremesa."' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', cor:'#f39c12', traco:'Visto pela última vez: com uma perna atrás da cabeça.', desc:'Atleta de triatlo, sempre a alongar.', dito:'"Estava a alongar nos fundos. Não vi fatos, só isquiotibiais."' },
    { id:'fabio', nome:'Fábio', alcunha:'Cavalinho', emoji:'🐴', cor:'#e91e63', traco:'Visto pela última vez: no espelho do provador 1 (15 vezes seguidas).', desc:'O homem dos piercings, sempre a tirar selfies.', dito:'"Estava a tirar selfies no provador. É uma tradição de Natal. Não me julgues."' },
    { id:'mariana', nome:'Mariana', alcunha:'Marionota', emoji:'🎂', cor:'#f1c40f', traco:'Vista pela última vez: a nevar açúcar em pó sobre um tronco de Natal.', desc:'A única loira da família e a melhor pasteleira. Casa para o ano.', dito:'"Eu estava com as mãos no chocolate. Se tivesse tocado no fato, ele agora era castanho. E delicioso."' }
  ],
  pistas: [
    { id:1, titulo:'O cabide vazio', emoji:'🧥', tipo:'objeto',
      texto:`<p>No <b>provador 3</b> só ficou <b>a barba</b> pendurada no cabide, com um bilhete do Quim: <i>"NÃO MEXER. Barba oficial do Pai Natal há 12 anos."</i></p>
        <p>O fato, o gorro e o saco foram vistos às <b>18h45</b>. Às <b>20h00</b> já não estavam.</p>
        <p class="nota">Estranho: o provador 3 <b>ficou sem a cortina vermelha</b>. Só o varão está lá, a abanar. O Quim já pediu um minuto de silêncio pelo fato.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> quantos minutos passaram entre a última vez que o fato foi visto e a descoberta do cabide vazio?</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> multiplica o número do provador pelos anos que o Quim leva de Pai Natal.</div>` },
    { id:2, titulo:'A guerra do Balão e do Claudio', emoji:'🥊', tipo:'testemunho', codigo:'NzU=',  /* 75 (18h45 -> 20h00) */
      texto:`<p><b>Balão:</b> "Foi o Claudio! Quer vender o fato numa aplicação de segunda mão!"<br><b>Claudio:</b> "Foi o Balão! Está a imitar o Golpe do Pai Natal do GTA!"</p>
        <p>Discutiram durante <b>6 minutos</b>. O Zé (Matrículas), de relógio na mão, contou: o Balão disse "foi o Claudio" <b>14 vezes</b> e o Claudio disse "foi o Balão" <b>17 vezes</b>. O Quim pediu silêncio. Ninguém ouviu. (A Isabel, do outro lado da sala: "QUEREM QUE EU FALE MAIS ALTO DO QUE ELES?")</p>
        <p class="nota">Quando duas pessoas se acusam em coro, costumam estar tão ocupadas uma com a outra que nem reparam numa <b>terceira</b>.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> multiplica os minutos da discussão pelo número de vezes que o Claudio disse "foi o Balão".</div>` },
    { id:3, titulo:'O anúncio do Claudio', emoji:'📢', tipo:'falsa', codigo:'MTAy',  /* 102 (6 x 17) */
      texto:`<p>O Balão mostra, triunfante, um anúncio publicado às <b>19h20</b> pela conta do Claudio:</p>
        <blockquote><b>VENDO FATO DE PAI NATAL, quase novo, 45€</b><br><small>Pai Natal insuflável, 2 metros, com motor. Só furou uma vez. Entrego em mão.</small></blockquote>
        <p>E o Claudio? Das <b>19h30 às 20h05</b> esteve em <b>videochamada com a Tita e a Teira</b>, a mostrar-lhes a árvore. Há print: três caras e uma legenda da Teira, <i>"Larga o telemóvel, Lau Lau!"</i></p>
        <p class="nota">Antes de acusar alguém, leiam as letras pequeninas. O Claudio, ofendido: "Se eu quisesse vender um fato roubado, ao menos pedia mais de 45€!"</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> afinal, o que é que o Claudio está a vender? É a palavra que vem logo a seguir a "Pai Natal" nas letras pequeninas.</div>`,
      revela:{claudio:'Videochamada com a Tita e a Teira das 19h30 às 20h05. O anúncio era de um Pai Natal insuflável, não do fato.'} },
    { id:4, titulo:'A missão do Balão', emoji:'🕹️', tipo:'falsa', codigo:'aW5zdWZsYXZlbA==',  /* insuflavel */
      texto:`<p>No telemóvel do João há uma notificação às <b>19h47</b>: <i>"GTA Online: <b>O Golpe do Pai Natal</b>, missão disponível!"</i> O Claudio grita: "Eu sabia!"</p>
        <p>Mas o registo do jogo diz <b>"Jogador AFK (ausente) das 19h45 às 20h15"</b>. Porquê? Porque nessa meia hora o João esteve a ajudar a Maria a levar pratos, travessas e dois frangos para a mesa. A Maria: <i>"Não o larguei nem um segundo, o rapaz é mais pesado do que um frango."</i> O Claudio, já mais baixinho: "Ok… afinal o GTA dele é carregar batatas."</p>
        <p>A Maria tem uma foto às <b>19h58</b>: o João com uma travessa de batatas e cara de sofrimento. Ao fundo, a <b>Mariana</b> a decorar o tronco de Natal na cozinha, onde esteve das 19h30 às 20h10.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> soma os minutos da hora da foto da Maria com os minutos da hora a que o Paulo "sonhou" (pista 7).</div>`,
      revela:{joao:'AFK no jogo: esteve com a Maria a levar pratos das 19h45 às 20h15 (foto às 19h58).', mariana:'Esteve a decorar o tronco de Natal na cozinha das 19h30 às 20h10 (aparece na foto da Maria).'} },
    { id:5, titulo:'A horta e a grelha', emoji:'🔥', tipo:'testemunho', codigo:'MzY=',  /* 36 (provador 3 x 12 anos) */
      texto:`<p>O Quim esteve das <b>18h50 às 20h00</b> na horta, ao lado da churrasqueira, a discutir História com o Tano e o Zé, <b>com 6 testemunhas</b>. "Eu seria o último a esconder o meu próprio fato. Um fuzileiro não se autossabota."</p>
        <p>O Zé (Matrículas), que hoje deixou os óculos em casa, acrescenta:</p>
        <blockquote>"O Pedro? Esteve <b>sempre na grelha</b>, das 19h30 às 20h00, de avental <b>Mestre Grelhador</b> e boné <b>Nº1</b>. Quietinho. Nem uma palavra, nem um peido. Nunca o vi tão calado."</blockquote>
        <p class="nota">Um Pedro calado e quieto durante meia hora? Guardem isto. A Maria não acredita: "O meu irmão, calado? Nem a dormir!"</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> quantas "testemunhas-minuto" tem o álibi do Quim? Multiplica as testemunhas pelos minutos que ele esteve na horta.</div>`,
      revela:{quim:'Esteve na horta das 18h50 às 20h00 com 6 testemunhas.', pedro:'O Zé (sem óculos) jura que esteve sempre na grelha das 19h30 às 20h00… muito calado.'} },
    { id:6, titulo:'As selfies do Fábio', emoji:'🤳', tipo:'foto', codigo:'NDIw',  /* 420 (6 x 70) */
      texto:`<p>O Fábio tirou <b>15 selfies</b> no provador 1 (mesmo ao lado do 3!), das <b>19h50 às 20h05</b>, sempre com a <b>cortina verde</b> do provador 1 atrás. Em todas está ele, de piercing a brilhar e sempre com a mesma pose. "É a minha marca", explica.</p>
        <p>Na selfie das <b>19h52</b>, no espelho, passa um vulto <b>redondo</b> a correr, com uma coisa <b>vermelha e branca</b> ao colo e a <b>cortina vermelha</b> pelos ombros, como uma capa. A cara não se vê.</p>
        <blockquote>"Deixou um rasto de perfume fortíssimo… e de outra coisa bem menos perfumada", jura o Fábio.</blockquote>
        <p class="nota">Comparem com quem estava, supostamente, na grelha.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> de que cor é a cortina que aparece em todas as selfies do Fábio?</div>`,
      revela:{fabio:'Tirou 15 selfies no provador 1 das 19h50 às 20h05. Viu um vulto redondo com capa vermelha às 19h52.'} },
    { id:7, titulo:'O vídeo dos alongamentos', emoji:'🧘', tipo:'audio', codigo:'dmVyZGU=',  /* verde */
      texto:`<p>O Zé Pedro filmou-se com o telemóvel num tripé, no corredor das traseiras, das <b>19h30 às 20h10</b>: 40 minutos de alongamentos, sempre no enquadramento. Ao fundo vê-se o sofá… com o <b>Paulo a dormir</b> o tempo todo.</p>
        <p>Às <b>19h52</b>, o microfone apanha o Paulo a falar a dormir:</p>
        <blockquote>"Zzz… um Pai Natal gordo e cheiroso… com capa vermelha… a dizer baixinho <b>sou o melhor Pai Natal de sempre</b>… zzz… e cheira a frango…"</blockquote>
        <p class="nota">O Quim: "Os sonhos não têm lógica. Mas os do Paulo costumam ter horário." O Paulo, quando confrontado: "Eu? Eu estava acordado. Só tinha os olhos fechados para ouvir melhor."</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> soma os minutos da hora a que o Paulo "sonhou" com os minutos da hora da foto da Maria (pista 4).</div>`,
      revela:{zepedro:'Fez 40 minutos de alongamentos em vídeo, das 19h30 às 20h10.', paulo:'Dormiu no sofá o tempo todo (aparece no vídeo do Zé Pedro). Às 19h52 "sonhou" com um Pai Natal que dizia ser o melhor de sempre.'} },
    { id:8, titulo:'A grelha abandonada', emoji:'🍗', tipo:'registo', codigo:'MTEw',  /* 110 (58 + 52) */
      texto:`<p>O termómetro Bluetooth do frango (do Pedro, "o melhor do mercado") guardou tudo:</p>
        <blockquote>19:41 · Tampa aberta. Ninguém por perto.<br>19:44 · ⚠️ Frango a queimar! Virar já!<br>19:50 · ⚠️⚠️ FRANGO A QUEIMAR!<br>19:58 · Frango virado. (Tarde demais.)</blockquote>
        <p>E quem estava "sempre na grelha"? Junto à churrasqueira, a Maria encontrou o <b>espantalho da horta</b>, de pé, vestido com o avental <b>Mestre Grelhador</b> e o boné <b>Nº1</b>, com uma pinça de grelhar presa na mão de palha.</p>
        <p class="nota">O Zé, já de óculos postos: "Pois… de longe era igualzinho. Até na postura. E falava tanto como o Pedro quando lhe pedem para lavar a loiça." Uma coisa é certa: foi a primeira vez que o "Mestre Grelhador" queimou um frango sem estar presente.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> no bolso do avental do espantalho há um papel com <b>12 · 5 · 14 · 8 · 1</b>. Com A=1, B=2, C=3…, que palavra é?</div>`,
      revela:{pedro:'O "Pedro calado na grelha" era o espantalho com o avental e o boné dele. Ninguém mexeu no frango das 19h41 às 19h58.'} },
    { id:9, titulo:'O fato aparece', emoji:'🎅', tipo:'objeto', codigo:'bGVuaGE=',  /* lenha (12-5-14-8-1) */
      texto:`<p>Atrás da <b>lenha</b> da churrasqueira estão o fato, o gorro e o saco, dobrados "muito bem arrumadinhos". O fato <b>cheira a perfume</b>, o mesmo rasto da selfie, e tem uma <b>almofada</b> enfiada na barriga "para ficar mais imponente". O Quim cheirou o fato, fez continência à almofada e declarou: "Este perfume não é meu. Eu uso aftershave de quartel."</p>
        <p>No saco, um papel dobrado com o título <b>"Discurso do novo Pai Natal"</b>:</p>
        <blockquote>Lá vem o Pai Natal mais bonito de sempre,<br>Afinal o Quim já está cansado, coitado,<br>Melhor do que eu não há, toda a gente sabe,<br>Prendas para todos (menos para quem duvidou),<br>Aplausos, por favor! Hohoho!</blockquote>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> o autor do discurso assinou-o sem escrever o nome. Essa assinatura é o código.</div>` },
    { id:10, titulo:'O áudio enviado por engano', emoji:'📲', tipo:'audio', codigo:'bGFtcGE=',  /* lampa (acróstico do discurso) */
      texto:`<p>Às <b>19h56</b>, alguém enviou um áudio de WhatsApp <b>para o grupo errado</b> (o do clube de pesca do Quim). Apagou-o às 20h00, mas 7 pescadores já o tinham ouvido e um deles fez print da transcrição:</p>
        <blockquote><b>Pedro:</b> "Hoho-HO! Pronto, o fato está atrás da lenha, o espantalho ficou de avental na grelha e o Zé nem deu por nada. Quando o Quim aparecer de camisola de alças, eu entro com a cortina vermelha como capa e salvo o Natal. Sou o <b>melhor Pai Natal de sempre</b>! Hoho… ai, o frango!"</blockquote>
        <p class="nota">Às 19h58 o termómetro regista "frango virado". Bate certo: foi a correr da lenha para a grelha. Um dos pescadores ainda respondeu ao áudio: "E esse frango, dá para isco?"</p>` }
  ],
  perguntas: [
    { id:'quem', texto:'Quem escondeu o fato?', opcoes:[ {id:'pedro',t:'Pedro (Lampa)'},{id:'claudio',t:'Claudio (Lau Lau)'},{id:'joao',t:'João (Balão)'},{id:'quim',t:'Quim (Serrote)'},{id:'paulo',t:'Paulo (Fantasma)'},{id:'zepedro',t:'Zé Pedro (Kalanga)'},{id:'fabio',t:'Fábio (Cavalinho)'},{id:'mariana',t:'Mariana (Marionota)'} ], certa:'cGVkcm8=' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Vendeu-o numa aplicação de segunda mão'},
      {id:'b',t:'Deixou o espantalho de avental na grelha a fazer de "ele", escondeu o fato atrás da lenha e guardou a cortina vermelha como capa'},
      {id:'c',t:'Deu-o ao vizinho para uma festa'},
      {id:'d',t:'Escondeu-o dentro de um manequim'} ], certa:'Yg==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Queria ser ele o Pai Natal'},
      {id:'b',t:'Para se vingar do Quim por uma discussão sobre História'},
      {id:'c',t:'Para provocar o Claudio e o Balão'},
      {id:'d',t:'Para a Maria ter de coser outro'} ], certa:'YQ==' }
  ],
  dicas:[
    'O Balão e o Claudio acusam-se um ao outro, mas ambos têm álibi (leiam as letras pequeninas do anúncio e o registo do jogo). Procurem uma <b>terceira pessoa</b>.',
    'Há uma contradição: o Zé jura que o Pedro esteve sempre na grelha, mas às 19h52 há um vulto nos provadores. Um Pedro <b>calado e quieto</b> meia hora… é mesmo o Pedro?',
    'Perfume, um boné <b>Nº1</b> e "o <b>melhor</b> Pai Natal de sempre". Quem diz sempre que é o melhor? E leiam só a <b>primeira letra</b> de cada verso do discurso.'
  ],
  epilogo:`<p>🎬 <b>Foi o Pedro (Lampa)!</b></p><p>Durante anos o Pedro pediu para ser Pai Natal e durante anos a escolha foi o Quim. Este ano montou um plano "digno do melhor": às 19h41 vestiu o <b>espantalho</b> com o avental Mestre Grelhador e o boné Nº1 (o Zé, sem óculos, jurou que era ele), tirou a cortina vermelha do provador 3 para usar como capa, às 19h52 passou a correr com o fato pelos provadores (selfie do Fábio, "sonho" do Paulo) e escondeu tudo atrás da lenha. Só não contava com o áudio para o grupo errado… nem com o frango.</p><p>As pistas falsas: o anúncio do Claudio era de um <b>Pai Natal insuflável</b> furado, e a "missão" do Balão no GTA nunca foi jogada (estava AFK a carregar travessas).</p><p>No fim, o Quim vestiu o fato e fez a entrega, com o Pedro como <b>ajudante do Pai Natal</b>, de cortina como capa, a dizer "hohoho" em coro.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o Pedro é "o elfo oficial" até ao fim da noite: faz as entregas de prendas, de gorro verde, e diz <b>"Eu sou o segundo melhor"</b> cada vez que entrega uma. E, antes da sobremesa, lê em voz alta o seu <b>"Discurso do novo Pai Natal"</b>, de pé numa cadeira e de cortina pelos ombros, enquanto o Quim lhe dá uma nota de 0 a 20 (o Quim nunca deu mais de 9 a ninguém). No fim, pede desculpa ao frango, de joelhos e com sentimento.</p><p>🏅 <b>Prémio especial:</b> a equipa mais rápida ganha o título de <b>"Renas de Ouro"</b> e escolhe quem se senta mais perto da sobremesa. A equipa com mais acusações falhadas recebe a <b>"Medalha Espantalho de Palha"</b>: estiveram lá o tempo todo, mas não viram nada.</p>`
},

/* =====================================================================
   CASO 7: A TAÇA DE PADEL ROUBADA
   Linha A: 1 -> 2 -> 3 -> 4 -> 5 -> 8      Linha B: 1 -> 6 -> 7 -> 8
   Convergência: 8 (precisa da 5 e da 7) -> 9 -> 10
   Falsa: 5 (taça de plástico na mochila do João)
   Contradição: 4 (Tiago: nenhuma bicicleta no quarteirão) vs 8 (Strava do Tano) -> o print é de 24 dez; confirmado na 9
   ===================================================================== */
{
  id: 'c7', titulo: 'A Taça de Padel Roubada', icone: '🏆', duracao: '60 a 90 min',
  resumo: 'Minutos antes da grande final da família, a taça desapareceu da estante. O João já se autoproclamou campeão.',
  intro: `
    <p><b>25 de dezembro, 17h30.</b> É a hora da <b>Grande Final do Torneio de Padel da Família</b>: <b>Tiago (Joed)</b> contra <b>Claudio (Lau Lau)</b>, os rivais de sempre, com o <b>João (Balão)</b> na bancada a dizer que "se tivesse jogado, era campeão". O organizador e árbitro é o <b>Tano (Tarreco)</b>.</p>
    <p>Mas há um problema: a <b>Taça</b>, que estava na estante da loja, <b>desapareceu</b>. Só ficou uma marca limpa no pó e um cheiro a polidor de metais.</p>
    <p>O Tiago acusa o Claudio, o Claudio acusa o Tiago e o João acusa os dois, para ficarem de fora e ele ser "campeão por falta de comparência". Na bancada, o Tomé e a Alice trocam olhares de desafio: a rivalidade já vai na segunda geração.</p>
    <p>Descubram quem levou a taça, como e porquê, antes de a final começar.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id:'tiago', nome:'Tiago', alcunha:'Joed', emoji:'🧢', cor:'#1abc9c', traco:'Visto pela última vez: a empurrar um carrinho de bebé em modo treino.', desc:'Finalista. Engenheiro mecânico, picado com o Claudio.', dito:'"Eu quero ganhar a taça por mérito! Eu nem a tinha roubado. (Se a tivesse roubado era para ganhar.)"' },
    { id:'claudio', nome:'Claudio', alcunha:'Lau Lau', emoji:'📺', cor:'#3498db', traco:'Visto pela última vez: a explicar a um cliente como se muda de canal.', desc:'Finalista. Pai da Alice e dono das melhores TVs (alternativas).', dito:'"O Tiago tem medo da final! Eu nem preciso de taça, eu tenho IPTV."' },
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', cor:'#9b59b6', traco:'Visto pela última vez: a dar raquetadas a uma bola imaginária.', desc:'Alguns dizem que é o melhor da família no padel. Ele diz: "alguns?".', dito:'"Se a final fosse comigo, ia a 6-0 6-0. Sabem que sim. No GTA também sou campeão, mas lá ninguém me dá taças."' },
    { id:'leo', nome:'Leo', alcunha:'', emoji:'⚽', cor:'#27ae60', traco:'Visto pela última vez: a marcar golos a um guarda-redes imaginário.', desc:'O craque da família e futuro jogador da seleção. No padel, joga só com os pés. E mesmo assim ganha a alguns.', dito:'"Eu? Estava a treinar com a bola! Para a seleção! A taça nem é de futebol."' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', cor:'#f39c12', traco:'Visto pela última vez: na 21.ª volta ao pátio, sem parar.', desc:'O triatleta da família. Participa em tudo, ganha pouco.', dito:'"Estive a correr! Não roubo troféus de outros desportos. Só os meus."' },
    { id:'paulinho', nome:'Paulinho', alcunha:'Paulinésio', emoji:'📱', cor:'#e67e22', traco:'Visto pela última vez: em direto, a fritar rabanadas para 29 pessoas.', desc:'Influencer de culinária. Filma tudo, claro.', dito:'"Eu só fotografei a taça para os stories, às 17h03. Depois fui fazer rabanadas em direto. Posso provar."' },
    { id:'tano', nome:'Tano', alcunha:'Tarreco', emoji:'🚴', cor:'#c0392b', traco:'Visto pela última vez: estranhamente calmo para um organizador.', desc:'Pai do Fábio e do Leo. Ourives, padel, ginásio, bicicleta. Organizador do torneio.', dito:'"Eu estava a treinar de bicicleta! Que culpa tenho eu, sou o organizador, e como organizador não sei de nada."' },
    { id:'catarina', nome:'Catarina', alcunha:'Zota', emoji:'🏋️', cor:'#8e44ad', traco:'Vista pela última vez: no 47.º burpee, de câmara ligada.', desc:'Crossfit e trabalho remoto. Levanta 2 kg com um dedo.', dito:'"Uma taça de 2 kg? Isso para mim é aquecimento. Mas estava em aula, não tinha mãos livres. Depois vou comer uma saladinha… ou uma cabidela, logo se vê."' }
  ],
  pistas: [
    { id:1, titulo:'A estante vazia', emoji:'🏆', tipo:'objeto',
      texto:`<p>Na estante da loja ficou só uma <b>marca limpa no pó</b>, redonda, do tamanho da base da taça. À volta, um <b>ligeiro cheiro a polidor de metais</b>.</p>
        <p>O Paulinho fotografou a estante com a taça às <b>17h03</b>. A Maria viu a estante vazia às <b>17h31</b>.</p>
        <p class="nota">A taça tem <b>30 cm e pesa 2 kg</b>. Quem a levou, levou-a à mão ou numa mala.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> quantos minutos durou a janela do crime?</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> multiplica o peso da taça (em kg) pela altura (em cm).</div>` },
    { id:2, titulo:'A guerra triangular', emoji:'🥊', tipo:'testemunho', codigo:'Mjg=',  /* 28 (17h03 -> 17h31) */
      texto:`<p><b>Tiago:</b> "O Claudio levou-a porque tem medo da final."<br><b>Claudio:</b> "O Tiago levou-a porque sabe que ia perder."<br><b>João:</b> "Foram os dois, e assim eu fico campeão por falta de comparência."</p>
        <p>No quadro da loja está o palmarés do torneio: <b>Tiago 3 títulos</b>, <b>Claudio 3 títulos</b>, <b>João 0 títulos</b> (mas, segundo ele, <b>7 títulos morais</b>).</p>
        <p>O árbitro, o Tano, tenta acalmar: <i>"Calma, rapazes, a taça aparece. Eu estive das 17h00 às 17h30 a treinar de bicicleta à volta do quarteirão, não vi nada."</i></p>
        <p class="nota">Estranhamente calmo para um organizador. E, coisa nunca vista, ainda se ofereceu para pagar um café aos dois finalistas.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> soma os títulos do Tiago, os títulos do Claudio e os títulos morais do João.</div>`,
      revela:{tano:'Diz que esteve das 17h00 às 17h30 a treinar de bicicleta à volta do quarteirão.'} },
    { id:3, titulo:'O suporte técnico do Claudio', emoji:'📞', tipo:'registo', codigo:'MTM=',  /* 13 (3 + 3 + 7) */
      texto:`<p>O histórico do telemóvel do Claudio mostra uma <b>chamada de "suporte técnico"</b> com um "cliente", das <b>16h30 às 17h35</b>, sem interrupções. Assunto: como se muda de canal. A Maria confirma que o ouviu no escritório o tempo todo: "Carrega no botão verde. Não, o OUTRO verde."</p>
        <p>"Não vendo canais, ofereço soluções", diz ele. Ninguém percebeu o que isso quer dizer. No fim, o cliente agradeceu: afinal a TV estava desligada da tomada.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> soma a hora de início com a hora de fim da chamada, escritas com 4 dígitos (hhmm + hhmm).</div>`,
      revela:{claudio:'Chamada de suporte técnico no escritório das 16h30 às 17h35. A Maria ouviu-o o tempo todo.'} },
    { id:4, titulo:'O passeio do Tiago', emoji:'👶', tipo:'testemunho', codigo:'MzM2NQ==',  /* 3365 (1630 + 1735) */
      texto:`<p>O Tiago passeou o <b>Tomé no carrinho</b>, das <b>16h45 às 17h35</b>, à volta do quarteirão: <b>4 voltas</b>, 3,1 km no GPS. O Tomé acordou a meio e disse "pa-pa" a <b>3 vizinhos</b>, que o confirmam.</p>
        <blockquote>"Em 4 voltas ao quarteirão não passou por mim <b>uma única bicicleta</b>. Só um gato e o carteiro."</blockquote>
        <p class="nota">"Era um treino de resistência", jura o Tiago. "Pai de bebé não tem tempo para roubar taças." O Tomé, chamado a depor, recusou prestar declarações: disse "pa-pa" e babou-se no microfone.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> multiplica as voltas ao quarteirão pelo número de vizinhos que ouviram o "pa-pa" do Tomé.</div>`,
      revela:{tiago:'Passeou com o Tomé das 16h45 às 17h35 (GPS e 3 vizinhos). Não viu nenhuma bicicleta no quarteirão.'} },
    { id:5, titulo:'A mochila do João', emoji:'🎒', tipo:'falsa', codigo:'MTI=',  /* 12 (4 x 3) */
      texto:`<p>O João reservou o <b>Campo 2</b> do clube de padel ao lado, das <b>16h30 às 17h30</b>, para "treinar para a final que nem vai jogar". A app de reservas, o check-in e três pessoas do campo confirmam.</p>
        <p>Mas o Claudio abriu-lhe a mochila e gritou: <b>"ESTÁ AQUI A TAÇA!"</b> Lá dentro, embrulhada em jornal, uma taça dourada… de <b>plástico</b>, da loja chinesa: <b>15 cm</b>, 80 gramas, 1,50€, com um autocolante <i>"CAMPEÃO MORAL"</i>.</p>
        <p class="nota">João: "Comprei para mim. Alguém tem de reconhecer o meu talento." Comparem com o tamanho e o peso da verdadeira. O Tiago e o Claudio, pela primeira vez na vida, concordaram em alguma coisa: riram-se os dois.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> soma o número de espetadores do direto do Paulinho (pista 7) com a altura, em cm, da taça de plástico do João.</div>`,
      revela:{joao:'Esteve no campo ao lado das 16h30 às 17h30 (reserva e testemunhas). A taça da mochila é de plástico, 15 cm.'} },
    { id:6, titulo:'O treino a dois', emoji:'⚽', tipo:'foto', codigo:'NjA=',  /* 60 (2 x 30) */
      texto:`<p>O Leo e o Zé Pedro fizeram um "treino misto" de <b>futebol e corrida</b> no pátio, das <b>17h00 às 17h35</b>, filmado sem cortes pelo Fábio (que depois adormeceu). No vídeo, o Leo marca <b>9 golos</b> a um guarda-redes imaginário e o Zé Pedro dá <b>21 voltas</b> ao pátio.</p>
        <p>Ao fundo, na janela do escritório de cima, vê-se a <b>Catarina</b> numa aula de crossfit por videochamada, das 17h00 às 17h45, de câmara ligada, a fazer burpees sem parar.</p>
        <p class="nota">"Não roubámos nada, só tirámos suor", diz o Zé Pedro. O Leo festejou cada golo como se fosse na final do Mundial, incluindo os joelhos no chão.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> multiplica os golos do Leo pelas voltas do Zé Pedro.</div>`,
      revela:{leo:'Treinou no pátio das 17h00 às 17h35, em vídeo sem cortes.', zepedro:'Correu no pátio das 17h00 às 17h35, no mesmo vídeo.', catarina:'Em aula de crossfit online das 17h00 às 17h45, à vista no vídeo do pátio.'} },
    { id:7, titulo:'O direto do Paulinho', emoji:'📱', tipo:'registo', codigo:'MTg5',  /* 189 (9 x 21) */
      texto:`<p>Depois da foto das 17h03, o Paulinho entrou em <b>direto</b> na cozinha, das <b>17h05 às 17h35</b>, a fazer rabanadas para <b>29 espetadores</b>. Nunca sai do ecrã. A cozinha dá para o corredor da loja.</p>
        <p>Às <b>17h08</b>, ouve-se ao fundo um <b>"clic-clac"</b> de uma mala metálica a fechar e alguém a assobiar <b>"We Are the Champions"</b>. Um espetador comenta: <i>"quem é o do assobio? 😂"</i> Outro: <i>"esquece o assobio, essa rabanada está crua por dentro 🙄"</i>. O Paulinho bloqueou-o em direto.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> soma o número de espetadores do direto com a altura, em cm, da taça de plástico do João (pista 5).</div>`,
      revela:{paulinho:'Em direto na cozinha das 17h05 às 17h35, sempre no ecrã. Às 17h08 o direto apanhou uma mala a fechar e um assobio.'} },
    { id:8, titulo:'O pano e o treino', emoji:'🧽', tipo:'objeto', codigo:'NDQ=',  /* 44 (29 + 15) */
      texto:`<p>Caído ao lado da estante, um <b>pano de camurça</b> com <b>pó vermelho</b> nas fibras. A Maria explica: <i>"É rouge de joalheiro. Só quem trabalha com ouro e prata o usa."</i></p>
        <p>E o Tano, orgulhoso, mostra o seu álibi no telemóvel:</p>
        <blockquote>🚴 <b>Treino de Natal</b> · Qui, 24 dez · 17h00–17h30<br>Distância: <b>12 km</b> · Tempo: <b>30 min</b></blockquote>
        <p class="nota">Mas o Tiago deu 4 voltas ao quarteirão e não viu bicicleta nenhuma… Leiam o print com atenção.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> qual foi a velocidade média deste "treino", em km/h?</div>` },
    { id:9, titulo:'A carrinha do Tano', emoji:'🚐', tipo:'foto', codigo:'MjQ=',  /* 24 (12 km em 30 min) */
      texto:`<p>Na carrinha do Tano está a <b>bicicleta</b>, com pó da estrada de ontem e os pneus secos. Um vizinho confirma: "Está aí dentro desde as 11h." Afinal, o "treino" do print era de <b>24 de dezembro</b>, e hoje é dia 25.</p>
        <p>Ao lado, a <b>mala de ourives</b> aberta, uma polidora ainda morna e uma placa dourada em branco: <i>"CAMPEÃO DA FAMÍLIA 2026: ________"</i>. E uma <b>mala metálica</b> fechada a cadeado, com um post-it do Tano:</p>
        <blockquote>"Código da mala = (minuto em que a fechei + minuto em que a Maria deu pela falta da taça) × peso da taça."</blockquote>
        <p>Quando viu a equipa a aproximar-se da carrinha, o Tano começou a assobiar para o lado. Adivinhem a música.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> abram a mala metálica.</div>`,
      revela:{tano:'A bicicleta não saiu da carrinha e o print do treino é de ontem. Na carrinha: mala de ourives, polidora morna e uma placa em branco.'} },
    { id:10, titulo:'A mensagem para o sócio', emoji:'💬', tipo:'msg', codigo:'Nzg=',  /* 78 ((8 + 31) x 2) */
      texto:`<p>A mala abre-se: lá dentro está a <b>taça</b>, a brilhar como nunca. Colado à tampa, um print de uma mensagem do Tano ao sócio da ourivesaria, às <b>17h09</b>:</p>
        <blockquote><b>Tano:</b> A taça já está comigo, fechadinha na mala! Já a poli. Ainda hoje dá para gravar na placa nova: "CAMPEÃO DA FAMÍLIA 2026". Falta só o nome, que eles ainda não jogaram. Deixo a placa em branco.<br><b>Sócio:</b> Avisaste alguém? E se eles se matam por causa da taça? 😂<br><b>Tano:</b> Avisar? Ah… 😬<br><b>Sócio:</b> E não gravas também "CAMPEÃO MORAL: JOÃO"?<br><b>Tano:</b> Isso não cabe em placa nenhuma. Ele tem títulos morais a mais.</blockquote>` }
  ],
  perguntas: [
    { id:'quem', texto:'Quem levou a taça?', opcoes:[ {id:'tiago',t:'Tiago (Joed)'},{id:'claudio',t:'Claudio (Lau Lau)'},{id:'joao',t:'João (Balão)'},{id:'leo',t:'Leo'},{id:'zepedro',t:'Zé Pedro (Kalanga)'},{id:'paulinho',t:'Paulinho (Paulinésio)'},{id:'tano',t:'Tano (Tarreco)'},{id:'catarina',t:'Catarina (Zota)'} ], certa:'dGFubw==' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Escondeu-a na horta para a final ser mais emocionante'},
      {id:'b',t:'Levou-a numa mala metálica para a carrinha, para a polir com o material de ourives e preparar a placa nova'},
      {id:'c',t:'Deu-a ao Pai Natal'},
      {id:'d',t:'Trocou-a por uma réplica de plástico'} ], certa:'Yg==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Quis fazer uma surpresa com uma placa nova e esqueceu-se de avisar'},
      {id:'b',t:'Para a final ser adiada'},
      {id:'c',t:'Porque queria a taça para ele'},
      {id:'d',t:'Vingança por perder no padel'} ], certa:'YQ==' }
  ],
  dicas:[
    'O João tem uma taça na mochila… mas comparem o <b>tamanho e o peso</b> com os da verdadeira (pista 1).',
    'Há uma contradição: alguém diz que andou de bicicleta à volta do quarteirão, e o Tiago deu 4 voltas sem ver bicicleta nenhuma. Leiam a <b>data</b> do print.',
    'Pó vermelho de joalheiro, uma mala a fechar às 17h08 e um assobio de "We Are the Champions". Quem é o <b>ourives</b> da família?'
  ],
  epilogo:`<p>🎬 <b>Foi o Tano (Tarreco)!</b></p><p>O organizador do torneio levou a taça às 17h08, numa mala metálica (o "clic-clac" no direto do Paulinho), até à carrinha, onde tem a mala de ourives. Queria <b>poli-la e preparar a placa nova</b> ("CAMPEÃO DA FAMÍLIA 2026") como surpresa para o vencedor. Só se esqueceu de avisar alguém. Para álibi, mostrou o treino de bicicleta… <b>de ontem</b>. A bicicleta nunca saiu da carrinha.</p><p>A pista falsa: a "taça" na mochila do João era de plástico, 15 cm e 1,50€. Os títulos morais continuam por gravar.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o Tano entrega a taça ao campeão numa volta de honra, ao som do "We Are the Champions" cantado por ele, e grava ali mesmo o nome do vencedor na placa. Antes disso, tem de cantar o refrão de pé numa cadeira, com uma raquete (ou uma colher de pau) como microfone, e toda a família a fazer coro. Bónus: ao João entrega, com a mesma pompa, uma placa de "CAMPEÃO MORAL" para a taça de plástico, e o João faz um discurso de vitória de 30 segundos a agradecer aos pais, ao GTA e à loja chinesa.</p><p>🏅 <b>Prémio especial:</b> a equipa mais rápida leva a <b>"Taça Tarreco de Ouro"</b> (polida à mão, claro). A equipa que falhar mais acusações recebe o <b>"Título Moral de Detetive"</b>, oferecido pessoalmente pelo João, que é especialista no assunto.</p>`
},

/* =====================================================================
   CASO 8: ONDE ESTÁ O FANTASMA?
   Linha A: 1 -> 2 -> 3 -> 4 -> 8      Linha B: 1 -> 5 -> 6 -> 7 -> 8
   Convergência: 8 (precisa da 3 e da 7) -> 9 -> 10
   Falsa: 4 (carrinho de bebé do Tomé com terra; explicada na 7)
   Contradição: 1 (duas marcas paralelas) / 4 (Fábio: carrinho de bebé) vs 3 (roda única) -> resolvida na 8 (calcanhares do Paulo)
   ===================================================================== */
{
  id: 'c8', titulo: 'Onde Está o Fantasma?', icone: '👻', duracao: '60 a 90 min',
  resumo: 'O Paulo desapareceu do sofá a dormir. Ninguém o viu sair. Ninguém o ouviu acordar (também, nunca ninguém ouviu).',
  intro: `
    <p><b>25 de dezembro, 22h37.</b> O <b>Paulo (Baresi / Fantasma)</b>, que dorme em todos os convívios da família, adormeceu no sofá da loja às <b>21h30</b>, como manda a tradição. Às <b>22h37</b>, o sofá está <b>vazio</b>.</p>
    <p>A manta ficou dobrada, <b>ainda quente</b>, e os <b>chinelos continuam no chão</b>. O Paulo nunca sai sem os chinelos. <b>Ninguém o viu sair.</b> A porta da frente está fechada por dentro. As janelas também.</p>
    <p>É a primeira vez que alguém dá pela <b>falta</b> do Paulo num convívio: normalmente só se dá pela presença, por causa do ressonar. O Fantasma desapareceu e todos têm a mesma pergunta: <b>quem o levou, como e onde está?</b></p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', cor:'#9b59b6', traco:'Visto pela última vez: de telemóvel numa mão e pacote de batatas fritas na outra.', desc:'O gamer de Fafe. Está sempre a falar de missões e escoltas.', dito:'"Eu estava a jogar no telemóvel. Missões, escoltas, essas coisas. E a comer, que isto de jogar dá muita fome."' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', cor:'#f39c12', traco:'Visto pela última vez: a fazer sprints atrás de uma bola.', desc:'Triatleta. Não fica quieto cinco minutos.', dito:'"Estive a jogar à bola no pátio. Se eu o tivesse levado, tinha-o levado a correr."' },
    { id:'fabio', nome:'Fábio', alcunha:'Cavalinho', emoji:'🐴', cor:'#e91e63', traco:'Visto pela última vez: a dizer "adoro-te também" a não se sabe quem.', desc:'O parte-corações. Passou a noite ao telefone.', dito:'"Chamada longa. Não vi nada. Ouvi só uns chiados. Não, não era do meu coração partido."' },
    { id:'leo', nome:'Leo', alcunha:'', emoji:'⚽', cor:'#27ae60', traco:'Visto pela última vez: a festejar o 5.º golo como se fosse uma final.', desc:'O craque. Adora pregar partidas e não admitir.', dito:'"Eu? Sou um craque, não um sequestrador. Isso são outros dribles."' },
    { id:'isabel', nome:'Isabel', alcunha:'Bli Ba Ba', emoji:'📢', cor:'#ff7043', traco:'Ouvida pela última vez: a três divisões de distância. Ao telefone.', desc:'A mais expressiva. Nada lhe passa sem ouvir. Neste caso, ouviu.', dito:'"EU OUVI QUALQUER COISA! (Volume normal.) Mas pensei que era o frigorífico."' },
    { id:'pedro', nome:'Pedro', alcunha:'Lampa', emoji:'💨', cor:'#e74c3c', traco:'Visto pela última vez: a explicar como encontraria o Paulo. Sem o encontrar.', desc:'Diz que é o melhor a encontrar pessoas desaparecidas. Nunca encontrou ninguém.', dito:'"Eu encontro-o em 5 minutos. Sou o melhor. Primeiro tenho de descobrir onde começar."' },
    { id:'bruno', nome:'Bruno', alcunha:'Secas', emoji:'🌲', cor:'#16a085', traco:'Visto pela última vez: dobrado num pufe, a descansar o cérebro.', desc:'Vegan, alto como uma estaca, cansa-se mentalmente. Pode ter visto algo, ou sonhado.', dito:'"Eu vi uma coisa estranha. Ou imaginei. Estava cansado… do cérebro."' },
    { id:'tiago', nome:'Tiago', alcunha:'Joed', emoji:'🧢', cor:'#1abc9c', traco:'Visto pela última vez: a ouvir a palestra do Pedro (contra a vontade).', desc:'Pai do Tomé, dono de um carrinho de bebé com as rodas sujas de terra.', dito:'"O carrinho do Tomé é para o Tomé. O Paulo não cabia lá nem dobrado em quatro."' }
  ],
  pistas: [
    { id:1, titulo:'O sofá vazio', emoji:'🛋️', tipo:'objeto',
      texto:`<p>No sofá: <b>manta dobrada e ainda morna</b>, almofada com a marca da cabeça, e os <b>chinelos do Paulo</b> bem alinhados no chão. Às 22h30 o Zé ainda o ouviu ressonar.</p>
        <p>No chão: <b>terra solta</b> (vinda da horta) e <b>duas marcas finas e paralelas</b> que seguem até à porta das traseiras.</p>
        <p class="nota">Desaparecimento: entre as <b>22h30</b> e as <b>22h37</b>. O Pedro já anunciou que o encontra num instante. Ainda está a apertar os sapatos.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> a que horas foi encontrado o sofá vazio? (4 dígitos, sem os dois-pontos)</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> quantos minutos esteve o Paulo a dormir no sofá, desde que adormeceu até o sofá aparecer vazio?</div>` },
    { id:2, titulo:'A gravação do Paulo', emoji:'🎙️', tipo:'audio', codigo:'MjIzNw==',  /* 2237 */
      texto:`<p>O Paulo, como sempre, deixou o telemóvel a gravar o sono ("para provar que não ronca"; spoiler: ronca). O áudio mostra roncos, roncos, roncos e, às <b>22h33</b>:</p>
        <blockquote>…um <b>"rrrrrrr… chiiiii…"</b> (uma roda a chiar), um baque suave e uma voz sussurrada: <b>"VIP seguro. A caminho do ponto de extração."</b></blockquote>
        <p class="nota">Depois, a roda a afastar-se, um <b>"crunch, crunch"</b> de alguém a mastigar qualquer coisa estaladiça… e silêncio.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> que sigla em inglês usou a voz misteriosa para falar do Paulo?</div>` },
    { id:3, titulo:'As marcas no chão', emoji:'🛞', tipo:'objeto', codigo:'dmlw',  /* vip */
      texto:`<p>Vistas de perto, entre as duas marcas finas há uma terceira, <b>larga</b>, de uma <b>roda única</b>: a de um <b>carrinho de mão</b>.</p>
        <p>O carrinho de mão do Nelo, que vive ao pé das couves, <b>desapareceu da horta às 22h20</b> e reapareceu <b>às 22h50</b> à porta das traseiras: vazio, com um laço de Natal, uma almofada e <b>migalhas de batatas fritas sabor presunto</b> no fundo.</p>
        <p class="nota">Mas então… quem fez as duas marcas finas e paralelas? Um carrinho de mão só tem uma roda. O Nelo, mais preocupado com o carrinho do que com o irmão: "Quem é que andou a pôr laços na minha ferramenta?!"</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> multiplica os minutos que o carrinho de mão esteve desaparecido pelo número de rodas que ele tem.</div>` },
    { id:4, titulo:'O carrinho de bebé', emoji:'👶', tipo:'falsa', codigo:'MzA=',  /* 30 (30 min x 1 roda) */
      texto:`<p>Das <b>22h10 às 22h50</b>, o Fábio andou em chamada à volta da loja, sempre à vista de todos, a dizer "sim, claro, adoro-te também" (a quem, não sabe explicar).</p>
        <p>Jura que às 22h33 ouviu uma <b>roda a chiar</b>: <i>"Era o carrinho de bebé do Tomé, de certeza!"</i> E é verdade que o carrinho do Tomé está junto à porta das traseiras, com <b>terra da horta nas rodas</b>… e duas rodas paralelas atrás!</p>
        <p class="nota">Será que as duas marcas finas são deste carrinho? O Tomé, interrogado, apontou para a horta e disse "pa-pa". Não ajudou.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> soma os minutos que o carrinho de mão esteve desaparecido (pista 3) com as vezes que o Pedro disse que era o melhor a encontrar pessoas (pista 7).</div>`,
      revela:{fabio:'Em chamada à vista de todos das 22h10 às 22h50. Ouviu a roda a chiar às 22h33.', tiago:'O carrinho de bebé do Tomé tem terra da horta nas rodas.'} },
    { id:5, titulo:'A bola no pátio', emoji:'⚽', tipo:'testemunho', codigo:'Njc=',  /* 67 (21h30 -> 22h37) */
      texto:`<p>O Zé Pedro e o Leo estiveram das <b>22h00 às 22h45</b> a jogar à bola no <b>pátio da frente</b>, à luz do poste. O Tano, à janela, viu-os o tempo todo e gritou "golo" <b>7 vezes</b>: <b>5 do Leo</b> e <b>2 do Zé Pedro</b>.</p>
        <p>Nenhum dos dois passou do pátio da frente para as traseiras. E a porta da frente estava fechada por dentro.</p>
        <p class="nota">O Leo festejou cada golo como se estivesse no Jamor; o Zé Pedro festejou os dele com mais uns sprints, "para não arrefecer".</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> quantos golos marcou o Leo a mais do que o Zé Pedro? Multiplica esse número pelo total de golos.</div>`,
      revela:{zepedro:'Jogou à bola no pátio da frente das 22h00 às 22h45 (o Tano viu tudo).', leo:'Jogou à bola no pátio da frente das 22h00 às 22h45 e marcou 5 golos.'} },
    { id:6, titulo:'A Isabel ouviu tudo', emoji:'📢', tipo:'testemunho', codigo:'MjE=',  /* 21 ((5 - 2) x 7) */
      texto:`<p>A Isabel esteve no <b>WC das traseiras</b> das <b>22h20 às 22h40</b>, ao telefone, a falar tão alto que se ouvia dos dois lados da parede (vários familiares confirmam; a pessoa do outro lado da chamada teve de afastar o telemóvel da orelha).</p>
        <p>Às 22h33 ouviu <b>uma roda a chiar</b> e uma voz a sussurrar <i>"uma palavra que eu pensei que era uma marca de frigoríficos: <b>extração</b>"</i>. E logo a seguir: "crunch, crunch, crunch".</p>
        <p class="nota">A Isabel é a testemunha perfeita, porque ouve tudo, e tem o álibi perfeito, porque nunca consegue estar calada.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> que palavra pensou a Isabel que era uma marca de frigoríficos?</div>`,
      revela:{isabel:'Esteve no WC das traseiras das 22h20 às 22h40, ao telefone (toda a gente a ouviu). Ouviu a roda e a palavra "extração".'} },
    { id:7, titulo:'A palestra do Pedro', emoji:'🗣️', tipo:'testemunho', codigo:'ZXh0cmFjYW8=',  /* extracao */
      texto:`<p>Das <b>22h15 às 22h45</b>, o Pedro explicou ao Quim, ao Zé e ao Tiago como é que encontraria o Paulo em 5 minutos, se alguma vez o perdesse. O Quim contou: disse "eu sou o melhor a encontrar pessoas" <b>7 vezes</b>. O Tiago: "Foi a meia hora mais longa da minha vida, e eu tenho um bebé que não dorme."</p>
        <p>O Tiago, da mesma mesa: <i>"O carrinho do Tomé tem terra porque fomos ver as couves à horta às 17h. E tem 80 cm: o Paulo não cabia lá nem dobrado em quatro."</i></p>
        <p>E o Quim lembra-se de mais uma coisa: <i>"Às 22h25 passou por nós o João, com um pacote de batatas fritas sabor presunto e o telemóvel a dizer <b>Nova missão disponível</b>."</i></p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> soma os minutos que o carrinho de mão esteve desaparecido (pista 3) com as vezes que o Pedro disse que era o melhor a encontrar pessoas.</div>`,
      revela:{pedro:'Esteve 30 minutos a dar uma palestra ao Quim, ao Zé e ao Tiago. Álibi.', tiago:'Estava na palestra do Pedro. A terra no carrinho do Tomé é das 17h e o Paulo não cabia lá.'} },
    { id:8, titulo:'O vulto do Bruno', emoji:'👀', tipo:'testemunho', codigo:'Mzc=',  /* 37 (30 + 7) */
      texto:`<p>O Bruno, a descansar no pufe, viu às 22h33, pela porta do corredor, <b>um carrinho de mão a passar com uma manta e dois pés de meias a sair</b>. Os <b>calcanhares iam a arrastar no chão</b>, "a fazer dois risquinhos, coitado".</p>
        <p>Quem empurrava ia a murmurar, em voz baixa e eufórica:</p>
        <blockquote>"Missão cumprida. Escolta completa. Boa, soldado."</blockquote>
        <p>"Pensei que estava a sonhar", conta o Bruno. "E cheirava a batatas fritas de pacote. Foi para os lados da arrecadação das traseiras." Ainda tentou levantar-se para ver melhor, mas o pufe ganhou.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> nas costas da camisola de quem empurrava, o Bruno (cansado do cérebro) leu números em vez de letras: <b>6 · 1 · 6 · 5</b>. Com A=1, B=2…, o que estava escrito?</div>`,
      revela:{bruno:'Testemunha: viu o carrinho de mão com os pés do Paulo e ouviu "missão cumprida, escolta completa".'} },
    { id:9, titulo:'A porta da arrecadação', emoji:'🚪', tipo:'objeto', codigo:'ZmFmZQ==',  /* fafe (6-1-6-5) */
      texto:`<p>Nas traseiras, entre a horta e a churrasqueira, fica a <b>arrecadação dos manequins</b> da loja. A porta está encostada. À entrada, a mesma marca de roda larga, um bocado de laço de Natal preso na fechadura e um pacote vazio de <b>batatas fritas sabor presunto</b>.</p>
        <p>Lá de dentro ouve-se… ressonar? O Pedro, que chegou depois de toda a gente, anuncia: "Viram? Eu disse que o encontrava!" Na porta, alguém escreveu a giz:</p>
        <blockquote style="font-size:22px;letter-spacing:6px;text-align:center"><b>N J T T B P</b><br><small>← 1</small></blockquote>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> que palavra escreveu o culpado na porta?</div>` },
    { id:10, titulo:'O Paulo acorda', emoji:'📲', tipo:'msg', codigo:'bWlzc2Fv',  /* missao (NJTTBP, cada letra recua 1) */
      texto:`<p>Às <b>23h02</b>, o Paulo enviou uma mensagem de voz para o grupo da família:</p>
        <blockquote><b>Paulo:</b> "Pessoal… estou aqui, não sei bem onde… estou rodeado de <b>pessoas muito caladas e muito direitas, todas sem olhos</b>… é uma festa? Estou um pouco assustado. Acho que me deram um chapéu. Um deles está a olhar para mim de maneira estranha… pensei que era o Pedro, mas este é muito mais calado. Alguém sabe dos meus chinelos?"</blockquote>
        <p>O João, ao ouvir, desatou a rir e <b>não aguentou a farsa</b>. Mostrou o telemóvel: <i>"GTA: Missão Escolta VIP ★★★ concluída às 22h36"</i>. E confessou, ainda a rir: <i>"Foi só uma missão de escolta. Estava no jogo e não resisti."</i></p>` }
  ],
  perguntas: [
    { id:'quem', texto:'Quem levou o Paulo?', opcoes:[ {id:'joao',t:'João (Balão)'},{id:'zepedro',t:'Zé Pedro (Kalanga)'},{id:'fabio',t:'Fábio (Cavalinho)'},{id:'leo',t:'Leo'},{id:'isabel',t:'Isabel (Bli Ba Ba)'},{id:'pedro',t:'Pedro (Lampa)'},{id:'bruno',t:'Bruno (Secas)'},{id:'tiago',t:'Tiago (Joed)'} ], certa:'am9hbw==' },
    { id:'como', texto:'Como o levou?', opcoes:[
      {id:'a',t:'Num carrinho de mão da horta, com uma manta por cima'},
      {id:'b',t:'Ao colo, com ajuda do Leo'},
      {id:'c',t:'No carrinho de bebé do Tomé'},
      {id:'d',t:'Arrastou o sofá com ele em cima'} ], certa:'YQ==' },
    { id:'onde', texto:'Onde está o Paulo agora?', opcoes:[
      {id:'a',t:'No carro do Pedro'},
      {id:'b',t:'No provador 2, a dormir de pé'},
      {id:'c',t:'Na arrecadação dos manequins (rodeado de manequins sem olhos)'},
      {id:'d',t:'Na horta, debaixo do espantalho'} ], certa:'Yw==' }
  ],
  dicas:[
    'Um carrinho de mão só tem <b>uma roda</b>. Então o que faz duas marcas finas e paralelas quando se leva alguém deitado com os pés de fora?',
    'O carrinho de bebé do Tomé é uma pista falsa: vejam o que o Tiago explica. Depois pensem: quem fala em <b>"VIP"</b>, <b>"extração"</b>, <b>"missão"</b> e <b>"escolta"</b>?',
    'Migalhas de batatas fritas, uma camisola de <b>Fafe</b> e "pessoas caladas, direitas e sem olhos". Numa loja de roupa, onde é que se guardam?'
  ],
  epilogo:`<p>🎬 <b>Foi o João (Balão)!</b></p><p>Depois de uma longa sessão de GTA no telemóvel, apareceu-lhe a "Missão: Escolta VIP". O João olhou para o Paulo a dormir e pensou: <i>"É a missão perfeita."</i> Às 22h20 foi buscar o carrinho de mão da horta, pôs-lhe uma almofada, deitou lá o VIP com a manta (os calcanhares de meias a arrastar fizeram as <b>duas marcas finas</b>) e às 22h33 escoltou-o até à <b>arrecadação dos manequins</b>, a comer batatas fritas pelo caminho. Missão concluída às 22h36.</p><p>A pista falsa: o carrinho de bebé do Tomé tinha terra porque foi à horta às 17h, e o Paulo nunca lá caberia.</p><p>O melhor: depois de mandar a mensagem, o Paulo <b>voltou a adormecer</b>. Quando o foram buscar, estava a dizer "boa noite" a um manequim.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o João leva o Paulo de volta ao sofá no carrinho de mão (acordado, desta vez), com <b>um discurso de agradecimento a cada manequim</b> pela hospitalidade, e reparte as batatas fritas com toda a gente. Pelo caminho tem de fazer a sirene com a boca e anunciar "VIP a passar!" a cada familiar. No fim, canta uma canção de embalar ao Paulo até ele voltar a adormecer (o recorde atual é de 4 segundos).</p><p>🏅 <b>Prémio especial:</b> a equipa mais rápida recebe o distintivo <b>"Missão Cumprida ★★★"</b> e o direito de escolher o próximo filme da noite. A equipa com mais acusações falhadas ganha a <b>"Manta de Ouro do Fantasma"</b>: andaram meio a dormir durante a investigação toda.</p>`
}

);
