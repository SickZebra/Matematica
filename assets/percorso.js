/* Percorso verso un appello: il prossimo esame nella Home, le tappe nella pagina della materia,
   la striscia e il pulsante "completato" nelle pagine del percorso.
   Tappe e date stanno in index.html (STUDIO.percorsi). Le tappe completate restano
   sul dispositivo: chiave "studio:tappa:materia/pagina". */
(function () {
  'use strict';
  var cfg = window.$docsify, S = window.STUDIO, T = window.Tema;
  function $(s, el) { return (el || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function make(cls, html) { var e = document.createElement('div'); e.className = cls + ' rif-skip'; e.innerHTML = html; return e; }
  function chiave(m, p) { return 'studio:tappa:' + m + '/' + p; }
  function fatta(m, p) { try { return localStorage.getItem(chiave(m, p)) === '1'; } catch (e) { return false; } }
  function segna(m, p, v) { try { localStorage.setItem(chiave(m, p), v ? '1' : '0'); } catch (e) {} }

  function giorno(s) { var a = s.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
  function oggi() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function mancano(s) { return Math.round((giorno(s) - oggi()) / 86400000); }
  function data(s, o) { return giorno(s).toLocaleDateString('it-IT', o); }
  function quando(t) {
    if (t.dal === t.al) return data(t.dal, { day: 'numeric', month: 'long' });
    return t.dal.slice(0, 7) === t.al.slice(0, 7) ? giorno(t.dal).getDate() + '–' + data(t.al, { day: 'numeric', month: 'long' })
      : data(t.dal, { day: 'numeric', month: 'short' }) + ' – ' + data(t.al, { day: 'numeric', month: 'short' });
  }
  // Da dove ripartire: la prima tappa non completata.
  function prossima(m) { return S.percorsi[m].tappe.filter(function (t) { return !fatta(m, t.p); })[0]; }
  function conta(m) { return S.percorsi[m].tappe.filter(function (t) { return fatta(m, t.p); }).length; }
  function stato(t) {
    return mancano(t.dal) > 0 ? 'Dal ' + data(t.dal, { day: 'numeric', month: 'long' }) : mancano(t.al) < 0 ? 'Da recuperare' : 'In programma oggi';
  }

  /* Home */
  function home() {
    var r = $('#resume');
    var e = S.esami.filter(function (x) { return x.data && mancano(x.data) >= 0; }).sort(function (a, b) { return a.data < b.data ? -1 : 1; })[0];
    if (!r || !e) return;
    var n = mancano(e.data), pc = S.percorsi[e.slug], t = pc && prossima(e.slug);
    var box = make('pe-esame', '<div class="pe-conto">' + (n ? '<b>' + n + '</b><span>' + (n === 1 ? 'giorno' : 'giorni') + '</span>' : '<b class="pe-oggi">Oggi</b>') + '</div>' +
      '<div class="pe-chi"><small>Prossimo esame</small><a href="#/' + e.slug + '/">' + esc(e.nome) + '</a><small>' + data(e.data, { weekday: 'long', day: 'numeric', month: 'long' }) + '</small></div>' +
      (pc ? '<div class="pe-tacche" role="img" aria-label="' + conta(e.slug) + ' tappe completate su ' + pc.tappe.length + '">' + pc.tappe.map(function (x) {
        return '<i class="' + (fatta(e.slug, x.p) ? 'si' : x === t ? 'qui' : '') + '"></i>';
      }).join('') + '</div>' + (t ? '<a class="pe-vai" href="#/' + e.slug + '/' + t.p + '"><span><small>' + stato(t) + '</small><b>' + esc(t.titolo) + '</b></span>' + T.icona('avanti') + '</a>'
        : '<a class="pe-vai" href="#/' + e.slug + '/formulario"><span><small>Percorso completato</small><b>Ripassa il formulario</b></span>' + T.icona('avanti') + '</a>') : ''));
    box.setAttribute('data-materia', e.slug);
    r.parentNode.insertBefore(box, r);
  }

  /* Pagina della materia: elenco delle tappe sotto i pulsanti del materiale */
  function programma(m) {
    var pc = S.percorsi[m], dopo = $('.st-mat'), qui = prossima(m);
    if (!dopo) return;
    var box = make('pe-percorso', '<div class="pe-testa"><b>' + esc(pc.nome) + '</b><small>' + conta(m) + ' di ' + pc.tappe.length + ' tappe</small></div>' +
      '<a class="pe-intro" href="#/' + m + '/' + pc.guida.p + '">' + T.icona('obiettivo') + '<span>' + esc(pc.guida.titolo) + '</span></a><ol>' + pc.tappe.map(function (t, i) {
        var f = fatta(m, t.p);
        return '<li class="' + (f ? 'si' : t === qui ? 'qui' : '') + '"><a href="#/' + m + '/' + t.p + '"><i>' + (f ? T.icona('fatto') : i + 1) + '</i><span><b>' + esc(t.titolo) + '</b><small>' + quando(t) + (f ? ' · completata' : t === qui ? ' · ' + (mancano(t.dal) > 0 ? 'la prossima' : stato(t).toLowerCase()) : '') + '</small></span></a></li>';
      }).join('') + '</ol>');
    dopo.after(box);
  }

  /* Pagine del percorso: striscia in alto e pulsante in fondo */
  function tappa(m, p) {
    var pc = S.percorsi[m], sec = $('.markdown-section'), i = -1;
    pc.tappe.forEach(function (t, k) { if (t.p === p) i = k; });
    if (i < 0 && p !== pc.guida.p) return;
    var nav = document.createElement('nav');
    nav.className = 'pe-striscia rif-skip';
    nav.setAttribute('aria-label', pc.nome);
    function disegna() {
      nav.innerHTML = '<a href="#/' + m + '/' + pc.guida.p + '"' + (i < 0 ? ' aria-current="page"' : '') + ' aria-label="' + esc(pc.guida.titolo) + '">' + T.icona('obiettivo') + '</a>' + pc.tappe.map(function (t, k) {
        var f = fatta(m, t.p);
        return '<a href="#/' + m + '/' + t.p + '"' + (k === i ? ' aria-current="page"' : '') + (f ? ' class="si"' : '') + ' aria-label="' + (k + 1) + '. ' + esc(t.titolo) + (f ? ', completata' : '') + '">' + (f && k !== i ? T.icona('fatto') : k + 1) + '</a>';
      }).join('');
    }
    disegna();
    var h1 = $('h1', sec);
    if (h1) h1.after(nav); else sec.insertBefore(nav, sec.firstChild);
    if (i < 0) return;
    var t = pc.tappe[i], poi = pc.tappe[i + 1];
    var fine = make('pe-fine', '');
    function pulsanti() {
      var f = fatta(m, p);
      fine.innerHTML = '<button type="button" class="st-big' + (f ? ' chiaro' : '') + '" aria-pressed="' + f + '">' + T.icona('fatto') + (f ? 'Tappa completata' : 'Segna la tappa come completata') + '</button>' +
        (f && poi ? '<a class="pe-vai" href="#/' + m + '/' + poi.p + '"><span><small>Tappa ' + (i + 2) + ' · ' + quando(poi) + '</small><b>' + esc(poi.titolo) + '</b></span>' + T.icona('avanti') + '</a>' : '');
    }
    pulsanti();
    fine.addEventListener('click', function (e) {
      if (!e.target.closest('button')) return;
      segna(m, p, !fatta(m, p));
      pulsanti();
      disegna();
      $('button', fine).focus({ preventScroll: true });
    });
    var pag = $('.docsify-pagination-container', sec);
    if (pag) sec.insertBefore(fine, pag); else sec.appendChild(fine);
  }

  cfg.plugins = (cfg.plugins || []).concat([function (hook, vm) {
    hook.doneEach(function () {
      if (!S.percorsi) return;
      var x = vm.route.path.replace(/^\//, '').replace(/\.md$/, '').replace(/README$/, '').split('/');
      if ($('#dashboard')) home();
      else if (S.percorsi[x[0]]) { if (x[1]) tappa(x[0], x[1]); else programma(x[0]); }
    });
  }]);
})();
