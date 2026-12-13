/* Casos 3, 4 e 5. LOC(k) dá 4 esconderijos diferentes (um por equipa) a partir de uma lista; editáveis em qr.html. */
window.LOC_POOL = [
 'Por baixo do balcão da caixa','No saco do carvão da churrasqueira','Presa a uma couve da horta','Dentro de um provador',
 'Na árvore de Natal, entre as bolas','Debaixo da tábua de cortar da churrasqueira','Dentro do regador','Atrás do manequim do canto',
 'No bolso de um casaco no cabide','Presa à tampa da churrasqueira','Atrás de um vaso da horta','Dentro da caixa dos botões',
 'Debaixo de um prato na mesa da consoada','Pendurada na pega da churrasqueira','Presa ao espantalho (ou a uma cana da horta)','Dentro de um rolo de tecido',
 'No saco do pão','Atrás da lenha','Debaixo de uma pedra na horta','Dentro de uma caixa de sapatos na loja',
 'Colada ao frigorífico','Presa ao portão da horta','Dentro do forno da loja (desligado!)','Debaixo da almofada do sofá',
 'No espelho do provador','Dentro de uma bota à entrada','Na prateleira da papelaria / etiquetas','Atrás da porta das traseiras',
 'Dentro de um copo na mesa','Debaixo do tapete da entrada','No pufe do escritório das traseiras','Presa a um cabide de camisolas'
];
window.LOC = function(k){return [0,1,2,3].map(function(i){return LOC_POOL[(k*4+i)%LOC_POOL.length]})};

