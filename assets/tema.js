/* Aspetto delle pagine: icone, testata con il disegno della materia, titoli.
   Non cambia i file Markdown: rielabora la pagina dopo che Docsify l'ha disegnata.
   Usato da studio-app.js; i colori stanno in tema.css, i disegni in motivi.js. */
(function (root) {
  'use strict';
  var P = {
    programma: '<path d="M4 6l1.5 1.5L8 5M4 12.500l1.500 1.500L8 11.500M4 19l1.500 1.500L8 18M12 6.500h8M12 13h8M12 19.500h8"/>',
    teoria: '<path d="M12 6.500C10 5 7 4.500 3.500 4.500v14c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2v-14C17 4.500 14 5 12 6.500zM12 6.500v14"/>',
    esercizi: '<path d="M4 20l1-4.500L16.500 4a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.500 19zM14 6.500l3.500 3.500"/>',
    esami: '<path d="M6 3.500h8.500L19 8v12.500H6zM14 3.500V8.500h5M9 14.500l2.200 2.200L15.500 12"/>',
    formule: '<path d="M18 7V4.500H6.500L13 12l-6.500 7.500H18V17"/>',
    ripasso: '<rect x="4" y="7.500" width="11" height="13" rx="2"/><path d="M8.500 4.500l9.300 1.300a2 2 0 0 1 1.700 2.300l-1.300 9"/>',
    casa: '<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>',
    piano: '<rect x="4" y="5.500" width="16" height="15" rx="2"/><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4"/>',
    telefono: '<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>',
    errori: '<path d="M12 4.500L3.500 19.500h17zM12 10.500v4M12 17v.2"/>',
    animazioni: '<circle cx="12" cy="12" r="8.500"/><path d="M10.300 8.800v6.400l5-3.200z"/>',
    occhio: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
    idea: '<path d="M9 17.500h6M10 20.500h4M12 3.500a6 6 0 0 0-3.500 10.900c.4.300.5.800.5 1.300h6c0-.5.100-1 .5-1.300A6 6 0 0 0 12 3.500z"/>',
    dimostrazione: '<path d="M7 4.500h12v13a2.500 2.500 0 0 1-2.500 2.500H6M7 4.500A2.500 2.500 0 0 0 4.500 7v1.500H7zM7 4.500v13A2.500 2.500 0 0 1 4.500 20H6M10.500 9h5M10.500 13h5"/>',
    mappa: '<path d="M9 5L3.500 7v12.500L9 17.500l6 2 5.500-2V5L15 7zM9 5v12.500M15 7v12.500"/>',
    info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8v.2"/>',
    obiettivo: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><path d="M12 12v.1"/>',
    tempo: '<circle cx="12" cy="13.500" r="7"/><path d="M12 13.500V9.500M9.500 3.500h5"/>',
    fatto: '<path d="M5.500 12.500l4.500 4.500L18.500 8"/>',
    avanti: '<path d="M9.500 6l6 6-6 6"/>',
    cerca: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>'
  };
  // Le emoji dei file Markdown diventano icone; quelle non in elenco a inizio titolo spariscono.
  var EMOJI = {
    '📋': 'programma', '🧱': 'teoria', '🏋': 'esercizi', '✅': 'esami', '📄': 'formule', '🃏': 'ripasso', '🏠': 'casa', '📅': 'piano', '📱': 'telefono',
    '🗂': 'errori', '🎬': 'animazioni', '👁': 'occhio', '💡': 'idea', '📜': 'dimostrazione', '🗺': 'mappa', '📌': 'info', '🎯': 'obiettivo', '⏱': 'tempo'
  };
  function icona(n) { return '<svg class="st-i" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; }

  function firstText(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (n.nodeValue.trim()) return n;
    return null;
  }
  function deEmoji(el) {
    var n = firstText(el), m = n && n.nodeValue.match(/^\s*(\p{Extended_Pictographic})\uFE0F?\s*/u);
    if (!m) return;
    n.nodeValue = n.nodeValue.slice(m[0].length);
    if (EMOJI[m[1]]) n.parentNode.insertBefore(document.createRange().createContextualFragment(icona(EMOJI[m[1]])), n);
  }
  function difficolta(n) {
    return '<span class="diff" role="img" aria-label="Difficoltà ' + n + ' su 3">' + [1, 2, 3].map(function (k) { return '<i' + (k <= n ? ' class="si"' : '') + '></i>'; }).join('') + '</span>';
  }
  // "16. Titolo" → numero colorato; "Esercizio 3 ⭐⭐ Titolo" → riga piccola con i pallini, poi il titolo
  function titoli(section) {
    section.querySelectorAll('h2, h3').forEach(function (h) {
      deEmoji(h);
      var n = firstText(h), m, f;
      if (!n) return;
      if ((m = n.nodeValue.match(/^\s*([A-Z]?\d+\.)\s/))) {
        f = document.createElement('span');
        f.className = 'num';
        f.textContent = m[1];
        n.nodeValue = n.nodeValue.slice(m[0].length - 1);
        n.parentNode.insertBefore(f, n);
      } else if (h.tagName === 'H3' && (m = n.nodeValue.match(/^\s*((?:Esercizio|Modello|Prova)\s+\d+)\s*(⭐*)\s*/))) {
        f = document.createElement('span');
        f.className = 'es-n';
        f.innerHTML = m[1] + (m[2] ? difficolta(m[2].length) : '') + '<span class="sep"> · </span>';
        n.nodeValue = n.nodeValue.slice(m[0].length);
        if (!h.textContent.replace(m[1], '').replace(/[\s·]/g, '')) f.querySelector('.sep').remove(); // esercizio senza titolo
        n.parentNode.insertBefore(f, n);
      }
    });
    section.querySelectorAll('summary, p a, li a, td a').forEach(deEmoji);
  }
  function menu() {
    document.querySelectorAll('.sidebar-nav a').forEach(deEmoji);
    // Ogni materia nel menu ha il suo colore
    document.querySelectorAll('.sidebar-nav li.level-2').forEach(function (li) {
      var a = li.querySelector('a'), m = a && (a.getAttribute('href') || '').match(/^#\/([^/]+)\//);
      if (!m || li.hasAttribute('data-materia')) return;
      li.setAttribute('data-materia', m[1]);
      var t = document.createElement('span');
      t.className = 'tinta';
      li.insertBefore(t, li.firstChild);
    });
  }

  // Colore della pagina, anche per la barra di stato di iPhone e iPad.
  function colore(slug) {
    var el = document.documentElement;
    if (slug) el.setAttribute('data-materia', slug); else el.removeAttribute('data-materia');
    var s = getComputedStyle(el), c = document.body.classList.contains('st-con-hero') ? s.getPropertyValue('--s') : s.getPropertyValue('--base-background-color');
    document.querySelectorAll('meta[name=theme-color]').forEach(function (m) { m.setAttribute('content', c.trim()); });
  }

  // Testata: una sola, fuori dall'articolo che Docsify riscrive a ogni pagina.
  var hero;
  function testata(o) {
    var content = document.querySelector('.content');
    if (!hero && content) {
      hero = document.createElement('header');
      hero.id = 'st-hero';
      content.insertBefore(hero, content.firstChild);
    }
    if (!hero) return null;
    document.body.classList.toggle('st-con-hero', !!o);
    hero.hidden = !o;
    hero.innerHTML = '';
    if (o) {
      hero.className = o.casa ? 'casa' : '';
      hero.innerHTML = '<div class="in">' + root.Motivi(o.motivo) + '<div class="sfuma"></div>' + (o.su || '') + '<h1></h1>' + (o.giu || '') + '</div>';
      hero.querySelector('h1').textContent = o.titolo;
    }
    return hero;
  }
  root.Tema = { icona: icona, difficolta: difficolta, titoli: titoli, menu: menu, colore: colore, testata: testata, deEmoji: deEmoji, altezza: function () { return hero && !hero.hidden ? hero.offsetHeight : 0; } };
})(this);
