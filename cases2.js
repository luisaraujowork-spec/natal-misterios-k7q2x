/* Casos 3, 4 e 5 (formato novo: códigos/cadeados, sem esconderijos).
   LOC_POOL/LOC já não são usados por estes casos, mas ficam definidos porque cases3.js ainda os usa. */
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
   CASO 3: O CHEIRO MISTERIOSO  (culpado: Tiago)
   Linha A (o som): 1 → 2 → 3 → 6 → 8
   Linha B (o cheiro): 1 → 4 → 5
   Convergência: 7 (precisa de 3 + 5) → 9 ; final 10 (precisa de 8 + 9)
   Pista falsa: 6 (bilhete forjado, com "FAFE" escondido). Grão da Catarina (5) = red herring.
   Contradição: álibi do Tiago (9: "desde as 12h30") vs selfie da Mariana (5: Tomé na horta às 12h41).
   ===================================================================== */
{
  id: 'c3', titulo: 'O Cheiro Misterioso', icone: '💨', duracao: '60 a 90 min',
  resumo: 'Um trovão, uma nuvem e 11 pessoas a fugir da mesa. Pela primeira vez, o Pedro e a Maria juram que não foram eles. E, pela primeira vez, há quem acredite.',
  intro: `
    <p><b>25 de dezembro, 13h07, mesa do almoço.</b> Está frio, por isso acendeu-se a <b>braseira</b> ao pé da porta, junto à mesa. A família inteira está sentada. O Pedro, como sempre o último a chegar, senta-se e… um estrondo longo e inesquecível, seguido de uma <b>nuvem com cheiro a ovos podres</b>. Onze pessoas largaram os talheres e fugiram para a horta. O Paulo ficou: estava a dormir. Os bombeiros chamam a isto "coragem passiva".</p>
    <p>Os dedos apontaram logo, em coro, para os dois suspeitos do costume: o <b>Pedro (Lampa)</b> e a <b>Maria (Lindex)</b>. Mas, desta vez, <b>ambos juram a pés juntos que não foram eles</b>, e os dois têm tanta pose que ninguém sabe em quem acreditar. O Pedro jurou pela sua honra de campeão de tudo; a Maria jurou pelo pudim. Juramentos pesados.</p>
    <p>Descubram <b>quem</b> foi, <b>como</b> o fez e <b>porquê</b>. E tentem não respirar fundo.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id:'pedro', nome:'Pedro', alcunha:'Lampa', emoji:'💨', cor:'#e07a5f', traco:'Visto pela última vez: a sentar-se, a garantir que é o melhor da família a sentar-se.', desc:'O suspeito número 1 de qualquer cheiro, com cadastro olfativo extenso. Diz que é o melhor em tudo, até a ser inocente.', dito:'"Eu?! Desta vez fui a vítima! E, se fosse eu, era mais curto, mais elegante e com assinatura!"' },
    { id:'maria', nome:'Maria', alcunha:'Lindex', emoji:'👩‍🍳', cor:'#c77dff', traco:'Vista pela última vez: na cozinha, a defender o pudim com a vida.', desc:'A anfitriã. Compete com o Pedro em tudo, incluindo nisto.', dito:'"A casa é minha, os cheirinhos da casa também, mas este não é meu. Quem disser o contrário fica sem pudim até 2030."' },
    { id:'paulo', nome:'Paulo', alcunha:'Baresi / Fantasma', emoji:'👻', cor:'#8d99ae', traco:'Visto pela última vez: de cabeça no prato. O prato estava vazio.', desc:'Dorme em todos os almoços. Acordou a perguntar quem tinha trazido bacalhau queimado.', dito:'"Zzz… eu só acordei com o cheiro. Não fui eu, estava a sonhar com o Natal de 1994. Que, agora que penso nisso, também cheirava mal."' },
    { id:'bruno', nome:'Bruno', alcunha:'Secas', emoji:'🌲', cor:'#52b788', traco:'Visto pela última vez: a bater com a testa na porta (outra vez).', desc:'Vegan, alto como uma estaca. O seu argumento é que "os vegans cheiram a flores".', dito:'"Se fosse eu, cheirava a lavanda e quinoa. Isto cheira a ovos: é obra carnívora. Agora deixem-me, esta acusação cansou-me mentalmente."' },
    { id:'catarina', nome:'Catarina', alcunha:'Zota', emoji:'🏋️', cor:'#f4a261', traco:'Vista pela última vez: de pernas para o ar, cheia de grão.', desc:'Ex-vegan, agora vegetariana, a viver de grão e feijão.', dito:'"Comi 3 pratos de grão-de-bico, mas isso foi ao pequeno-almoço… ok, não digam nada. E não acendam velas perto de mim."' },
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', cor:'#4895ef', traco:'Visto pela última vez: na A7, a conduzir como no GTA.', desc:'Chegou de Fafe em cima da hora, sempre com um ar de quem sabe mais do que diz.', dito:'"Eu cheguei agora. Quem disse que cheguei agora? Eu cheguei agora. Pergunta ao Waze, que não mente (ao contrário de mim no GTA)."' },
    { id:'tiago', nome:'Tiago', alcunha:'Joed', emoji:'🧢', cor:'#2a9d8f', traco:'Visto pela última vez: com o Tomé ao colo e um sorriso de engenheiro.', desc:'Engenheiro mecânico, pai do Tomé e rival do Claudio no padel (cada um diz que ganha; o placar depende de quem conta). Gosta de uma boa aposta.', dito:'"Eu estava a trocar a fralda do Tomé. Curiosamente, também havia um cheiro estranho lá."' },
    { id:'ze', nome:'Zé', alcunha:'Matrículas', emoji:'🪂', cor:'#bc6c25', traco:'Visto pela última vez: no portão, a apontar a matrícula de um Fiat.', desc:'Ex-paraquedista, ex-mecânico, ex-presidente da Junta. Sabe a matrícula de toda a gente.', dito:'"Estive no portão o tempo todo. Tenho tudo apontado. Até a vossa matrícula, sim. E a do Pai Natal, se o trenó estacionar mal."' }
  ],
  pistas: [
    { id:1, titulo:'O vídeo dos stories', emoji:'🎥', tipo:'foto',
      texto:`<p>Às 13h07 o Claudio estava a gravar a mesa para os stories. Ouve-se conversa, talheres, o Pedro a sentar-se (<i>"o melhor chega sempre no fim"</i>) e logo a seguir o <b>"PRRRRRRRT"</b> mais longo da história natalícia. Dois segundos depois, a nuvem.</p>
        <p>O Pedro grita <i>"NÃO FUI EU!"</i> e a Maria, ao mesmo tempo, <i>"NEM EU!"</i>. <b>Onze pessoas</b> fogem para a horta. A Mariana, de pudim na mão: <i>"Hoje já ninguém acredita em ninguém."</i></p>
        <p class="nota">Pela primeira vez em 30 anos, os dois suspeitos do costume parecem sinceros. O Claudio guardou o vídeo como "prova A" e já pondera vendê-lo à CMTV.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> quantas pessoas fugiram da mesa? Multipliquem pelo número de pessoas que gritaram que não tinham sido elas.</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> a que horas foi o estrondo? (4 dígitos, hora e minutos seguidos)</div>` },
    { id:2, titulo:'A análise do som', emoji:'📊', tipo:'audio', codigo:'MjI=',  /* 22 = 11 pessoas x 2 */
      texto:`<p>O Claudio isolou o áudio no portátil: <b>4,2 segundos, tom sempre igual, final a "esvaziar"</b>, como um balão a murchar.</p>
        <p>"Um peido humano", explica o Claudio, que agora se acha engenheiro de som, "tem altos e baixos e um final com… personalidade. Isto é <b>ar a sair de uma coisa de borracha, apertada por alguém a sentar-se</b>." (O Claudio também garante que a TV dele apanha todos os canais "legalmente". Fica o aviso sobre a credibilidade da testemunha.)</p>
        <p class="nota">No gráfico, o Claudio escreveu de onde saiu o som, em "código de informático": <b>3 · 1 · 4 · 5 · 9 · 18 · 1</b></p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> descodifiquem a nota do Claudio (A=1, B=2, C=3…). É uma palavra.</div>`,
      revela:{pedro:'O som não é biológico: é ar a sair de borracha. Talvez o Pedro diga a verdade (milagre de Natal).'} },
    { id:3, titulo:'A cadeira do Pedro', emoji:'🎈', tipo:'objeto', codigo:'Y2FkZWlyYQ==',  /* cadeira (3-1-4-5-9-18-1) */
      texto:`<p>Na cadeira com o cartão <b>"PEDRO"</b>, debaixo da almofada do assento, está uma <b>almofada de borracha cor-de-rosa, vazia</b>: <b>"RISADA 3000 — faz PRRRT ao sentar!"</b>. Estava presa à cadeira com <b>fita azul de grip de raquete de padel</b>.</p>
        <p>Os cartões com os nomes foram escritos pela Maria de manhã, <b>em letra corrida, cheia de floreados</b> ("letra de empresária", diz ela; "letra de receita médica", diz o Pedro).</p>
        <p>Colado na almofada, o autocolante do preço: <b>"Loja das Partidas — Pack Natal Fedorento: almofada RISADA 3000 + cápsula de Pó de Fedor — 12,99 €"</b>.</p>
        <p class="nota">O pack traz duas coisas. A almofada explica o som. E a cápsula?</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> quanto custou o pack? (4 dígitos, sem vírgula nem €)</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> somem o número que está no nome da almofada com o número de adultos que aparecem na selfie da Mariana (pista 5).</div>`,
      revela:{pedro:'Foi vítima: a almofada de partidas estava na cadeira dele antes de se sentar.'} },
    { id:4, titulo:'O frasco da braseira', emoji:'🧪', tipo:'objeto', codigo:'MTMwNw==',  /* 1307 */
      texto:`<p>E o cheiro? No balde do lixo, ao lado da braseira junto à mesa, a embalagem vazia: <b>"PÓ DE FEDOR ULTRA — cápsula de cera, efeito retardado"</b>.</p>
        <blockquote>Modo de usar: deixe a cápsula junto a uma fonte de calor e afaste-se com ar inocente. A cera derrete e a nuvem sai <b>26 minutos depois, certinhos</b>. Não aconselhado em casamentos, batizados nem consoadas. O fabricante não se responsabiliza por heranças perdidas.</blockquote>
        <p class="nota">Ou seja: quem pôs a cápsula <b>não precisava de estar lá às 13h07</b>. Bastava um relógio e jeito para contas.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> a que horas foi posta a cápsula na braseira? (4 dígitos)</div>` },
    { id:5, titulo:'A selfie da horta', emoji:'🤳', tipo:'foto', codigo:'MTI0MQ==',  /* 1241 = 13h07 - 26 min */
      texto:`<p>A Mariana tirou uma selfie na horta <b>às 12h41 em ponto</b>, ao pé da churrasqueira onde assavam os frangos. Na foto, da esquerda para a direita: o <b>Pedro</b> a explicar ao <b>Quim</b> como se vira um frango (mal), o <b>Nelo</b> a cheirar o frango de olhos fechados, a <b>Catarina</b> de pernas para o ar na pose de yoga <i>"Foguete Pré-Almoço"</i>, o <b>Tano</b> a fazer alongamentos e, ao fundo, o <b>Zé</b> no portão a mandar estacionar carros. No canto, a própria <b>Mariana</b> e, ao lado dela, o <b>Tomé a dormir no carrinho</b>.</p>
        <p>"O Tiago deixou-me o Tomé e foi <b>ao carro buscar uma coisa</b>", lembra-se a Mariana.</p>
        <p class="nota">A Catarina confessa, corada: comeu <b>3 pratos de grão-de-bico</b> ao pequeno-almoço. "Mas eu estava de pernas para o ar, à vista de todos! Se fosse eu, tinha-se notado na foto." O Pedro, solidário: "Na foto, não. Na horta inteira, talvez."</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> somem o número que está no nome da almofada de partidas (pista 3) com o número de adultos que aparecem nesta selfie.</div>`,
      revela:{pedro:'Às 12h41 estava na horta, na selfie da Mariana.', catarina:'Às 12h41 fazia yoga na horta, na selfie. O grão-de-bico é só grão-de-bico.', ze:'Aparece ao fundo da selfie das 12h41, no portão.'} },
    { id:6, titulo:'O bilhete da "Maria"', emoji:'✉️', tipo:'falsa', codigo:'MTI5OQ==',  /* 1299 */
      texto:`<p>Preso com um íman à porta do frigorífico, um bilhete em <b>MAIÚSCULAS perfeitas, todas do mesmo tamanho, desenhadas à régua</b>:</p>
        <blockquote>FUI EU QUE FIZ O TROVÃO.<br>ASSUMO, SOU A CULPADA.<br>FOI PARA ANIMAR O ALMOÇO.<br>ESCUSAM DE PROCURAR MAIS.<br>ASS.: MARIA</blockquote>
        <p>A Maria ficou roxa: "<b>Eu nunca assino 'Maria', assino 'Lindex'!</b> E das 12h30 às 13h05 estive na cozinha a empratar o pudim com a Isabel." A Isabel confirma (a gritar, claro; os vizinhos também confirmam, porque ouviram).</p>
        <p class="nota">O Quim olha para as letras: "Isto é <b>letra técnica de desenho</b>, de quem andou na engenharia." Na família há dois engenheiros mecânicos: o Tiago e o João.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> leiam só a primeira letra de cada linha do bilhete (sem a assinatura). Dá o nome de uma terra.</div>`,
      revela:{maria:'Esteve na cozinha com a Isabel das 12h30 às 13h05. O bilhete com o nome dela não tem a letra dela.'} },
    { id:7, titulo:'A câmara da loja', emoji:'📹', tipo:'registo', codigo:'MzAwNw==',  /* 3000 + 7 adultos = 3007 */
      texto:`<p>A loja tem câmara de vigilância. O Claudio tirou o registo:</p>
        <blockquote>12:41:05 — Entra pela porta do estacionamento uma figura de <b>boné e camisola do Clube de Padel</b>.<br>12:41:20 — Vai direta à braseira e deixa cair lá dentro <b>uma coisa pequena e branca</b>.<br>12:42:10 — Na mesa, levanta a almofada da cadeira do cartão "PEDRO" e põe lá debaixo <b>uma coisa redonda e cor-de-rosa</b>.<br>12:44:50 — Sai pela mesma porta, a olhar para o relógio.</blockquote>
        <p>Não se vê a cara. Mas vê-se que a figura <b>passa na porta sem baixar a cabeça</b> (o Bruno bate com a testa nessa porta desde 2009) e, ao fundo, o <b>Paulo a dormir com a cabeça no prato</b> (vazio) o tempo todo. Nem a figura o acordou. Mais tarde, nem o trovão: só o cheiro. O Paulo dorme a nível profissional.</p>
        <p class="nota">Na família, <b>só dois suspeitos usam boné de padel</b>: o Tiago e o João.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> quantos segundos esteve a figura dentro da loja?</div>`,
      revela:{paulo:'A câmara mostra-o a dormir à mesa enquanto a figura fazia tudo.', bruno:'A figura passa na porta sem baixar a cabeça; o Bruno, uma estaca, não consegue.'} },
    { id:8, titulo:'O caderno do Zé', emoji:'🚗', tipo:'registo', codigo:'ZmFmZQ==',  /* FAFE (acróstico do bilhete) */
      texto:`<p>O Zé (Matrículas), por vício de ex-presidente da Junta, passou a manhã no portão a orientar o estacionamento e <b>a apontar todas as matrículas</b> num caderno:</p>
        <blockquote>11h30 — Carro do Tiago. Bem estacionado (engenheiro).<br>12h38 — Alguém de boné abre a bagageira do carro do Tiago e tira um saco. Não vi a cara: estava a apontar um Fiat (mal estacionado, multa mental aplicada).<br>12h53 — Chega o carro do João, de Fafe. Anda <b>5 minutos à procura de lugar</b>. Mal estacionado (também engenheiro).</blockquote>
        <p>O Waze do João confirma: <b>saiu de Fafe às 12h05 e chegou às 12h53</b>. "Eu estava na A7 quando isso tudo aconteceu", jura o João. "E não passei nenhum vermelho. Na A7 não há semáforos, por isso não conta."</p>
        <p class="nota">Toda a gente que chegou de carro foi recebida pelo Zé no portão. Ele não saiu de lá das 12h00 às 13h00.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> multipliquem os minutos que o João andou à procura de lugar pelos minutos de álibi que o Tiago inventou (pista 9).</div>`,
      revela:{joao:'Chegou às 12h53 (Waze e caderno do Zé). A figura da câmara entrou às 12h41.', ze:'Esteve no portão das 12h00 às 13h00, a apontar matrículas.', tiago:'O carro dele estava cá desde as 11h30. Às 12h38 alguém de boné tirou um saco da bagageira.'} },
    { id:9, titulo:'A fralda do Tomé', emoji:'🍼', tipo:'testemunho', codigo:'MjI1',  /* 12:44:50 - 12:41:05 = 3 min 45 s = 225 s */
      texto:`<p>O Tiago defende-se com o melhor álibi de pai:</p>
        <blockquote>"<b>Das 12h30 às 13h10</b> estive fechado na casa de banho com o Tomé: fralda, banho, tudo. Quarenta minutos de guerra química. Nem sabia que havia almoço."</blockquote>
        <p>A app de bebé do Tiago regista: <b>"13h02 — mudança de fralda (nível 💣💣💣)"</b>. E a Isabel, da cozinha ao lado: "Ouvi o Tiago <b>entrar na casa de banho às 13h00 em ponto</b>, a cantar o <i>Atirei o pau ao gato</i>. Antes disso, nada."</p>
        <p class="nota">O Tiago estava mesmo com o Tomé quando o trovão rebentou. Mas desde quando? O Tomé, ouvido como testemunha, declarou apenas "ga". O tribunal considera o depoimento inconclusivo.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> quantos minutos de álibi inventou o Tiago (da hora que ele diz até à hora em que a Isabel o ouviu entrar)? Multipliquem pelos minutos que o João andou à procura de lugar (pista 8).</div>`,
      revela:{tiago:'Diz que esteve com o Tomé desde as 12h30, mas a Isabel só o ouviu entrar às 13h00.'} },
    { id:10, titulo:'A conversa apagada', emoji:'💬', tipo:'msg', codigo:'MTUw',  /* 30 min inventados x 5 min = 150 */
      texto:`<p>O Claudio recuperou do iPad da loja uma conversa apagada à pressa:</p>
        <blockquote><b>Joed:</b> 20€ em como, se o Pedro fizer PRRRT ao sentar, a família culpa a <b>Maria</b> primeiro 😂<br><b>Balão:</b> estás doido, culpam o Pedro em 2 segundos. Aposta aceite. Eu só chego perto da uma, não me metas nisso.<br><b>Joed:</b> já comprei o pack. Almofada na cadeira dele, cápsula na braseira às 12h41, PRRRT e nuvem às 13h07, que é quando ele se senta. Engenharia pura 🧢<br><b>Joed:</b> e deixo um bilhete "da Maria" para ajudar. Às 13h fecho-me com o Tomé, álibi perfeito.<br><b>Balão:</b> 🤦‍♂️</blockquote>
        <p class="nota">"Joed" e "Balão". Um fez tudo; o outro só apostou. E o Pedro, pela primeira vez na vida, exige um pedido de desculpas por escrito. Em letra corrida.</p>`,
      revela:{tiago:'É o "Joed" da conversa: planeou tudo ao minuto para ganhar 20€ ao irmão.', joao:'Só aceitou a aposta. Não mexeu em nada.'} }
  ],
  perguntas: [
    { id:'quem', texto:'Quem fez a partida?', opcoes:[ {id:'pedro',t:'Pedro (Lampa)'},{id:'maria',t:'Maria (Lindex)'},{id:'paulo',t:'Paulo (Fantasma)'},{id:'bruno',t:'Bruno (Secas)'},{id:'catarina',t:'Catarina (Zota)'},{id:'joao',t:'João (Balão)'},{id:'tiago',t:'Tiago (Joed)'},{id:'ze',t:'Zé (Matrículas)'} ], certa:'dGlhZ28=' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Às 12h41 pôs uma almofada de partidas na cadeira do Pedro e uma cápsula de pó de fedor de efeito retardado na braseira'},
      {id:'b',t:'Foram os gases do grão-de-bico da Catarina'},
      {id:'c',t:'Ficou ao pé da braseira às 13h07 e deitou lá o pó na hora'},
      {id:'d',t:'Deixou queimar o frango de propósito'} ], certa:'YQ==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Para acabar com a guerra entre o Pedro e a Maria'},
      {id:'b',t:'Por vingança contra o Pedro'},
      {id:'c',t:'Por uma aposta de 20€ sobre quem a família ia culpar primeiro'},
      {id:'d',t:'Para a Maria acabar o almoço mais cedo'} ], certa:'Yw==' }
  ],
  dicas:[
    'Respirem fundo (lá fora). O som é de borracha e o cheiro tem <b>efeito retardado</b>: o culpado não precisava de estar à mesa às 13h07. Façam a conta para trás.',
    'A câmara mostra boné de padel às 12h41. Só dois suspeitos usam, e um ainda estava na A7. E o bilhete da "Maria" não é da Maria.',
    'Comparem o álibi da fralda com a selfie da Mariana: onde estava o Tomé às 12h41? E quem é o "Joed"?'
  ],
  epilogo:`<p>🎬 <b>Foi o Tiago (Joed)!</b></p><p>Pela primeira vez em 30 anos, o Pedro e a Maria estavam <b>inocentes</b>. O Tiago apostou 20€ com o João em como a família culparia primeiro a Maria. Comprou o <b>Pack Natal Fedorento</b>, foi buscá-lo à bagageira às 12h38, pôs a cápsula na braseira às 12h41 (26 minutos antes do trovão) e a almofada na cadeira do Pedro, que se senta sempre às 13h07. Às 13h00 fechou-se na casa de banho com o Tomé: álibi perfeito… mas só para a hora do trovão. Às 12h41 o Tomé dormia na horta, com a Mariana.</p><p>O bilhete da "Maria" também era dele (para ajudar na aposta), e ainda escondeu <b>FAFE</b> nas primeiras letras para, se corresse mal, a culpa ir parar ao irmão. O grão-de-bico da Catarina era só grão-de-bico.</p><p>Resultado: a família culpou o Pedro em 2 segundos e a Maria em 3. <b>O Tiago perdeu a aposta.</b></p><p>O Pedro e a Maria, inocentados pela primeira vez na história, deram um abraço solene. Durou quatro segundos. Depois voltaram a discutir quem tinha sido mais inocente.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o Tiago senta-se na almofada RISADA 3000 (bem cheia) e, a cada PRRRT, diz bem alto <i>"Desculpa, Pedro! Desculpa, Maria!"</i>, até a almofada esvaziar ou a família parar de chorar a rir. A seguir, o Pedro e a Maria fazem em dueto o discurso <i>"Somos inocentes"</i> (um minuto, com lágrimas fingidas e vénia final), o Tiago serve o café a toda a gente e paga os 20€ ao João. Em moedas de 10 cêntimos, se quiser ser engenheiro até ao fim.</p><p>🏆 <b>Prémio especial:</b> a equipa mais rápida recebe o <b>Nariz de Ouro</b> (pode exibi-lo até ao Ano Novo). A equipa com mais acusações falhadas leva a <b>Mola da Roupa de Participação</b>, para usar no nariz no próximo almoço ao lado do Pedro.</p>`
},

/* =====================================================================
   CASO 4: O ÚLTIMO FRANGO DA PÓVOA  (culpada: Catarina)
   Linha A (rasto na horta): 1 → 2 → 4 → 8
   Linha B (álibis): 1 → 3 → 5 → 6
   Convergência: 7 (precisa de 2 + 6) → 9 ; final 10 (precisa de 4 + 8 + 9)
   Pista falsa: 5 (mensagem "vou comê-lo!" do Fábio). Camisola cinzenta do Zé Pedro (8) = red herring.
   Contradição: Zé Pedro "o frango estava lá às 14h50" (8) vs vulto a comer às 14h45 (7). Resolve-se com a pista 1: a caixa ficou fechada no sítio, vazia.
   ===================================================================== */
{
  id: 'c4', titulo: 'O Último Frango da Póvoa', icone: '🍗', duracao: '60 a 90 min',
  resumo: 'O Nelo guardou o último frango inteiro para o dia 26. Às 15h10, só restava a caixa. E um luto que ainda dura.',
  intro: `
    <p><b>25 de dezembro, 15h10.</b> O Nelo (Gatinha Lambona) trouxe do seu restaurante preferido, na <b>Póvoa</b>, três frangos assados. Dois foram comidos ao almoço. O terceiro, <b>inteiro, com o seu molho piri-piri especial</b>, ficou no frigorífico do corredor das traseiras, guardado para ele comer sozinho no dia 26.</p>
    <p>Às 14h00 ainda lá estava. Às 15h10, o Nelo abre a caixa e encontra… <b>nada</b>. Só um papel gorduroso e uma mancha de piri-piri na prateleira.</p>
    <p>O Nelo, sentado, de olhos húmidos, pediu só uma coisa: <b>justiça</b>. (E, se possível, outro frango.) Descubram quem comeu o último frango, como o fez e porquê.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id:'leo', nome:'Leo', alcunha:'', emoji:'⚽', cor:'#3a86ff', traco:'Visto pela última vez: a dormir numa aula sobre a Guerra Peninsular.', desc:'O craque da família. Em jogo de fome, é titular.', dito:'"Comi dois frangos ao almoço! Estava cheio! Cheio de… espaço, quer dizer. E eu estava a dormir: um craque não come a dormir, só sonha com golos."' },
    { id:'fabio', nome:'Fábio', alcunha:'Cavalinho', emoji:'🐴', cor:'#ff006e', traco:'Visto pela última vez: com um sumo de pêssego e o coração ocupado.', desc:'O homem dos piercings, sempre com o telemóvel e o coração ocupado.', dito:'"Eu só abri o frigorífico para tirar um sumo. Não toquei no frango. Juro por todos os meus piercings."' },
    { id:'quim', nome:'Quim', alcunha:'Serrote', emoji:'🪖', cor:'#606c38', traco:'Visto pela última vez: a desenhar a Batalha do Buçaco num guardanapo.', desc:'Ex-fuzileiro, adora História. Come com disciplina militar.', dito:'"Um fuzileiro nunca rouba comida. Pede-a. Calmamente. A gritar."' },
    { id:'tano', nome:'Tano', alcunha:'Tarreco', emoji:'🚴', cor:'#fb8500', traco:'Visto pela última vez: a pedalar para Vila do Conde, a pesar as calorias como quem pesa ouro.', desc:'Padel, ginásio, bicicleta. Gasta calorias como quem respira.', dito:'"Eu comi só salada! (Salada de frango, mas de frango pequeno.)"' },
    { id:'bruno', nome:'Bruno', alcunha:'Secas', emoji:'🌲', cor:'#52b788', traco:'Visto pela última vez: à janela, a desviar os olhos do pecado.', desc:'Vegan convicto. Detesta o cheiro a frango… ou finge. Cansa-se mentalmente só de ouvir a palavra "coxa".', dito:'"Se isso é frango, não quero nem ouvir falar. Já nem sei porque estou a falar."' },
    { id:'paulinho', nome:'Paulinho', alcunha:'Paulinésio', emoji:'📱', cor:'#8338ec', traco:'Visto pela última vez: em direto, a ensinar a fazer arroz de sobras.', desc:'Influencer de culinária: fotografa tudo antes de comer.', dito:'"Eu fotografei o frango às 14h02. Está nos meus stories! Mas não comi: era conteúdo. Conteúdo não se come, monetiza-se."' },
    { id:'catarina', nome:'Catarina', alcunha:'Zota', emoji:'🏋️', cor:'#f4a261', traco:'Vista pela última vez: numa reunião de trabalho. Com a câmara desligada.', desc:'Crossfit, trabalho remoto, vegetariana (por enquanto). Todos acreditam que um dia volta à carne.', dito:'"Estive numa reunião das 14h30 às 15h00! Sou vegetariana! Podem cheirar-me as mãos! Quer dizer… não cheirem."' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', cor:'#219ebc', traco:'Visto pela última vez: suado, com um batido de proteína na mão.', desc:'Triatleta, trocou a Lameirinho pela carpintaria. Come de 3 em 3 horas, por ciência.', dito:'"Eu só fui buscar o meu batido. E o frango estava lá! Eu vi a caixa! Juro pelas minhas pernas, que são o que tenho de mais sagrado."' }
  ],
  pistas: [
    { id:1, titulo:'A cena do crime', emoji:'🧊', tipo:'objeto',
      texto:`<p>No frigorífico do corredor das traseiras, a caixa do frango está <b>fechadinha e no sítio</b>… mas <b>vazia</b>. Lá dentro, só um papel pardo gorduroso. Na prateleira, uma mancha de <b>molho piri-piri</b>. Na gaveta, os talheres estão todos: <b>quem comeu, comeu à mão</b>.</p>
        <p>O Nelo viu o frango às <b>14h00</b>; o Paulinho tem uma foto dele às <b>14h02</b>. O Nelo abriu a caixa às <b>15h10</b>.</p>
        <p class="nota">O Nelo, de lenço na mão: "Era para o dia 26. Era um <b>ritual</b>." Ninguém sabe bem que ritual é, e ninguém se atreveu a perguntar.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> quantos minutos passaram entre a foto do Paulinho e o momento em que o Nelo abriu a caixa?</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> que palavra usou o Nelo para descrever o frango do dia 26?</div>` },
    { id:2, titulo:'Os ossos enterrados', emoji:'🦴', tipo:'objeto', codigo:'Njg=',  /* 14h02 -> 15h10 = 68 min */
      texto:`<p>Na horta, junto aos tomateiros, terra revolvida. Debaixo dela: <b>12 ossos de frango limpinhos</b>, enterrados em fila e <b>arrumados por tamanho, do mais leve ao mais pesado</b>, como os discos num ginásio.</p>
        <p>Ao lado, na terra mole, uma pegada de <b>sapatilha de sola lisa e plana</b> (das de levantar pesos), <b>tamanho 37</b>.</p>
        <p class="nota">O Quim: "Quem enterra os ossos é um criminoso com <b>método</b>. Ou um cão." Não há cães na família (o Nelo é Gatinha, não conta).</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> multipliquem o número de ossos pelo tamanho da pegada.</div>` },
    { id:3, titulo:'A aula de História', emoji:'📜', tipo:'foto', codigo:'cml0dWFs',  /* ritual */
      texto:`<p>Das <b>14h00 às 15h15</b>, o Quim (Serrote) deu uma "aula" sobre a Guerra Peninsular na sala. E <b>filmou-a toda</b>, para o Guito ver em África: 75 minutos sem cortes.</p>
        <p>No vídeo: o Quim nunca sai da cadeira (desenha mapas de batalha numa folha). O <b>Leo</b> adormece no sofá aos <b>10</b> minutos, o <b>Bruno</b> aos <b>25</b> e o Tiago aos <b>40</b>. Às 14h44 o Bruno acorda de repente, cheira o ar, diz <i>"cheira a pecado"</i> e vai à janela das traseiras. O Leo ronca até ao fim.</p>
        <p class="nota">O Quim garante que foi "a melhor aula da história da família". Os alunos não estavam em condições de discordar.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> somem os minutos a que adormeceu cada um dos três dorminhocos.</div>`,
      revela:{quim:'Deu a aula das 14h00 às 15h15 e filmou-a. Não saiu da cadeira.', leo:'Dormiu no sofá da sala a aula inteira (vídeo do Quim).', bruno:'Esteve na sala o tempo todo (vídeo do Quim). Às 14h44 foi à janela das traseiras.'} },
    { id:4, titulo:'O regador sujo', emoji:'🚿', tipo:'objeto', codigo:'NDQ0',  /* 12 x 37 = 444 */
      texto:`<p>No regador da horta, a "lavar" em água ainda morna, <b>uma camisola cinzenta de capuz</b> com a manga cheia de <b>manchas cor de laranja de piri-piri</b>. Etiqueta: <b>"CrossFit — tamanho S"</b>.</p>
        <p>No bolso: <b>uma chave de cacifo de ginásio com o número 52</b> e <b>um elástico de cabelo</b>.</p>
        <p class="nota">Cuidado com conclusões rápidas: na família há muita gente de ginásio e mais do que uma camisola cinzenta.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> o número do cacifo, lido de trás para a frente.</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> somem o número de espetadores do direto do Paulinho (pista 6) com o tamanho da pegada da horta.</div>` },
    { id:5, titulo:'A mensagem do Fábio', emoji:'📩', tipo:'falsa', codigo:'NzU=',  /* 10 + 25 + 40 = 75 */
      texto:`<p>O Fábio admite: abriu o frigorífico <b>às 14h20</b>, "para um sumo". E às 14h22 mandou ao Nelo uma foto do frango, inteirinho, com a legenda:</p>
        <blockquote><b>Fábio:</b> vou comê-lo! 😈🍗<br><b>Nelo:</b> !!!!!!!!!!!!!!</blockquote>
        <p>Catorze pontos de exclamação. O Nelo diz que foram "poucos" e que, se soubesse, tinha posto cadeado no frigorífico.</p>
        <p class="nota">O Fábio: "Era a brincar! Saí com um sumo de pêssego e mais nada."</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> multipliquem os pontos de exclamação do Nelo pelos minutos da hora a que o Fábio abriu o frigorífico.</div>`,
      revela:{fabio:'Às 14h22 mandou foto do frango ainda inteiro, a dizer "vou comê-lo!".'} },
    { id:6, titulo:'O direto do Paulinho', emoji:'🔴', tipo:'foto', codigo:'Mjgw',  /* 14 x 20 = 280 */
      texto:`<p>Das <b>14h30 às 15h15</b>, o Paulinho esteve <b>em direto na cozinha</b>, com o telemóvel no tripé, a fazer o tutorial <i>"Natal com sobras"</i>. <b>41 espetadores</b>. Nunca sai do enquadramento.</p>
        <p>Ao fundo, sentado na bancada, o <b>Fábio</b> passa os 45 minutos ao telemóvel "com assuntos do coração". Os comentários confirmam: <i>"quem é o dos piercings lá atrás? 😍"</i> (17 vezes).</p>
        <p class="nota">"Eu não comi, fiz conteúdo", diz o Paulinho. "Se tivesse comido, já tinham visto: eu filmo tudo o que como." O direto teve mais comentários sobre o Fábio do que sobre o arroz. O Paulinho está a pensar mudar de nicho.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> somem o número de espetadores do direto com o tamanho da pegada da horta (pista 2).</div>`,
      revela:{paulinho:'Em direto na cozinha das 14h30 às 15h15, com 41 espetadores.', fabio:'Aparece ao fundo do direto do Paulinho das 14h30 às 15h15. A mensagem era só para picar o Nelo.'} },
    { id:7, titulo:'O vulto da horta', emoji:'👀', tipo:'testemunho', codigo:'Nzg=',  /* 41 + 37 = 78 */
      texto:`<p>O Bruno, à janela das traseiras às <b>14h45</b>, viu na horta <b>uma pessoa agachada, de capuz cinzento de ginásio</b>, a comer qualquer coisa à mão e a olhar para os lados. "De vez em quando <b>fazia um agachamento</b> entre duas dentadas", conta. "E saía-lhe do capuz um <b>rabo de cavalo</b>."</p>
        <p>Às <b>14h51</b>, a pessoa enterrou qualquer coisa, enfiou a manga no regador e fugiu para dentro. "Eu desviei os olhos. Ver carne a ser comida é pecado. Mas espreitei um bocadinho, por dever cívico."</p>
        <p class="nota">Entre dentadas, o vulto murmurava letras, como quem conta repetições: <b>Q · S · P · U · F · J · O · B</b>. O Bruno, que joga de tudo, diz que é o código mais velho do mundo: <b>cada letra é a seguinte da verdadeira</b> no alfabeto.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> que palavra murmurava o vulto?</div>`,
      revela:{bruno:'Testemunha: viu de dentro da sala, às 14h45, o vulto de capuz cinzento e rabo de cavalo.'} },
    { id:8, titulo:'Os atletas da família', emoji:'🚴', tipo:'registo', codigo:'MjU=',  /* cacifo 52 ao contrário = 25 */
      texto:`<p><b>Tano:</b> saiu de bicicleta às 14h15 e voltou às 15h30. O Strava mostra <b>38 km</b> e uma selfie às 14h50 numa tasca em Vila do Conde. "Fui gastar calorias para o frango. Agora tenho calorias a mais e frango a menos."</p>
        <p><b>Zé Pedro:</b> correu <b>10 km</b> das 14h00 às 14h45 (Strava) e chegou suado às 14h48 (a Isabel viu, e toda a gente ouviu a Isabel). Tem uma <b>camisola cinzenta de capuz</b>, de triatlo, tamanho XL, com as duas mangas. E jura:</p>
        <blockquote>"Às 14h50 fui ao frigorífico buscar o meu batido de proteína e <b>o frango estava lá</b>! Eu vi a caixa!"</blockquote>
        <p class="nota">Mas às 14h45 o Bruno já via alguém a comer na horta… Quem tem razão?</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> multipliquem os minutos que a Catarina esteve fora da reunião (pista 9) pelos km que o Zé Pedro correu, e somem o número do cacifo da chave do regador (pista 4).</div>`,
      revela:{tano:'Estava a 38 km, em Vila do Conde (Strava e selfie).', zepedro:'Correu das 14h00 às 14h45. A camisola cinzenta dele é XL e tem as duas mangas.'} },
    { id:9, titulo:'A reunião da Zota', emoji:'💻', tipo:'registo', codigo:'cHJvdGVpbmE=',  /* PROTEINA (QSPUFJOB, cada letra -1) */
      texto:`<p>A Catarina jura que esteve numa <b>reunião de trabalho das 14h30 às 15h00</b>, no escritório. O Claudio (com "autorização") espreitou o registo da videochamada:</p>
        <blockquote>14h30 — Catarina entrou. Câmara: desligada.<br>14h38 — Catarina saiu da reunião. Estado: "a almoçar 🥗".<br>14h58 — Catarina voltou. Microfone: desligado.<br>14h59 — Microfone ligado por engano: ouve-se um arroto e "ai, o piri-piri".</blockquote>
        <p class="nota">Arroto de salada? Ou de outra coisa? Que se saiba, nenhuma alface na história da humanidade arrotou piri-piri.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> multipliquem os minutos que a Catarina esteve fora da reunião pelos km que o Zé Pedro correu (pista 8), e somem o número do cacifo da chave do regador (pista 4).</div>`,
      revela:{catarina:'Disse que esteve na reunião, mas saiu dela das 14h38 às 14h58.'} },
    { id:10, titulo:'A app da Zota', emoji:'📲', tipo:'msg', codigo:'MjUy',  /* 20 x 10 + 52 = 252 */
      texto:`<p>A Catarina regista tudo na app de nutrição do crossfit. Última entrada:</p>
        <blockquote><b>14h52 — Refeição:</b> Frango assado inteiro, da Póvoa (≈1,1 kg). Proteína: 190 g.<br><b>Observações:</b> <i>"Experiência científica. Não contar a ninguém. Sobretudo ao pai."</i></blockquote>
        <p>A app tem <b>notificação para os amigos</b>. O Nelo recebeu-a às 14h53, mas estava a fazer a sesta com o telemóvel em silêncio. Só a viu agora.</p>
        <p class="nota">A Catarina, ao ver isto: "…ok. Era o cheiro. Ninguém resiste ao piri-piri da Póvoa." O Nelo leu, pousou o telemóvel e disse apenas: "Sangue do meu sangue… e frango do meu frango."</p>`,
      revela:{catarina:'Registou o frango inteiro na app às 14h52: "Experiência científica".'} }
  ],
  perguntas: [
    { id:'quem', texto:'Quem comeu o último frango?', opcoes:[ {id:'leo',t:'Leo'},{id:'fabio',t:'Fábio (Cavalinho)'},{id:'quim',t:'Quim (Serrote)'},{id:'tano',t:'Tano (Tarreco)'},{id:'bruno',t:'Bruno (Secas)'},{id:'paulinho',t:'Paulinho (Paulinésio)'},{id:'catarina',t:'Catarina (Zota)'},{id:'zepedro',t:'Zé Pedro (Kalanga)'} ], certa:'Y2F0YXJpbmE=' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Deu-o ao cão de um vizinho'},
      {id:'b',t:'Saiu de uma reunião, levou o frango para a horta, comeu-o à mão, enterrou os ossos e deixou a caixa vazia fechada no frigorífico'},
      {id:'c',t:'Comeu-o às 14h20, quando foi buscar um sumo'},
      {id:'d',t:'Comeu-o às 14h50, quando foi buscar o batido de proteína'} ], certa:'Yg==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Para o Nelo fazer dieta'},
      {id:'b',t:'Por uma aposta com o Fábio'},
      {id:'c',t:'A vegetariana não resistiu ao frango da Póvoa e voltou à carne às escondidas'},
      {id:'d',t:'Para provar ao Nelo que não se guarda comida só para um'} ], certa:'Yw==' }
  ],
  dicas:[
    'Às 14h22 o frango ainda lá estava. Vejam quem tem álibi filmado: a aula do Quim e o direto do Paulinho apanham muita gente.',
    'A caixa estava fechada e no sítio, mas vazia. Quem "viu a caixa" às 14h50 não viu necessariamente o frango. O vulto tinha capuz de crossfit tamanho S e rabo de cavalo.',
    'Quem disse que estava numa reunião, mas saiu dela às 14h38? E que palavra murmurava o vulto entre agachamentos?'
  ],
  epilogo:`<p>🎬 <b>Foi a Catarina (Zota)!</b></p><p>Aguentou meses de vegetarianismo exemplar, mas o cheiro do <b>frango da Póvoa com piri-piri</b> foi mais forte. Às 14h38 saiu da reunião ("a almoçar 🥗"), tirou o frango e deixou a <b>caixa vazia fechada no frigorífico</b>, para ninguém notar. Comeu-o na horta à mão, entre agachamentos, enterrou os 12 ossos arrumadinhos por tamanho, enfiou a manga da camisola no regador e voltou à reunião às 14h58. Depois registou tudo na app: <i>"Experiência científica."</i> E a app avisou o pai.</p><p>O Zé Pedro, às 14h50, viu a caixa, não o frango. E a mensagem do Fábio era só para picar o Nelo.</p><p>A família, em coro: <i>"Já sabíamos que ias voltar!"</i></p><p>O Bruno, à janela, limitou-se a abanar a cabeça: "Menos uma. A resistência vegetal está cada vez mais sozinha."</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> a Catarina faz a <b>dança da galinha</b> completa à volta da mesa (com cacarejos, bater de asas e um agachamento a cada volta, que é crossfit), entrega ao Nelo a promessa solene de <b>um frango da Póvoa inteiro</b>, com laço, e pede desculpa de joelhos. Depois é <i>oficialmente declarada ex-vegetariana</i> perante a família e recebe das mãos do pai a <b>coxa simbólica</b>. O Bruno pode virar a cara.</p><p>🏆 <b>Prémio especial:</b> a equipa mais rápida ganha a <b>Coxa de Ouro</b> (e o direito de escolher a primeira fatia de bolo-rei). A equipa com mais acusações falhadas leva o <b>Osso de Consolação</b>, para enterrar na horta, em fila e por tamanho.</p>`
},