CASOS.push(

/* =====================================================================
   CASO 3: O CHEIRO MISTERIOSO
   ===================================================================== */
{
  id: 'c3', titulo: 'O Cheiro Misterioso', icone: '💨', duracao: '60 a 90 min',
  resumo: 'Um trovão, uma nuvem e 11 pessoas a fugir da mesa. Pela primeira vez, o Pedro e a Maria juram que não foram eles.',
  intro: `
    <p><b>25 de dezembro, 13h07, mesa do almoço.</b> A família inteira sentada. De repente, um estrondo longo e inesquecível e logo a seguir uma <b>nuvem com cheiro a ovos podres</b>. Onze pessoas largaram os talheres e fugiram para a horta.</p>
    <p>Os dedos apontaram logo, em coro, para os dois suspeitos do costume: o <b>Pedro (Lampa)</b> e a <b>Maria (Lindex)</b>. Mas, desta vez, <b>ambos juram a pés juntos que não foram eles</b>, e os dois têm tanta pose que ninguém sabe em quem acreditar.</p>
    <p>Descubram <b>quem</b> foi, <b>como</b> o fez e <b>porquê</b>. E tentem não respirar fundo.</p>
    <p class="dica">Procurem os papéis com QR code escondidos pela loja, pela churrasqueira e pela horta.</p>`,
  suspeitos: [
    { id:'pedro', nome:'Pedro', alcunha:'Lampa', emoji:'💨', desc:'O suspeito número 1 de qualquer cheiro. Diz que é o melhor em tudo, até a ser inocente.', dito:'"Eu?! Desta vez fui a vítima! Sentei-me e foi logo o fim do mundo!"' },
    { id:'maria', nome:'Maria', alcunha:'Lindex', emoji:'👩‍🍳', desc:'A anfitriã. Compete com o Pedro em tudo, incluindo nisto.', dito:'"A casa é minha, o respeito também. Não fui eu, e quem disser o contrário tem a mesa cortada."' },
    { id:'paulo', nome:'Paulo', alcunha:'Baresi / Fantasma', emoji:'👻', desc:'Dorme em todos os almoços. Acordou a perguntar quem tinha trazido bacalhau queimado.', dito:'"Zzz… eu só acordei com o cheiro. Não fui eu, estava a sonhar com o Natal de 1994."' },
    { id:'bruno', nome:'Bruno', alcunha:'Secas', emoji:'🌲', desc:'Vegan, alto como uma estaca. O seu argumento é que "os vegans cheiram a flores".', dito:'"Se fosse eu, cheirava a lavanda. Isto cheira a ovos, é obra carnívora."' },
    { id:'catarina', nome:'Catarina', alcunha:'Zota', emoji:'🏋️', desc:'Ex-vegan, agora vegetariana, a viver de grão e feijão.', dito:'"Comi 3 pratos de grão-de-bico, mas isso foi ontem… quer dizer, hoje de manhã… ok, não digam nada."' },
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', desc:'Chegou de Fafe em cima da hora, sempre com um ar de quem sabe mais do que diz.', dito:'"Eu cheguei agora. Quem disse que cheguei agora? Eu cheguei agora."' },
    { id:'tiago', nome:'Tiago', alcunha:'Joed', emoji:'🧢', desc:'Engenheiro mecânico, pai do Tomé e rival do Claudio no padel. Gosta de uma boa aposta.', dito:'"Eu estava a trocar a fralda do Tomé. Curiosamente, também havia um cheiro estranho lá."' }
  ],
  pistas: [
    { id:1, titulo:'O momento', texto:`<p>Às 13h07, o Claudio, por acaso, estava a gravar a mesa para os stories. Ouve-se: conversa, talheres, e depois o <b>"PRRRRRRRT"</b> mais longo da história natalícia. Ouve-se o Pedro gritar: <i>"NÃO FUI EU!"</i> e a Maria: <i>"NEM EU!"</i>, ao mesmo tempo.</p><p>Onze pessoas fugiram. A Mariana (que ia a tirar o pudim) apenas disse: <i>"Hoje já ninguém acredita em ninguém."</i></p><p class="nota">Pela primeira vez em 30 anos, <b>os dois suspeitos do costume</b> parecem sinceros. Será que são?</p>`, local: LOC(0) },
    { id:2, titulo:'A análise do som', texto:`<p>O Claudio isolou o áudio. Resultado: <b>duração 4,2 segundos, tom constante, com um final a "esvaziar"</b>, tipo balão a murchar.</p><p>"Um peido humano", explica o Claudio, que se acha engenheiro de som, "tem altos e baixos e um final de… desenvolvimento. Isto aqui é <b>puro ar a sair de um sítio fechado, como uma almofada</b>."</p><p class="nota">Conclusão provisória: o som não veio de ninguém sentado à mesa.</p>`, revela:{pedro:'O som analisado não parece biológico. Talvez o Pedro esteja a dizer a verdade (um milagre).'}, local: LOC(1) },
    { id:3, titulo:'A cadeira do Pedro', texto:`<p>Debaixo da almofada do assento do Pedro, a Isabel (sem querer, aos gritos) encontrou uma <b>almofada de borracha cor-de-rosa, já vazia</b>, com a marca <b>"RISADA 3000 — Faz 'PRRT' ao sentar!"</b>.</p><p>Foi posta ali <b>antes de o Pedro se sentar</b>. Ele sentou-se às 13h06, ouviu-se o estrondo às 13h07. "É a única vez na vida em que o Pedro falou menos de 5 segundos antes de se defender", diz o Quim.</p>`, revela:{pedro:'A almofada de borracha estava debaixo da sua almofada de assento. Foi vítima de uma partida.'}, local: LOC(2) },
    { id:4, titulo:'O frasco do cheiro', texto:`<p>O som explica-se. E o <b>cheiro</b>? No balde de lixo ao lado da churrasqueira, um <b>frasco vazio</b>: <b>"PÓ DE FEDOR ULTRA — para partidas (18+)"</b>. Deitado nas brasas, produz uma nuvem a ovos podres.</p><p>Quem deitou o pó: alguém que estava <b>perto da churrasqueira às 13h05</b>, ao pé da porta que dá para a mesa, para o vento levar a nuvem.</p>`, local: LOC(3) },
    { id:5, titulo:'Os álibis da Maria e da Catarina', texto:`<p><b>Maria:</b> estava na cozinha das 12h50 às 13h05, a emprataiar o pudim com a <b>Isabel</b>. "Se eu estivesse perto, ela tinha ouvido: ela ouve tudo, a duzentos metros", diz a Maria. A Isabel confirma, a gritar.</p><p><b>Catarina:</b> confessa os 3 pratos de grão-de-bico, mas… estava a fazer a pose de yoga do <i>Foguete Pré-Almoço</i> à vista de toda a família, na horta, das 12h45 às 13h08.</p><p class="nota">O pudim da Maria e o grão da Catarina têm álibi.</p>`, revela:{maria:'Estava na cozinha com a Isabel. Álibi garantido a decibéis.', catarina:'Estava a fazer yoga na horta, à vista de todos, das 12h45 às 13h08.'}, local: LOC(4) },
    { id:6, titulo:'O Fantasma acorda', texto:`<p>O Paulo só acordou com o cheiro. Diz que tem "o sono mais leve da família". O resto da mesa discorda.</p><p>A gravação do Claudio mostra o Paulo com a cabeça no prato (o prato estava vazio) desde as 12h40 até ao estrondo. <b>Nem a almofada o acordou, só o cheiro.</b></p><p>O Bruno, sentado ao lado, jura que nem uma folha de alface se mexeu.</p>`, revela:{paulo:'Dormiu à mesa até ao cheiro. Sem álibi, mas com a cabeça no prato.', bruno:'Sentado ao lado do Paulo, imóvel. Tem cara de inocente (e é vegan).'}, local: LOC(5) },
    { id:7, titulo:'A câmara da loja', texto:`<p>A loja tem câmaras de vigilância! Às <b>12h41</b>, enquanto a família estava na horta a ver o frango, aparece uma figura de <b>boné e ténis de padel</b> junto à mesa. Põe algo redondo e cor-de-rosa debaixo da almofada de uma cadeira. A seguir, vai à churrasqueira e deita algo nas brasas.</p><p>Não se vê a cara, mas dá para ver a <b>camisola do Clube de Padel</b> e os bonés. <b>Dois suspeitos usam boné de padel</b>: o Tiago e o João.</p>`, local: LOC(6) },
    { id:8, titulo:'O GPS do Balão', texto:`<p>O João vem de Fafe. O Waze do telemóvel dele mostra: <b>partida às 12h05, chegada à loja às 12h53</b>, e cinco minutos de procura de estacionamento.</p><p>Isto é <b>12 minutos depois</b> de a câmara apanhar o vulto de boné a mexer na cadeira. "Eu estava na A7", jura o João.</p><p class="nota">O Waze não mente. O Tiago, que mora aqui por perto, chegou às 11h30.</p>`, revela:{joao:'Segundo o Waze só chegou às 12h53. A figura da câmara apareceu às 12h41.', tiago:'Chegou às 11h30, tinha tempo e acesso.'}, local: LOC(7) },
    { id:9, titulo:'A conversa apagada', texto:`<p>O Claudio recuperou do iPad da loja uma conversa que alguém apagou às pressas:</p><blockquote><b>Joed:</b> 20€ que se pusermos a almofada na cadeira do Pedro, a família culpa a Maria primeiro 😂<br><b>Balão:</b> hahaha estás doido. Eu só chego a meio, não conto a ninguém.<br><b>Joed:</b> aposta feita. Vou fazer um cheirinho na churrasqueira para dar mais efeito. Dia 25, 13h!</blockquote><p class="nota">Os nomes no iPad: "Joed" e "Balão". Um só fez o plano; o outro só ouviu.</p>`, local: LOC(8) }
  ],
  perguntas: [
    { id:'quem', texto:'Quem fez a partida?', opcoes:[ {id:'pedro',t:'Pedro (Lampa)'},{id:'maria',t:'Maria (Lindex)'},{id:'paulo',t:'Paulo (Fantasma)'},{id:'bruno',t:'Bruno (Secas)'},{id:'catarina',t:'Catarina (Zota)'},{id:'joao',t:'João (Balão)'},{id:'tiago',t:'Tiago (Joed)'} ], certa:'dGlhZ28=' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Pôs uma almofada de ar debaixo da almofada da cadeira do Pedro e deitou pó de fedor nas brasas'},
      {id:'b',t:'Foram os gases do grão-de-bico da Catarina'},
      {id:'c',t:'Rebentou um cano da loja'},
      {id:'d',t:'Deixou queimar o frango de propósito'} ], certa:'YQ==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Para acabar com a guerra entre o Pedro e a Maria'},
      {id:'b',t:'Por vingança contra o Pedro'},
      {id:'c',t:'Por uma aposta de 20€ sobre quem a família ia culpar primeiro'},
      {id:'d',t:'Para a Maria acabar o almoço mais cedo'} ], certa:'Yw==' }
  ],
  dicas:[
    'O som não é um peido humano: é <b>ar a sair de uma almofada</b>. Procurem o que estava debaixo da almofada da cadeira.',
    'A câmara da loja mostra <b>boné de padel</b> às 12h41. Só dois suspeitos usam. Um deles só chegou às 12h53.',
    'Quem é que trocou mensagens a falar de "20€" e "cheirinho"?'
  ],
  epilogo:`<p>🎬 <b>Foi o Tiago (Joed)!</b></p><p>Pela primeira vez em 30 anos, o Pedro e a Maria eram <b>inocentes</b>. O Tiago pôs uma almofada de ar na cadeira do Pedro e uma dose de "Pó de Fedor Ultra" na churrasqueira, tudo para ganhar 20€ ao João numa aposta sobre quem a família culparia primeiro. (A família culpou o Pedro em 2 segundos e a Maria em 3. O João perdeu.)</p><p>O Pedro, ainda de rabo no ar, exigiu um pedido de desculpa. A Maria exigiu um segundo.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o Tiago serve o café a toda a gente e pede publicamente desculpa <b>ao Pedro e à Maria</b>, em uníssono, e depois paga os 20€ (que já eram do João).</p>`
},

