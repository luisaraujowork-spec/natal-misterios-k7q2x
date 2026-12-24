/* Efeitos: sons sintetizados (WebAudio, sem ficheiros) e cenas animadas em emoji.
   API (window.FX): som(nome), cena(nome), banner(nome), sala(), chip(), cenaCaso{casoId:cena}, gagDe(idSuspeito)
   Interacao por atributos (ouvidos no document): data-cena="peido"  data-som="ding"  data-gag="pedro"  data-mudo */
(function () {
  var AC = null, M = null;
  function ctx() {
    if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { AC = new C(); } catch (e) { return null; } M = AC.createGain(); M.gain.value = 0.7; M.connect(AC.destination); }
    if (AC.state === 'suspended') { try { AC.resume(); } catch (e) {} }
    return AC;
  }
  function mudo() { try { return localStorage.getItem('mn_mudo') === '1'; } catch (e) { return false; } }
  function setMudo(v) { try { localStorage.setItem('mn_mudo', v ? '1' : '0'); } catch (e) {} }

  function tone(f, dur, o) {
    o = o || {}; var a = ctx(); if (!a) return; var t = a.currentTime + (o.at || 0);
    var os = a.createOscillator(), g = a.createGain();
    os.type = o.type || 'sine'; os.frequency.setValueAtTime(f, t);
    if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.25, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    os.connect(g); g.connect(M); os.start(t); os.stop(t + dur + 0.05);
  }
  function noise(dur, o) {
    o = o || {}; var a = ctx(); if (!a) return; var t = a.currentTime + (o.at || 0);
    var n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    var s = a.createBufferSource(); s.buffer = b;
    var fl = a.createBiquadFilter(); fl.type = o.ftype || 'lowpass'; fl.frequency.setValueAtTime(o.f || 800, t);
    if (o.fto) fl.frequency.exponentialRampToValueAtTime(o.fto, t + dur);
    var g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.3, t + (o.attack || 0.02)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(M); s.start(t); s.stop(t + dur + 0.05);
  }

  var SOM = {
    peido: function () {
      var a = ctx(); if (!a) return; var t = a.currentTime;
      var os = a.createOscillator(), g = a.createGain(), lfo = a.createOscillator(), lg = a.createGain();
      os.type = 'sawtooth'; os.frequency.setValueAtTime(135, t); os.frequency.exponentialRampToValueAtTime(46, t + 0.9);
      lfo.type = 'square'; lfo.frequency.setValueAtTime(34, t); lfo.frequency.linearRampToValueAtTime(13, t + 0.9); lg.gain.value = 0.4;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.05); g.gain.setValueAtTime(0.4, t + 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
      lfo.connect(lg); lg.connect(g.gain); os.connect(g); g.connect(M);
      os.start(t); lfo.start(t); os.stop(t + 1.05); lfo.stop(t + 1.05);
      noise(0.9, { f: 420, fto: 140, vol: 0.22 });
      noise(0.22, { at: 0.95, ftype: 'highpass', f: 2500, vol: 0.1 });
    },
    ronco: function () {
      noise(0.9, { f: 160, fto: 520, vol: 0.4, attack: 0.5 });
      noise(1.0, { at: 1.0, f: 420, fto: 110, vol: 0.45, attack: 0.1 });
      tone(58, 1.9, { type: 'sawtooth', vol: 0.1, at: 0.1 });
    },
    tv: function () { noise(0.8, { ftype: 'highpass', f: 1500, vol: 0.22 }); tone(1000, 0.5, { at: 0.8, vol: 0.1 }); },
    apito: function () { tone(2900, 0.5, { type: 'triangle', vol: 0.18 }); tone(3150, 0.4, { type: 'triangle', vol: 0.12 }); },
    boing: function () { tone(180, 0.35, { to: 720, vol: 0.28 }); tone(720, 0.3, { at: 0.35, to: 230, vol: 0.25 }); },
    sirene: function () { for (var i = 0; i < 8; i++) tone(i % 2 ? 900 : 640, 0.25, { at: i * 0.25, type: 'square', vol: 0.1 }); },
    sino: function () { [659, 784, 1047, 1319, 1047, 1319].forEach(function (f, i) { tone(f, 0.7, { at: i * 0.13, vol: 0.18 }); tone(f * 2, 0.4, { at: i * 0.13, vol: 0.06 }); }); },
    fanfarra: function () { [523, 659, 784].forEach(function (f, i) { tone(f, 0.2, { at: i * 0.16, type: 'triangle', vol: 0.25 }); }); tone(1047, 0.9, { at: 0.5, type: 'triangle', vol: 0.3 }); tone(784, 0.9, { at: 0.5, type: 'triangle', vol: 0.2 }); },
    trombone: function () { tone(311, 0.4, { type: 'sawtooth', vol: 0.17, to: 300 }); tone(293, 0.4, { at: 0.42, type: 'sawtooth', vol: 0.17, to: 285 }); tone(277, 0.4, { at: 0.84, type: 'sawtooth', vol: 0.17, to: 268 }); tone(233, 1.0, { at: 1.26, type: 'sawtooth', vol: 0.18, to: 190 }); },
    erro: function () { tone(150, 0.35, { type: 'square', vol: 0.18, to: 100 }); },
    ding: function () { tone(1320, 0.6, { vol: 0.2 }); },
    click: function () { noise(0.04, { ftype: 'highpass', f: 3000, vol: 0.3 }); tone(120, 0.05, { vol: 0.2 }); },
    desbloqueio: function () { SOM.click(); tone(1047, 0.35, { at: 0.12, vol: 0.2 }); tone(1568, 0.5, { at: 0.24, vol: 0.2 }); },
    pop: function () { tone(500, 0.09, { to: 1100, vol: 0.2 }); },
    whoosh: function () { noise(1.4, { ftype: 'bandpass', f: 300, fto: 3200, vol: 0.28, attack: 0.6 }); },
    sizzle: function () { for (var i = 0; i < 16; i++) noise(0.08, { at: i * 0.09 + Math.random() * 0.04, ftype: 'highpass', f: 4000, vol: 0.12 }); },
    bugle: function () { [392, 392, 523, 523, 659].forEach(function (f, i) { tone(f, i === 4 ? 0.7 : 0.22, { at: i * 0.26, type: 'square', vol: 0.11 }); }); },
    buzina: function () { tone(330, 0.5, { type: 'square', vol: 0.12 }); tone(415, 0.5, { type: 'square', vol: 0.12 }); },
    flash: function () { SOM.click(); noise(0.12, { at: 0.15, ftype: 'highpass', f: 6000, vol: 0.2 }); },
    campainha: function () { for (var i = 0; i < 3; i++) tone(1760, 0.18, { at: i * 0.25, vol: 0.2 }); }
  };
  /* Gravações reais opcionais: se existir sons/<nome>.mp3 no site, toca esse ficheiro em vez do som sintetizado */
  var TEM = {};
  function sondar() { if (!window.fetch || location.protocol === 'file:') return; Object.keys(SOM).forEach(function (n) { fetch('sons/' + n + '.mp3', { method: 'HEAD' }).then(function (r) { if (r.ok) TEM[n] = 1; }).catch(function () {}); }); }
  function som(n) {
    if (mudo()) return;
    if (TEM[n]) { try { var a = new Audio('sons/' + n + '.mp3'); var p = a.play(); if (p && p.catch) p.catch(function () { TEM[n] = 0; if (ctx()) (SOM[n] || SOM.ding)(); }); return; } catch (e) {} }
    if (!ctx()) return; try { (SOM[n] || SOM.ding)(); } catch (e) {}
  }

  /* ---------- cenas ---------- */
  function E(em, l, t, s, anim, delay) {
    return '<i class="e ' + (anim ? 'a-' + anim : '') + '" style="left:' + l + '%;top:' + t + '%;font-size:calc(var(--u)*' + s + ');' + (delay ? 'animation-delay:' + delay + 's;' : '') + '">' + em + '</i>';
  }
  var SC = {
    tv: { bg: 'tv', leg: 'Claudio: «Esta TV é 100% original! (digamos assim)»', html: E('📺', 50, 46, 3.4, 'shake') + E('🧑‍💻', 22, 64, 2, 'bob') + E('🔧', 76, 62, 1.7, 'spin') + E('⚡', 36, 26, 1.2, 'pulse') + E('📡', 80, 24, 1.4, 'bob', .3), som: function () { som('tv'); setTimeout(function () { som('tv'); }, 1200); } },
    peido: { bg: 'peido', leg: 'Tio Pedro: «Não fui eu! Foi a cadeira!»', html: '<div class="wash"></div>' + E('🕺', 42, 62, 3.4, 'bob') + E('💨', 58, 66, 1.6, 'grow', .4) + E('💨', 62, 58, 2, 'grow', .9) + E('💨', 55, 54, 2.4, 'grow', 1.4) + E('🤢', 18, 50, 2.4, 'bob', 1.2) + E('😷', 82, 44, 2.4, 'bob', 1.5) + E('🫣', 30, 24, 1.8, 'bob', 1.8), som: function () { setTimeout(function () { som('peido'); }, 300); setTimeout(function () { som('peido'); }, 1900); } },
    ronco: { bg: 'noite', leg: 'Paulo (Fantasma): «Zzz… já comemos?»', html: E('🛋️', 50, 74, 4.2, '') + E('😴', 50, 56, 3, 'bob') + E('💤', 62, 40, 1.6, 'float') + E('💤', 68, 34, 2.2, 'float', .7) + E('💤', 58, 28, 1.2, 'float', 1.4), som: function () { som('ronco'); setTimeout(function () { som('ronco'); }, 2300); } },
    golo: { bg: 'relva', leg: 'Leo: «83 toques seguidos! Perguntem ao meu pé direito.»', html: E('⚽', 50, 40, 2.2, 'bounce') + E('🦵', 50, 80, 3, 'kick') + E('🏟️', 50, 14, 2.4, 'bob') + E('👏', 18, 62, 2, 'bob', .3) + E('👏', 82, 62, 2, 'bob', .6), som: function () { som('boing'); setTimeout(function () { som('boing'); }, 600); setTimeout(function () { som('boing'); }, 1200); setTimeout(function () { som('apito'); }, 2200); } },
    gta: { bg: 'cidade', leg: 'Balão: «Roubei o helicóptero. No jogo, claro.»', html: E('🚁', 50, 22, 2.8, 'bob') + E('🚗', 0, 74, 3, 'cross') + E('🚓', 0, 74, 3, 'cross', 1) + E('🚓', 0, 74, 3, 'cross', 1.5) + E('⭐⭐⭐⭐⭐', 50, 8, 1.1, 'pulse'), som: function () { som('sirene'); } },
    frango: { bg: 'fogo', leg: 'Tio Pedro: «Ficou ótimo!»  Zé: «Ficou preto.»', html: E('🍗', 50, 48, 3.4, 'spin') + E('🔥', 50, 74, 3.6, 'pulse') + E('💨', 60, 30, 1.8, 'float', .2) + E('💨', 42, 26, 1.4, 'float', .9) + E('🧑‍🍳', 20, 64, 2.4, 'bob'), som: function () { som('sizzle'); setTimeout(function () { som('sizzle'); }, 1500); } },
    bolo: { bg: 'rosa', leg: 'Mariana: «Ninguém toca no bolo!»', html: E('🎂', 50, 58, 3.8, 'bob') + E('🍒', 45, 36, 1.4, 'bounce') + E('🍒', 56, 34, 1.4, 'bounce', .3) + E('👩‍🍳', 20, 62, 2.4, 'bob') + E('✨', 74, 40, 1.8, 'pulse'), som: function () { som('sino'); } },
    padel: { bg: 'padel', leg: 'Tano: «Eu sou o melhor!»  Tiago: «Pois… vamos ver.»', html: E('🎾', 0, 50, 1.8, 'pingpong') + E('🏆', 50, 72, 3, 'pulse') + E('💪', 18, 62, 2.4, 'bob') + E('💪', 82, 62, 2.4, 'bob', .4), som: function () { for (var i = 0; i < 5; i++) (function (i) { setTimeout(function () { som('boing'); }, i * 500); })(i); setTimeout(function () { som('apito'); }, 2600); } },
    paraquedas: { bg: 'ceu', leg: 'Guito: «Feliz Natal, direto de África!»', html: E('☁️', 20, 30, 3, 'drift') + E('☁️', 75, 55, 3, 'drift', .5) + E('🪂', 50, 10, 3.2, 'fall') + E('🌍', 50, 90, 3.2, ''), som: function () { som('whoosh'); } },
    natal: { bg: 'noite', leg: 'Ho ho ho! (ou o Tio Pedro depois da sobremesa)', html: E('⭐', 18, 14, 1.2, 'pulse') + E('🎄', 82, 70, 3.2, 'bob') + E('🎅🛷🦌🦌', 0, 36, 2.6, 'cross'), som: function () { som('sino'); } },
    presepio: { bg: 'noite', leg: 'Onde está o Menino?', html: E('🌟', 50, 16, 3, 'pulse') + E('🐑', 28, 72, 2.2, 'bob') + E('🐪', 72, 70, 2.4, 'bob', .3) + E('🛖', 50, 60, 4, '') + E('👀', 50, 66, 1.4, 'pulse', .6), som: function () { som('sino'); } },
    bolorei: { bg: 'ouro', leg: 'Quem ficou com a fava?', html: E('👑', 50, 38, 3.6, 'spin') + E('🍰', 50, 72, 3, 'bob') + E('✨', 28, 28, 1.6, 'pulse') + E('✨', 74, 34, 1.6, 'pulse', .4), som: function () { som('sino'); } },
    prenda: { bg: 'vermelho', leg: 'Shhh… ninguém diga quem tem quem!', html: E('🎁', 50, 52, 3.6, 'shake') + E('🎀', 50, 28, 1.6, 'bob') + E('🤫', 22, 62, 2.4, 'bob') + E('🤫', 78, 62, 2.4, 'bob', .3), som: function () { som('pop'); setTimeout(function () { som('pop'); }, 400); } },
    selfie: { bg: 'roxo', leg: 'Paulinho: «Olá, meus queridos seguidores!»', html: '<div class="flash"></div>' + E('📱', 50, 50, 3.4, 'bob') + E('🤳', 22, 60, 2.8, 'shake') + E('📸', 78, 40, 2.4, 'pulse'), som: function () { som('flash'); setTimeout(function () { som('flash'); }, 1400); } },
    bike: { bg: 'relva', leg: 'Zé Kalanga: «Só mais 120 km!»', html: E('🚴', 0, 66, 3, 'cross') + E('🏅', 50, 22, 2, 'pulse') + E('🚴', 0, 66, 3, 'cross', 1.2), som: function () { som('campainha'); } },
    tropa: { bg: 'tropa', leg: 'Quim: «Sim, meu Comandante!»', html: E('🪖', 50, 50, 3.6, 'bob') + E('🎺', 74, 58, 2.4, 'shake') + E('🫡', 26, 58, 2.6, 'bob'), som: function () { som('bugle'); } }
  };

  var CENA_CASO = { c0: 'tv', c1: 'tv', c2: 'bolo', c3: 'peido', c4: 'frango', c5: 'prenda', c6: 'natal', c7: 'padel', c8: 'ronco', c9: 'presepio', c10: 'bolorei' };
  var GAG = { pedro: 'peido', maria: 'peido', claudio: 'tv', paulo: 'ronco', leo: 'golo', joao: 'gta', tano: 'padel', tiago: 'padel', danny: 'padel', mariana: 'bolo', catarina: 'frango', nelo: 'frango', guito: 'paraquedas', paulinho: 'selfie', zepedro: 'bike', quim: 'tropa', ze: 'tropa' };
  function gagDe(id) { return GAG[id] || ''; }

  var ov = null;
  function fechar() { if (ov) { ov.remove(); ov = null; } }
  function cena(n) {
    var s = SC[n]; if (!s) { som('ding'); return; }
    fechar();
    ov = document.createElement('div'); ov.className = 'cenaov';
    ov.innerHTML = '<div class="stage st-' + s.bg + '" style="--u:min(9.5vw,52px)">' + s.html + '</div><div class="leg">' + s.leg + '</div><button class="btn sec cl" data-fecha>✖ Fechar</button>';
    document.body.appendChild(ov);
    try { s.som(); } catch (e) {}
    setTimeout(function () { if (ov && ov.parentNode) { /* fecha sozinho ao fim de 12s */ } }, 12000);
  }
  function banner(n) {
    var s = SC[n]; if (!s) return '';
    return '<div class="stage mini st-' + s.bg + '" style="--u:21px" data-cena="' + n + '" title="Toca para ver e ouvir">' + s.html + '<span class="tapdica">🔊 toca</span></div>';
  }
  var SALA = [['tv', '📺', 'Claudio'], ['peido', '💨', 'Tio Pedro'], ['ronco', '😴', 'Fantasma'], ['golo', '⚽', 'Leo'], ['gta', '🚁', 'Balão'], ['frango', '🍗', 'Frango'], ['bolo', '🎂', 'Mariana'], ['padel', '🎾', 'Padel'], ['paraquedas', '🪂', 'Guito'], ['selfie', '🤳', 'Paulinho'], ['bike', '🚴', 'Kalanga'], ['tropa', '🎺', 'Quim']];
  function sala() {
    var h = '<div class="paper"><h3>🎭 Sala de Cenas</h3><p class="muted">Toca para ver (e ouvir!) a família em ação. Ativa o som do telemóvel. 🔊</p><div class="sala">';
    SALA.forEach(function (x) { h += '<button data-cena="' + x[0] + '"><span>' + x[1] + '</span>' + x[2] + '</button>'; });
    return h + '</div></div>';
  }
  function chip() { return '<a class="chip" href="#" data-mudo id="chipsom" title="Som">' + (mudo() ? '🔇' : '🔊') + '</a>'; }

  document.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest) return;
    var g = t.closest('[data-gag]');
    if (g) { ev.stopPropagation(); ev.preventDefault(); var c = gagDe(g.getAttribute('data-gag')); if (c) cena(c); else som('ding'); return; }
    var m = t.closest('[data-mudo]');
    if (m) { ev.preventDefault(); setMudo(!mudo()); m.textContent = mudo() ? '🔇' : '🔊'; if (!mudo()) som('ding'); return; }
    if (t.closest('[data-fecha]') || (ov && t.closest('.cenaov'))) { fechar(); return; }
    var c2 = t.closest('[data-cena]'); if (c2) { ev.preventDefault(); cena(c2.getAttribute('data-cena')); return; }
    var s2 = t.closest('[data-som]'); if (s2) { som(s2.getAttribute('data-som')); }
  }, true);

  var css = document.createElement('style');
  css.textContent =
    '.stage{position:relative;overflow:hidden;border-radius:14px;--u:60px}.stage.mini{height:150px;margin:8px 0 12px;box-shadow:0 8px 20px rgba(0,0,0,.45);cursor:pointer}' +
    '.stage .e{position:absolute;font-style:normal;line-height:1;transform:translate(-50%,-50%);white-space:nowrap}' +
    '.stage .tapdica{position:absolute;right:8px;bottom:6px;font:11px var(--type,monospace);background:rgba(0,0,0,.45);color:#fff;padding:2px 7px;border-radius:10px}' +
    '.cenaov{position:fixed;inset:0;z-index:100;background:rgba(5,8,18,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;gap:12px}' +
    '.cenaov .stage{width:min(94vw,560px);height:min(62vh,420px)}.cenaov .leg{font:700 19px Georgia,serif;text-align:center;color:#ffe9b0;max-width:560px}.cenaov .cl{width:auto;padding:10px 22px}' +
    '.st-tv{background:#0d0d12 repeating-linear-gradient(0deg,rgba(255,255,255,.06) 0 2px,transparent 2px 5px);animation:chuv .15s steps(2) infinite}' +
    '@keyframes chuv{50%{background-position:0 3px}}' +
    '.st-peido{background:linear-gradient(#27421f,#16260f)}.st-noite{background:linear-gradient(#0d1b3d,#050a1c)}.st-relva{background:linear-gradient(#78c1ff 0 38%,#2f8f3a 38%)}' +
    '.st-cidade{background:linear-gradient(#1c0f3a,#40235f 60%,#222 60%)}.st-fogo{background:linear-gradient(#34140a,#8a2e0e)}.st-rosa{background:linear-gradient(#ffd3e6,#ff9cc2)}' +
    '.st-padel{background:linear-gradient(#1d4fa8,#0c2d6b)}.st-ceu{background:linear-gradient(#7cc4ff,#d6f0ff)}.st-ouro{background:linear-gradient(#ffe48a,#d49a1c)}' +
    '.st-vermelho{background:linear-gradient(#a4202b,#5b0e16)}.st-roxo{background:linear-gradient(#5b2a86,#2b1245)}.st-tropa{background:linear-gradient(#4b5a2a,#2a3317)}' +
    '.wash{position:absolute;inset:0;background:radial-gradient(circle at 55% 60%,rgba(150,220,60,.55),transparent 70%);animation:wash 3.4s ease-in-out infinite}' +
    '@keyframes wash{0%,100%{opacity:0}60%{opacity:1}}.flash{position:absolute;inset:0;background:#fff;opacity:0;animation:fl 1.4s infinite}@keyframes fl{0%,88%{opacity:0}92%{opacity:.95}100%{opacity:0}}' +
    '.a-bob{animation:bob 1.1s ease-in-out infinite}@keyframes bob{50%{transform:translate(-50%,-62%)}}' +
    '.a-shake{animation:shk .35s linear infinite}@keyframes shk{0%,100%{transform:translate(-50%,-50%) rotate(-4deg)}50%{transform:translate(-46%,-52%) rotate(4deg)}}' +
    '.a-spin{animation:spn 2.2s linear infinite}@keyframes spn{to{transform:translate(-50%,-50%) rotate(360deg)}}' +
    '.a-pulse{animation:pls 1s ease-in-out infinite}@keyframes pls{50%{transform:translate(-50%,-50%) scale(1.35)}}' +
    '.a-float{animation:flo 2.4s ease-in infinite}@keyframes flo{0%{transform:translate(-50%,0);opacity:0}20%{opacity:1}100%{transform:translate(-50%,-260%);opacity:0}}' +
    '.a-grow{animation:grw 2.2s ease-out infinite;opacity:0}@keyframes grw{0%{transform:translate(-50%,-50%) scale(.2);opacity:.95}100%{transform:translate(-50%,-90%) scale(3.4);opacity:0}}' +
    '.a-bounce{animation:bnc .55s cubic-bezier(.3,.8,.5,1) infinite alternate}@keyframes bnc{from{top:78%}to{top:30%}}' +
    '.a-kick{animation:kck .55s ease-in-out infinite alternate}@keyframes kck{from{transform:translate(-50%,-50%) rotate(-18deg)}to{transform:translate(-50%,-62%) rotate(14deg)}}' +
    '.a-cross{animation:crs 3s linear infinite}@keyframes crs{from{left:-25%}to{left:125%}}' +
    '.a-pingpong{animation:png 1s linear infinite alternate}@keyframes png{from{left:12%;top:40%}50%{top:70%}to{left:88%;top:40%}}' +
    '.a-fall{animation:fal 6s ease-in-out infinite}@keyframes fal{from{top:6%;transform:translate(-50%,-50%) rotate(-8deg)}50%{transform:translate(-50%,-50%) rotate(8deg)}to{top:76%;transform:translate(-50%,-50%) rotate(-5deg)}}' +
    '.a-drift{animation:drf 7s linear infinite alternate}@keyframes drf{from{margin-left:-14%}to{margin-left:14%}}' +
    '.sala{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.sala button{background:#fff;border:2px solid #b9ab8f;border-radius:10px;padding:8px 4px;font:600 13px system-ui;color:#2b2218;cursor:pointer}.sala button span{display:block;font-size:30px}' +
    '.gag{position:absolute;right:10px;bottom:8px;border:0;border-radius:50%;width:38px;height:38px;font-size:18px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:pointer;z-index:2}';
  document.head.appendChild(css);

  sondar();

  /* ---------- fotos cifradas (AES-CBC, chave PBKDF2 do código da família) ---------- */
  /* O código vem no QR de entrada (?k=...), fica guardado neste telemóvel e é retirado do endereço. Sem código, ficam os emojis. */
  try {
    var mk = location.search.match(/[?&]k=([^&#]+)/);
    if (mk) { localStorage.setItem('mn_k', decodeURIComponent(mk[1])); if (history.replaceState) history.replaceState(null, '', location.pathname + location.hash); }
  } catch (e) {}
  var SAL = typeof TextEncoder !== 'undefined' ? new TextEncoder().encode('mn-natal-2026-salt') : null, KEYP = null, CACHE = {};
  function temCodigo() { try { return !!localStorage.getItem('mn_k'); } catch (e) { return false; } }
  function dec(key, buf) {
    var iv = buf.slice(0, 16), ct = buf.slice(16);
    return crypto.subtle.decrypt({ name: 'AES-CBC', iv: iv }, key, ct);
  }
  function chave() {
    if (KEYP) return KEYP;
    var k = null; try { k = localStorage.getItem('mn_k'); } catch (e) {}
    if (!k || !window.crypto || !crypto.subtle || !SAL) return Promise.resolve(null);
    KEYP = crypto.subtle.importKey('raw', new TextEncoder().encode(k), 'PBKDF2', false, ['deriveKey'])
      .then(function (km) { return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: SAL, iterations: 150000, hash: 'SHA-1' }, km, { name: 'AES-CBC', length: 256 }, false, ['decrypt']); })
      .then(function (key) {
        return fetch('fotos/check.enc').then(function (r) { if (!r.ok) throw new Error('rede'); return r.arrayBuffer(); })
          .then(function (b) {
            /* falha a decifrar = código errado: esquece-o, para voltar a aparecer o link "Ver as fotos (código)" */
            return dec(key, b).then(function (p) { return new TextDecoder().decode(p) === 'MN-OK'; }, function () { return false; })
              .then(function (ok) { if (ok) return key; try { localStorage.removeItem('mn_k'); } catch (e) {} return null; });
          });
      }).catch(function () { KEYP = null; return null; }); /* erro de rede: tenta outra vez na próxima */
    return KEYP;
  }
  function fotos() {
    var imgs = document.querySelectorAll('img[data-foto]'); if (!imgs.length) return;
    chave().then(function (key) {
      if (!key) return;
      [].forEach.call(imgs, function (im) {
        var id = im.getAttribute('data-foto');
        if (CACHE[id]) { im.src = CACHE[id]; return; }
        fetch('fotos/' + id + '.enc').then(function (r) { return r.ok ? r.arrayBuffer() : null; })
          .then(function (b) { return b ? dec(key, b) : null; })
          .then(function (p) { if (!p) return; CACHE[id] = URL.createObjectURL(new Blob([p], { type: 'image/jpeg' })); im.src = CACHE[id]; })
          .catch(function () {});
      });
    });
  }
  function pedirCodigo() {
    var k = prompt('Código da família (vem no QR de entrada):'); if (!k) return;
    try { localStorage.setItem('mn_k', k.trim()); } catch (e) {}
    KEYP = null; chave().then(function (key) { if (!key) alert('Código errado.'); else fotos(); });
  }
  document.addEventListener('click', function (ev) { var t = ev.target; if (t && t.closest && t.closest('[data-codigo]')) { ev.preventDefault(); pedirCodigo(); } }, true);
  /* iOS/Android: o áudio só arranca dentro de um toque; ao primeiro toque cria/retoma o AudioContext */
  function desbloquear() { if (!mudo()) ctx(); }
  document.addEventListener('touchend', desbloquear, true);
  document.addEventListener('click', desbloquear, true);
  window.FX = {
    fotos: fotos, temCodigo: temCodigo, som: som, cena: cena, banner: banner, sala: sala, chip: chip, cenaCaso: CENA_CASO, gagDe: gagDe, mudo: mudo };
})();
