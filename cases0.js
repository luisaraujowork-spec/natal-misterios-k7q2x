/* Caso de TREINO (0): curto e fácil, para a família aprender a mecânica (QR, código, cadeado, dossier, acusação). Carrega depois de cases4.js e fica em 1.º lugar. */
CASOS.unshift({
  id: 'c0',
  titulo: 'TREINO: O Comando Desaparecido',
  icone: '🎓',
  duracao: '5 a 10 min',
  resumo: '🎓 Caso de treino, curtinho e fácil. Joguem-no primeiro para aprenderem como se joga. Alguém levou o comando da TV mesmo antes do filme de Natal.',
  intro: `
    <p><b>24 de dezembro, 21h00, sala da loja.</b> Faltam 30 minutos para o filme de Natal e o <b>comando da TV desapareceu</b>. A Maria jura que o deixou em cima da mesa. O Tio Pedro diz que isto nunca lhe aconteceria a ele. O Tio Paulo… está a dormir.</p>
    <p><b>A vossa missão:</b> descobrir <b>quem</b> levou o comando, <b>como</b> e <b>porquê</b>. É um caso de treino: tem só 4 pistas.</p>
    <p class="dica">🎓 <b>Como funciona:</b> leiam o QR da pista 1 (abre logo). No fim de cada pista há um <b>🔐 Cadeado</b>: a resposta é o <b>código</b> da pista seguinte. Escrevam esse código no jogo para a abrir. Quando souberem tudo, vão ao separador ⚖️ <b>Acusar</b>. Código errado custa +1 min, acusação errada +3 min.</p>`,
  suspeitos: [
    { id: 'claudio', nome: 'Claudio', alcunha: 'Lau Lau', emoji: '📺', cor: '#3b82f6', desc: 'O homem da informática e das TVs "digamos assim, alternativas". Nunca viu um aparelho que não quisesse melhorar.',
      traco: 'Visto pela última vez: a olhar para a TV com cara de quem tem ideias.',
      dito: '"Eu? Estava só a ver a TV. Se o comando estivesse avariado, eu saberia. Quer dizer, saberia se o tivesse visto."' },
    { id: 'pedro', nome: 'Pedro', alcunha: 'Lampa', emoji: '💨', cor: '#ca8a04', desc: 'Diz que é o melhor em tudo. Deixa um rasto aromático por onde passa.',
      traco: 'Visto pela última vez: na churrasqueira, a explicar ao frango como se faz.',
      dito: '"Eu estava na churrasqueira! Um comando? Eu não preciso de comando, eu sou o comando."' },
    { id: 'paulo', nome: 'Paulo', alcunha: 'Baresi / Fantasma', emoji: '👻', cor: '#64748b', desc: 'Dorme sempre nos convívios. Há quem diga que é o primeiro a chegar e o primeiro a adormecer.',
      traco: 'Visto pela última vez: no sofá. Ainda lá está.',
      dito: '"Zzz… hã? Já começou o filme? Acordem-me para as rabanadas."' },
    { id: 'joao', nome: 'João', alcunha: 'Balão', emoji: '🎮', cor: '#7c3aed', desc: 'Engenheiro, vive em Fafe, joga GTA como outros respiram.',
      traco: 'Visto pela última vez: no carro, a fugir à polícia (no GTA, esperemos).',
      dito: '"Estava no carro. Comando? Eu só uso comandos de consola, isso é outra coisa."' },
    { id: 'tiago', nome: 'Tiago', alcunha: '', emoji: '🎾', cor: '#16a34a', desc: 'Vive para o padel. Tudo o que não é padel é um intervalo entre dois jogos de padel.',
      traco: 'Visto pela última vez: no corredor, a treinar o smash com um rolo de papel de cozinha.',
      dito: '"Eu estava no corredor, a treinar. O comando? Já tentei usá-lo como raquete? Não, juro!"' }
  ],
  pistas: [
    { id: 1, titulo: 'A mensagem da Maria', emoji: '💬', tipo: 'msg',
      texto: `<p>Mensagem da Maria no grupo da família, às 21h02:</p>
        <blockquote><b>Maria:</b> Gente, quem levou o comando?? Deixei-o em cima da mesa e desapareceu! O filme começa às <b>21h30</b> e eu quero ver o Sozinho em Casa!<br>
        <b>Pedro:</b> Eu estou na churrasqueira. Não fui eu. Nunca sou eu.<br>
        <b>Paulo:</b> 👍 <i>(enviado a dormir, de certeza)</i></blockquote>
        <p>🎓 <b>Isto é uma pista normal:</b> lê o texto com atenção. No fim vem sempre um cadeado.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 2:</b> a que horas começa o filme? (4 dígitos, hora e minutos, sem os dois-pontos)</div>` },
    { id: 2, titulo: 'O sofá', codigo: 'MjEzMA==' /* 2130 */, emoji: '🛋️', tipo: 'objeto',
      texto: `<p>🎓 <b>Código certo!</b> É assim que se abre uma pista: resolver o cadeado da anterior e escrever o código.</p>
        <p>Debaixo das almofadas do sofá encontras: <b>migalhas de rabanada</b>, <b>1 pilha</b> AAA a rolar, e o Tio Paulo, ainda a dormir em cima do resto. O comando não está lá, mas deixou rasto: alguém lhe tirou as pilhas à pressa.</p>
        <p class="nota">Paulo (a dormir): "Mais uma rabanada, por favor." O álibi dele está confirmado: roncou o tempo todo.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 3:</b> que doce deixou migalhas no sofá? (uma palavra)</div>`,
      revela: { paulo: 'Álibi confirmado: não saiu do sofá nem para tirar pilhas. Está a roncar.' } },
    { id: 3, titulo: 'A testemunha do corredor', codigo: 'cmFiYW5hZGE=' /* rabanada */, emoji: '🗣️', tipo: 'testemunho',
      texto: `<p>O Tiago estava a treinar o smash no corredor. Conta:</p>
        <blockquote>"Vi alguém sair da sala com <b>o comando numa mão e uma caixa de ferramentas na outra</b>. Levava <b>3 pilhas novas</b> no bolso e dizia baixinho: <i>'isto está lento, vou fazer uma melhoria...'</i> Eu pensei: 'este tem ideias.' E não vi mais nada."</blockquote>
        <p class="nota">O Pedro não saiu da churrasqueira (há 14 fotos do frango a provar). O João estava no carro com o jogo ligado, e a bateria dele só dava para isso.</p>
        <p>🎓 <b>Dica:</b> no separador <b>Dossier</b> ficam guardadas todas as pistas abertas, para relerem à vontade.</p>
        <div class="cadeado">🔐 <b>Cadeado → Pista 4:</b> soma as pilhas que o Tiago viu (3) com as que ficaram no sofá (pista 2). Escreve só o resultado.</div>`,
      revela: { pedro: 'Estava na churrasqueira o tempo todo: álibi confirmado pelas fotos do frango.', joao: 'Estava no carro a jogar. Não passou pela sala.' } },
    { id: 4, titulo: 'A oficina improvisada', codigo: 'NA==' /* 3 + 1 = 4 */, emoji: '🔧', tipo: 'foto',
      texto: `<p>Atrás do sofá grande, uma mesinha improvisada: <b>o comando desmontado em 17 peças</b>, uma chave de fendas pequenina, um multímetro e um autocolante a dizer "<b>Claudio TV Services: assistência técnica</b>".</p>
        <p>O comando já tem pilhas novas e uma antena feita com um clip. Está <b>melhor do que nunca</b>. Só não está montado.</p>
        <p class="nota">Claudio, a espreitar: "Eu só queria melhorar o sinal. Ia devolvê-lo daqui a nada. Mais 10 minutos e apanhava os canais da Mongólia."</p>
        <p>🎓 <b>Já tens tudo.</b> Vai ao separador <b>⚖️ Acusar</b> e responde às 3 perguntas. Se errares, só perdes 3 minutos.</p>` }
  ],
  perguntas: [
    { id: 'quem', texto: 'Quem levou o comando?', opcoes: [
      { id: 'claudio', t: 'Claudio (Lau Lau)' }, { id: 'pedro', t: 'Pedro (Lampa)' }, { id: 'paulo', t: 'Paulo (Baresi / Fantasma)' },
      { id: 'joao', t: 'João (Balão)' }, { id: 'tiago', t: 'Tiago' } ], certa: 'Y2xhdWRpbw==' },
    { id: 'como', texto: 'Como o fez?', opcoes: [
      { id: 'a', t: 'Escondeu-o debaixo da árvore de Natal' },
      { id: 'b', t: 'Levou-o da mesa com uma caixa de ferramentas, para o desmontar' },
      { id: 'c', t: 'Deitou-o à lareira para ficar quentinho' } ], certa: 'Yg==' },
    { id: 'porque', texto: 'Porquê?', opcoes: [
      { id: 'a', t: 'Para melhorar o sinal da TV (e depois dizer que foi ele que a salvou)' },
      { id: 'b', t: 'Para o Sozinho em Casa não começar' },
      { id: 'c', t: 'Para o Tio Paulo não mudar de canal enquanto dorme' } ], certa: 'YQ==' }
  ],
  dicas: [
    'Releiam o que o Tiago viu: quem anda com uma <b>caixa de ferramentas</b> e "melhorias" na cabeça?',
    'Quem é que na família <b>mexe em TVs e aparelhos</b> e nunca resiste a "melhorar" alguma coisa?',
    'É o homem das TVs alternativas, com o autocolante "Assistência técnica" na oficina do sofá.'
  ],
  epilogo: `
    <p>🎓 <b>Foi o Claudio!</b></p>
    <p>"Só ia demorar 5 minutos." Tinha desmontado o comando em 17 peças e ainda foi pedir ao Paulo (a dormir) que o ajudasse a segurar o parafuso. O filme começou com 10 minutos de atraso e o comando ficou <b>melhor do que nunca</b>: apanha agora a Mongólia, o Cazaquistão e a RTP Memória.</p>
    <p class="castigo">⚖️ <b>Castigo sugerido:</b> o Claudio tem de montar o comando de volta em direto, com toda a família a dar conselhos diferentes.</p>
    <p>🎉 <b>Agora já sabem jogar!</b> Escolham o caso a sério na página inicial. Boa sorte, detetives.</p>`
});