/* =====================================================================
   CASO 4: O ÚLTIMO FRANGO DA PÓVOA
   ===================================================================== */
{
  id: 'c4', titulo: 'O Último Frango da Póvoa', icone: '🍗', duracao: '60 a 90 min',
  resumo: 'O Nelo guardou o último frango inteiro para o dia 26. Às 15h, só restava a caixa.',
  intro: `
    <p><b>25 de dezembro, 15h10.</b> O Nelo (Gatinha Lambona) trouxe do seu restaurante preferido, a <b>Póvoa</b>, três frangos assados. Dois foram comidos ao almoço. O terceiro, <b>inteiro, com o seu molho piri-piri especial</b>, ficou no frigorífico da loja, guardado para ele comer sozinho no dia 26.</p>
    <p>Às 14h00 ainda lá estava. Às 15h10, o Nelo abre o frigorífico e encontra <b>a caixa vazia, um papel gorduroso, e uma mancha de piri-piri na prateleira</b>.</p>
    <p>O Nelo, sentado, de olhos húmidos, pediu só uma coisa: <b>justiça</b>. Descubram quem comeu o último frango, como o fez e porquê.</p>
    <p class="dica">Procurem os papéis com QR code escondidos pela loja, pela churrasqueira e pela horta.</p>`,
  suspeitos: [
    { id:'leo', nome:'Leo', alcunha:'', emoji:'⚽', desc:'O craque da família. Em jogo de fome, é titular.', dito:'"Comi dois frangos ao almoço! Estava cheio! Cheio de… espaço, quer dizer."' },
    { id:'fabio', nome:'Fábio', alcunha:'Cavalinho', emoji:'🐴', desc:'O homem dos piercings, sempre com o telemóvel e o coração ocupado.', dito:'"Eu só abri o frigorífico para tirar um sumo. Não toquei no frango. Juro por todos os meus piercings."' },
    { id:'quim', nome:'Quim', alcunha:'Serrote', emoji:'🪖', desc:'Ex-fuzileiro, adora História. Come com disciplina militar.', dito:'"Um fuzileiro nunca rouba comida. Pede-a. Calmamente. A gritar."' },
    { id:'tano', nome:'Tano', alcunha:'Tarreco', emoji:'🚴', desc:'Padel, ginásio, bicicleta. Gasta calorias como quem respira.', dito:'"Eu comi só salada! (Salada de frango, mas de frango pequeno.)"' },
    { id:'bruno', nome:'Bruno', alcunha:'Secas', emoji:'🌲', desc:'Vegan convicto. Detesta o cheiro de frango… ou finge.', dito:'"Se isso é frango, não quero nem ouvir falar. Já nem sei porque estou a falar."' },
    { id:'paulinho', nome:'Paulinho', alcunha:'Paulinésio', emoji:'📱', desc:'Influencer de culinária: fotografa tudo antes de comer.', dito:'"Eu fotografei o frango às 14h. Está nos meus stories! Mas não comi: era conteúdo."' },
    { id:'catarina', nome:'Catarina', alcunha:'Zota', emoji:'🏋️', desc:'Crossfit, vegetariana (por enquanto). Todos acreditam que um dia volta à carne.', dito:'"Eu?! Vegetariana! Pode cheirar-me as mãos! Quer dizer… pode não cheirar."' }
  ],
  pistas: [
    { id:1, titulo:'A cena do crime', texto:`<p>No frigorífico da loja: <b>a caixa vazia</b>, um papel pardo gorduroso e uma mancha de <b>molho piri-piri</b> na prateleira. Do frango, nem um pedaço de pele.</p><p>O Nelo viu o frango pela última vez às <b>14h00</b>. O Paulinho tem uma foto dele às 14h02. O crime foi entre as <b>14h02 e as 15h10</b>.</p><p class="nota">O Nelo, de lenço na mão: "Era para o dia 26. Era um ritual."</p>`, local: LOC(0) },
    { id:2, titulo:'Os ossos enterrados', texto:`<p>Na horta, junto aos tomateiros, a terra estava revolvida. Debaixo dela: <b>11 ossos de frango perfeitamente limpos</b>, enterrados em fila. Foi alguém que <b>desossou à mão com técnica</b> e quis esconder o rasto.</p><p>"Quem enterra os ossos é um criminoso com <b>método</b>", comenta o Quim. "Ou um cão."</p><p class="nota">Nos ossos, vestígios de piri-piri. Quem comeu, comeu com a mão.</p>`, local: LOC(1) },
    { id:3, titulo:'O Tano na bicicleta', texto:`<p>O Tano saiu às 14h15 para uma volta de bicicleta, e voltou às 15h30. O Strava (de novo!) mostra <b>38 km</b>, com paragem de 10 minutos numa tasca em Vila do Conde. Com selfie e tudo.</p><p>"Fui fazer exercício para poder comer o frango", explica, "o que é um paradoxo, porque o frango já não existe."</p>`, revela:{tano:'A bicicleta e o Strava confirmam 38 km longe da loja. Álibi.'}, local: LOC(2) },
    { id:4, titulo:'A aula de História', texto:`<p>Das 14h00 às 15h15, o Quim (Serrote) deu uma <b>"aula de História"</b> ao Tiago e ao Zé sobre a Guerra Peninsular, na sala. 75 minutos sem parar. O Leo adormeceu aos 10, o Bruno aos 25 e o Tiago aos 40.</p><p>Quem esteve presente jura que o Quim <b>não saiu da cadeira</b>. Até porque estava a desenhar mapas de batalha numa folha.</p>`, revela:{quim:'Deu uma aula de História 75 minutos seguidos. Álibi de ferro (e de bocejos).', leo:'Adormeceu na aula de História do Quim. Com 2 frangos no estômago, nem um terceiro cabia.'}, local: LOC(3) },
    { id:5, titulo:'O sumo do Fábio', texto:`<p>O Fábio admite ter aberto o frigorífico <b>às 14h20</b>. "Para um sumo." A câmara do telemóvel do Claudio, que filmava o mesmo corredor, mostra-o a sair com um pacote de sumo… e a olhar para o frango durante 3 segundos, com <b>cara de quem resistiu</b>.</p><p>Às 14h22 o frango <b>ainda lá estava</b>, na foto que o Fábio mandou ao Nelo por brincadeira, a dizer <i>"vou comê-lo!"</i>. O Nelo respondeu com 14 pontos de exclamação.</p>`, revela:{fabio:'Abriu o frigorífico às 14h20 e o frango lá estava às 14h22. Resistiu.'}, local: LOC(4) },
    { id:6, titulo:'O vulto da horta', texto:`<p>O Bruno, que dormia no pufe junto à janela das traseiras, acordou às 14h45 com <b>"cheiro a carne, um cheiro a pecado"</b>. Viu pela janela, na horta, <b>uma pessoa agachada, de capuz cinzento de ginásio</b>, a comer algo, a olhar para os lados.</p><p>"Parecia alguém a fazer algo proibido… e <i>a gostar muito</i>", conta o Bruno. "Eu desviei os olhos, é pecado ver isso."</p>`, revela:{bruno:'Viu da janela um vulto de capuz cinzento a comer algo na horta. Ele, vegan, não tocou em nada.'}, local: LOC(5) },
    { id:7, titulo:'O regador sujo', texto:`<p>No regador da horta, a Mariana encontrou <b>uma manga de camisola cinzenta</b> (de ginásio) a "lavar" em água, com <b>manchas cor de laranja de piri-piri</b>. A água estava ainda morna.</p><p>É uma camisola de <b>crossfit, tamanho S</b>. No bolso, uma chave de cacifo do ginásio e um elástico de cabelo.</p><p class="nota">Quem treina crossfit e usa elástico de cabelo?</p>`, local: LOC(6) },
    { id:8, titulo:'O Paulinho e o frango', texto:`<p>O Paulinho passou a tarde a filmar "stories" para os seguidores. Das 14h30 às 15h15, <b>em direto, na sala</b>, a fazer um tutorial de "Natal com sobras". 41 espetadores confirmam. A câmara não saiu do tripé.</p><p>"Eu não comi, mas fiz conteúdo", diz. "Pensem nisto: se tivesse comido, já tinham visto."</p>`, revela:{paulinho:'Estava em direto às 14h30–15h15 com 41 espetadores. Álibi comprovado.'}, local: LOC(7) },
    { id:9, titulo:'A app da Zota', texto:`<p>A Catarina, como boa crossfitter, <b>regista tudo</b> na app de nutrição. O Claudio, numa "inspeção de rotina" ao telemóvel dela (com autorização?), viu a última entrada:</p><blockquote><b>14h52 — Refeição:</b> Frango assado inteiro (≈1,1 kg). Proteína: 190 g. Observações: <i>"Experiência científica. Não contar a ninguém."</i></blockquote><p class="nota">Aviso: a app tem <b>notificação para os amigos</b>. O Nelo recebeu-a às 14h53.</p>`, revela:{catarina:'O frango entrou nas suas "macros" às 14h52. Mas ela jura que é vegetariana…'}, local: LOC(8) }
  ],
  perguntas: [
    { id:'quem', texto:'Quem comeu o último frango?', opcoes:[ {id:'leo',t:'Leo'},{id:'fabio',t:'Fábio (Cavalinho)'},{id:'quim',t:'Quim (Serrote)'},{id:'tano',t:'Tano (Tarreco)'},{id:'bruno',t:'Bruno (Secas)'},{id:'paulinho',t:'Paulinho (Paulinésio)'},{id:'catarina',t:'Catarina (Zota)'} ], certa:'Y2F0YXJpbmE=' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Deu-o ao cão de um vizinho'},
      {id:'b',t:'Levou-o às escondidas para a horta, comeu-o à mão e enterrou os ossos'},
      {id:'c',t:'Comeu-o em frente a todos, sem ninguém reparar'},
      {id:'d',t:'Pediu a outra pessoa para o levar'} ], certa:'Yg==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Para o Nelo ficar a dieta'},
      {id:'b',t:'Por aposta com o Leo'},
      {id:'c',t:'A vegetariana não resistiu e quis voltar à carne em segredo'},
      {id:'d',t:'Foi uma experiência de crossfit'} ], certa:'Yw==' }
  ],
  dicas:[
    'O crime foi entre as 14h02 e as 15h10. Cinco suspeitos têm álibi comprovado. No fim só ficam dois: um tem álibi forte, a outra tem o resto.',
    'O vulto da horta tinha <b>capuz de ginásio cinzento</b> e a camisola ficou no regador. Quem faz crossfit?',
    'Quem registou o frango como "experiência científica"? E quem é que "toda a gente acredita que um dia vai voltar à carne"?'
  ],
  epilogo:`<p>🎬 <b>Foi a Catarina (Zota)!</b></p><p>Aguentou meses de vegetarianismo exemplar, mas o cheiro do <b>frango da Póvoa com piri-piri</b> foi mais forte do que o crossfit. Levou-o para a horta, comeu-o à mão (com técnica, é preciso dizê-lo), enterrou os 11 ossos e tentou lavar a manga da camisola. Mas registou a refeição na app: <i>"Experiência científica."</i> E a app avisou o Nelo.</p><p>A família, em coro: <i>"Já sabíamos que ias voltar!"</i></p><p class="castigo">⚖️ <b>Castigo sugerido:</b> a Catarina compra ao Nelo <b>um frango da Póvoa inteiro</b> (e pede desculpa) e, em troca, vai ser <i>oficialmente declarada ex-vegetariana</i> perante a família.</p>`
},