/* =====================================================================
   CASO 5: O AMIGO SECRETO SABOTADO  (culpado: Leo)
   Linha A (a máquina): 1 → 2 → 4 → 6 → 8
   Linha B (álibis): 1 → 3 → 5
   Convergência: 7 (precisa de 2 + 5) → 9 ; final 10 (precisa de 8 + 9)
   Pista falsa: 6 ("Golpe de Natal" do João, que é do GTA). Claudio "configurou a máquina" (2) = red herring.
   Contradição: vídeo do treino do Leo no pátio (9) vs Fábio que passou 8 vezes no pátio e não viu ninguém (8). O vídeo é de agosto.
   ===================================================================== */
{
  id: 'c5', titulo: 'O Amigo Secreto Sabotado', icone: '🎁', duracao: '60 a 90 min',
  resumo: 'Todas as prendas foram para a pessoa errada. Alguém trocou as etiquetas. E o Pedro, de maquilhagem, até ficou com bom aspeto.',
  intro: `
    <p><b>25 de dezembro, 18h00.</b> Hora do Amigo Secreto! Cada pessoa abre o seu embrulho e… <b>caos total</b>. O Pedro recebeu um <b>kit de maquilhagem</b>. A Maria, uma <b>toalha de padel</b>. O Quim, um <b>livro de culinária vegan</b>. O Bruno, um <b>avental de churrasco com "Rei do Frango"</b>, que ficou a olhar para ele como quem olha para um insulto pessoal. O Quim já folheia o livro, desconfiado: <i>"Seitan? Isso não era um general?"</i></p>
    <p>Cada prenda é boa, mas <b>foi parar à pessoa errada</b>. Alguém trocou as etiquetas dos 22 embrulhos antes da hora, e a família quer saber quem foi, como e porquê.</p>
    <p>Os embrulhos estiveram debaixo da árvore a tarde toda. A Mariana viu-os <b>intactos às 16h50</b>. Às <b>17h12</b> já estavam trocados.</p>
    <p class="dica">Cada equipa tem na mesa a sua folha com os QR das pistas. Só a pista 1 abre logo: as outras pedem um <b>código</b>, que se descobre nas pistas já abertas.</p>`,
  suspeitos: [
    { id:'leo', nome:'Leo', alcunha:'', emoji:'⚽', cor:'#3a86ff', traco:'Visto pela última vez: "a treinar". Ninguém o viu a treinar.', desc:'O craque da família. Adora o caos, desde que seja ele a criá-lo.', dito:'"Eu estava a treinar! Até publiquei o vídeo! Não sei o que são etiquetas. Eu só sei o que são golos."' },
    { id:'fabio', nome:'Fábio', alcunha:'Cavalinho', emoji:'🐴', cor:'#ff006e', traco:'Visto pela última vez: a dar voltas à horta, ao telemóvel, a suspirar.', desc:'O parte-corações. Tem sempre muitos assuntos pendentes.', dito:'"Tinha o telemóvel na mão o tempo todo. Perguntem à minha bateria. Ou ao meu coração, que também está nos 2%."' },
    { id:'paulinho', nome:'Paulinho', alcunha:'Paulinésio', emoji:'📱', cor:'#8338ec', traco:'Visto pela última vez: de auscultadores, a editar um reel.', desc:'Influencer, sempre com um tripé.', dito:'"Estive a filmar o meu reel de Natal. Posso ter apanhado alguma coisa. Se apanhei, foi com boa luz."' },
    { id:'claudio', nome:'Claudio', alcunha:'Lau Lau', emoji:'📺', cor:'#06d6a0', traco:'Visto pela última vez: no telhado, a falar com uma antena.', desc:'O homem da informática. Vive entre cabos e ecrãs.', dito:'"Eu só mexo em tecnologia, não em etiquetas. Ou será que… etiquetas são tecnologia? E a antena só apanha canais normais. Totalmente normais. Não perguntem."' },
    { id:'isabel', nome:'Isabel', alcunha:'Bli Ba Ba', emoji:'📢', cor:'#ef476f', traco:'Vista pela última vez: ouvida a duas ruas de distância.', desc:'A mais expressiva. Fala alto e sabe tudo.', dito:'"EU?! Eu estive ao telemóvel! (Volume normal.)" (Os vizinhos discordam do "normal".)' },
    { id:'zepedro', nome:'Zé Pedro', alcunha:'Zé Kalanga', emoji:'🏃', cor:'#219ebc', traco:'Visto pela última vez: a fazer agachamentos agarrado a uma escada.', desc:'Atleta de triatlo, tem a energia de dez pessoas.', dito:'"Estive a segurar a escada do Claudio. Foi treino de força. Não vi nenhuma etiqueta."' },
    { id:'tiago', nome:'Tiago', alcunha:'Joed', emoji:'🧢', cor:'#2a9d8f', traco:'Visto pela última vez: a sair da casa de banho com 3 fraldas e cara de herói.', desc:'Pai do Tomé, rival do Claudio no padel.', dito:'"Estive a tratar do Tomé. Quem tem filhos não tem tempo para etiquetas."' },
    { id:'joao', nome:'João', alcunha:'Balão', emoji:'🎮', cor:'#4895ef', traco:'Visto pela última vez: a assaltar um casino. No GTA.', desc:'Engenheiro de Fafe, especialista em golpes. No GTA, claro.', dito:'"Golpes? Só faço golpes no GTA. Na vida real nem consigo estacionar."' }
  ],
  pistas: [
    { id:1, titulo:'O caos na abertura', emoji:'🎁', tipo:'foto',
      texto:`<p>As prendas e quem as recebeu:</p>
        <blockquote>• Pedro: kit de maquilhagem<br>• Maria: toalha de padel<br>• Quim: livro de culinária <b>vegan</b><br>• Bruno: avental "Rei do Frango"<br>• Catarina: bola de futebol<br>• Leo: creme anti-rugas<br>• Paulo: despertador "à prova de Fantasmas"</blockquote>
        <p>Nada partido, nada aberto: <b>só trocaram os papéis com os nomes</b> dos 22 embrulhos. A Mariana viu-os intactos às <b>16h50</b>; às <b>17h12</b> já estavam trocados.</p>
        <p class="nota">Cada prenda é perfeita… para outra pessoa. Quem fez isto conhece bem a família. O Paulo já testou o despertador "à prova de Fantasmas": adormeceu a meio do teste.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> quantos minutos durou a janela do crime?</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> que palavra descreve o livro de culinária que o Quim recebeu?</div>` },
    { id:2, titulo:'Etiquetas diferentes', emoji:'🏷️', tipo:'objeto', codigo:'MjI=',  /* 16h50 -> 17h12 = 22 min */
      texto:`<p>A Mariana comparou: as etiquetas originais eram <b>escritas à mão</b>, com canetas de várias cores. As novas, coladas por cima, estão <b>impressas a preto</b> e têm um <b>coração no canto</b>: a marca da <b>etiquetadora da loja</b>, que vive no escritório das traseiras.</p>
        <p>O Claudio, que configurou a máquina: "Ela imprime <b>uma etiqueta a cada 15 segundos</b>. É lenta, mas é minha."</p>
        <p class="nota">Há quem diga que, se o Claudio configurou a máquina, o Claudio sabe usá-la. O Claudio diz que há quem diga muita coisa.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> quantos segundos demora a máquina a imprimir as 22 etiquetas?</div>` },
    { id:3, titulo:'O Claudio no telhado', emoji:'📡', tipo:'foto', codigo:'dmVnYW4=',  /* vegan */
      texto:`<p>Das 16h30 às 17h20, o Claudio esteve <b>no telhado</b> a reorientar a antena "para a TV apanhar melhor os canais… normais". O Tano tirou-lhe fotos com hora: <b>16h45, 16h58 e 17h07</b>. Sempre lá em cima.</p>
        <p>Em todas as fotos, em baixo, o <b>Zé Pedro</b> a segurar a escada e a fazer agachamentos para "aproveitar o treino". Diz que fez "umas centenas". Ninguém contou. Ninguém quis contar.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 5:</b> somem os minutos das três fotos do Tano.</div>`,
      revela:{claudio:'No telhado das 16h30 às 17h20 (fotos do Tano às 16h45, 16h58 e 17h07).', zepedro:'A segurar a escada do Claudio em todas as fotos do Tano.'} },
    { id:4, titulo:'O registo da máquina', emoji:'🖨️', tipo:'registo', codigo:'MzMw',  /* 22 x 15 s = 330 */
      texto:`<p>A etiquetadora guarda tudo:</p>
        <blockquote>16:52 — Utilizador: <i>Convidado</i>. Ficheiro <b>lista_natal.txt</b>, lido da pen USB <b>"TREINOS"</b>.<br>16:52 a 16:58 — 22 etiquetas impressas.<br>16:58 — Pen retirada.</blockquote>
        <p>A máquina pede PIN, mas o PIN está num <b>post-it colado na própria máquina</b>: <b>"1225 — Natal"</b>. Qualquer pessoa o podia usar (até quem não percebe nada de tecnologia, ou seja, meia família). O Claudio chama a isto "segurança por confiança".</p>
        <p class="nota">Impressas até às 16h58 e coladas a seguir: quem o fez esteve <b>no escritório e depois na árvore</b> entre as 16h52 e as 17h12.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 6:</b> o PIN da máquina, lido de trás para a frente.</div>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> somem as fraldas, os banhos e as mudanças de roupa do Tiago (pista 5) e multipliquem pelos segundos que a máquina leva a imprimir cada etiqueta.</div>` },
    { id:5, titulo:'A Isabel e o Tiago', emoji:'📞', tipo:'testemunho', codigo:'MTEw',  /* 45 + 58 + 07 = 110 */
      texto:`<p><b>Isabel:</b> ao telefone com o marido das <b>16h30 às 17h20</b>, à porta da loja. Tema: <b>como abrir uma lata de atum</b>. Os vizinhos de duas ruas acima ouviram tudo e confirmam. Um deles, graças a ela, já sabe abrir latas de atum.</p>
        <p><b>Tiago:</b> das 16h40 às 17h15, ocupado com o Tomé na casa de banho: <b>3 fraldas, 1 banho e 2 mudanças de roupa</b>. Cinco testemunhas "olfativas" confirmam que não saiu de lá.</p>
        <p class="nota">Nenhuma etiquetadora sobrevive a uma Isabel ao telefone, nem a um Tomé de fralda cheia.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 7:</b> somem as fraldas, os banhos e as mudanças de roupa do Tiago e multipliquem pelos segundos que a máquina leva a imprimir cada etiqueta (pista 2).</div>`,
      revela:{isabel:'Ao telefone à porta da loja das 16h30 às 17h20, ouvida a duas ruas.', tiago:'Com o Tomé na casa de banho das 16h40 às 17h15. Cinco testemunhas olfativas.'} },
    { id:6, titulo:'O plano do Balão', emoji:'📝', tipo:'falsa', codigo:'NTIyMQ==',  /* 1225 ao contrário = 5221 */
      texto:`<p>No sofá, caído do bolso do João, um papel:</p>
        <blockquote><b>GOLPE DE NATAL</b><br>1. Entrar sem ser visto<br>2. <b>Trocar</b> tudo<br>3. Sair antes das 17h20<br>4. Dividir o saque pela equipa</blockquote>
        <p>Parece uma confissão! Mas o João explica, ofendido: é o plano do <b>golpe ao casino, no GTA</b> ("trocar" é trocar de carro na fuga). A consola da sala regista a <b>missão das 16h40 às 17h18</b>, com o Pedro sentado ao lado a dizer que fazia melhor (pegou no comando uma vez e despistou-se logo na primeira curva).</p>
        <p class="nota">O João gritou o nome do casino tantas vezes que o Pedro já o sabe de cor: <b>"DIAMOND!"</b></p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 8:</b> contem as letras do nome do casino e multipliquem pelos minutos que durou a missão.</div>`,
      revela:{joao:'O "golpe" era do GTA: a consola regista a missão das 16h40 às 17h18, com o Pedro ao lado.'} },
    { id:7, titulo:'O reel do Paulinho', emoji:'🎬', tipo:'foto', codigo:'OTA=',  /* (3+1+2) x 15 = 90 */
      texto:`<p>O Paulinho gravou o reel <i>"Natal com Estilo"</i> em frente à árvore, em duas tomadas:</p>
        <blockquote><b>16h50–16h53:</b> os embrulhos, todos com as etiquetas escritas à mão.<br><b>17h10–17h13:</b> os embrulhos já com etiquetas impressas, com coração.</blockquote>
        <p>Às 16h52, quando a máquina começou a imprimir, o Paulinho estava a filmar-se em frente à árvore. Entre as tomadas, esteve no sofá de costas para a árvore, <b>de auscultadores</b>, a editar. "Quando edito, nem um terramoto."</p>
        <p class="nota">Na tomada das 17h10 há um pormenor: atrás do sofá, um <b>telemóvel a filmar a árvore</b>, preso com fita-cola a uma <b>caneleira de futebol</b> com o número <b>10</b>.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 9:</b> a que peça de equipamento estava preso o telemóvel escondido? (uma palavra)</div>`,
      revela:{paulinho:'Às 16h52, quando a máquina começou a imprimir, estava a filmar o reel em frente à árvore.'} },
    { id:8, titulo:'As voltas do Fábio', emoji:'⌚', tipo:'registo', codigo:'MjY2',  /* DIAMOND = 7 letras x 38 min = 266 */
      texto:`<p>O smartwatch do Fábio: das 16h40 às 17h20, <b>a andar em círculos</b> à volta da horta e do pátio da frente, ao telemóvel com "assuntos do coração". O GPS confirma: nem um passo até ao escritório das traseiras.</p>
        <blockquote><b>Fábio:</b> "Passei pelo pátio <b>8 vezes</b>, de 5 em 5 minutos. Já estava escuro, só com o Pai Natal insuflável da tia Maria aceso. <b>Não estava lá ninguém</b>: nem bola, nem Leo, nem nada."</blockquote>
        <p class="nota">O Pai Natal insuflável também não viu ninguém. Tem um álibi sólido: estava insuflado.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> escrevam o dia e o mês em que o vídeo do Leo foi realmente gravado (pista 9, 4 dígitos: ddmm) e somem o número de vezes que o Fábio passou pelo pátio.</div>`,
      revela:{fabio:'O GPS mostra-o às voltas na horta e no pátio, nunca no escritório.'} },
    { id:9, titulo:'O treino do Leo', emoji:'⚽', tipo:'foto', codigo:'Y2FuZWxlaXJh',  /* caneleira */
      texto:`<p>O Leo tem álibi: às 17h05 publicou o vídeo <i>"Treino de Natal 💪 100 toques no pátio, 16h45–17h05"</i>. "Estão a ver? Estava a treinar!"</p>
        <p>No vídeo, o Leo está de <b>calções e t-shirt</b>, há <b>sol forte e sombras curtas</b>, e o <b>Pai Natal insuflável da tia Maria</b> (no pátio desde 1 de dezembro) <b>não aparece</b>.</p>
        <p class="nota">O Claudio foi ver os detalhes do ficheiro: <b>"Criado: 14/08/2026, 16h47"</b>. O Leo: "O telemóvel tem a data trocada." Como as etiquetas, portanto.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 10:</b> escrevam o dia e o mês em que este vídeo foi realmente gravado (4 dígitos: ddmm) e somem o número de vezes que o Fábio passou pelo pátio (pista 8).</div>`,
      revela:{leo:'Diz que treinou no pátio das 16h45 às 17h05, mas o vídeo foi gravado em agosto.'} },
    { id:10, titulo:'As notas do Leo', emoji:'🗒️', tipo:'msg', codigo:'MTQxNg==',  /* 1408 + 8 = 1416 */
      texto:`<p>O Leo deixou o telemóvel ligado ao iPad da loja, a carregar, e o iPad, muito prestável, abriu sozinho o bloco de notas dele:</p>
        <blockquote><b>PLANO NATAL 2026 🎄</b><br>1. Pen "TREINOS" com a lista trocada<br>2. Máquina de etiquetas (PIN no post-it 🙄)<br>3. Imprimir 22, colar tudo antes das 17h10 (o Paulinho está de auscultadores)<br>4. Publicar o vídeo de agosto às 17h05 = ÁLIBI 😎<br>5. Telemóvel na caneleira atrás do sofá, a filmar as caras<br>6. Gritar "FEITO!" (baixinho)</blockquote>
        <p class="nota">Em baixo: <i>"Se isto der problema, dizer que estava a treinar."</i> E, mais abaixo: <i>"Ideia para 2027: trocar o sal pelo açúcar."</i> A Maria já mudou o açucareiro de sítio.</p>`,
      revela:{leo:'O "Plano Natal 2026" está no bloco de notas dele, passo a passo.'} }
  ],
  perguntas: [
    { id:'quem', texto:'Quem trocou as etiquetas?', opcoes:[ {id:'leo',t:'Leo'},{id:'fabio',t:'Fábio (Cavalinho)'},{id:'paulinho',t:'Paulinho (Paulinésio)'},{id:'claudio',t:'Claudio (Lau Lau)'},{id:'isabel',t:'Isabel (Bli Ba Ba)'},{id:'zepedro',t:'Zé Pedro (Kalanga)'},{id:'tiago',t:'Tiago (Joed)'},{id:'joao',t:'João (Balão)'} ], certa:'bGVv' },
    { id:'como', texto:'Como o fez?', opcoes:[
      {id:'a',t:'Imprimiu 22 etiquetas na máquina da loja (com o PIN do post-it) e colou-as por cima das originais'},
      {id:'b',t:'Trocou os embrulhos de sítio, com a ajuda de um cúmplice'},
      {id:'c',t:'Apagou os nomes com acetona'},
      {id:'d',t:'Fez um "golpe" ao estilo GTA com o João'} ], certa:'YQ==' },
    { id:'porque', texto:'Porquê?', opcoes:[
      {id:'a',t:'Para ficar com a melhor prenda'},
      {id:'b',t:'Por caos puro e para filmar as caras da família ao abrir as prendas trocadas'},
      {id:'c',t:'Porque se zangou com o sorteio'},
      {id:'d',t:'Para castigar o Pedro'} ], certa:'Yg==' }
  ],
  dicas:[
    'A impressão foi das 16h52 às 16h58, no escritório. Quem estava, com provas, noutro sítio (telhado, casa de banho, telefone, consola, reel)?',
    'O "golpe" do João é do GTA. E quem na família usa caneleiras com o número 10?',
    'Comparem o vídeo do treino do Leo com o que o Fábio viu no pátio: quando foi mesmo gravado aquele vídeo?'
  ],
  epilogo:`<p>🎬 <b>Foi o Leo!</b></p><p>O craque montou o seu <b>"Plano Natal 2026"</b>: levou a lista trocada numa pen chamada "TREINOS", imprimiu 22 etiquetas (o PIN estava no post-it), colou-as enquanto o Paulinho editava de auscultadores e escondeu o telemóvel numa caneleira atrás do sofá <b>a filmar as caras da família</b>. Para álibi, publicou às 17h05 um vídeo de toques… gravado em agosto, de calções e sem o Pai Natal insuflável.</p><p>O "golpe" do João era só GTA, e o Claudio, por muito que perceba de máquinas, estava no telhado. O vídeo do Leo já tem 22 visualizações (todas da família) e é considerado <b>"o melhor momento do Natal"</b>. O Pedro, com o kit de maquilhagem, ficou, a bem dizer, <i>bastante bem</i>.</p><p class="castigo">⚖️ <b>Castigo sugerido:</b> o Leo faz, <b>em frente a todos</b>, a entrega correta das 22 prendas, <b>de joelho no chão, como quem pede em casamento</b>, com uma frase de elogio a cada pessoa (ao Pedro tem de dizer que a maquilhagem lhe fica a matar). No fim, faz toques com uma laranja enquanto a família canta o <i>Jingle Bells</i>: se a laranja cair antes do fim da música, recomeça. E o vídeo é publicado, desta vez com a data certa.</p><p>🏆 <b>Prémio especial:</b> a equipa mais rápida recebe a <b>Etiqueta de Ouro</b> (escolhe a primeira prenda no Amigo Secreto de 2027). A equipa com mais acusações falhadas leva o <b>Autocolante de Coração de Participação</b>, impresso pela etiquetadora do Claudio, que demora o seu tempo.</p>`
}

);
