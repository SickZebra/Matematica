/* Aspetto scelto dall'utente: tema (automatico, chiaro, scuro) e grandezza del testo.
   Va caricato in <head> dopo i fogli di stile, così la pagina nasce già con i colori giusti.
   Il CSS continua a usare solo @media (prefers-color-scheme: ...): qui si forza quale dei due vale. */
(function (root) {
  'use strict';
  var MISURE = [0.9, 1, 1.12, 1.25, 1.4];
  var html = document.documentElement, mq = root.matchMedia('(prefers-color-scheme: dark)'), ascolto = [];
  function leggi(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var tema = leggi('studio:tema');
  if (tema !== 'chiaro' && tema !== 'scuro') tema = 'auto';
  var misura = parseInt(leggi('studio:testo'), 10);
  if (!(misura >= 0 && misura < MISURE.length)) misura = 1;

  function scuro() { return tema === 'auto' ? mq.matches : tema === 'scuro'; }
  // "all" / "not all" al posto della condizione originale, che resta in memoria per tornare ad "automatico"
  function forza(media, originale) {
    var m = originale.match(/^\(prefers-color-scheme:\s*(dark|light)\)$/);
    if (!m) return;
    var nuovo = tema === 'auto' ? originale : (m[1] === 'dark') === (tema === 'scuro') ? 'all' : 'not all';
    if (media.mediaText !== nuovo) media.mediaText = nuovo;
  }
  var regole = null;
  function applica() {
    if (!regole) {
      if (tema === 'auto') return finisci(); // nessuna scelta: basta il CSS
      regole = [];
      // I <link> si prendono dal documento: il foglio del tema non attivo può non essere ancora in styleSheets
      Array.prototype.forEach.call(document.querySelectorAll('link[rel=stylesheet][media]'), function (l) { regole.push([{ get mediaText() { return l.media; }, set mediaText(v) { l.media = v; } }, l.media]); });
      Array.prototype.forEach.call(document.styleSheets, function (s) {
        try {
          Array.prototype.forEach.call(s.cssRules, function (r) { if (r.media && /prefers-color-scheme/.test(r.media.mediaText)) regole.push([r.media, r.media.mediaText]); });
        } catch (e) {} // foglio non ancora leggibile
      });
    }
    regole.forEach(function (r) { forza(r[0], r[1]); });
    finisci();
  }
  function finisci() {
    html.style.colorScheme = scuro() ? 'dark' : 'light';
    html.style.setProperty('--testo', MISURE[misura]);
    ascolto.forEach(function (f) { f(); });
  }
  if (mq.addEventListener) mq.addEventListener('change', finisci);

  root.Aspetto = {
    scuro: scuro,
    tema: function (v) { if (v) { tema = v; scrivi('studio:tema', v); applica(); } return tema; },
    misura: function (v) { if (v != null) { misura = Math.max(0, Math.min(MISURE.length - 1, v)); scrivi('studio:testo', misura); finisci(); } return misura; },
    misure: MISURE.length,
    percento: function () { return Math.round(MISURE[misura] * 100); },
    quando: function (f) { ascolto.push(f); }
  };
  applica();
})(this);
