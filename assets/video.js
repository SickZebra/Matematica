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
      { s: '17', a: '_17-funzione-generatrice-dei-momenti', f: '17-funzione-generatrice', t: 'Funzione generatrice dei momenti', d: 111 },
      { s: '18', a: '_18-schede-delle-leggi-notevoli', f: '18-leggi-notevoli', t: 'Le leggi notevoli', d: 130 },
      { s: '19', a: '_19-legge-debole-e-legge-forte', f: '19-grandi-numeri', t: 'Leggi dei grandi numeri', d: 104 },
      { s: '20', a: '_20-applicazioni-bernstein-monte-carlo-glivenkocantelli', f: '20-monte-carlo', t: 'Bernstein, Monte Carlo, Glivenko', d: 102 },
      { s: '21', a: '_21-matrice-di-covarianza', f: '21-matrice-di-covarianza', t: 'Matrice di covarianza', d: 137 },
      { s: '22', a: '_22-vettori-normali', f: '22-vettori-normali', t: 'Vettori normali', d: 133 },
      { s: '23', a: '_23-indipendenza-condizionamento-e-cochran', f: '23-indipendenza-e-cochran', t: 'Indipendenza e Cochran', d: 147 },
      { s: '24', a: '_24-funzione-caratteristica', f: '24-funzione-caratteristica', t: 'Funzione caratteristica', d: 109 },
      { s: '25', a: '_25-modi-di-convergenza-lévy-e-slutsky', f: '25-modi-di-convergenza', t: 'Modi di convergenza', d: 154 },
      { s: '26', a: '_26-teorema-del-limite-centrale', f: '26-limite-centrale', t: 'Teorema limite centrale', d: 136 },
      { s: '27', a: '_27-variazione-totale-e-coupling', f: '27-variazione-totale', t: 'Variazione totale e coupling', d: 122 },
      { s: '28', a: '_28-approssimazione-di-poisson-e-record', f: '28-poisson-e-record', t: 'Poisson e record', d: 147 },
      { s: '29', a: '_29-dominazione-stocastica-e-strassen', f: '29-dominazione-stocastica', t: 'Dominazione stocastica', d: 158 },
      { s: '30', a: '_30-matrici-stocastiche-e-costruzione-della-catena', f: '30-catene-di-markov', t: 'Catene di Markov', d: 110 },
      { s: '31', a: '_31-tempi-darresto-e-proprietà-di-markov-forte', f: '31-tempi-d-arresto', t: 'Tempi d’arresto e Markov forte', d: 142 },
      { s: '32', a: '_32-classi-probabilità-di-assorbimento-e-tempi-medi', f: '32-assorbimento', t: 'Classi e assorbimento', d: 109 },
      { s: '33', a: '_33-distribuzioni-invarianti', f: '33-distribuzioni-invarianti', t: 'Distribuzioni invarianti', d: 114 },
      { s: '34', a: '_34-periodo-e-convergenza-allequilibrio', f: '34-equilibrio', t: 'Periodo ed equilibrio', d: 136 },
      { s: 'A1', a: 'a1-martingale', f: '35-martingale', t: 'Martingale', d: 140 },
      { s: 'A2', a: 'a2-teorema-darresto-e-convergenza-delle-martingale', f: '36-teorema-d-arresto', t: 'Teorema d’arresto', d: 117 },
      { s: 'A3', a: 'a3-ricorrenza-e-teorema-ergodico-per-le-catene', f: '37-ricorrenza-ergodico', t: 'Ricorrenza e teorema ergodico', d: 136 },
      { s: '7', a: '_7-indipendenza-e-borelcantelli-ii', f: 'es-infinite-lampadine', t: 'Infinite volte: zero o uno', d: 295, e: 1 },
      { s: '7', a: '_7-indipendenza-e-borelcantelli-ii', f: 'es-c-e-un-tetto', t: 'C’è un tetto?', d: 235, e: 1 },
      { s: '7', a: '_7-indipendenza-e-borelcantelli-ii', f: 'es-fughe-dal-tubo', t: 'A zero quasi certamente', d: 239, e: 1 },
      { s: '7', a: '_7-indipendenza-e-borelcantelli-ii', f: 'es-il-record', t: 'Il record e l’asticella', d: 233, e: 1 },
      { s: '7', a: '_7-indipendenza-e-borelcantelli-ii', f: 'es-punti-del-supporto', t: 'I punti del supporto', d: 231, e: 1 },
      { s: '11', a: '_11-valore-atteso-e-teoremi-di-passaggio-al-limite', f: 'es-somma-di-infiniti-termini', t: 'Somma di infiniti termini', d: 230, e: 1 },
      { s: '15', a: '_15-valore-atteso-condizionato', f: 'es-perche-si-puo-congelare', t: 'Perché si può congelare', d: 207, e: 1 },
      { s: '15', a: '_15-valore-atteso-condizionato', f: 'es-il-prossimo-record', t: 'Il prossimo record', d: 356, e: 1 },
      { s: '15', a: '_15-valore-atteso-condizionato', f: 'es-stessa-informazione', t: 'Stessa informazione', d: 214, e: 1 },
      { s: '15', a: '_15-valore-atteso-condizionato', f: 'es-la-famiglia', t: 'La famiglia che cresce', d: 244, e: 1 },
      { s: '16', a: '_16-densità-condizionata-e-varianza-totale', f: 'es-la-fetta', t: 'La fetta', d: 301, e: 1 },
      { s: '16', a: '_16-densità-condizionata-e-varianza-totale', f: 'es-disegna-dividi-media', t: 'Disegna, dividi, media', d: 244, e: 1 },
      { s: '16', a: '_16-densità-condizionata-e-varianza-totale', f: 'es-la-striscia', t: 'La striscia', d: 201, e: 1 },
      { s: '19', a: '_19-legge-debole-e-legge-forte', f: 'es-una-moneta-decide-la-media', t: 'Una moneta decide la media', d: 250, e: 1 },
      { s: '19', a: '_19-legge-debole-e-legge-forte', f: 'es-verso-il-centro-del-cerchio', t: 'Verso il centro del cerchio', d: 230, e: 1 },
      { s: '22', a: '_22-vettori-normali', f: 'es-la-miscela-non-normale', t: 'La miscela non normale', d: 269, e: 1 },
      { s: '23', a: '_23-indipendenza-condizionamento-e-cochran', f: 'es-vettori-gaussiani', t: 'Separare due misure', d: 224, e: 1 },
      { s: '24', a: '_24-funzione-caratteristica', f: 'es-prodotto-infinito-di-curve', t: 'Prodotto infinito di curve', d: 235, e: 1 },
      { s: '25', a: '_25-modi-di-convergenza-lévy-e-slutsky', f: 'es-somma-di-monete', t: 'Somma di monete', d: 316, e: 1 },
      { s: '25', a: '_25-modi-di-convergenza-lévy-e-slutsky', f: 'es-due-convergenze', t: 'Due convergenze a confronto', d: 237, e: 1 },
      { s: '25', a: '_25-modi-di-convergenza-lévy-e-slutsky', f: 'es-sistema-che-dimentica', t: 'Il sistema che dimentica', d: 226, e: 1 },
      { s: '25', a: '_25-modi-di-convergenza-lévy-e-slutsky', f: 'es-il-massimo', t: 'Il massimo di tante Cauchy', d: 210, e: 1 },
      { s: '25', a: '_25-modi-di-convergenza-lévy-e-slutsky', f: 'es-le-campane', t: 'Le campane che si stabilizzano', d: 220, e: 1 },
      { s: '27', a: '_27-variazione-totale-e-coupling', f: 'es-coupling-allo-specchio', t: 'Coupling allo specchio', d: 237, e: 1 },
      { s: '32', a: '_32-classi-probabilità-di-assorbimento-e-tempi-medi', f: 'es-tre-teste-di-fila', t: 'Tre teste di fila', d: 257, e: 1 },
      { s: '33', a: '_33-distribuzioni-invarianti', f: 'es-due-isole', t: 'Due isole', d: 227, e: 1 },
      { s: 'A1', a: 'a1-martingale', f: 'es-un-gioco-equo', t: 'Un gioco equo', d: 223, e: 1 },
      { s: 'A1', a: 'a1-martingale', f: 'es-il-piu-alto-dei-due', t: 'Il più alto dei due', d: 201, e: 1 },
      { s: 'A2', a: 'a2-teorema-darresto-e-convergenza-delle-martingale', f: 'es-la-media-che-non-cambia', t: 'La media che non cambia', d: 256, e: 1 }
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
        '<i class="video-play" aria-hidden="true"></i>' + (v.e ? '<span>Esercizio:</span> ' + v.t : 'Video <span>' + durata(v.d) + '</span>'));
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
