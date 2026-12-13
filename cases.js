/* Dados dos casos. Para adicionar um caso novo, copiar a estrutura de um existente.
   - pistas[].local = onde esconder o papel com QR, por equipa [vermelha, azul, verde, amarela]
   - perguntas[].certa está em base64 só para não se ler a solução a abrir o ficheiro à pressa */
window.EQUIPAS = [
  { id: 'vermelha', nome: 'Vermelha', cor: '#c0392b', emoji: '🔴' },
  { id: 'azul',     nome: 'Azul',     cor: '#2e6fd0', emoji: '🔵' },
  { id: 'verde',    nome: 'Verde',    cor: '#2f8f4e', emoji: '🟢' },
  { id: 'amarela',  nome: 'Amarela',  cor: '#d9a520', emoji: '🟡' }
];

window.CASOS = [

/* =====================================================================
   CASO 1
   ===================================================================== */
{
  id: 'c1',
  titulo: 'O Fantasma da Videochamada',
  icone: '📵',
  duracao: '60 a 90 min',
  resumo: 'Alguém deitou abaixo a net no momento exato em que o Guito ligava de África.',
  intro: `
    <p><b>24 de dezembro, 20h50, loja da Tia Maria.</b> O Guito (Pokeguito), paraquedista em missão de paz em África, tinha 10 minutos de rede para ver a família na consoada. O Claudio montou tudo: telemóvel, TV grande, bacalhau no ecrã.</p>
    <p>Às <b>20h48</b>, antes de o Guito ligar, o ecrã ficou preto: <i>"Sem ligação à Internet"</i>. O Guito ligou 6 vezes. Ninguém atendeu. Ficou a ver o vazio, de boina na cabeça, a gastar os seus 10 minutos.</p>
    <p>A net só voltou às 21h03. Alguém a tirou e tentou apagar o rasto. <b>A vossa missão:</b> descobrir <b>quem</b> foi, <b>como</b> o fez e <b>porquê</b>.</p>
    <p class="dica">Procurem os papéis com QR code escondidos pela loja, pela churrasqueira e pela horta. Cada equipa tem os seus esconderijos, por isso não vale seguir as outras.</p>`,
  suspeitos: [
    { id: 'claudio',  nome: 'Claudio',  alcunha: 'Lau Lau',     emoji: '📺', desc: 'O homem da informática e das TVs "digamos assim, alternativas".',
      dito: '"Isto foi sabotagem! O meu sistema nunca falha. As minhas TVs… quer dizer, as TVs que eu instalo… nunca falham!"' },
    { id: 'pedro',    nome: 'Pedro',    alcunha: 'Lampa',       emoji: '💨', desc: 'Diz que é o melhor em tudo. Deixa um rasto aromático por onde passa.',
      dito: '"Eu avisei que ia correr mal, sou o melhor a prever desastres. E se houve um cheirinho estranho, não fui eu."' },
    { id: 'leo',      nome: 'Leo',      alcunha: '',            emoji: '⚽', desc: 'O craque da família, futura estrela da seleção.',
      dito: '"Eu? Estava a treinar para a seleção. Perguntem ao meu pé direito."' },
    { id: 'joao',     nome: 'João',     alcunha: 'Balão',       emoji: '🎮', desc: 'Engenheiro, vive em Fafe, joga GTA como outros respiram.',
      dito: '"Estava no carro a roubar um helicóptero. Tudo legal. No jogo, claro."' },
    { id: 'bruno',    nome: 'Bruno',    alcunha: 'Secas',       emoji: '🌲', desc: 'Vegan, alto como uma estaca, cansa-se mentalmente.',
      dito: '"Estava só a descansar a cabeça. Pensar cansa. Não vi nada. Ou vi pouco. Ou vi demais, já não sei."' },
    { id: 'paulo',    nome: 'Paulo',    alcunha: 'Baresi / Fantasma', emoji: '👻', desc: 'Dorme sempre nos convívios. Há quem diga que é o primeiro a chegar e o primeiro a adormecer.',
      dito: '"Zzz… hã? Quê? Eu não saí do sofá! Já comemos?"' },
    { id: 'paulinho', nome: 'Paulinho', alcunha: 'Paulinésio',  emoji: '📱', desc: 'Lisboeta, freelancer, influencer de culinária.',
      dito: '"Estava a ver mensagens de trabalho. Sou freelancer, vivo ocupado. Lisboa não dorme."' }
  ],
  pistas: [
    { id: 1, titulo: 'A mensagem do Guito',
      texto: `<p>Captura de ecrã do grupo da família, enviada às 18h12:</p>
        <blockquote><b>Guito:</b> Família! Ligo às <b>20h50 em ponto</b>, só tenho 10 minutos de rede. Quero ver o bacalhau, a árvore e o Tio Pedro a dizer que é o melhor. Beijinhos! PS: não deixem o Paulo adormecer.</blockquote>
        <p>Portanto: a chamada era às 20h50 e a net caiu às 20h48. <b>Quem sabia disto? Toda a gente.</b> O grupo é de todos.</p>`,
      local: ['Colada por dentro da porta de entrada da loja', 'Na bancada da churrasqueira, debaixo do prato das espetadas', 'Presa na árvore de Natal, entre as bolas', 'Atrás do manequim do canto'] },
    { id: 2, titulo: 'O router (cena do crime)',
      texto: `<p>O router fica no escritório das traseiras, ligado ao extensor. Está desligado e a ficha foi retirada <b>com cuidado</b>: o cabo foi enrolado e encostado, não arrancado à pressa.</p>
        <p>Na tomada ao lado há uma ficha de uma coisa que esteve ligada até há pouco: <b>está morna</b>. E no pó do chão ficaram <b>três pontinhos em triângulo</b>, como se ali tivesse estado um tripé.</p>
        <p class="nota">Quem fez isto não queria sabotar a net. Queria a <b>ficha</b>.</p>`,
      local: ['Dentro de um provador da loja', 'Pendurada na pega da churrasqueira', 'Dentro do regador da horta', 'Debaixo do balcão da caixa'] },
    { id: 3, titulo: 'Os registos da box do Claudio',
      texto: `<p>O Claudio, orgulhoso, mostra o registo da box:</p>
        <blockquote>20:48:12 - Ligação perdida. Motivo: <b>sem energia no router</b>.<br>21:03:40 - Ligação restabelecida.</blockquote>
        <p>Não foi hacker, não foi pirataria, não foi "o sinal". Foi alguém a <b>desligar o router da corrente</b>.</p>
        <p class="nota">Claudio: "Eu disse que o meu sistema nunca falha. Só falha com humanos."</p>`,
      local: ['Dentro da caixa registadora', 'Atrás da lenha da churrasqueira', 'Presa no espantalho da horta', 'Na caixa dos botões, junto à máquina de costura'] },
    { id: 4, titulo: 'A gravação do Fantasma',
      texto: `<p>O Paulo tem a mania de se gravar a dormir para provar que não ronca. Hoje, para azar dele, tem prova de que ronca. Muito.</p>
        <p>O áudio vai das 20h30 às 21h15 sem interrupção: roncos ritmados, um "<i>mais um bocadinho de bacalhau</i>" a meio, e nada mais. <b>O Paulo não saiu do sofá.</b></p>
        <p class="nota">Álibi do Paulo: confirmado. Dos 7 suspeitos, é o único que tem uma banda sonora.</p>`,
      revela: { paulo: 'Álibi confirmado pela própria gravação: roncou 45 minutos seguidos.' },
      local: ['Dentro de um cabide de roupa, no bolso de um casaco', 'No saco do carvão', 'Debaixo de um vaso da horta', 'No sofá, entre as almofadas'] },
    { id: 5, titulo: 'A foto do churrasco',
      texto: `<p>Foto tirada pelo Zé às <b>20h49</b> junto à churrasqueira. Em primeiro plano, o Pedro a explicar como se vira um frango (mal). Atrás, uma nuvem de fumo (do frango, esperemos).</p>
        <p>Os metadados não mentem: <b>20h49, a 25 metros do router</b>, com o Zé e o Quim a ouvir a lição de grelhados.</p>
        <p class="nota">Pedro: "Eu disse que ia vigiar o frango. E vigiei. E o frango ficou ótimo."  Zé: "Ficou preto."</p>`,
      revela: { pedro: 'Estava na churrasqueira às 20h49 com o Zé e o Quim. Álibi confirmado (infelizmente para o frango).' },
      local: ['Debaixo da tábua de cortar da churrasqueira', 'Presa à rede da horta', 'Dentro do forno da loja (desligado!)', 'Na mesa da consoada, debaixo de um prato'] },
    { id: 6, titulo: 'O vídeo dos toques do Leo',
      texto: `<p>O Leo filma sempre os seus treinos. Hoje: <b>83 toques seguidos</b>, das 20h40 às 20h55, no pátio da frente, sem uma única interrupção, até que a bola foi parar ao telhado.</p>
        <p>Quem o filmou foi o Tano ("Tarreco"), que garante que o Leo não saiu do pátio nem para beber água.</p>
        <p class="nota">Leo: "Eu disse que o pé direito é testemunha."</p>`,
      revela: { leo: 'Estava a fazer toques no pátio das 20h40 às 20h55. O tio Tano filmou tudo.' },
      local: ['Presa na rede da baliza (ou num poste do pátio)', 'Dentro de um espeto vazio na churrasqueira', 'Na couve maior da horta', 'Dentro de uma caixa de sapatos na loja'] },
    { id: 7, titulo: 'O jogo do João',
      texto: `<p>O João estava no carro a jogar GTA online no telemóvel, <b>com dados móveis</b> (o Wi-Fi do telemóvel está desligado desde as 17h, por causa da bateria).</p>
        <p>O registo do jogo mostra a sessão ligada das 20h30 às 21h10, sem uma única desconexão. Ou seja, <b>nem sequer usava a rede da loja</b>. Se o router caísse, o João nem notava.</p>
        <p class="nota">Palavras do João: "Roubei o helicóptero, acabei a missão e ganhei 12 mil. No jogo, claro."</p>`,
      revela: { joao: 'Estava no carro a jogar com dados móveis. Sem motivo nenhum para mexer no router.' },
      local: ['No carro do João (porta do passageiro)… ou perto do carro', 'Atrás do rolo de tecido da loja', 'Na estufa / zona de plantas da horta', 'Na tampa da churrasqueira'] },
    { id: 8, titulo: 'A testemunha sonolenta',
      texto: `<p>O Bruno estava a descansar num pufe, <b>mesmo ao lado do router</b>. Conta, a bocejar:</p>
        <blockquote>"Acordei às 20h46 com uma <b>luz redonda e fortíssima</b>, tipo um sol de bolso. Vi umas mãos a desligar o router, <b>com muito cuidado</b>. Depois a pessoa pôs o telemóvel num <b>tripezinho</b> e começou a sussurrar. Percebi 'olá meus queridos' e <i>'bué de fixe'</i>… Tinha <b>um avental lilás</b> e cheirava a <b>alho e coentros</b>. Pensei que era um sonho e voltei a dormir."</blockquote>
        <p class="nota">O smartwatch do Bruno confirma: sono profundo das 20h35 às 20h55, interrompido às 20h46 por "luminosidade excessiva".</p>`,
      revela: { bruno: 'Testemunha, não culpado: o smartwatch prova que dormia (menos 2 minutos).' },
      local: ['No pufe do escritório das traseiras', 'Dentro do saco do pão, perto da churrasqueira', 'Debaixo de uma pedra na horta', 'Dentro de um dos bolsos de um casaco do cabide'] },
    { id: 9, titulo: 'O rascunho que sobrou',
      texto: `<p>O Claudio recuperou os <b>rascunhos</b> guardados na conta partilhada de redes sociais do telemóvel de teste. Há um vídeo de <b>47 segundos</b>, gravado das <b>20h47 às 20h52</b>, ainda por publicar:</p>
        <blockquote><b>"Bacalhau de Natal da Família 🎄"</b> #receitas #natal #cozinhadefamilia</blockquote>
        <p>Uma pessoa de avental lilás, sob uma luz redonda, a falar para a câmara com o bacalhau (ainda cru) numa travessa. Atrás, numa prateleira: <b>o router, desligado, de luzes apagadas</b>.</p>
        <p class="nota">E o seu "Olá meus queridos seguidores, hoje vamos fazer…" ficou a meio. Tinha 3 takes. O último acaba com "...ah, a net!"</p>`,
      local: ['Dentro de uma travessa na mesa da consoada', 'Na prateleira da loja onde está o rolo de papel', 'Na saída da horta, no portão', 'Debaixo da almofada do sofá'] }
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
    'A net não foi abaixo por hackers: alguém tirou a ficha. Concentrem-se em quem estava <b>perto do router</b> às 20h48, não em quem percebe de internet.',
    'Há 2 pistas a falar de <b>luz</b> e uma delas fala de <b>tripé</b>. Quem precisa de luz e de tripé para trabalhar?',
    'Quem na família faz <b>conteúdo para redes sociais</b>? E quem fala "bué" e é lisboeta?'
  ],
  epilogo: `
    <p>🎬 <b>Foi o Paulinho (Paulinésio)!</b></p>
    <p>Precisava de uma ficha para o <b>anel de luz</b> do vídeo "Bacalhau de Natal da Família". A única livre estava ocupada pelo router. "Só vou demorar 5 minutos", pensou. Gravou 3 takes, o bacalhau ainda estava cru, e <b>esqueceu-se de voltar a ligar o router</b>. 15 minutos de apagão e um Guito de boina a olhar para o vazio.</p>
    <p>O vídeo nunca foi publicado, e agora os seguidores nunca saberão como se faz o bacalhau da família.</p>
    <p class="castigo">⚖️ <b>Castigo sugerido:</b> o Paulinho liga ao Guito (ou manda-lhe um áudio) e faz-lhe o <b>"tutorial completo do bacalhau"</b>, ao vivo, para toda a família ver.</p>`
},

/* =====================================================================
   CASO 2
   ===================================================================== */
{
  id: 'c2',
  titulo: 'O Crime do Bolo da Mariana',
  icone: '🎂',
  duracao: '60 a 90 min',
  resumo: 'Faltam um pedaço do 3.º andar e sete cerejas. A pasteleira exige justiça.',
  intro: `
    <p><b>24 de dezembro, 22h30.</b> A Mariana (Marionota), a melhor pasteleira da família, apresenta a sua obra-prima: um <b>bolo de Natal de 3 andares</b>, massa de laranja, chantilly, cerejas e flocos de coco. Fica guardado no provador grande da loja, para ser cortado à meia-noite.</p>
    <p>Às <b>23h40</b>, a Mariana vai buscá-lo. Do 3.º andar falta <b>um pedaço do tamanho de um punho</b>, desapareceram <b>7 cerejas</b>, e o chantilly tem marcas de dedos. E nenhum Natal em paz sobrevive a isto.</p>
    <p>Quem foi? Por onde entrou? E porquê, se havia bolo para todos à meia-noite?</p>
    <p class="dica">Encontrem os papéis com QR code espalhados pela loja, pela churrasqueira e pela horta. Cada equipa tem esconderijos diferentes.</p>`,
  suspeitos: [
    { id: 'pedro',  nome: 'Pedro',  alcunha: 'Lampa',      emoji: '💨', desc: 'Pai da Mariana. Diz que é o melhor em tudo, incluindo pastelaria.',
      dito: '"Fui eu que ensinei a Mariana a fazer bolos! (Não ensinou.) Se eu tivesse comido, ficava melhor."' },
    { id: 'leo',    nome: 'Leo',    alcunha: '',           emoji: '⚽', desc: 'O craque da família. Come como joga: muito e depressa.',
      dito: '"Craques não comem bolo antes do jogo. Comem depois. E durante."' },
    { id: 'fabio',  nome: 'Fábio',  alcunha: 'Cavalinho',  emoji: '🐴', desc: 'O homem dos piercings, parte-corações oficial.',
      dito: '"Estava ocupado com… assuntos do coração. Não me chateiem."' },
    { id: 'catarina', nome: 'Catarina', alcunha: 'Zota',   emoji: '🏋️', desc: 'Crossfit, remota, ex-vegan, agora vegetariana (por pouco tempo, dizem).',
      dito: '"Sou vegetariana de coração! O bolo tem ovos e manteiga… estou a pensar nisso. Mas não comi. Hoje."' },
    { id: 'isabel', nome: 'Isabel', alcunha: 'Bli Ba Ba',  emoji: '📢', desc: 'A mais expressiva da família. Fala alto, como sempre.',
      dito: '"O BOLO! (Volume normal.) Eu não comi nada!"' },
    { id: 'paulinho', nome: 'Paulinho', alcunha: 'Paulinésio', emoji: '📱', desc: 'Influencer de culinária. Come primeiro com os olhos, depois filma.',
      dito: '"Eu filmei o bolo. Não o comi. É conteúdo, não comida."' },
    { id: 'zepedro', nome: 'Zé Pedro', alcunha: 'Zé Kalanga', emoji: '🏃', desc: 'Atleta de triatlo da família. Irmão da Mariana.',
      dito: '"Eu? Hoje só massa e batata-doce, estou em fase de treino. Não toquei no bolo."' }
  ],
  pistas: [
    { id: 1, titulo: 'A cena do crime',
      texto: `<p>O bolo, no provador. Falta um <b>pedaço do 3.º andar do tamanho de um punho</b>, 7 cerejas e há marcas de 4 dedos no chantilly.</p>
        <p>No chão, um rasto de migalhas leva até à <b>porta das traseiras</b>, a que dá para a <b>horta</b>. No corredor, uma gota verde-amarela, pegajosa, com <b>cheiro a lima</b>.</p>
        <p>O Paulinho publicou nos stories uma foto do bolo às <b>23h09</b>: <b>estava intacto</b>. A Mariana descobriu o desastre às 23h40.</p>
        <p class="nota">Janela do crime: <b>entre as 23h09 e as 23h40</b>.</p>`,
      local: ['Dentro do provador grande da loja', 'Em cima da tampa da churrasqueira', 'Presa à porta das traseiras (a que dá para a horta)', 'Debaixo da mesa da consoada'] },
    { id: 2, titulo: 'A embalagem na horta',
      texto: `<p>Junto às couves, a Mariana encontrou uma embalagem vazia, <b>rasgada com os dentes</b>: <b>"TRI-BOOST Gel Energético, lima-limão, 40 g"</b>.</p>
        <p>Está pegajosa e o cheiro bate certo com a gota verde-amarela do corredor. Há ainda <b>migalhas de bolo coladas no gel</b>.</p>
        <p class="nota">Quem come gel a meio da noite? Quem precisa de energia rápida… e não de sobremesa.</p>`,
      local: ['Dentro de um vaso da horta', 'Debaixo da grelha da churrasqueira (apagada!)', 'Dentro de um dos provadores', 'Presa à porta do frigorífico'] },
    { id: 3, titulo: 'O inventário do gel',
      texto: `<p>A Mariana pergunta pelo grupo da família: <i>"Quem compra gel Tri-Boost?"</i></p>
        <p>Respostas: <b>Zé Pedro</b> ("É a minha vida") e <b>Leo</b> ("Provei uma vez. Sabia a detergente da loiça."). Nenhum outro membro da família compra aquilo.</p>
        <p class="nota">Só vendem Tri-Boost em lojas de triatlo, a 40 minutos de distância. Quem o tem à mão não chegou lá por acaso.</p>`,
      revela: { zepedro: 'Compra gel Tri-Boost habitualmente. Tem acesso à "arma do crime".', leo: 'Provou gel Tri-Boost uma vez. Nunca mais. Sabia a detergente.' },
      local: ['Dentro da caixa dos botões', 'Atrás do espantalho', 'Debaixo da tábua de cortar da churrasqueira', 'No saco do pão'] },
    { id: 4, titulo: 'O vídeo do Leo',
      texto: `<p>O Leo filmou o treino das <b>23h05 às 23h30</b>, no pátio da frente: toques, e a bola presa no telhado às 23h22. O Tano veio buscá-la às 23h32.</p>
        <p>Mas atenção ao <b>fundo do vídeo</b>: às <b>23h12</b>, no canto direito, passa um <b>vulto de roupa justa fluorescente</b> a correr, ao longe, em direção à horta.</p>
        <p class="nota">O Leo estava sempre à vista do ecrã. Não saiu do pátio.</p>`,
      revela: { leo: 'Álibi comprovado por vídeo (23h05-23h30). E gravou, sem querer, um vulto a correr.' },
      local: ['Num poste do pátio da frente', 'Na couve do canto', 'Debaixo de um cabide', 'Dentro do saco do carvão'] },
    { id: 5, titulo: 'O desafio da Catarina',
      texto: `<p>A Catarina fez, em direto nos stories, o <b>"Desafio de Natal: 150 burpees"</b> no jardim, entre as <b>23h00 e as 23h30</b>. 120 pessoas viram.</p>
        <p>Nos comentários: <i>"Mais! Mais!"</i> (a Isabel) e <i>"Dá-lhe, Zota!"</i> (o Tiago). Tem magnésio nas mãos e vestida de cinzento, <b>não de fluorescente</b>.</p>
        <p class="nota">Catarina: "Não faço burpees para depois comer bolo. Faço burpees para… ok, talvez para comer bolo. Mas depois."</p>`,
      revela: { catarina: 'Estava em direto nos stories com 120 espetadores. Álibi de ferro.' },
      local: ['Na mesa do jardim', 'Pendurada num cabide na loja', 'No regador', 'Atrás da lenha'] },
    { id: 6, titulo: 'A chamada do Fábio',
      texto: `<p>O registo de chamadas do Fábio é claro: <b>23h02 a 23h38</b>, chamada com "uma amiga" de 36 minutos. Quando fala ao telemóvel anda em círculos: o contador de passos marca <b>4 km, sempre à volta da horta</b>.</p>
        <p>Ele jura que, por volta das 23h12, viu <b>"um vulto fluorescente a correr, a mastigar e a rir, a sair da loja pela porta das traseiras"</b>.</p>
        <p class="nota">O Fábio diz que não reconheceu a pessoa: "Estava concentrado na chamada. E nas razões do coração."</p>`,
      revela: { fabio: 'Estava ao telefone 36 minutos, dando voltas à horta. Viu um vulto fluorescente a sair a correr.' },
      local: ['Dentro de uma bota na horta', 'Debaixo de um prato da mesa', 'Atrás do manequim', 'Presa ao portão da horta'] },
    { id: 7, titulo: 'Os álibis da Isabel e do Paulinho',
      texto: `<p><b>Isabel:</b> às 23h10 estava ao telefone com o marido. Ouviu-se a 200 metros: os vizinhos da frente queixaram-se às 23h15. "Ninguém assalta um bolo em silêncio quando se está a falar com a Isabel."</p>
        <p><b>Paulinho:</b> das 23h10 às 23h45 esteve em direto com 38 espetadores (os mesmos seguidores de sempre), em frente ao mesmo ecrã sem sair.</p>
        <p class="nota">Dois álibis: um por decibéis, outro por visualizações.</p>`,
      revela: { isabel: 'Falava ao telefone, tão alto que os vizinhos se queixaram. Impossível ser discreta.', paulinho: 'Estava em direto com 38 espetadores. Álibi comprovado, até pelos seguidores.' },
      local: ['Na árvore de Natal', 'No saco de carvão', 'Na estufa / zona de plantas', 'Dentro de um dos provadores'] },
    { id: 8, titulo: 'O discurso do Pedro',
      texto: `<p>O Quim conta, ainda de olhos esbugalhados: o Pedro esteve <b>das 23h00 às 23h40</b> a explicar-lhe, na churrasqueira, <b>como faria um bolo melhor</b>. 40 minutos. Seguidos.</p>
        <p>Ninguém conseguiu sair. O Tano, o Zé e o Tiago confirmam, e cada um deles tinha um motivo para fugir.</p>
        <p class="nota">Quim: "Foi a conversa mais longa da minha vida. E não pedi nada."</p>`,
      revela: { pedro: 'Esteve 40 minutos a "ensinar" pastelaria ao Quim. 4 testemunhas desesperadas.' },
      local: ['Debaixo de um prato na mesa da consoada', 'Na tampa da churrasqueira', 'Dentro do forno da loja (desligado!)', 'Atrás de um vaso da horta'] },
    { id: 9, titulo: 'O Strava do Zé Pedro',
      texto: `<p>O Zé Pedro registou, como todas as noites, a sua atividade no Strava: <b>"Corrida noturna de Natal 🎅"</b>, das <b>23h04 às 23h26</b>, 4,2 km.</p>
        <p>O mapa mostra o percurso passando pela loja. E há um pormenor: <b>uma paragem de 4 minutos, 23h12 às 23h16</b>, exatamente nas coordenadas da <b>porta das traseiras</b>. Pace: <b>0:00/km</b>.</p>
        <p>O Paulinho deu-lhe <i>kudos</i> às 23h30. O Zé Pedro nem se lembrou de desligar a localização pública.</p>
        <p class="nota">Quatro minutos parados. É tempo de sobra para um pedaço do tamanho de um punho e 7 cerejas.</p>`,
      local: ['Dentro do bolso de um casaco no cabide', 'No portão da horta, preso à fechadura', 'No pufe do escritório das traseiras', 'Debaixo do tapete da entrada'] }
  ],
  perguntas: [
    { id: 'quem', texto: 'Quem comeu o bolo?', opcoes: [
      { id: 'pedro', t: 'Pedro (Lampa)' }, { id: 'leo', t: 'Leo' }, { id: 'fabio', t: 'Fábio (Cavalinho)' },
      { id: 'catarina', t: 'Catarina (Zota)' }, { id: 'isabel', t: 'Isabel (Bli Ba Ba)' },
      { id: 'paulinho', t: 'Paulinho (Paulinésio)' }, { id: 'zepedro', t: 'Zé Pedro (Zé Kalanga)' } ], certa: 'emVwZWRybw==' },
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
    'O crime foi entre as 23h09 e as 23h40. Há 5 álibis comprovados: vão riscando suspeitos à medida que os encontram.',
    'Quem come <b>gel de lima-limão</b>? Duas pessoas: uma delas tem álibi por vídeo e a outra… correu.',
    'A paragem de 4 minutos do Strava coincide com o "vulto fluorescente" que 2 pessoas viram. Quem treina para triatlo?'
  ],
  epilogo: `
    <p>🎬 <b>Foi o Zé Pedro (Zé Kalanga)!</b></p>
    <p>Saiu para uma "corrida de Natal", parou 4 minutos na porta das traseiras, <b>comeu um pedaço do 3.º andar e 7 cerejas</b> e continuou a correr "só para recuperar". Esqueceu-se de que o Strava regista tudo, incluindo o pit-stop de Natal. O gel energético estava, ironicamente, na mão esquerda.</p>
    <p>A Mariana: "Eu fiz o bolo para 20 pessoas e tu consumiste a energia de 10."</p>
    <p class="castigo">⚖️ <b>Castigo sugerido:</b> <b>10 flexões por cada cereja roubada (70 no total)</b>, à frente de toda a família, ou ajudar a decorar o bolo do casamento da Mariana no próximo ano.</p>`
}

];