/* =====================================================================
   CASO 5: O AMIGO SECRETO SABOTADO
   ===================================================================== */
{
  id: 'c5', titulo: 'O Amigo Secreto Sabotado', icone: '🎁', duracao: '60 a 90 min',
  resumo: 'Todas as prendas foram para a pessoa errada. Alguém trocou as etiquetas.',
  intro: `
    <p><b>25 de dezembro, 18h00.</b> Hora do Amigo Secreto! Cada pessoa abre o seu embrulho e… <b>caos total</b>. O Pedro recebeu um <b>kit de maquilhagem</b>. A Maria, uma <b>toalha de padel</b>. O Quim, um <b>livro de culinária vegan</b>. O Bruno, um <b>avental de churrasco com "Rei do Frango"</b>.</p>
    <p>Cada prenda é boa, mas <b>foi parar à pessoa errada</b>. Alguém trocou as etiquetas dos 22 embrulhos antes da hora, e a família quer saber quem foi, como e porquê.</p>
    <p>Os embrulhos estiveram debaixo da árvore a tarde toda. A Mariana viu-os <b>intactos às 16h50</b>. Às 17h12 já estavam trocados.</p>
    <p class="dica">Procurem os papéis com QR code escondidos pela loja, pela churrasqueira e pela horta.</p>`,
  suspeitos: [
    { id:'leo', nome:'Leo', alcunha:'', emoji:'⚽', desc:'O craque da família. Adora o caos desde que seja ele a criá-lo.', dito:'"Eu estava a treinar! Só treino, juro. Não sei o que são etiquetas."' },
    { id:'fabio', nome:'Fábio', alcunha:'Cavalinho', emoji:'🐴', desc:'O parte-corações. Tem sempre muitos assuntos pendentes.', dito:'"Tinha o telemóvel na mão o tempo todo. Pergunta à minha bateria."' },
    { id:'paulinho', nome:'Paulinho', alcunha:'Paulinésio', emoji:'📱', desc:'Influencer, sempre com um tripé.', dito:'"Estive a filmar o meu reel de Natal. Posso ter apanhado alguma coisa."' },
    { id:'claudio', nome:'Claudio', alcunha:'Lau Lau', emoji:'📺', desc:'O homem da informática. Vive entre cabos e ecrãs.', dito:'"Eu só mexo em tecnologia, não em etiquetas. Ou será que… etiquetas são tecnologia?"' },
    { id:'isabel', nome:'Isabel', alcunha:'Bli Ba Ba', emoji:'📢', desc:'A mais expressiva. Fala alto e sabe tudo.', dito:'"EU?! Eu estive ao telemóvel! (Volume normal.)"' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', desc:'Atleta de triatlo, tem a energia de dez pessoas.', dito:'"Estive a segurar a escada do Claudio. Foi treino de força. Não vi nenhuma etiqueta."' },
    { id:'tiago', nome:'Tiago', alcunha:'Joed', emoji:'🧢', desc:'Pai do Tomé, rival do Claudio no padel.', dito:'"Estive a tratar do Tomé. Quem tem filhos não tem tempo para etiquetas."' }
  ],
  pistas: [
    { id:1, titulo:'O caos na abertura', texto:`<p>As prendas e os destinatários <b>trocados</b>:</p><blockquote>• Pedro recebeu: kit de maquilhagem<br>• Maria: toalha de padel<br>• Quim: livro de culinária vegan<br>• Bruno: avental "Rei do Frango"<br>• Catarina: bola de futebol<br>• Leo: creme anti-rugas</blockquote><p>As prendas são todas <b>perfeitas para outra pessoa</b>. Nada partido, nada aberto: <b>só trocaram os papéis com os nomes</b>.</p>`, local: LOC(0) },
    { id:2, titulo:'Etiquetas diferentes', texto:`<p>A Mariana comparou: as etiquetas originais eram <b>escritas à mão</b>, com canetas de várias cores. As novas, coladas por cima, estão <b>impressas, em letra de máquina, com tinta térmica preta</b>, e têm um pequeno <b>coração no canto</b> (marca da etiquetadora da loja).</p><p class="nota">Alguém usou a <b>máquina de etiquetas da loja</b>, que fica no escritório das traseiras, para imprimir 22 etiquetas falsas.</p>`, local: LOC(1) },
    { id:3, titulo:'O registo da máquina', texto:`<p>A etiquetadora regista <b>cada impressão</b>. O registo diz: <b>22 etiquetas impressas entre as 16h52 e as 16h58</b>, a partir de uma lista de nomes em ficheiro de texto. Utilizador: <i>"Convidado"</i>.</p><p>A máquina precisa de PIN, mas o PIN está num <b>post-it colado na própria máquina</b>: "<b>1225</b>, Natal". Qualquer pessoa o poderia usar.</p><p class="nota">Janela do crime: <b>16h52 a 17h12</b>.</p>`, local: LOC(2) },
    { id:4, titulo:'O Claudio no telhado', texto:`<p>Das 16h30 às 17h20, o Claudio esteve <b>no telhado da loja</b> a reorientar a antena (ou o que quer que ele ali faça). O Tano tirou-lhe fotos, com timestamp: 16h45, 16h58, 17h07, sempre lá em cima.</p><p>Nas fotos, em baixo, <b>o Zé Pedro a segurar a escada</b> o tempo todo, a fazer agachamentos para "aproveitar o treino".</p><p>"Estava a melhorar o sinal da TV", diz o Claudio. "Para uma TV normal", acrescenta, "para as outras já não há nada a fazer."</p>`, revela:{claudio:'Esteve no telhado das 16h30 às 17h20. Fotos do Tano provam.', zepedro:'Segurou a escada do Claudio o tempo todo, fotografado pelo Tano às 16h45, 16h58 e 17h07.'}, local: LOC(3) },
    { id:5, titulo:'A fralda do Tomé', texto:`<p>O Tiago, das 16h40 às 17h15, ocupou-se do Tomé: <b>3 fraldas, 1 banho, 2 mudanças de roupa</b>. 5 testemunhas "olfativas" confirmam que ele nunca saiu da casa de banho (e que a casa de banho precisava de ventilação).</p>`, revela:{tiago:'Esteve com o Tomé de 16h40 a 17h15. 5 testemunhas olfativas.'}, local: LOC(4) },
    { id:6, titulo:'O telefonema da Isabel', texto:`<p>A Isabel estava ao telefone com o marido das <b>16h30 às 17h20</b>. Quem passou perto ouviu cada palavra: a conversa era sobre <b>como abrir uma lata de atum</b>. Os vizinhos de duas ruas acima confirmam.</p><p class="nota">Nenhuma etiquetadora sobrevive a uma Isabel ao telefone.</p>`, revela:{isabel:'Estava ao telefone das 16h30 às 17h20, a falar alto. Álibi garantido.'}, local: LOC(5) },
    { id:7, titulo:'O reel do Paulinho', texto:`<p>O Paulinho gravou <b>"Natal com Estilo"</b>, um reel de 3 minutos, numa única tomada, em frente da árvore. O timestamp mostra: <b>16h50–16h53</b>. A câmara apanha os embrulhos, <b>todos com as etiquetas originais</b>.</p><p>Depois voltou a filmar às <b>17h10–17h13</b>: os embrulhos já estavam trocados. E <b>o Paulinho não saiu do enquadramento</b>.</p>`, revela:{paulinho:'Filmou os embrulhos intactos às 16h50 e trocados às 17h10. Não saiu da frente da câmara.'}, local: LOC(6) },
    { id:8, titulo:'O treino do Fábio', texto:`<p>O smartwatch do Fábio mostra: das 16h40 às 17h20, <b>passos constantes: 1.200 passos/10 minutos</b>, sempre a andar de um lado para o outro. Segundo ele, "a falar ao telemóvel com assuntos de coração". Os GPS confirmam: <b>círculos em volta da horta</b>.</p><p class="nota">O Fábio andou 4 km a dar voltas. Nenhum desses passos foi até ao escritório das traseiras.</p>`, revela:{fabio:'O smartwatch mostra 4 km em círculos à volta da horta. Nenhuma ida ao escritório.'}, local: LOC(7) },
    { id:9, titulo:'As notas do Leo', texto:`<p>O Leo, sempre a "treinar", deixou o telemóvel a carregar no iPad da loja. O iPad abriu automaticamente o bloco de notas dele:</p><blockquote><b>PLANO NATAL 2026 🎄</b><br>1. Máquina de etiquetas (PIN 1225)<br>2. Trocar 22 nomes. Máx. 6 min<br>3. Esconder-me atrás do sofá a filmar as caras<br>4. Gritar "FEITO!" (baixinho)</blockquote><p class="nota">Em baixo: <i>"Se isto der problema, dizer que estava a treinar."</i></p>`, local: LOC(8) }
  ],
  perguntas: [
    { id:'quem', texto:'Quem trocou as etiquetas?', opcoes:[ {id:'leo',t:'Leo'},{id:'fabio',t:'Fábio (Cavalinho)'},{id:'paulinho',t:'Paulinho (Paulinésio)'},{id:'claudio',t:'Claudio (Lau Lau)'},{id:'isabel',t:'Isabel (Bli Ba Ba)'},{id:'zepedro',t:'Zé Pedro (Kalanga)'},{id:'tiago',t:'Tiago (Joed)'} ], certa:'bGVv' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Imprimiu etiquetas novas na máquina da loja e colou-as por cima das originais'},
      {id:'b',t:'Trocou os embrulhos de sítio, com a ajuda de um cúmplice'},
      {id:'c',t:'Apagou os nomes com acetona'},
      {id:'d',t:'Pediu ao Pai Natal que as trocasse'} ], certa:'YQ==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Para ficar com a melhor prenda'},
      {id:'b',t:'Por caos puro e para filmar as caras da família ao abrir as prendas trocadas'},
      {id:'c',t:'Porque se zangou com o sorteio'},
      {id:'d',t:'Para castigar o Pedro'} ], certa:'Yg==' }
  ],
  dicas:[
    'As etiquetas novas foram impressas entre as 16h52 e as 16h58. Quem ficou à vista de câmaras ou testemunhas nesse período?',
    'Sobram dois suspeitos sem álibi sólido. Um deles anotou o PIN da máquina.',
    'Quem escreveu um "plano" com horário, e uma desculpa já preparada?'
  ],
  epilogo:`<p>🎬 <b>Foi o Leo!</b></p><p>O craque da família montou o seu <b>"Plano Natal 2026"</b>: imprimiu 22 etiquetas falsas em 6 minutos (o PIN estava num post-it na máquina), colou-as e escondeu-se atrás do sofá <b>a filmar as caras da família</b> ao abrir as prendas trocadas. Escreveu até a desculpa: <i>"Estava a treinar."</i></p><p>O vídeo já tem 22 visualizações (todas da família) e é considerado <b>"o melhor momento do Natal"</b> pela maioria dos presentes. Embora o Pedro com o kit de maquilhagem tenha ficado, a bem dizer, <i>bastante bem</i>.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o Leo tem de fazer, <b>em frente a todos</b>, a entrega correta das 22 prendas, com um discurso de uma frase de elogio a cada pessoa.</p>`
}

);
