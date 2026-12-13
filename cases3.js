/* Casos 6, 7 e 8 (usa LOC() definido em cases2.js) */
CASOS.push(

/* =====================================================================
   CASO 6: O PAI NATAL DESAPARECIDO
   ===================================================================== */
{
  id: 'c6', titulo: 'O Pai Natal Desaparecido', icone: '🎅', duracao: '60 a 90 min',
  resumo: 'O fato do Pai Natal sumiu minutos antes da distribuição das prendas.',
  intro: `
    <p><b>24 de dezembro, 20h00.</b> Às 21h00 é a entrega oficial das prendas pelo Pai Natal, papel que há anos pertence ao <b>Quim (Serrote)</b>: barba autêntica, voz grave e disciplina militar. O fato, <b>cosido pela Maria na sua confeção</b>, estava no cabide do provador às 18h45.</p>
    <p>Às 20h00 só restava no cabide <b>a barba</b>. O fato, o gorro e o saco desapareceram. O Quim, de camisola de alças, ficou em estado de choque. A família entrou em pânico. O <b>Balão</b> acusa o <b>Claudio</b>, e o <b>Claudio</b> acusa o <b>Balão</b>. Em coro e a gritar.</p>
    <p>Quem fez desaparecer o Pai Natal, como e porquê? Têm uma hora para salvar o Natal.</p>
    <p class="dica">Procurem os papéis com QR code escondidos pela loja, pela churrasqueira e pela horta.</p>`,
  suspeitos: [
    { id:'pedro', nome:'Pedro', alcunha:'Lampa', emoji:'💨', desc:'Diz que é o melhor em tudo. Inclusive a ser Pai Natal (nunca o deixaram).', dito:'"Eu? Estava na churrasqueira! Mas se o Quim está incapacitado, eu posso, é só dizer… não é para me oferecer, mas eu sou o melhor Pai Natal."' },
    { id:'claudio', nome:'Claudio', alcunha:'Lau Lau', emoji:'📺', desc:'Homem da informática. Acusado pelo Balão.', dito:'"Foi o Balão! Está sempre a jogar GTA e a roubar coisas! (É um jogo, eu sei, mas treina.)"' },
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', desc:'O gamer de Fafe. Acusado pelo Claudio.', dito:'"Foi o Claudio! Quem vende TVs piratas também rouba fatos! É a mesma coisa!"' },
    { id:'quim', nome:'Quim', alcunha:'Serrote', emoji:'🪖', desc:'O Pai Natal oficial há 12 anos, ex-fuzileiro.', dito:'"Quem me fez isto? Um fuzileiro nunca esquece. Nem perdoa. A não ser que traga prendas."' },
    { id:'paulo', nome:'Paulo', alcunha:'Baresi / Fantasma', emoji:'👻', desc:'Dorme em todos os convívios e talvez tenha visto algo em sonhos.', dito:'"Zzz… Pai Natal… hohoho… hã? Que horas são?"' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', desc:'Atleta de triatlo, sempre a alongar.', dito:'"Estava a alongar nos fundos. Não vi fatos, só isquiotibiais."' },
    { id:'fabio', nome:'Fábio', alcunha:'Cavalinho', emoji:'🐴', desc:'O homem dos piercings, sempre a tirar selfies.', dito:'"Estava a tirar selfies no provador. É uma tradição de Natal. Não me julgues."' }
  ],
  pistas: [
    { id:1, titulo:'O cabide vazio', texto:`<p>No provador 3, só ficou <b>a barba</b> pendurada no cabide, com um bilhete do Quim: <i>"Não mexer, é a minha barba verdadeira!"</i> (Não é. Está colada com cola quente.)</p><p>O fato, o gorro e o saco foram vistos às <b>18h45</b>. Às 20h00 já não estavam. Janela do crime: <b>18h45 às 20h00</b>.</p><p class="nota">Estranho: o provador 3 <b>ficou sem a cortina vermelha</b>. Só o varão está lá.</p>`, local: LOC(0) },
    { id:2, titulo:'A guerra do Balão e do Claudio', texto:`<p><b>Balão:</b> "Foi o Claudio. Queria vender o fato numa das suas aplicações."<br><b>Claudio:</b> "Foi o Balão. Quer replicar o 'Santa Heist' do GTA."</p><p>Discutiram durante 6 minutos, dando-se tantos socos verbais que o Zé tirou o relógio para cronometrar. O Quim pediu silêncio. Ninguém ouviu.</p><p class="nota">Uma dica: quando duas pessoas se acusam em coro com tanta convicção, <b>costumam estar a esconder-se um do outro… ou de uma terceira</b>.</p>`, local: LOC(1) },
    { id:3, titulo:'O Claudio em chamada', texto:`<p>Das 19h30 às 20h05, o Claudio estava <b>em videochamada com a Tita e a Teira</b> (ausentes no Natal), a mostrar-lhes a loja e a árvore. O ecrã da chamada, com print: três caras e uma legenda da Teira: <i>"Estás preso ao telemóvel, calma!"</i></p><p>Álibi do Claudio: <b>confirmado por duas testemunhas que estavam a 300 km de distância</b>.</p>`, revela:{claudio:'Estava em videochamada com a Tita e a Teira das 19h30 às 20h05.'}, local: LOC(2) },
    { id:4, titulo:'O Balão e os pratos', texto:`<p>Das 19h45 às 20h15, o João esteve a ajudar a Maria a levar <b>pratos, travessas e dois frangos</b> para a mesa. A Maria: "Não o larguei nem um segundo, o rapaz é <b>mais pesado do que um frango</b>."</p><p>A Maria tem foto com timestamp (19h58) a mostrar o João com uma travessa de batatas e cara de sofrimento.</p>`, revela:{joao:'Esteve com a Maria a levar pratos das 19h45 às 20h15. Há foto.'}, local: LOC(3) },
    { id:5, titulo:'O Quim e o espelho', texto:`<p>O Quim esteve, das 18h50 às 20h00, na churrasqueira, na horta, <b>com 6 testemunhas</b>, a discutir História com o Tano. Só voltou ao provador às 20h00 para se vestir e encontrou o cabide vazio.</p><p>"Eu seria o último a esconder o meu próprio fato", diz o Quim. "A minha reputação vale mais."</p>`, revela:{quim:'Esteve na horta com 6 testemunhas. Não escondeu o próprio fato.'}, local: LOC(4) },
    { id:6, titulo:'As selfies e os alongamentos', texto:`<p><b>Fábio:</b> 15 selfies no provador 1 (ao lado do provador 3!), das 19h50 às 20h05, com <b>fundo da cortina verde</b> sempre visível. Ele jura que a cortina vermelha do provador 3 <b>já não estava lá</b> às 19h50 e viu que alguém passou "a correr, com algo vermelho e branco".</p><p><b>Zé Pedro:</b> no corredor das traseiras, fez 40 minutos de alongamentos, filmados pelo Tano para os stories. Álibi garantido.</p>`, revela:{fabio:'Estava a fazer selfies no provador 1. Viu alguém a passar com algo "vermelho e branco".', zepedro:'Fez alongamentos filmados pelo Tano durante 40 minutos.'}, local: LOC(5) },
    { id:7, titulo:'O fato aparece', texto:`<p>A Maria encontrou o fato de Pai Natal, o gorro e o saco <b>atrás da lenha da churrasqueira</b>, numa dobra "muito bem arrumada".</p><p>Há dois pormenores: o fato <b>cheira a perfume</b> (aquele que só um membro da família usa há 25 anos: <b>demasiado, sempre</b>) e, preso a um botão dourado, <b>um fio de um avental de churrasco</b> que alguém deixou ali ao lado. Um avental que diz <b>"Mestre Grelhador"</b>.</p><p class="nota">Quem, na família, se orgulha de ser o melhor a grelhar e a cheirar bem?</p>`, local: LOC(6) },
    { id:8, titulo:'O sonho do Fantasma', texto:`<p>O Paulo, ao acordar, contou um sonho esquisito: <i>"Sonhei que um Pai Natal gordo e cheiroso passou a correr pelo corredor, com a cortina vermelha enrolada ao pescoço como capa, e a dizer baixinho: <b>'Eu sou o melhor, eu sou o melhor Pai Natal de sempre'</b>."</i></p><p>Disse isto a dormir, às 19h52, e o Zé Pedro apanhou o áudio, porque estava a filmar os alongamentos ali ao lado.</p><p class="nota">O Quim franziu o sobrolho: "Sonhos têm lógica, o Paulo é o único que vê a verdade a dormir."</p>`, revela:{paulo:'O que "sonhou" ao dormir é suspeitamente rigoroso. Pode ter visto o culpado.'}, local: LOC(7) },
    { id:9, titulo:'O áudio enviado por engano', texto:`<p>O Pedro enviou, às 19h58, um áudio de WhatsApp <b>para o grupo errado</b> (o do clube de pesca do Quim):</p><blockquote><b>Pedro:</b> "Hoho-HO! Pronto, o fato está escondido, o Quim fica com a barriga ao léu e eu sou o <b>melhor Pai Natal de sempre</b>! Quando perceberem, ponho a cortina vermelha e entro. O saco está atrás da lenha. Hoho-HO!"</blockquote><p class="nota">O áudio foi apagado às 20h02, mas os 7 membros do clube de pesca já o tinham ouvido, e um deles fez print.</p>`, local: LOC(8) }
  ],
  perguntas: [
    { id:'quem', texto:'Quem escondeu o fato?', opcoes:[ {id:'pedro',t:'Pedro (Lampa)'},{id:'claudio',t:'Claudio (Lau Lau)'},{id:'joao',t:'João (Balão)'},{id:'quim',t:'Quim (Serrote)'},{id:'paulo',t:'Paulo (Fantasma)'},{id:'zepedro',t:'Zé Pedro (Kalanga)'},{id:'fabio',t:'Fábio (Cavalinho)'} ], certa:'cGVkcm8=' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Vendeu-o numa aplicação de segunda mão'},
      {id:'b',t:'Escondeu o fato atrás da lenha da churrasqueira e preparou a cortina vermelha do provador como "fato de reserva"'},
      {id:'c',t:'Deu-o ao vizinho para uma festa'},
      {id:'d',t:'Escondeu-o dentro de um manequim'} ], certa:'Yg==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Queria ser ele o Pai Natal'},
      {id:'b',t:'Para vingar-se do Quim por uma discussão sobre História'},
      {id:'c',t:'Para provocar o Claudio e o Balão'},
      {id:'d',t:'Para a Maria o ter de coser outro'} ], certa:'YQ==' }
  ],
  dicas:[
    'Há 2 suspeitos que se acusam mutuamente. Ambos têm <b>álibi</b>. Procurem a terceira pessoa.',
    'Alguém dormia, outro estava no provador, e os dois ouviram/viram <b>"o melhor"</b>. Quem diz sempre que é o melhor?',
    'Há dois indícios: um <b>perfume</b> inconfundível e a frase <b>"melhor de sempre"</b> num áudio e num sonho.'
  ],
  epilogo:`<p>🎬 <b>Foi o Pedro (Lampa)!</b></p><p>Durante anos o Pedro pediu ao Quim para ser Pai Natal, e durante anos a Maria escolheu o Quim. Este ano, escondeu o fato atrás da lenha e planeou entrar "salvador", vestido com a <b>cortina vermelha do provador</b> como capa. O plano ia perfeito até enviar o áudio ao grupo errado. O Paulo, sempre o último a saber, foi o primeiro a "ver" tudo em sonhos.</p><p>No fim, o Quim vestiu o fato e fez a entrega, com o Pedro como <b>ajudante do Pai Natal</b> (com a cortina como capa) e <b>a dizer "hohoho" em coro</b>.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o Pedro é "o elfo oficial" até ao fim da noite: faz as entregas de prendas, de gorro verde, e diz <b>"Eu sou o segundo melhor"</b> cada vez que entrega uma.</p>`
},

