/* Video spiegazioni.
   Ogni argomento di basi-teoria.md che ha un video riceve un pulsante sotto il titolo della
   sezione; la pagina video.md (<div id="elenco-video">) li elenca tutti.
   I file stanno in assets/video/<materia>/: per ogni video <file>.mp4 e <file>.jpg (copertina).

   Per aggiungerne uno basta una riga in DATI: { s: sezione, a: ancora, f: file, t: titolo, d: secondi }.
   s è il numero con cui comincia il titolo della sezione ("7" per "## 7. …", "A1" per "## A1. …").
   a è l'ancora della sezione nell'indirizzo (?id=…). e: 1 segna un esercizio svolto (compare dopo la spiegazione dell'argomento). */
(function () {
  'use strict';
  var DATI = {
    'probabilita-2': [
      { s: '1', a: '_1-σ-algebre-generatori-e-boreliani', f: '01-sigma-algebre', t: 'σ-algebre e boreliani', d: 127 },
      { s: '2', a: '_2-misure-e-teorema-π-λ-di-dynkin', f: '02-dynkin', t: 'Teorema π-λ di Dynkin', d: 131 },
      { s: '3', a: '_3-carathéodory-e-misura-di-lebesgue', f: '03-misura-di-lebesgue', t: 'Carathéodory e Lebesgue', d: 136 },
      { s: '4', a: '_4-proprietà-della-misura-limsup-e-liminf-borelcantelli-i', f: '04-borel-cantelli-1', t: 'Borel–Cantelli I', d: 154 },
      { s: '5', a: '_5-variabili-aleatorie-legge-e-funzione-di-ripartizione', f: '05-funzione-di-ripartizione', t: 'Variabili aleatorie e F.D.R.', d: 131 },
      { s: '6', a: '_6-classificazione-delle-leggi-e-rappresentazione-di-skorokhod', f: '06-tipi-di-leggi', t: 'Tipi di leggi e Skorokhod', d: 124 },
      { s: '7', a: '_7-indipendenza-e-borelcantelli-ii', f: '07-indipendenza', t: 'Indipendenza e Borel–Cantelli II', d: 128 },
      { s: '8', a: '_8-vettori-aleatori-ripartizione-congiunta-e-marginali', f: '08-vettori-e-marginali', t: 'Vettori, congiunta e marginali', d: 125 },
      { s: '9', a: '_9-cambio-di-variabile-e-convoluzione', f: '09-cambio-di-variabile', t: 'Cambio di variabile', d: 124 },
      { s: '10', a: '_10-blocchi-disgiunti-e-legge-0-1-di-kolmogorov', f: '10-legge-0-1', t: 'Legge 0-1 di Kolmogorov', d: 128 },
      { s: '11', a: '_11-valore-atteso-e-teoremi-di-passaggio-al-limite', f: '11-valore-atteso', t: 'Valore atteso e limiti', d: 119 },
      { s: '12', a: '_12-disuguaglianze-e-spazi-lp', f: '12-disuguaglianze', t: 'Disuguaglianze e spazi Lp', d: 125 },
      { s: '13', a: '_13-covarianza-correlazione-e-scambiabilità', f: '13-covarianza', t: 'Covarianza e correlazione', d: 105 },
      { s: '14', a: '_14-paleyzygmund-e-kochenstone', f: '14-paley-zygmund', t: 'Paley–Zygmund e Kochen–Stone', d: 129 },
      { s: '15', a: '_15-valore-atteso-condizionato', f: '15-valore-atteso-condizionato', t: 'Valore atteso condizionato', d: 128 },
      { s: '16', a: '_16-densità-condizionata-e-varianza-totale', f: '16-densita-condizionata', t: 'Densità condizionata', d: 132 },
      { s: '17', a: '_17-funzione-generatrice-dei-momenti', f: '17-funzione-generatrice', t: 'Funzione generatrice dei momenti', d: 111 }
    ]
  };
  window.STUDIO_VIDEO = { dati: DATI };

  var viewer = null;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function durata(d) { return Math.floor(d / 60) + ':' + ('0' + d % 60).slice(-2); }
  function base(m, v) { return 'assets/video/' + m + '/' + v.f; }
  function materia() {
    var m = location.hash.match(/^#\/([\w-]+)\/basi-teoria/);
    return m && DATI[m[1]] ? m[1] : null;
  }
  function etichetta(v) { return v.e ? 'Esercizio svolto' : 'Video'; }

  /* ───────── Lettore ───────── */
  function chiudi() {
    if (!viewer) return;
    var v = viewer; viewer = null;
    v.video.pause(); v.video.removeAttribute('src'); v.video.load(); // ferma anche il download
    document.removeEventListener('keydown', v.onKey);
    v.root.parentNode && v.root.parentNode.removeChild(v.root);
    document.documentElement.classList.remove('anim-lock');
    if (v.from && v.from.isConnected) { try { v.from.focus({ preventScroll: true }); } catch (e) {} }
  }

  function apri(m, i, from) {
    chiudi();
    var lista = DATI[m], v = lista[i], src = base(m, v);
    var root = el('div');
    root.id = 'video-viewer';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', v.t);
    root.innerHTML = '<div class="vv-backdrop"></div><div class="vv-panel"><div class="vv-head">' +
      '<span class="vv-title">' + v.t + '</span><button type="button" class="vv-close" aria-label="Chiudi">✕</button></div>' +
      '<div class="vv-stage"><video controls playsinline preload="auto" src="' + src + '.mp4"></video>' +
      '<p class="vv-errore" hidden>Il video non si carica. I video hanno bisogno della connessione: riprova quando sei online.</p></div>' +
      '<div class="vv-foot"></div></div>';
    var video = root.querySelector('video'), foot = root.querySelector('.vv-foot');
    video.addEventListener('error', function () { if (viewer) root.querySelector('.vv-errore').hidden = false; });

    // Dalla pagina con l'elenco si può andare alla teoria dell'argomento
    if (!materia()) {
      var a = el('a', 'vv-btn', 'Vai alla teoria');
      a.href = '#/' + m + '/basi-teoria?id=' + v.a;
      a.addEventListener('click', chiudi);
      foot.appendChild(a);
    }
    var sh = el('button', 'vv-btn', 'Condividi');
    sh.type = 'button';
    sh.addEventListener('click', function () {
      var url = new URL(src + '.mp4', document.baseURI).href;
      if (navigator.share) navigator.share({ title: v.t, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { sh.textContent = 'Link copiato'; }, function () {});
    });
    foot.appendChild(sh);
    var j = i + 1;
    if (lista[j]) {
      var nx = el('button', 'vv-btn vv-next', 'Successivo: ' + lista[j].t);
      nx.type = 'button';
      nx.addEventListener('click', function () { apri(m, j, from); });
      foot.appendChild(nx);
    }

    viewer = { root: root, video: video, from: from, onKey: function (e) { if (e.key === 'Escape') chiudi(); } };
    root.querySelector('.vv-close').addEventListener('click', chiudi);
    root.querySelector('.vv-backdrop').addEventListener('click', chiudi);
    document.addEventListener('keydown', viewer.onKey);
    document.body.appendChild(root);
    document.documentElement.classList.add('anim-lock');
    var p = video.play(); // parte subito: siamo dentro il tocco dell'utente
    if (p && p.catch) p.catch(function () {});
    root.querySelector('.vv-close').focus({ preventScroll: true });
  }

  /* ───────── Pulsanti sotto i titoli della teoria ───────── */
  function pulsanti() {
    var m = materia();
    if (!m) return;
    var titoli = {};
    document.querySelectorAll('.markdown-section h2').forEach(function (h) {
      var n = h.textContent.trim().match(/^([A-Z]?\d+)\./);
      if (n) titoli[n[1]] = h;
    });
    DATI[m].forEach(function (v, i) {
      var h = titoli[v.s];
      if (!h) return;
      var bar = h.nextElementSibling;
      if (!bar || !bar.classList.contains('anim-pills')) {
        bar = el('div', 'anim-pills rif-skip');
        h.parentNode.insertBefore(bar, h.nextSibling);
      }
      var b = el('button', 'anim-pill video-pill' + (v.e ? '' : ' video-main'),
        '<i class="video-play" aria-hidden="true"></i>' + (v.e ? '<span>Esercizio svolto:</span> ' + v.t : 'Video <span>' + durata(v.d) + '</span>'));
      b.type = 'button';
      b.setAttribute('aria-label', etichetta(v) + ': ' + v.t + ', ' + durata(v.d));
      b.addEventListener('click', function () { apri(m, i, b); });
      // Prima la spiegazione, poi le animazioni, poi gli esercizi
      if (v.e) bar.appendChild(b); else bar.insertBefore(b, bar.firstChild);
    });
  }

  /* ───────── Pagina con tutti i video ───────── */
  function elenco() {
    var box = document.getElementById('elenco-video');
    if (!box) return;
    box.innerHTML = '';
    box.className = 'elenco-video rif-skip';
    var esami = (window.STUDIO && window.STUDIO.esami) || [];
    Object.keys(DATI).forEach(function (m) {
      var nome = (esami.filter(function (e) { return e.slug === m; })[0] || {}).nome || m;
      [[0, nome], [1, nome + ': esercizi d’esame svolti']].forEach(function (g) {
        var scelti = DATI[m].filter(function (v) { return !!v.e === !!g[0]; });
        if (!scelti.length) return;
        box.appendChild(el('h2', null, g[1]));
        var ul = el('ul', 'video-griglia');
        scelti.forEach(function (v) {
          var li = el('li'), b = el('button', 'video-carta',
            '<span class="video-cop"><img loading="lazy" alt="" width="640" height="640" src="' + base(m, v) + '.jpg"><i class="video-play" aria-hidden="true"></i>' +
            '<small>' + durata(v.d) + '</small></span><b>' + (v.e ? '' : v.s + '. ') + v.t + '</b>');
          b.type = 'button';
          b.addEventListener('click', function () { apri(m, DATI[m].indexOf(v), b); });
          li.appendChild(b); ul.appendChild(li);
        });
        box.appendChild(ul);
      });
    });
  }

  function monta() { chiudi(); pulsanti(); elenco(); }
  window.STUDIO_VIDEO.apri = apri;
  window.STUDIO_VIDEO.chiudi = chiudi;

  var cfg = window.$docsify = window.$docsify || {};
  cfg.plugins = (cfg.plugins || []).concat([function (hook) { hook.doneEach(monta); }]);
})();
