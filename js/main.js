/* Anderson Silva · v4 */
(function () {
  'use strict';
  var html = document.documentElement;
  var TX = window.TXT || {}, L = function (k, d) { return TX[k] !== undefined ? TX[k] : d; };
  var EN = TX.lang === 'en';
  var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, EN ? ',' : '.'); };
  var mmss = function (s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
  var desktop = function () { return matchMedia('(min-width: 821px)').matches; };
  var MES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var fmtD = function (d) { var di = d.getUTCDate(), me = d.getUTCMonth(), a = d.getUTCFullYear(); return EN ? MES[me] + ' ' + di + ', ' + a : ('0' + di).slice(-2) + '/' + ('0' + (me + 1)).slice(-2) + '/' + a; };
  var seg = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; };
  /* os dois gestos do site: a pancada e o tremor */
  var bate = function (el) { if (!el || calmo) return; el.classList.remove('golpe'); void el.offsetWidth; el.classList.add('golpe'); };
  var treme = function (el) { if (!el || calmo) return; el.classList.remove('treme'); void el.offsetWidth; el.classList.add('treme'); };
  var conta = function (dur, cada, fim) { var t0 = null; requestAnimationFrame(function p(t) { if (!t0) t0 = t; var q = clamp((t - t0) / dur, 0, 1); cada(1 - Math.pow(1 - q, 3)); if (q < 1) requestAnimationFrame(p); else if (fim) fim(); }); };
  var aoLivre = [];
  function livre(fn) { if (html.classList.contains('livre')) fn(); else aoLivre.push(fn); }

  /* ---------- abertura: plaquinhas que caem com cadência de máquina ---------- */
  var intro = $('#intro'), fechou = false, saiu = false, ALVO = [2, 4, 5, 7];
  var fls = intro ? $$('.fl', intro) : [];
  var poe = function (f, v) { $('.fl-cima', f).textContent = v; $('.fl-baixo', f).textContent = v; $('.fl-frente', f).textContent = v; $('.fl-verso', f).textContent = v; };
  function libera() {
    if (fechou) return; fechou = true;
    html.classList.add('livre');
    aoLivre.forEach(function (f) { f(); }); aoLivre = [];
  }
  function fecha() {
    if (saiu) return; saiu = true;
    fls.forEach(function (f, k) { f.classList.remove('cai'); poe(f, ALVO[k]); });
    libera();
    if (!intro) { html.classList.add('pousou'); return; }
    var placar = $('#in-placar'), alvo = $('#ct-pre b');
    intro.classList.add('sai');
    if (alvo && alvo.getBoundingClientRect().width) {
      var a = placar.getBoundingClientRect(), b = alvo.getBoundingClientRect(), esc = b.height / a.height;
      placar.classList.add('voa');
      placar.style.transform = 'translate(' + (b.left - a.left) + 'px,' + (b.top - a.top) + 'px) scale(' + esc.toFixed(4) + ')';
      setTimeout(function () { html.classList.add('pousou'); var ctp = $('#ct-pre'); bate(ctp); intro.setAttribute('hidden', ''); }, 1000);
    } else { html.classList.add('pousou'); setTimeout(function () { intro.setAttribute('hidden', ''); }, 1000); }
  }
  if (intro) {
    $('#in-pula').addEventListener('click', fecha);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !saiu) fecha(); });
    var inRot = $('#in-rot');
    {
      // cada coluna dá uma volta inteira e para no número; cada virada um pouco mais lenta
      var FIM = 2300, ultimo = 0;
      fls.forEach(function (f, k) {
        var n = 10 + ALVO[k], d = [], tot = 0;
        for (var i = 0; i < n; i++) { var x = Math.round(52 * Math.pow(1.088, i)); d.push(x); tot += x; }
        var ini = 380 + FIM + k * 110 - tot, v = 0;
        ultimo = Math.max(ultimo, ini + tot);
        var passo = function (i) {
          if (saiu) return;
          if (i >= n) { f.classList.add('bate'); return; }
          var de = v % 10, para = (v + 1) % 10;
          $('.fl-cima', f).textContent = para; $('.fl-baixo', f).textContent = de;
          $('.fl-frente', f).textContent = de; $('.fl-verso', f).textContent = para;
          f.style.setProperty('--d', d[i] + 'ms');
          f.classList.remove('cai'); void f.offsetWidth; f.classList.add('cai');
          setTimeout(function () { v++; $('.fl-baixo', f).textContent = para; $('.fl-frente', f).textContent = para; f.classList.remove('cai'); passo(i + 1); }, d[i]);
        };
        setTimeout(function () { passo(0); }, Math.max(0, ini));
      });
      setTimeout(function () { if (saiu) return; bate(inRot); treme($('#in-placar')); }, ultimo + 160);
      setTimeout(fecha, ultimo + 1000);
    }
  } else fecha();
  // se o tempo de segurança do <head> liberar a página, roda o que esperava
  new MutationObserver(function () { if (html.classList.contains('livre') && !saiu) fecha(); }).observe(html, { attributes: true, attributeFilter: ['class'] });

  /* ---------- entradas suaves e fio de minutos ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' }) : null;
  $$('.tq, .ve, .mb-trip, .cn-cint, .au-fita').forEach(function (el) { if (io) io.observe(el); else el.classList.add('on'); });

  /* ---------- menu ---------- */
  var menu = $('#menu'), bm = $('#btn-menu');
  function abreMenu(abre) {
    if (abre) { menu.removeAttribute('hidden'); bm.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; var a = $('.menu-lista a', menu); if (a) a.focus(); }
    else { menu.setAttribute('hidden', ''); bm.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  }
  if (menu && bm) {
    bm.addEventListener('click', function () { abreMenu(menu.hasAttribute('hidden')); });
    $('#menu-fecha').addEventListener('click', function () { abreMenu(false); bm.focus(); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { abreMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hasAttribute('hidden')) { abreMenu(false); bm.focus(); } });
  }
  /* idioma: fecha ao clicar fora */
  document.addEventListener('click', function (e) { $$('details.idioma[open]').forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); }); });

  /* ---------- topo: nome a socos, frase linha por linha, câmera que anda ---------- */
  var letras = $$('.hr-letras i'), hrSub = $('#hr-sub'), hrFoto = $('#hr-foto'), hrNome = $('#hr-nome');
  var quebraLinhas = function (el) {
    var ws = el.textContent.trim().split(/\s+/);
    el.innerHTML = ws.map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    var ls = [], top = null;
    $$('.w', el).forEach(function (w) { if (w.offsetTop !== top) { top = w.offsetTop; ls.push([]); } ls[ls.length - 1].push(w.textContent); });
    el.innerHTML = ls.map(function (l, i) { return '<span class="ln"><span style="transition-delay:' + (i * 110) + 'ms">' + l.join(' ') + '</span></span>'; }).join('');
  };
  livre(function () {
    if (hrSub) quebraLinhas(hrSub);
    letras.forEach(function (x, k) { setTimeout(function () { x.classList.add('on'); }, 260 + k * 58); });
    setTimeout(function () { treme($('.hr-letras')); }, 260 + letras.length * 58 + 160);
    setTimeout(function () { if (hrSub) hrSub.classList.add('on'); }, 360 + letras.length * 58);
  });
  /* o nome ocupa a largura inteira: uma linha no computador, uma palavra por linha no celular */
  var hrPals = $$('.hr-pal');
  function encaixaNome() {
    if (!hrNome) return;
    var cs = getComputedStyle(hrNome), alvoL = hrNome.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var umaLinha = cs.whiteSpace === 'nowrap';
    hrPals.forEach(function (w) { w.style.fontSize = ''; });
    hrNome.style.fontSize = '';
    if (umaLinha) {
      var fs = parseFloat(cs.fontSize), l = $('.hr-letras', hrNome).getBoundingClientRect().width;
      if (l) hrNome.style.fontSize = Math.min(fs * alvoL / l, window.innerHeight * .34).toFixed(1) + 'px';
    } else {
      hrPals.forEach(function (w) { var fs = parseFloat(getComputedStyle(w).fontSize), is = $$('i', w), l = is.length ? is[is.length - 1].getBoundingClientRect().right - is[0].getBoundingClientRect().left : 0; if (l) w.style.fontSize = (fs * alvoL / l).toFixed(1) + 'px'; });
    }
  }
  encaixaNome();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(encaixaNome);
  var rzT; window.addEventListener('resize', function () { clearTimeout(rzT); rzT = setTimeout(encaixaNome, 120); });

  function heroRola() {
    if (!hrFoto || calmo || !desktop()) return;
    var y = window.scrollY; if (y > window.innerHeight * 1.3) return;
    hrFoto.style.transform = 'translate3d(0,' + (y * .28).toFixed(1) + 'px,0)';
    hrNome.style.transform = 'translate3d(0,' + (-y * .2).toFixed(1) + 'px,0)';
  }

  /* ---------- Curitiba: a folha do calendário é arrancada ---------- */
  var folha = $('#cal-folha');
  if (folha && io) {
    var cAno = $('#cal-ano'), cT = $('#cal-t'), atualAno = null;
    var pinta = function (v) {
      var m = v.match(/^(.*?)\s*(\d{4})$/);
      cAno.className = 'cal-ano' + (m ? '' : ' palavra');
      if (m && m[1]) cAno.innerHTML = '<small>' + m[1] + '</small>' + m[2]; else cAno.textContent = v;
    };
    pinta(cAno.textContent);
    var ioc = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var li = e.target; if (atualAno === li) return;
        var primeira = atualAno === null; atualAno = li;
        if (!primeira) {
          var solta = folha.cloneNode(true);
          solta.removeAttribute('id'); $$('[id]', solta).forEach(function (x) { x.removeAttribute('id'); });
          solta.classList.add('cal-solta'); solta.setAttribute('aria-hidden', 'true');
          solta.style.top = folha.offsetTop + 'px'; solta.style.width = folha.offsetWidth + 'px';
          folha.parentNode.appendChild(solta);
          setTimeout(function () { solta.remove(); }, 1100);
        }
        pinta(li.dataset.ano); cT.textContent = $('h3', li).textContent;
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    livre(function () { $$('#cu-passos li').forEach(function (li) { ioc.observe(li); }); });
  }

  /* ---------- antes do UFC: as 21 lutas sobem uma a uma ---------- */
  $$('.au-l').forEach(function (l, i) { l.style.setProperty('--i', i * 45); });
  var auF = $('#au-ficha');
  if (auF) {
    var fL = $('.au-f-luta', auF), fC = $$('.au-f-cid', auF), auBs = $$('.au-b'), auCs = $$('.au-cid');
    var mostra = function (div) { fC.concat([fL]).forEach(function (d) { d.hidden = d !== div; }); div.classList.remove('entra'); void div.offsetWidth; div.classList.add('entra'); };
    var solta = function (b) { auBs.concat(auCs).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); };
    auBs.forEach(function (b) {
      var abre = function () {
        if (b.getAttribute('aria-pressed') === 'true') return;
        solta(b); var d = b.dataset;
        $('.au-fr', fL).textContent = d.res === 'v' ? L('auV', 'Vitória') : L('auD', 'Derrota');
        $('h3', fL).textContent = d.adv;
        $('.au-d', fL).textContent = d.ev + ', ' + fmtD(new Date(d.iso + 'T12:00:00Z'));
        $('.au-fm', fL).textContent = L('auFm', '{m}. {r}º round, aos {t}').replace('{m}', EN ? d.men : d.mpt).replace('{r}', d.r).replace('{t}', d.t);
        $('.au-fo', fL).textContent = EN ? d.oen : d.opt;
        mostra(fL);
      };
      b.addEventListener('click', abre); b.addEventListener('focus', abre);
      if (matchMedia('(hover:hover)').matches) b.addEventListener('mouseenter', abre);
    });
    auCs.forEach(function (c) {
      var abre = function () { if (c.getAttribute('aria-pressed') === 'true') return; solta(c); mostra(fC[+c.dataset.c - 1]); };
      c.addEventListener('click', abre); c.addEventListener('focus', abre);
      if (matchMedia('(hover:hover)').matches) c.addEventListener('mouseenter', abre);
    });
    auCs[0].setAttribute('aria-pressed', 'true');
  }

  /* ---------- estreia: o placar corre de 0:00 a 0:49 com a rolagem ---------- */
  var esPin = $('#es-pin'), esPalco = $('.es-palco'), esT = $('#es-t'), esL = $$('.es-leg'), esKO = false;
  if (esPin) esT.textContent = '0:00';
  function esRola() {
    if (!esPin) return;
    var r = esPin.getBoundingClientRect(), vh = window.innerHeight, p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1), T = .7;
    var txt = mmss(Math.min(49, Math.floor(p / T * 49)));
    if (esT.textContent !== txt) esT.textContent = txt;
    esPalco.classList.toggle('anda', p > .02);
    esPalco.classList.toggle('f2', p > .42);
    if (p > .16) esL[0].classList.add('on');
    if (p >= T) { if (!esKO) { esKO = true; esPalco.classList.add('ko'); treme(esPalco); } esL[1].classList.add('on'); }
    else if (esKO && p < T - .06) { esKO = false; esPalco.classList.remove('ko'); }
  }

  /* ---------- o reinado: o cinturão desenhado, com uma placa por defesa ---------- */
  var cnSvg = $('#cn-svg'), cnCint = $('#cn-cint');
  if (cnSvg) {
    var NS = 'http://www.w3.org/2000/svg', W = 1400, CY = 220;
    var PL = cnSvg.getAttribute('data-placas').split(';').map(function (p) { var a = p.split('|'); return { i: +a[0], nome: a[1], ano: a[2] }; });
    var pw = 88, ph = 140, gap = 98, cw = 304, ch = 356, POS = { 0: { x: W / 2, w: cw, h: ch } };
    for (var k = 0; k < 5; k++) {
      POS[k + 1] = { x: W / 2 - cw / 2 - 14 - pw / 2 - (4 - k) * gap, w: pw, h: ph };
      POS[k + 6] = { x: W / 2 + cw / 2 + 14 + pw / 2 + k * gap, w: pw, h: ph };
    }
    var f1 = function (n) { return Math.round(n * 10) / 10; };
    // placa lateral: retângulo com os lados levemente côncavos
    var almofada = function (x, y, w, h, r, c) {
      var x1 = x + w, y1 = y + h, xc = x + w / 2, yc = y + h / 2;
      return 'M' + f1(x + r) + ' ' + y + 'Q' + xc + ' ' + (y + c) + ' ' + f1(x1 - r) + ' ' + y + 'Q' + x1 + ' ' + y + ' ' + x1 + ' ' + f1(y + r) +
        'Q' + (x1 - c) + ' ' + yc + ' ' + x1 + ' ' + f1(y1 - r) + 'Q' + x1 + ' ' + y1 + ' ' + f1(x1 - r) + ' ' + y1 +
        'Q' + xc + ' ' + (y1 - c) + ' ' + f1(x + r) + ' ' + y1 + 'Q' + x + ' ' + y1 + ' ' + x + ' ' + f1(y1 - r) +
        'Q' + (x + c) + ' ' + yc + ' ' + x + ' ' + f1(y + r) + 'Q' + x + ' ' + y + ' ' + f1(x + r) + ' ' + y + 'Z';
    };
    // borda rendada da placa central
    var renda = function (rx, ry, amp, n) {
      var d = '';
      for (var j = 0; j <= 240; j++) {
        var t = j / 240 * Math.PI * 2, s = 1 + amp * Math.pow(Math.abs(Math.sin(n * t / 2)), .6);
        d += (j ? 'L' : 'M') + f1(W / 2 + Math.sin(t) * rx * s) + ' ' + f1(CY - Math.cos(t) * ry * s);
      }
      return d + 'Z';
    };
    var gravado = function (x, y, txt, cls, tam, extra) {
      return '<text x="' + x + '" y="' + (y + 1.6) + '" class="' + cls + '" font-size="' + tam + '" fill="#FFF4C8" fill-opacity=".55" text-anchor="middle"' + (extra || '') + '>' + txt + '</text>' +
        '<text x="' + x + '" y="' + y + '" class="' + cls + '" font-size="' + tam + '" fill="#2B1E07" text-anchor="middle"' + (extra || '') + '>' + txt + '</text>';
    };
    var defs = '<defs>' +
      '<linearGradient id="cn-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7A5818"/><stop offset=".18" stop-color="#E7C46A"/><stop offset=".3" stop-color="#FFF0B8"/><stop offset=".44" stop-color="#C99A35"/><stop offset=".62" stop-color="#8C6620"/><stop offset=".8" stop-color="#E9C870"/><stop offset="1" stop-color="#6E4F14"/></linearGradient>' +
      '<linearGradient id="cn-ouro-esc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A47A26"/><stop offset=".5" stop-color="#C9A043"/><stop offset="1" stop-color="#8A6420"/></linearGradient>' +
      '<radialGradient id="cn-meda" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#FFF1BE"/><stop offset=".35" stop-color="#E2BC5E"/><stop offset=".75" stop-color="#B08530"/><stop offset="1" stop-color="#7A5818"/></radialGradient>' +
      '<radialGradient id="cn-tacha" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF6D2"/><stop offset=".3" stop-color="#E3C063"/><stop offset=".75" stop-color="#8E6A22"/><stop offset="1" stop-color="#4E380C"/></radialGradient>' +
      '<linearGradient id="cn-couro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A332E"/><stop offset=".12" stop-color="#1E1A17"/><stop offset=".55" stop-color="#110E0C"/><stop offset=".9" stop-color="#0A0807"/><stop offset="1" stop-color="#26211D"/></linearGradient>' +
      '<linearGradient id="cn-esmalte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1F18"/><stop offset="1" stop-color="#0E0A08"/></linearGradient>' +
      '<linearGradient id="cn-luz" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="cn-topo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<pattern id="cn-poro" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#fff" fill-opacity=".07"/><circle cx="4.5" cy="4.2" r=".6" fill="#000" fill-opacity=".35"/></pattern>' +
      '<filter id="cn-grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="2" seed="11" result="n"/><feDiffuseLighting in="n" surfaceScale="2.2" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="50"/></feDiffuseLighting><feComposite in="l" in2="SourceGraphic" operator="in"/></filter>' +
      '<filter id="cn-bisel" x="-4%" y="-4%" width="108%" height="108%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b"/><feSpecularLighting in="b" surfaceScale="4.5" specularConstant=".95" specularExponent="20" lighting-color="#FFF6D8" result="s"><feDistantLight azimuth="235" elevation="36"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".8" k4="0"/></filter>' +
      '<filter id="cn-sombra" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>' +
      '<filter id="cn-som-p" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000" flood-opacity=".6"/></filter>' +
      '<clipPath id="cn-tira"><path id="cn-tira-p" d="M44 158H1356Q1392 158 1392 190V250Q1392 282 1356 282H44Q8 282 8 250V190Q8 158 44 158Z"/></clipPath>' +
      '</defs>';
    var s = defs;
    // sombra no chão
    s += '<ellipse cx="700" cy="404" rx="660" ry="20" fill="#000" fill-opacity=".7" filter="url(#cn-sombra)"/>';
    // a tira de couro
    s += '<use href="#cn-tira-p" fill="url(#cn-couro)"/>' +
      '<g clip-path="url(#cn-tira)"><rect x="0" y="150" width="1400" height="140" fill="url(#cn-poro)" opacity=".5"/>' +
      '<path d="M0 166H1400M0 274H1400" stroke="#000" stroke-opacity=".55" stroke-width="2.4" transform="translate(0 1.2)"/>' +
      '<path d="M0 166H1400M0 274H1400" stroke="#C9A043" stroke-opacity=".75" stroke-width="1.8" stroke-dasharray="7 5"/>' +
      '<path d="M0 160H1400" stroke="#fff" stroke-opacity=".16" stroke-width="1.4"/></g>';
    // ponteiras de metal e tachas
    [['M8 190Q8 158 44 158H50V282H44Q8 282 8 250Z', 0], ['M1392 190Q1392 158 1356 158H1350V282H1356Q1392 282 1392 250Z', 0]].forEach(function (p) {
      s += '<path d="' + p[0] + '" fill="url(#cn-ouro)" filter="url(#cn-bisel)"/>';
    });
    [36, 1364].forEach(function (x) { [178, 199, 220, 241, 262].forEach(function (y) { s += '<circle cx="' + x + '" cy="' + y + '" r="4.2" fill="#2B1E07" fill-opacity=".55"/><circle cx="' + x + '" cy="' + (y - .6) + '" r="3.4" fill="url(#cn-tacha)"/>'; }); });
    // placas laterais
    var ouroClip = '';
    PL.forEach(function (p) {
      var o = POS[p.i], x = o.x - o.w / 2, y = CY - o.h / 2, d = almofada(x, y, o.w, o.h, 14, 6), d2 = almofada(x + 9, y + 10, o.w - 18, o.h - 20, 9, 4);
      ouroClip += '<path d="' + d + '"/>';
      s += '<g class="pl" data-i="' + p.i + '" style="--d:' + (.08 * (p.i <= 5 ? 5 - p.i : p.i - 5) + .25).toFixed(2) + 's">' +
        '<path class="pl-anel" d="' + almofada(x - 7, y - 7, o.w + 14, o.h + 14, 18, 7) + '" fill="none" stroke="#FF5A4F" stroke-width="3.5"/>' +
        '<path d="' + d + '" fill="url(#cn-ouro)" filter="url(#cn-bisel)"/>' +
        '<path d="' + d2 + '" fill="url(#cn-ouro-esc)" stroke="#5A400C" stroke-opacity=".55" stroke-width="1.2"/>' +
        '<path d="' + almofada(x + 9, y + 11.2, o.w - 18, o.h - 20, 9, 4) + '" fill="none" stroke="#FFF4C8" stroke-opacity=".35" stroke-width="1"/>' +
        [[x + 7, y + 7], [x + o.w - 7, y + 7], [x + 7, y + o.h - 7], [x + o.w - 7, y + o.h - 7]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="2.6" fill="url(#cn-tacha)"/>'; }).join('') +
        gravado(o.x, y + 29, p.ano, 'cn-t-ano', 13, ' letter-spacing="1"') +
        gravado(o.x, CY + 20, p.i, 'cn-t-num', 62) +
        gravado(o.x, y + o.h - 19, p.nome.toUpperCase(), 'cn-t-nome', p.nome.length > 8 ? 13 : 15, ' letter-spacing=".5"') +
        '<path d="' + d + '" fill="url(#cn-topo)"/>' +
        '</g>';
    });
    // placa central
    var c0 = '<g class="pl pl0" data-i="0" style="--d:0s">' +
      '<path class="pl-anel" d="' + renda(162, 190, .045, 28) + '" fill="none" stroke="#FF5A4F" stroke-width="4"/>' +
      '<path d="' + renda(150, 176, .045, 28) + '" fill="url(#cn-ouro)" filter="url(#cn-bisel)"/>' +
      '<ellipse cx="700" cy="220" rx="134" ry="158" fill="url(#cn-esmalte)" stroke="#5A400C" stroke-width="2"/>' +
      '<ellipse cx="700" cy="221.5" rx="134" ry="158" fill="none" stroke="#FFF4C8" stroke-opacity=".25" stroke-width="1"/>';
    ouroClip += '<path d="' + renda(150, 176, .045, 28) + '"/>';
    for (var b = 0; b < 64; b++) { var t = b / 64 * Math.PI * 2; c0 += '<circle cx="' + f1(700 + Math.sin(t) * 143) + '" cy="' + f1(220 - Math.cos(t) * 168) + '" r="2.8" fill="url(#cn-tacha)"/>'; }
    // texto em arco no esmalte
    c0 += '<path id="cn-arco1" d="M598 220A102 124 0 0 1 802 220" fill="none"/><path id="cn-arco2" d="M584 222A116 138 0 0 0 816 222" fill="none"/>' +
      '<text class="cn-t-arco" font-size="15" letter-spacing="3.2" fill="#E9C870" text-anchor="middle"><textPath href="#cn-arco1" startOffset="50%">' + cnSvg.getAttribute('data-s1').toUpperCase() + '</textPath></text>' +
      '<text class="cn-t-arco2" font-size="14" letter-spacing="3" fill="#E9C870" text-anchor="middle"><textPath href="#cn-arco2" startOffset="50%">2006 ➜ 2013</textPath></text>';
    // medalhão com guilhochê
    c0 += '<ellipse cx="700" cy="220" rx="96" ry="114" fill="url(#cn-meda)" filter="url(#cn-bisel)"/>';
    for (var r = 8; r < 96; r += 5) c0 += '<ellipse cx="700" cy="220" rx="' + r + '" ry="' + f1(r * 114 / 96) + '" fill="none" stroke="#5A400C" stroke-opacity=".13" stroke-width=".8"/>';
    for (var a = 0; a < 72; a++) { var ang = a / 72 * Math.PI * 2; c0 += '<line x1="700" y1="220" x2="' + f1(700 + Math.sin(ang) * 94) + '" y2="' + f1(220 - Math.cos(ang) * 112) + '" stroke="#FFF4C8" stroke-opacity=".08" stroke-width="1"/>'; }
    // ramos de louro: saem de baixo e sobem pelas laterais do medalhão
    [-1, 1].forEach(function (lado) {
      var ax = 82, ay = 98, haste = '';
      for (var f = 0; f <= 20; f++) { var tt = (162 - f * 4.6) * Math.PI / 180; haste += (f ? 'L' : 'M') + f1(700 + lado * Math.sin(tt) * ax) + ' ' + f1(220 - Math.cos(tt) * ay); }
      c0 += '<path d="' + haste + '" fill="none" stroke="#6E4F14" stroke-width="1.6" stroke-linecap="round"/>';
      for (var f2 = 0; f2 < 9; f2++) {
        var t2 = (158 - f2 * 10.5) * Math.PI / 180, px = 700 + lado * Math.sin(t2) * ax, py = 220 - Math.cos(t2) * ay;
        var tg = Math.atan2(Math.sin(t2) * ay, lado * Math.cos(t2) * ax) * 180 / Math.PI;
        [-1, 1].forEach(function (ld) {
          var giro = tg + ld * 38 * lado, rad = giro * Math.PI / 180, cx2 = px + Math.cos(rad) * 7, cy2 = py + Math.sin(rad) * 7;
          c0 += '<ellipse cx="' + f1(cx2) + '" cy="' + f1(cy2) + '" rx="8.5" ry="3.3" transform="rotate(' + f1(giro) + ' ' + f1(cx2) + ' ' + f1(cy2) + ')" fill="#9C7226" stroke="#4E380C" stroke-opacity=".6" stroke-width=".8"/>' +
            '<ellipse cx="' + f1(cx2) + '" cy="' + f1(cy2 - .8) + '" rx="6" ry="1.2" transform="rotate(' + f1(giro) + ' ' + f1(cx2) + ' ' + f1(cy2) + ')" fill="#FFF0B8" fill-opacity=".35"/>';
        });
      }
    });
    // estrela, número e "dias"
    var est = ''; for (var e = 0; e < 10; e++) { var ra = e % 2 ? 6 : 14, ae = e / 10 * Math.PI * 2; est += (e ? 'L' : 'M') + f1(700 + Math.sin(ae) * ra) + ' ' + f1(152 - Math.cos(ae) * ra); }
    c0 += '<path d="' + est + 'Z" fill="#3B2A0A" fill-opacity=".8"/>' +
      gravado(700, 240, cnSvg.getAttribute('data-n'), 'cn-t-grande', 66, ' letter-spacing="-1"') +
      gravado(700, 276, cnSvg.getAttribute('data-s2').toUpperCase(), 'cn-t-dias', 22, ' letter-spacing="6"') +
      '<path d="' + renda(150, 176, .045, 28) + '" fill="url(#cn-topo)"/>' +
      '</g>';
    s += c0;
    // reflexo que passa pelo ouro quando o cinturão aparece
    s += '<clipPath id="cn-clip-ouro">' + ouroClip + '</clipPath><g class="cn-brilho" clip-path="url(#cn-clip-ouro)" opacity=".55"><rect x="-200" y="0" width="160" height="440" fill="url(#cn-luz)" transform="skewX(-18)"/></g>';
    cnSvg.innerHTML = s;

    // botões transparentes sobre cada placa (acessíveis por teclado e leitor de tela)
    var botoes = $$('.cn-b'), cnCards = $$('.cn-card'), cnConta = $('#cn-conta'), cnVp = $('#cn-vp'), setasCn = $$('.cn-seta'), atualCn = 0;
    botoes.forEach(function (bt) {
      var o = POS[+bt.dataset.i];
      bt.style.left = ((o.x - o.w / 2) / W * 100) + '%'; bt.style.top = ((CY - o.h / 2) / 440 * 100) + '%';
      bt.style.width = (o.w / W * 100) + '%'; bt.style.height = (o.h / 440 * 100) + '%';
      var g = $('.pl[data-i="' + bt.dataset.i + '"]', cnSvg);
      ['mouseenter', 'focus'].forEach(function (ev) { bt.addEventListener(ev, function () { g.classList.add('hov'); }); });
      ['mouseleave', 'blur'].forEach(function (ev) { bt.addEventListener(ev, function () { g.classList.remove('hov'); }); });
      bt.addEventListener('click', function () { escolheCn(+bt.dataset.i, true); });
    });
    var centraCn = function (i, suave) {
      if (desktop()) return;
      var o = POS[i], x = o.x / W * cnCint.offsetWidth + cnCint.offsetLeft;
      cnVp.scrollTo({ left: x - cnVp.clientWidth / 2, behavior: suave && !calmo ? 'smooth' : 'auto' });
    };
    var viraCartao = function (card, i) {
      var m = $('.cn-media', card), bt = $('.cn-b[data-i="' + i + '"]');
      if (bt && !bt.getBoundingClientRect().width) bt = $('.pl[data-i="' + i + '"]', cnSvg);
      if (!m || !bt) return;
      var a = bt.getBoundingClientRect(), b = m.getBoundingClientRect();
      if (!b.width || !a.width) return;
      m.style.transition = 'none'; m.style.transformOrigin = '0 0';
      m.style.transform = 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + (a.width / b.width).toFixed(4) + ',' + (a.height / b.height).toFixed(4) + ') rotateY(70deg)';
      void m.offsetWidth;
      m.style.transition = 'transform .8s cubic-bezier(.16,1,.3,1)'; m.style.transform = '';
    };
    var escolheCn = function (i, rola) {
      atualCn = i;
      botoes.forEach(function (bt) { bt.setAttribute('aria-pressed', +bt.dataset.i === i ? 'true' : 'false'); });
      $$('.cn-n').forEach(function (bt) { bt.setAttribute('aria-pressed', +bt.dataset.i === i ? 'true' : 'false'); });
      $$('.pl', cnSvg).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === i); });
      cnCards.forEach(function (c) {
        var on = +c.dataset.i === i; c.hidden = !on;
        if (on) { cnConta.textContent = c.dataset.k; if (rola) { c.classList.remove('entra'); void c.offsetWidth; c.classList.add('entra'); viraCartao(c, i); } }
      });
      setasCn[0].disabled = i === 0; setasCn[1].disabled = i === 10;
      if (rola) centraCn(i, true);
    };
    setasCn.forEach(function (bt) { bt.addEventListener('click', function () { escolheCn(clamp(atualCn + +bt.dataset.d, 0, 10), true); }); });
    var numsCn = $$('.cn-n');
    numsCn.forEach(function (bt) { bt.addEventListener('click', function () { escolheCn(+bt.dataset.i, true); }); });
    escolheCn(0, false);
    $('#reinado').addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if (!e.target.closest('.cn-palco')) return;
      e.preventDefault();
      var n = clamp(atualCn + (e.key === 'ArrowRight' ? 1 : -1), 0, 10);
      escolheCn(n, true); var bn = $('.cn-b[data-i="' + n + '"]'); if (bn) bn.focus({ preventScroll: true });
    });
    livre(function () { centraCn(0, false); });
  }

  /* ---------- Sonnen: o relógio desce até 1:50 e o ouro toma a tela ---------- */
  var soPin = $('#so-pin'), soRel = $('#so-rel'), soR5 = $('#so-r5'), soFalta = $('#so-falta'), soOuro = $('#so-ouro'), soDica = $('.so-dica');
  var soBar = $$('.so-rounds li:not(.so-r5) .so-barra i'), so5 = $('.so-r5 .so-barra i'), soUlt = '';
  function soRola() {
    if (!soPin) return;
    var r = soPin.getBoundingClientRect(), vh = window.innerHeight;
    var p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
    var R = .26, A = .52, H = .64, G = .84;
    soBar.forEach(function (b, k) { b.style.setProperty('--f', clamp((p - k * R / 4) / (R / 4), 0, 1).toFixed(3)); });
    var rest = p < R ? 300 : (p < A ? 300 - 190 * ((p - R) / (A - R)) : 110);
    var txt = mmss(rest);
    if (txt !== soUlt) { soUlt = txt; var pt = txt.split(':'); soRel.innerHTML = pt[0] + '<i class="dp">:</i>' + pt[1]; soR5.textContent = txt; }
    soRel.classList.toggle('corre', p >= R && p < A);
    soRel.classList.toggle('para', p >= A && p < G);
    soFalta.classList.toggle('on', p >= A && p < H + .06);
    var g = clamp((p - H) / (G - H), 0, 1);
    so5.style.setProperty('--f', g.toFixed(3));
    soOuro.style.setProperty('--r', (g * 2.4 * Math.max(window.innerWidth, vh)).toFixed(0) + 'px');
    soOuro.style.setProperty('--o', clamp((p - (H + .1)) / .12, 0, 1).toFixed(3));
    soOuro.style.visibility = g > 0 ? 'visible' : 'hidden';
    soDica.style.visibility = p > .05 ? 'hidden' : 'visible';
  }

  /* ---------- mãos baixas: cada cronômetro corre até o nocaute ---------- */
  var mbT = $$('.mb-t em'), mbTrip = $('.mb-trip');
  if (mbT.length && io) {
    mbT.forEach(function (e) { e.textContent = '0:00'; });
    var iom = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; iom.disconnect();
      mbT.forEach(function (e, k) {
        var alvo = seg(e.dataset.t);
        setTimeout(function () { conta(1300, function (q) { e.textContent = mmss(Math.round(q * alvo)); }, function () { bate(e.parentNode); treme(e.closest('.mb-q')); }); }, 500 + k * 380);
      });
    }, { threshold: .45 });
    livre(function () { iom.observe(mbTrip); });
  }

  /* ---------- queda: o relógio chega a 1:18 e a placa racha; os 399 dias passam ---------- */
  var qdP = $('#qd-placa'), qdT = $('#qd-t');
  if (qdP && io) {
    qdT.textContent = '0:00';
    var ioq = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; ioq.disconnect();
      conta(1500, function (q) { qdT.textContent = mmss(Math.round(q * 78)); }, function () { qdP.classList.add('rachou'); });
    }, { threshold: .6 });
    livre(function () { ioq.observe(qdP); });
  } else if (qdP) qdP.classList.add('rachou');
  var q399 = $('#qd-399'), qData = $('#qd-data');
  if (q399 && io) {
    var D0 = Date.UTC(2013, 11, 28);
    q399.textContent = '0'; qData.textContent = fmtD(new Date(D0));
    var io3 = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; io3.disconnect();
      conta(1900, function (q) { var n = Math.round(q * 399); q399.textContent = n; qData.textContent = fmtD(new Date(D0 + n * 864e5)); }, function () { bate(q399); });
    }, { threshold: .6 });
    livre(function () { io3.observe(q399); });
  }

  /* ---------- boxe: o relógio da idade, mês a mês, com uma parada por luta ---------- */
  var bxPin = $('#bx-pin'), bxF = $$('.bx-ficha'), bxA = $('#bx-a'), bxM = $('#bx-m'), bxML = $('#bx-ml'), bxP = $('#bx-p'), bxPalco = $('#bx-palco');
  var BM = bxF.map(function (f) { return +f.dataset.m; }), PTS = [], HS = [], atualF = -1, ultM = -1;
  if (bxPin) {
    var HOLD = .13, FIMM = .03, trav = 1 - HOLD * BM.length - FIMM, gaps = 0, pp = 0;
    for (var g2 = 1; g2 < BM.length; g2++) gaps += BM[g2] - BM[g2 - 1];
    for (var k2 = 0; k2 < BM.length; k2++) {
      var vg = k2 ? (BM[k2] - BM[k2 - 1]) / gaps * trav : 0;
      HS.push(k2 ? pp + vg / 2 : 0); pp += vg;
      PTS.push([pp, BM[k2]]); pp += HOLD; PTS.push([pp, BM[k2]]);
    }
  }
  var idadeEm = function (p) {
    for (var i = 1; i < PTS.length; i++) if (p <= PTS[i][0]) { var a = PTS[i - 1], b = PTS[i]; return a[1] + (b[1] - a[1]) * ((p - a[0]) / Math.max(1e-6, b[0] - a[0])); }
    return PTS[PTS.length - 1][1];
  };
  function bxRola() {
    if (!bxPin || bxPin.classList.contains('lista')) return;
    var r = bxPin.getBoundingClientRect(), vh = window.innerHeight, p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
    var m = Math.round(idadeEm(p));
    if (m !== ultM) {
      ultM = m; var mm = m % 12;
      bxA.textContent = Math.floor(m / 12); bxM.textContent = mm;
      bxML.textContent = mm === 1 ? bxML.dataset.um : bxML.dataset.v;
      bxP.style.setProperty('--x', ((m - 552) / 60 * 100).toFixed(2) + '%');
    }
    var k = 0; for (var i = 0; i < HS.length; i++) if (p >= HS[i]) k = i;
    if (k !== atualF) {
      var ant = atualF; atualF = k;
      bxF.forEach(function (f, i) { f.classList.toggle('on', i === k); });
      if (ant >= 0 && k > ant) {
        bate(bxA); bate(bxM); treme(bxPalco);
        if (k === bxF.length - 1) { bxPalco.classList.remove('forte'); void bxPalco.offsetWidth; bxPalco.classList.add('forte'); }
      }
    }
  }
  if (bxPin) bxRola();

  /* ---------- hoje: botão de pausa da faixa de notícias ---------- */
  /* boxe: cartões entram um por vez, a idade sobe de 45 até a da luta, clique vira o cartão */
  var bxC = $('#bx-cards');
  if (bxC) {
    var bks = $$('.bk', bxC);
    var abreBx = function () {
      bxC.classList.add('on');
      bks.forEach(function (k, i) {
        var n = $('.bk-idade b', k), alvo = +n.dataset.alvo, v = 45;
        n.textContent = '45';
        setTimeout(function () {
          var giro = setInterval(function () { v++; n.textContent = v; if (v >= alvo) { clearInterval(giro); bate(k); } }, 520 / (alvo - 45));
        }, 300 + i * 160);
      });
    };
    if (!io) bxC.classList.add('on');
    else { var iob = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { iob.disconnect(); abreBx(); } }, { threshold: .3 }); iob.observe(bxC); }
    $$('.bk-vira', bxC).forEach(function (b) {
      b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); });
    });
  }

  /* títulos: os riscos se desenham um por vez; cada risco mostra o nome da defesa */
  var ttF = $('#tt-fila');
  if (ttF) {
    $$('.tt-c', ttF).forEach(function (col) {
      var ag = $('.tt-agora', col), rs = $$('.tt-r', col);
      if (!ag) return;
      var mostra = function (r) { rs.forEach(function (x) { x.classList.toggle('ativo', x === r); }); ag.textContent = r.dataset.n; };
      rs.forEach(function (r) {
        r.addEventListener('mouseenter', function () { mostra(r); });
        r.addEventListener('click', function () { mostra(r); });
      });
      col._anima = function () {
        rs.forEach(function (r, k) { setTimeout(function () { mostra(r); if (k === rs.length - 1) bate(ag); }, 300 + (+r.style.getPropertyValue('--k')) * 220 + 120); });
      };
      ag.textContent = rs[rs.length - 1].dataset.n;
    });
    var abreTt = function () { ttF.classList.add('on'); $$('.tt-c', ttF).forEach(function (c) { if (c._anima) c._anima(); }); };
    if (!io) ttF.classList.add('on');
    else { var iot = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { iot.disconnect(); abreTt(); } }, { threshold: .3 }); iot.observe(ttF); }
  }

  /* hoje: as duas portas se abrem a partir da foto */
  var hjP = $('#hj2-portas');
  if (hjP) {
    if (!io) hjP.classList.add('on');
    else { var ioh = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { ioh.disconnect(); hjP.classList.add('on'); } }, { threshold: .3 }); ioh.observe(hjP); }
  }
  var crawl = $('#crawl'), crP = $('#crawl-pausa');
  if (crawl && crP) crP.addEventListener('click', function () { var p = crawl.classList.toggle('pausa'); crP.setAttribute('aria-pressed', p ? 'true' : 'false'); });

  /* ---------- rodapé: AN DER SON SIL VA, uma pancada por sílaba ---------- */
  var rdG = $('#rd-grande');
  if (rdG) {
    var silabas = $$('i', rdG);
    if (!io) silabas.forEach(function (x) { x.classList.add('on'); });
    else {
      var iog = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; iog.disconnect();
        silabas.forEach(function (x, k) {
          setTimeout(function () {
            x.classList.add('on');
            setTimeout(function () { rdG.classList.remove('treme'); void rdG.offsetWidth; rdG.classList.add('treme'); }, 200);
          }, 160 + k * 300);
        });
      }, { threshold: .6 });
      livre(function () { iog.observe(rdG); });
    }
  }

  /* ---------- topo: progresso e contador de dias ---------- */
  var prog = $('#prog'), ctN = $('#ct-n'), ct = $('.ct'), secRn = $('#reinado'), secQd = $('#queda'), ultDia = -1;
  function topo() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.transform = 'scaleX(' + clamp(window.scrollY / Math.max(1, h), 0, 1).toFixed(4) + ')';
    if (!secRn || !secQd) return;
    var vh = window.innerHeight, a = secRn.getBoundingClientRect().top - vh * .5, b = secQd.getBoundingClientRect().top - vh * .35;
    var dia = a > 0 ? 0 : (b <= 0 ? 2457 : Math.max(0, Math.round(2457 * (-a) / Math.max(1, b - a))));
    if (dia !== ultDia) { ultDia = dia; ctN.textContent = fmt(dia); ct.classList.toggle('trava', dia === 2457); }
    ct.classList.toggle('ativo', a <= 0);
    var qr = secQd.getBoundingClientRect();
    document.body.classList.toggle('cinza', qr.top < vh * .5 && qr.bottom > vh * .5);
  }

  var raf = 0;
  function rola() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; topo(); heroRola(); esRola(); soRola(); bxRola(); }); }
  livre(function () {
    soRola(); topo(); esRola(); bxRola();
    addEventListener('scroll', rola, { passive: true });
    addEventListener('resize', rola);
  });
})();