/* =====================================================================
   CASO 7: A TAÇA DE PADEL ROUBADA
   ===================================================================== */
{
  id: 'c7', titulo: 'A Taça de Padel Roubada', icone: '🏆', duracao: '60 a 90 min',
  resumo: 'Minutos antes da grande final da família, a taça desapareceu da estante.',
  intro: `
    <p><b>25 de dezembro, 17h30.</b> É a hora da <b>Grande Final do Torneio de Padel da Família</b>: <b>Tiago (Joed)</b> contra <b>Claudio (Lau Lau)</b>, os rivais de sempre, e o <b>João (Balão)</b> a dizer, na bancada, que "se tivesse jogado, era campeão".</p>
    <p>Mas há um problema: a <b>Taça</b>, que estava na estante da loja, <b>desapareceu</b>. Só ficou uma marca limpa no pó e um cheiro a polidor de metais.</p>
    <p>O Tiago acusa o Claudio, o Claudio acusa o Tiago e o João acusa os dois, para ficarem fora e ele ser "campeão por falta de comparência".</p>
    <p>Descubram quem levou a taça, como e porquê, antes da final começar.</p>
    <p class="dica">Procurem os papéis com QR code escondidos pela loja, pela churrasqueira e pela horta.</p>`,
  suspeitos: [
    { id:'tiago', nome:'Tiago', alcunha:'Joed', emoji:'🧢', desc:'Finalista. Engenheiro mecânico, picado com o Claudio.', dito:'"Eu quero ganhar a taça por mérito! Eu nem a tinha roubado. (Se a tivesse roubado era para ganhar.)"' },
    { id:'claudio', nome:'Claudio', alcunha:'Lau Lau', emoji:'📺', desc:'Finalista. Pai da Alice e dono das melhores TVs (alternativas).', dito:'"O Tiago tem medo da final! Eu nem preciso de taça, eu tenho IPTV."' },
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', desc:'Alguns dizem que é o melhor da família no padel. Ele diz: "alguns?".', dito:'"Se a final fosse comigo, ia a 6-0 6-0. Sabem que sim."' },
    { id:'leo', nome:'Leo', alcunha:'', emoji:'⚽', desc:'O craque da família. No padel, joga só com os pés.', dito:'"Eu? Estava a treinar com a bola! Para a seleção! A taça nem é de futebol."' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', desc:'O triatleta da família. Participa em tudo, ganha pouco.', dito:'"Estive a correr! Não roubo troféus de outros desportos. Só os meus."' },
    { id:'paulinho', nome:'Paulinho', alcunha:'Paulinésio', emoji:'📱', desc:'Influencer. Filma o torneio, claro.', dito:'"Eu estava só a filmar a taça, para os stories. Estava lá às 17h03. Posso provar."' },
    { id:'tano', nome:'Tano', alcunha:'Tarreco', emoji:'🚴', desc:'Pai do Fábio e do Leo. Ourives, padel, ginásio, bicicleta. Organizador do torneio.', dito:'"Eu estava a treinar de bicicleta! Que culpa tenho eu, sou o organizador, e como organizador não sei de nada."' }
  ],
  pistas: [
    { id:1, titulo:'A estante vazia', texto:`<p>Na estante da loja, só ficou uma <b>marca limpa no pó</b>, redonda, do tamanho da base da taça. À volta, um <b>ligeiro cheiro a polidor de metais</b>.</p><p>O Paulinho fez uma foto da estante com a taça às <b>17h03</b>. A Maria viu a estante vazia às <b>17h31</b>. Janela do crime: <b>17h03–17h31</b>.</p><p class="nota">A taça tem <b>30 cm e pesa 2 kg</b>. Quem a levou, levou-a <b>à mão ou numa mala</b>.</p>`, local: LOC(0) },
    { id:2, titulo:'A guerra triangular', texto:`<p><b>Tiago:</b> "O Claudio levou-a porque tem medo da final."<br><b>Claudio:</b> "O Tiago levou-a porque sabe que ia perder."<br><b>João:</b> "Foram os dois, assim eu fico campeão por falta de comparência."</p><p>O árbitro (o Tano) tentou apaziguar: <i>"Calma, rapazes, a taça aparece."</i> Mas estava estranhamente <b>calmo para um organizador</b>.</p>`, local: LOC(1) },
    { id:3, titulo:'O suporte técnico do Claudio', texto:`<p>Das <b>16h30 às 17h20</b>, o Claudio esteve em <b>chamada de "suporte técnico"</b> com um "cliente" (a explicar como se muda de canal). 50 minutos sem sair do escritório. O histórico da chamada está no telemóvel.</p><p>"Não vendo canais, ofereço soluções", diz ele, e ninguém percebeu o que isso quer dizer.</p>`, revela:{claudio:'Esteve 50 minutos numa chamada de suporte técnico (16h30–17h20).'}, local: LOC(2) },
    { id:4, titulo:'O passeio do Tiago', texto:`<p>O Tiago, das <b>16h45 às 17h35</b>, passeou com o <b>Tomé no carrinho</b> à volta do quarteirão. O GPS do telemóvel mostra 3,1 km e o Tomé, ao acordar, ainda disse "pa-pa" a três pessoas que o confirmaram.</p><p>"Era um treino de resistência", jura o Tiago. "E sabes que, pai de bebé, uma taça é só um objeto."</p>`, revela:{tiago:'Estava a passear com o Tomé pelo bairro (GPS e 3 testemunhas).'}, local: LOC(3) },
    { id:5, titulo:'A pista de treino do João', texto:`<p>O João reservou a <b>Pista 2</b> do campo de padel ao lado, <b>das 16h30 às 17h30</b>, para "treinar antes da final que ele nem ia jogar". A app de reservas, o check-in e três pessoas do campo confirmam.</p><p>"Treino sozinho porque ninguém tem nível", diz ele, a dar a raquetada final a uma bola imaginária.</p>`, revela:{joao:'Esteve no campo de padel ao lado das 16h30 às 17h30. Reserva e testemunhas.'}, local: LOC(4) },
    { id:6, titulo:'O treino a dois', texto:`<p>O Leo e o Zé Pedro fizeram um "treino misto" de <b>futebol e corrida</b> no pátio, das 17h00 às 17h35, <b>filmado de ponta a ponta pelo Fábio</b> (que depois acabou por dormir). O vídeo tem 35 minutos, sem cortes.</p><p>"Não roubámos nada, só tirámos suor", diz o Zé Pedro.</p>`, revela:{leo:'Treinou no pátio das 17h00 às 17h35, em vídeo sem cortes.', zepedro:'Corria com o Leo no pátio das 17h00 às 17h35, filmados pelo Fábio.'}, local: LOC(5) },
    { id:7, titulo:'A live do Paulinho', texto:`<p>O Paulinho, como sempre, andou a filmar. Às <b>17h03</b>, o vídeo mostra a taça na estante (como a foto). Às <b>17h31</b>, o mesmo vídeo mostra a estante vazia, com ele em <b>direto com 29 espetadores</b>, sem sair do enquadramento.</p><p class="nota">"Eu só registo", diz. "Eu nunca toco em troféus alheios: dão azar."</p>`, revela:{paulinho:'Filmou a taça às 17h03 e a estante vazia às 17h31, sempre em direto. Álibi.'}, local: LOC(6) },
    { id:8, titulo:'O pano dourado', texto:`<p>Ao lado da estante, caído no chão, um <b>pano de camurça</b> com <b>pó vermelho de polimento</b> nas fibras. A Maria explica: <i>"É 'rouge' de joalheiro. Só quem trabalha com ouro e prata o usa."</i></p><p>Na loja, só um membro da família tem acesso a este material no dia a dia: <b>o ourives</b>. E mais um detalhe: o pano tem cheiro a <b>óleo de bicicleta</b>.</p>`, local: LOC(7) },
    { id:9, titulo:'A mensagem para a oficina', texto:`<p>O Tano enviou, às <b>17h09</b>, uma mensagem ao sócio da ourivesaria:</p><blockquote><b>Tano:</b> A taça já está comigo! Ainda hoje dá para gravar na placa nova: "CAMPEÃO DA FAMÍLIA 2026". Falta só saber o nome, pois os finalistas ainda não jogaram. Deixa a placa em branco que eu volto.<br><b>Sócio:</b> Tás maluco? E se eles se matarem por causa da taça? 😂</blockquote><p class="nota">A bicicleta do Tano está desde as 11h <b>dentro da carrinha</b>, com pó da estrada de ontem. Nunca saiu de lá.</p>`, local: LOC(8) }
  ],
  perguntas: [
    { id:'quem', texto:'Quem levou a taça?', opcoes:[ {id:'tiago',t:'Tiago (Joed)'},{id:'claudio',t:'Claudio (Lau Lau)'},{id:'joao',t:'João (Balão)'},{id:'leo',t:'Leo'},{id:'zepedro',t:'Zé Pedro (Kalanga)'},{id:'paulinho',t:'Paulinho (Paulinésio)'},{id:'tano',t:'Tano (Tarreco)'} ], certa:'dGFubw==' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Escondeu-a na horta para a final ser mais emocionante'},
      {id:'b',t:'Levou-a para a oficina para a polir e preparar a gravação da placa'},
      {id:'c',t:'Deu-a ao Pai Natal'},
      {id:'d',t:'Trocou-a por uma réplica'} ], certa:'Yg==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Quis fazer uma surpresa com uma placa nova e esqueceu-se de avisar'},
      {id:'b',t:'Para a final ser adiada'},
      {id:'c',t:'Porque queria a taça para ele'},
      {id:'d',t:'Vingança por perder no padel'} ], certa:'YQ==' }
  ],
  dicas:[
    'Há 6 suspeitos com álibi comprovado. Só um não tem — e é o único que tem acesso a <b>material de ourives</b>.',
    'O pano de camurça tem <b>rouge de joalheiro</b>. Quem trabalha com ouro e prata?',
    'A taça foi levada <b>às 17h09</b>, por quem se disse a treinar de bicicleta… mas a bicicleta está na carrinha.'
  ],
  epilogo:`<p>🎬 <b>Foi o Tano (Tarreco)!</b></p><p>O organizador do torneio levou a taça à sua oficina de ourives para a <b>polir e preparar a placa nova</b> ("CAMPEÃO DA FAMÍLIA 2026"), uma surpresa para o vencedor. Só se esqueceu de avisar ninguém. Como "treinou de bicicleta" (a bicicleta nunca saiu da carrinha), ficou sem álibi.</p><p>O pior foi o cheiro a polidor de metais, que o denunciou. E a mensagem ao sócio, claro: <i>"E se eles se matarem por causa da taça?"</i></p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o Tano gravará, ao vivo, o nome do campeão na taça (com um prego), e ainda lhe cabe <b>levar a taça à cintura do vencedor</b> numa volta de honra, com entrada ao som do "We Are the Champions".</p>`
},

