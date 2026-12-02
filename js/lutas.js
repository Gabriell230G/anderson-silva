/* Todas as lutas, Anderson Silva */
(function () {
  'use strict';
  var TX = window.TXT || {}, L = function (k, d) { return TX[k] !== undefined ? TX[k] : d; };
  var EN = TX.lang === 'en';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var D = (window.LUTAS || []).slice();
  var MES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function data(l) {
    if (l.dpt) return EN ? l.den : l.dpt;
    var p = l.iso.split('-');
    return EN ? MES[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0] : p[2] + '/' + p[1] + '/' + p[0];
  }
  function tempo(iso) { var p = iso.split('-'); return Date.UTC(+p[0], (+p[1] || 6) - 1, +p[2] || 1); }
  var RES = { v: L('v', 'V'), d: L('d', 'D'), nc: L('nc', 'SR'), emp: L('emp', 'Empate'), sv: L('sv', 'Sem vencedor') };
  var RESL = { v: EN ? 'Win' : 'Vitória', d: EN ? 'Loss' : 'Derrota', nc: EN ? 'No contest' : 'Sem resultado', emp: EN ? 'Draw' : 'Empate', sv: EN ? 'No winner' : 'Sem vencedor' };
  var FASE = { pre: [L('fPre', 'Antes'), L('fPreL', 'Antes do UFC')], reino: [L('fReino', 'Reinado'), L('fReinoL', 'O reinado')], final: [L('fFinal', 'Final'), L('fFinalL', 'Fase final')], boxe: [L('fBoxe', 'Boxe'), L('fBoxeL', 'Boxe')] };
  D.sort(function (a, b) { return tempo(b.iso) - tempo(a.iso) || (String(b.n) > String(a.n) ? 1 : -1); });

  /* resumo */
  var mma = D.filter(function (l) { return l.fase !== 'boxe'; }), ufc = D.filter(function (l) { return l.fase === 'reino' || l.fase === 'final'; });
  var bx = D.filter(function (l) { return l.fase === 'boxe' && !l.exi; });
  var c = function (a, r) { return a.filter(function (l) { return l.res === r; }).length; };
  var resumo = [['MMA', c(mma, 'v') + '-' + c(mma, 'd') + '-' + c(mma, 'nc')], ['UFC', c(ufc, 'v') + '-' + c(ufc, 'd') + '-' + c(ufc, 'nc')], [EN ? 'Boxing' : 'Boxe', c(bx, 'v') + '-' + c(bx, 'd')]]
    .map(function (x) { return x[1]; });
  // confere o resumo escrito no HTML com a soma dos dados
  $$('#lt-resumo b').forEach(function (b, i) { if (b.textContent !== resumo[i]) { b.textContent = resumo[i]; if (window.console) console.warn('resumo diferente dos dados', i); } });

  /* gráfico: cada luta é um ponto */
  var g = $('#lt-graf'), T0 = Date.UTC(1997, 0, 1), T1 = Date.UTC(2026, 11, 31);
  var x = function (iso) { return ((tempo(iso) - T0) / (T1 - T0) * 100).toFixed(3) + '%'; };
  var h = '<div class="lg-faixa golpe" style="left:' + x('2006-10-14') + ';width:calc(' + x('2013-07-06') + ' - ' + x('2006-10-14') + ')"></div>';
  [['pre', '1997-06-25', '2006-04-22'], ['reino', '2006-06-28', '2012-10-13'], ['final', '2013-07-06', '2020-10-31'], ['boxe', '2021-06-19', '2025-12-19']].forEach(function (f) {
    h += '<span class="lg-fase" data-curto="' + FASE[f[0]][0] + '" data-longo="' + FASE[f[0]][1] + '" style="left:' + x(f[1]) + ';width:calc(' + x(f[2]) + ' - ' + x(f[1]) + ')">' + FASE[f[0]][1] + '</span>';
  });
  h += '<div class="lg-linha lg-l1"></div><div class="lg-linha lg-l2"></div>';
  var mesmos = {};
  D.slice().reverse().forEach(function (l) {
    var k = (l.fase === 'boxe' ? 'b' : 'm') + l.iso.slice(0, 7), o = mesmos[k] = (mesmos[k] || 0) + 1;
    h += '<i class="lg-p lg-' + l.res + (l.fase === 'boxe' ? ' lg-bx' : '') + (l.exi ? ' lg-exi' : '') + '" style="left:' + x(l.iso) + ';--o:' + (o - 1) + '" title="' + data(l) + ', ' + l.adv + ', ' + RESL[l.res] + '"></i>';
  });
  [['2006-06-28', L('mk1', 'estreia, 0:49'), 'm'], ['2010-08-07', L('mk2', '3:10 do R5'), 'm'], ['2013-07-06', L('mk4', 'perde o cinturão'), 'm2'], ['2025-12-19', L('mk3', 'Woodley, aos 50'), 'b']].forEach(function (m) {
    h += '<span class="lg-mk lg-mk-' + m[2] + '" style="left:' + x(m[0]) + '">' + m[1] + '</span>';
  });
  for (var a = 1997; a <= 2026; a++) h += '<span class="lg-ano' + (a % 4 === 1 ? ' lg-ano-r' : '') + '" style="left:' + x(a + '-01-01') + '">' + (a % 4 === 1 ? a : '') + '</span>';
  g.innerHTML = '<div class="lg-area">' + h + '</div><p class="lg-leg"><span><i class="lg-p lg-v"></i>' + RESL.v + '</span><span><i class="lg-p lg-d"></i>' + RESL.d + '</span><span><i class="lg-p lg-nc"></i>' + RESL.nc + '</span><span><i class="lg-p lg-exi lg-emp"></i>' + (EN ? 'Exhibition' : 'Exibição') + '</span></p>';
  g.setAttribute('role', 'img'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', L('grafAria', 'Gráfico da carreira com {n} lutas').replace('{n}', D.length));
  function cabe() {
    $$('.lg-fase', g).forEach(function (s) { s.textContent = s.dataset.longo; if (s.scrollWidth > s.clientWidth + 1) s.textContent = s.dataset.curto; s.style.visibility = s.scrollWidth > s.clientWidth + 1 ? 'hidden' : ''; });
  }
  cabe(); addEventListener('resize', cabe); if (document.fonts) document.fonts.ready.then(cabe);

  /* filtros: fase, resultado e método em palavras; ano num select sem caixa */
  var fase = 'todas', fRes = '', fMet = '', anoSel = $('#f-ano');
  var anos = []; D.forEach(function (l) { var a = l.iso.slice(0, 4); if (anos.indexOf(a) < 0) anos.push(a); });
  anos.forEach(function (a) { var o = document.createElement('option'); o.value = a; o.textContent = a; anoSel.appendChild(o); });
  var PASSO = 25, mostra = PASSO;
  function metodo(l) { return l.k === 'ko' || l.k === 'fin' || l.k === 'dec' ? l.k : 'outro'; }
  function filtra() {
    var a = anoSel.value;
    return D.filter(function (l) {
      if (fase !== 'todas' && l.fase !== fase) return false;
      if (fRes && (fRes === 'x2' ? (l.res === 'v' || l.res === 'd') : l.res !== fRes)) return false;
      if (fMet && metodo(l) !== fMet) return false;
      if (a && l.iso.slice(0, 4) !== a) return false;
      return true;
    });
  }
  var PL = { v: L('sV', ['vitória', 'vitórias']), d: L('sD', ['derrota', 'derrotas']), o: L('sO', ['outro resultado', 'outros resultados']), n: L('sN', ['luta', 'lutas']) };
  var conta = function (n, k) { return '<b>' + n + '</b> ' + PL[k][n === 1 ? 0 : 1]; };
  var RW = { v: EN ? 'Win' : 'Vitória', d: EN ? 'Loss' : 'Derrota' };
  var tb = $('#lt-tabela tbody'), th = $$('#lt-tabela thead th').map(function (t) { return t.textContent; });
  function desenha() {
    var lista = filtra(), parte = lista.slice(0, mostra);
    var anoAnt = null;
    tb.innerHTML = parte.map(function (l) {
      var ano = (l.iso || '').slice(0, 4), novoAno = ano !== anoAnt; anoAnt = ano;
      var met = EN ? l.men : l.mpt, ev = EN && l.even ? l.even : l.ev, obs = EN ? l.oen : l.opt;
      var tag = l.exi ? L('exi', 'exibição') : (l.fase === 'boxe' ? L('boxeTag', 'boxe') : '');
      var grupo = l.res === 'v' ? 'v' : (l.res === 'd' ? 'd' : 'o');
      var rt = (l.r ? 'R' + l.r : '') + (l.t ? (l.r ? ', ' : '') + l.t : '');
      return '<tr class="lt-' + l.res + ' lt-g-' + grupo + (l.tit ? ' lt-tit' : '') + (novoAno ? ' lt-ano' : '') + '">' +
        '<td class="lt-c-data">' + data(l) + '</td>' +
        '<td class="lt-c-ev">' + ev + (tag ? ' <small class="lt-tag">' + tag + '</small>' : '') + '</td>' +
        '<td class="lt-c-adv"><b>' + l.adv + '</b></td>' +
        '<td class="lt-c-res"><span class="lt-rw">' + (RW[l.res] || RESL[l.res]) + '</span></td>' +
        '<td class="lt-c-met">' + met + (rt ? '<span class="lt-rt-m">, ' + rt + '</span>' : '') + '</td>' +
        '<td class="lt-obs">' + (obs || '') + '</td></tr>';
    }).join('') || '<tr><td colspan="6">' + L('semLutas', 'Nenhuma luta com esses filtros.') + '</td></tr>';
    var v = c(lista, 'v'), d = c(lista, 'd');
    $('#lt-mostra').innerHTML = L('resumoF', '{v}, {d} e {o} em {n}').replace('{v}', conta(v, 'v')).replace('{d}', conta(d, 'd')).replace('{o}', conta(lista.length - v - d, 'o')).replace('{n}', conta(lista.length, 'n'));
    var vm = $('#ver-mais'), resto = lista.length - parte.length;
    vm.hidden = resto <= 0; vm.textContent = L('verMais', 'Ver mais {n}').replace('{n}', Math.min(PASSO, resto));
  }
  var grupoBt = function (sel, fn) {
    $$(sel + ' button').forEach(function (b) {
      b.addEventListener('click', function () {
        $$(sel + ' button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        fn(b); mostra = PASSO; desenha();
      });
    });
  };
  grupoBt('#f-fase', function (b) { fase = b.dataset.f; });
  grupoBt('#f-res', function (b) { fRes = b.dataset.v; });
  grupoBt('#f-met', function (b) { fMet = b.dataset.v; });
  anoSel.addEventListener('change', function () { mostra = PASSO; desenha(); });
  $('#ver-mais').addEventListener('click', function () { mostra += PASSO; desenha(); });
  desenha();

  /* fio de minutos */
  $$('.tq').forEach(function (t) { t.classList.add('on'); });
  document.addEventListener('click', function (e) { $$('details.idioma[open]').forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); }); });
})();