/* =====================================================================
   CASO 8: ONDE ESTÁ O FANTASMA?
   ===================================================================== */
{
  id: 'c8', titulo: 'Onde Está o Fantasma?', icone: '👻', duracao: '60 a 90 min',
  resumo: 'O Paulo desapareceu do sofá a dormir. Ninguém o viu sair.',
  intro: `
    <p><b>25 de dezembro, 22h37.</b> O <b>Paulo (Baresi / Fantasma)</b>, que dorme em todos os convívios da família, adormeceu no sofá da loja às 21h30 como manda a tradição. Às 22h37, o sofá está <b>vazio</b>.</p>
    <p>A manta ficou dobrada, <b>ainda quente</b>, e os <b>chinelos continuam no chão</b>. O Paulo nunca sai sem os chinelos. <b>Ninguém o viu sair.</b> A porta da frente está fechada por dentro. As janelas também.</p>
    <p>O Fantasma desapareceu e todos têm a mesma pergunta: <b>quem o levou, como e onde está?</b></p>
    <p class="dica">Procurem os papéis com QR code escondidos pela loja, pela churrasqueira e pela horta.</p>`,
  suspeitos: [
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', desc:'O gamer de Fafe. Está sempre a falar de missões e escoltas.', dito:'"Eu estava a jogar no telemóvel. Missões, escoltas, essas coisas."' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', desc:'Triatleta. Não fica quieto cinco minutos.', dito:'"Estive a correr no pátio. Se eu o tivesse levado, tinha-o levado a correr."' },
    { id:'fabio', nome:'Fábio', alcunha:'Cavalinho', emoji:'🐴', desc:'O parte-corações. Passou a noite ao telefone.', dito:'"Chamada longa. Não vi nada. Ouvi só uns chiados."' },
    { id:'leo', nome:'Leo', alcunha:'', emoji:'⚽', desc:'O craque. Adora pregar partidas e não admitir.', dito:'"Eu? Sou um craque, não um sequestrador. Isso são outros dribles."' },
    { id:'isabel', nome:'Isabel', alcunha:'Bli Ba Ba', emoji:'📢', desc:'A mais expressiva. Nada lhe passa sem ouvir. Neste caso, ouviu.', dito:'"EU OUVI QUALQUER COISA! (Volume normal.) Mas pensei que era o frigorífico."' },
    { id:'pedro', nome:'Pedro', alcunha:'Lampa', emoji:'💨', desc:'Diz que é o melhor a encontrar pessoas desaparecidas. Nunca encontrou ninguém.', dito:'"Eu encontro-o em 5 minutos. Sou o melhor. Primeiro tenho de descobrir onde começar."' },
    { id:'bruno', nome:'Bruno', alcunha:'Secas', emoji:'🌲', desc:'Vegan, alto, cansa-se mentalmente. Pode ter visto algo, ou sonhado.', dito:'"Eu vi uma coisa estranha. Ou imaginei. Estava cansado… do cérebro."' }
  ],
  pistas: [
    { id:1, titulo:'O sofá vazio', texto:`<p>No sofá: <b>manta dobrada e ainda morna</b>, almofada com a marca da cabeça, e os <b>chinelos do Paulo ao lado</b>, bem alinhados. No chão: <b>terra solta</b> (vinda da horta) e <b>duas marcas largas e paralelas</b> que seguem até à porta das traseiras.</p><p>Desaparecimento: <b>entre as 22h30 e as 22h37</b>.</p>`, local: LOC(0) },
    { id:2, titulo:'A gravação do Paulo', texto:`<p>O Paulo, como sempre, deixou o telemóvel a gravar o sono ("para provar que não ronca"). O áudio mostra roncos, roncos, roncos e, às <b>22h33</b>:</p><blockquote>…um <b>"rrrrrrr… chiiiii…"</b> (uma roda a chiar), um baque suave, e uma voz sussurrada: <b>"VIP seguro. A caminho do ponto de extração."</b></blockquote><p class="nota">Depois, o ruído da roda a afastar-se. E o Paulo a roncar mais um bocadinho.</p>`, local: LOC(1) },
    { id:3, titulo:'As marcas no chão', texto:`<p>As duas marcas largas e paralelas, com terra da horta, são de uma <b>roda única</b> (uma roda grossa, não são duas): <b>uma roda de carrinho de mão</b>.</p><p>O carrinho de mão do Nelo, que vive ao pé dos tomateiros, <b>desapareceu da horta</b> às 22h20 e foi encontrado às 22h50 <b>à porta das traseiras, vazio, com um laço de Natal</b> e uma almofada no fundo.</p>`, local: LOC(2) },
    { id:4, titulo:'O telefone do Fábio', texto:`<p>Das <b>22h10 às 22h50</b> o Fábio andou em chamada à volta da loja, sempre à vista de todos, a dizer "sim, claro, adoro-te também" a várias pessoas (nenhuma das quais o Fábio sabe explicar).</p><p>Mas jura ter ouvido uma <b>roda a chiar</b>, e diz: "Pensei que era o Nelo a passar com a carrinha de bebé do Tomé."</p>`, revela:{fabio:'Estava em chamada à vista de todos. Ouviu uma roda a chiar às 22h33.'}, local: LOC(3) },
    { id:5, titulo:'O Zé Pedro e o Leo', texto:`<p>O Zé Pedro e o Leo estiveram, das 22h00 às 22h45, a <b>jogar à bola no pátio da frente</b>, com a luz do poste. O Tano, que estava na janela, viu-os a jogar o tempo todo e gritou "golo" 7 vezes.</p><p>Nenhum dos dois passou do pátio da frente para a horta (ou o contrário).</p>`, revela:{zepedro:'Jogava à bola no pátio da frente das 22h00 às 22h45.', leo:'Jogava à bola com o Zé Pedro no pátio da frente das 22h00 às 22h45.'}, local: LOC(4) },
    { id:6, titulo:'A Isabel ouviu tudo', texto:`<p>A Isabel, no WC das traseiras, ouviu às 22h33 <b>"uma roda a chiar e uma voz a sussurrar"</b>. O seu primeiro pensamento: "Deve ser o frigorífico." Estava ao telefone, outra vez, e <b>não saiu do WC das 22h20 às 22h40</b> (a falar tão alto que se ouvia dos dois lados da parede).</p><p class="nota">A Isabel é uma testemunha excelente, porque ouve tudo, mas é um álibi perfeito porque nunca consegue estar calada.</p>`, revela:{isabel:'Esteve no WC das traseiras de 22h20 a 22h40. Ouviu a roda e a voz a sussurrar.'}, local: LOC(5) },
    { id:7, titulo:'O Pedro e a garrafa', texto:`<p>Das <b>22h15 às 22h45</b>, o Pedro explicou ao Quim, ao Zé e ao Tiago como é que ele <b>encontraria o Paulo em 5 minutos</b> se o tivesse perdido. Passaram 30 minutos. O Paulo ainda não tinha desaparecido (ou já).</p><p>Quim: "Foi a 7.ª vez que ele disse que era o melhor a encontrar pessoas, e a primeira que foi mesmo preciso."</p>`, revela:{pedro:'Esteve 30 minutos a explicar como encontraria o Paulo, com 3 testemunhas. Álibi.'}, local: LOC(6) },
    { id:8, titulo:'O vulto do Bruno', texto:`<p>O Bruno, a descansar no pufe, viu às 22h33, pela porta aberta do corredor, <b>"um carrinho de mão a passar com uma manta e dois pés a sair"</b>. Quem o empurrava ia a murmurar para si, em voz baixa e eufórica:</p><blockquote>"Missão cumprida. Escolta completa. Boa, soldado."</blockquote><p>"Pensei que estava a sonhar", conta o Bruno. "Mas sonhei menos do que o Paulo. E ele cheirava a batatas fritas de pacote."</p>`, revela:{bruno:'Viu o carrinho de mão com os pés do Paulo, e ouviu "missão cumprida, escolta completa".'}, local: LOC(7) },
    { id:9, titulo:'O Paulo acorda', texto:`<p>O Paulo acordou e enviou, às <b>23h02</b>, uma mensagem de voz para o grupo da família:</p><blockquote><b>Paulo:</b> "Pessoal… estou aqui, não sei bem onde… estou rodeado de <b>pessoas muito caladas e muito direitas, todas sem olhos</b>… é uma festa? Estou um pouco assustado. Acho que me deram um chapéu. Alguém sabe onde estão os meus chinelos?"</blockquote><p>O João, ao ouvir, desatou a rir e <b>não aguentou a farsa</b>. Confessou, ainda a rir, que <i>"foi só uma missão de escolta, estava no GTA e não resisti"</i>.</p>`, local: LOC(8) }
  ],
  perguntas: [
    { id:'quem', texto:'Quem levou o Paulo?', opcoes:[ {id:'joao',t:'João (Balão)'},{id:'zepedro',t:'Zé Pedro (Kalanga)'},{id:'fabio',t:'Fábio (Cavalinho)'},{id:'leo',t:'Leo'},{id:'isabel',t:'Isabel (Bli Ba Ba)'},{id:'pedro',t:'Pedro (Lampa)'},{id:'bruno',t:'Bruno (Secas)'} ], certa:'am9hbw==' },
    { id:'como', texto:'Como o levou?', opcoes:[
      {id:'a',t:'Num carrinho de mão da horta, com uma manta por cima'},
      {id:'b',t:'Ao colo, com ajuda do Leo'},
      {id:'c',t:'Num carrinho de bebé do Tomé'},
      {id:'d',t:'Arrastou o sofá com ele em cima'} ], certa:'YQ==' },
    { id:'onde', texto:'Onde está o Paulo agora?', opcoes:[
      {id:'a',t:'No carro do Pedro'},
      {id:'b',t:'No provador 2, a dormir de pé'},
      {id:'c',t:'Na arrecadação dos manequins (rodeado de manequins sem olhos)'},
      {id:'d',t:'Na horta, debaixo do espantalho'} ], certa:'Yw==' }
  ],
  dicas:[
    'O Paulo foi levado numa <b>roda única</b>. Procurem o que existe na horta com uma só roda e usa manta.',
    'Alguém murmurava <b>"missão cumprida, escolta completa"</b>. Quem fala assim? Quem joga jogos com "missões"?',
    'Onde há "pessoas muito caladas, direitas e sem olhos"? Numa loja de roupa, onde se guardam…'
  ],
  epilogo:`<p>🎬 <b>Foi o João (Balão)!</b></p><p>Depois de uma longa sessão de GTA no telemóvel, com "Missão: Escolta VIP", o João viu o Paulo a dormir e pensou: <i>"É a missão perfeita."</i> Foi buscar o carrinho de mão da horta, pôs a manta, o chapéu e escoltou o VIP até à <b>arrecadação dos manequins</b>, que fica nas traseiras. O Paulo acordou rodeado de manequins sem cabeça e perguntou, com muita educação, se aquilo era uma festa.</p><p>E o melhor: depois de mandar a mensagem, <b>voltou a adormecer</b>. Quando o foram buscar, ainda estava a dizer "boa noite" a um manequim.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o João empurra o Paulo no carrinho de mão (acordado) de volta ao sofá, com <b>um discurso de agradecimento a cada manequim</b> pela hospitalidade.</p>`
}

);
