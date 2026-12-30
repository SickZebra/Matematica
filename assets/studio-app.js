/* Navigazione e studio attivo:
   1. barra in alto con la sezione corrente e indice della pagina
   2. schede della materia in basso (Programma, Teoria, Esercizi, Esami, Formule)
   3. "riprendi da dove eri" in ogni pagina e nella Home
   4. ricerca con formule leggibili, materia e tipo di pagina
   5. esercizi: "Riuscito" / "Da rifare", filtri per stato e difficoltà
   6. ripasso a carte: definizioni e teoremi di basi-teoria.md, a intervalli crescenti
   7. trasferimento dei progressi tra dispositivi
   Tutto resta sul dispositivo (localStorage, chiavi "studio:..."). Usa l'indice di rimandi.js. */
(function () {
  'use strict';
  var cfg = window.$docsify;
  var R = window.Rimandi || {};
  var DAY = 86400000;

  /* ───────── Utilità ───────── */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} },
    json: function (k) { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } },
    keys: function (prefix) {
      var out = [];
      try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf(prefix) === 0) out.push(k); } } catch (e) {}
      return out;
    }
  };
  var T = window.Tema, I = T.icona;
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function make(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esami() { return (window.STUDIO && window.STUDIO.esami) || []; }
  function nome(slug) { var e = esami().filter(function (x) { return x.slug === slug; })[0]; return e ? e.nome : ''; }
  function plurale(n, uno, molti) { return n + ' ' + (n === 1 ? uno : molti); }

  var PAGINE = [
    { id: '', icona: 'programma', nome: 'Programma', tipo: 'Programma' },
    { id: 'basi-teoria', icona: 'teoria', nome: 'Teoria', tipo: 'Teoria' },
    { id: 'esami-simili', icona: 'esercizi', nome: 'Esercizi', tipo: 'Esercizio' },
    { id: 'esami-svolti', icona: 'esami', nome: 'Esami', tipo: 'Esame svolto' },
    { id: 'formulario', icona: 'formule', nome: 'Formule', tipo: 'Formulario' }
  ];
  // "/analisi-2/basi-teoria" → { subject: "analisi-2", page: "basi-teoria" }
  function info(path) {
    var p = String(path || '/').replace(/^\//, '').replace(/\.md$/, '').split('/');
    var subject = nome(p[0]) ? p[0] : null;
    return { subject: subject, page: subject ? (p[1] || '').replace(/^README$/, '') : p[0] };
  }
  function normPath(path) { return String(path || '/').replace(/\.md$/, '').replace(/\/README$/, '/'); }
  function section() { return $('.markdown-section'); }

  /* ───────── Finestra a comparsa condivisa (indice, ricerca) ───────── */
  var sheet, lastFocus;
  function openSheet(title, cls) {
    if (!sheet) {
      sheet = make('div', '', '<div class="st-backdrop"></div><div class="st-panel" role="dialog" aria-modal="true">' +
        '<div class="st-head"><b class="st-title"></b><button type="button" class="st-x" aria-label="Chiudi">✕</button></div><div class="st-body"></div></div>');
      sheet.id = 'st-sheet';
      document.body.appendChild(sheet);
      $('.st-backdrop', sheet).addEventListener('click', closeSheet);
      $('.st-x', sheet).addEventListener('click', closeSheet);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
    }
    lastFocus = document.activeElement;
    sheet.className = cls || '';
    sheet.hidden = false;
    $('.st-title', sheet).textContent = title;
    $('.st-panel', sheet).setAttribute('aria-label', title);
    var body = $('.st-body', sheet);
    body.innerHTML = '';
    body.scrollTop = 0;
    document.documentElement.classList.add('st-lock');
    void sheet.offsetWidth; // fa partire la transizione
    sheet.classList.add('open');
    return body;
  }
  function closeSheet() {
    if (!sheet || !sheet.classList.contains('open')) return;
    sheet.classList.remove('open');
    document.documentElement.classList.remove('st-lock');
    setTimeout(function () { if (!sheet.classList.contains('open')) sheet.hidden = true; }, 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ───────── 1. Barra in alto e indice della pagina ───────── */
  var bar, tabs, lato, heads = [], current = null, curPath = '/';

  function buildChrome() {
    var content = $('.content');
    if (!content || bar) return;
    bar = make('div', '',
      '<button type="button" class="st-ic" data-a="menu" aria-label="Menu delle materie"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '<button type="button" class="st-now" data-a="indice" aria-label="Indice della pagina"><span></span><svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></button>' +
      '<button type="button" class="st-ic st-aa" data-a="aspetto" aria-label="Testo e tema"><span><small>A</small>A</span></button>' +
      '<button type="button" class="st-ic" data-a="cerca" aria-label="Cerca"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg></button>' +
      '<i class="st-read"></i>');
    bar.id = 'st-bar';
    document.body.appendChild(bar);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      e.stopPropagation(); // Docsify chiude il menu a ogni tocco sul corpo della pagina
      if (b.dataset.a === 'menu') { var t = $('.sidebar-toggle'); if (t) t.click(); ricordaMenu(); }
      if (b.dataset.a === 'aspetto') openLook();
      if (b.dataset.a === 'indice') openIndex();
      if (b.dataset.a === 'cerca') openSearch();
    });
    tabs = make('nav');
    tabs.id = 'st-tabs';
    tabs.setAttribute('aria-label', 'Pagine della materia');
    document.body.appendChild(tabs);

    lato = make('nav');
    lato.id = 'st-lato';
    lato.setAttribute('aria-label', 'Indice della pagina');
    document.body.appendChild(lato);
    // Su iPad il menu parte chiuso, così la pagina ha tutta la larghezza; poi vale l'ultima scelta.
    if (innerWidth > 768) {
      var m = store.get('studio:menu');
      document.body.classList.toggle('close', m ? m === 'chiuso' : innerWidth < 1300);
    }
    window.addEventListener('resize', function () { paintSide(); track(); });

    var side = $('.sidebar');
    if (side) {
      var s = make('button', 'st-side-search', I('cerca') + 'Cerca');
      s.type = 'button';
      s.addEventListener('click', function (e) { e.stopPropagation(); openSearch(); });
      side.insertBefore(s, $('.sidebar-nav', side));
    }
  }

  function ricordaMenu() {
    if (innerWidth <= 768) return; // su iPhone il menu copre la pagina: non è una preferenza
    store.set('studio:menu', document.body.classList.contains('close') ? 'chiuso' : 'aperto');
    paintSide();
    track();
  }

  /* Testo e tema (assets/aspetto.js) */
  function openLook() {
    var A = window.Aspetto, body = openSheet('Testo e tema', 'st-aspetto');
    body.innerHTML = '<div class="as-riga"><b>Grandezza del testo <small></small></b><div class="as-seg"><button type="button" class="a1" data-m="-1" aria-label="Testo più piccolo">A</button><button type="button" class="a3" data-m="1" aria-label="Testo più grande">A</button></div></div>' +
      '<p class="as-prova">Se $f$ è continua su $[a,b]$, allora ha massimo e minimo.</p>'.replace(/\$([^$]+)\$/g, function (x, t) { return tex(t); }) +
      '<div class="as-riga"><b>Tema</b><div class="as-seg">' + [['auto', 'Automatico'], ['chiaro', 'Chiaro'], ['scuro', 'Scuro']].map(function (t) { return '<button type="button" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div></div>';
    function paint() {
      $('small', body).textContent = A.percento() + '%';
      $('[data-m="-1"]', body).disabled = A.misura() === 0;
      $('[data-m="1"]', body).disabled = A.misura() === A.misure - 1;
      $$('[data-t]', body).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === A.tema()); });
    }
    body.onclick = function (e) {
      var b = e.target.closest('button');
      if (!b || !(b.dataset.m || b.dataset.t)) return;
      var h = current; // cambiando grandezza si resta sulla sezione che si stava leggendo
      if (b.dataset.m) { A.misura(A.misura() + +b.dataset.m); if (h && h.tagName !== 'H1') goTo(h); }
      if (b.dataset.t) A.tema(b.dataset.t);
      paint();
    };
    paint();
  }

  function headText(h) {
    var c = h.cloneNode(true);
    $$('.katex-mathml', c).forEach(function (m) { m.remove(); });
    return c.textContent.trim();
  }
  function headHtml(h) { var a = $('a.anchor', h) || h; return (a.firstElementChild || a).innerHTML; }

  // Porta all'elemento e lo tiene lì per qualche istante: nelle pagine lunghe rimandi e
  // animazioni si aggiungono dopo e sposterebbero il testo. Si ferma se tocchi o scorri.
  var holdTimer;
  function stopHold() { clearInterval(holdTimer); }
  ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function (e) { window.addEventListener(e, stopHold, { passive: true }); });
  function goTo(el) {
    stopHold();
    if (!el) return;
    var n = 0, y = null;
    function align() {
      var top = el.getBoundingClientRect().top;
      if (y === null || Math.abs(top - y) > 3) { el.scrollIntoView({ block: 'start', behavior: 'instant' }); y = el.getBoundingClientRect().top; }
      if (++n > 25 || !el.isConnected) stopHold();
    }
    align();
    holdTimer = setInterval(align, 120);
  }

  function openIndex() {
    var body = openSheet('Indice della pagina', 'st-indice');
    if (heads.length < 2) { body.innerHTML = '<p class="st-muted">Questa pagina è breve: non ha un indice.</p>'; return; }
    var now = fillIndex(body, function (h) { closeSheet(); goTo(h); });
    if (now) body.scrollTop = Math.max(0, now.offsetTop - body.clientHeight / 2);
  }
  // Elenco dei titoli della pagina; restituisce la voce della sezione corrente
  function fillIndex(body, go) {
    var many = heads.filter(function (h) { return h.tagName === 'H3'; }).length > 60;
    var list = make('div', 'st-toc');
    var now = null;
    heads.forEach(function (h) {
      if (h.hidden || h.tagName === 'H1' || (many && h.tagName === 'H3')) return;
      var b = make('button', h.tagName === 'H3' ? 'sub' : '', '<span>' + headHtml(h) + '</span>' + markOf(h));
      b.type = 'button';
      if (h === current || (many && current && parentHead(current) === h)) { b.classList.add('on'); now = b; }
      b.testa = h;
      b.addEventListener('click', function () { go(h); });
      list.appendChild(b);
    });
    body.appendChild(list);
    return now;
  }
  // Indice fisso a destra, quando accanto al testo c'è posto
  function paintSide() {
    if (!lato) return;
    var menu = innerWidth > 768 && !document.body.classList.contains('close') ? $('.sidebar').offsetWidth : 0;
    var ok = innerWidth - menu >= 1080 && heads.filter(function (h) { return h.tagName === 'H2'; }).length > 2 && !$('#dashboard');
    document.body.classList.toggle('st-largo', ok);
    lato.innerHTML = '';
    if (ok) fillIndex(lato, goTo);
  }
  function followSide() {
    if (!lato.firstChild) return;
    var on = null;
    $$('button', lato).forEach(function (b) {
      var si = b.testa === current;
      b.classList.toggle('on', si);
      if (si) on = b;
    });
    if (!on && current) { var p = parentHead(current); $$('button', lato).forEach(function (b) { if (b.testa === p) { b.classList.add('on'); on = b; } }); }
    if (on && (on.offsetTop < lato.scrollTop + 40 || on.offsetTop > lato.scrollTop + lato.clientHeight - 80)) lato.scrollTop = on.offsetTop - lato.clientHeight / 2;
  }
  function parentHead(h) {
    for (var i = heads.indexOf(h); i >= 0; i--) if (heads[i].tagName === 'H2') return heads[i];
    return h;
  }

  /* ───────── 3. Posizione di lettura ───────── */
  function positions() { return store.json('studio:pos') || {}; }
  function savePosition() {
    if (!current || current.tagName === 'H1' || !info(curPath).subject) return;
    var pos = positions();
    pos[curPath] = { id: current.id, s: headText(current), h: pageTitle(), t: Date.now() };
    var ks = Object.keys(pos).sort(function (a, b) { return pos[b].t - pos[a].t; }).slice(0, 40), out = {};
    ks.forEach(function (k) { out[k] = pos[k]; });
    store.set('studio:pos', JSON.stringify(out));
  }
  function pageTitle() { return heads[0] ? headText(heads[0]).replace(/^[^\p{L}]+/u, '') : ''; }

  var ticking = false, lastY = 0, saveTimer, suHero = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; track(); });
  }
  function track() {
    if (!bar) return;
    var y = window.pageYOffset, max = document.documentElement.scrollHeight - innerHeight;
    var found = null;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].hidden) continue;
      if (heads[i].getBoundingClientRect().top > 90) break;
      found = heads[i];
    }
    if (found !== current) { current = found; paintNow(); followSide(); }
    if (lato.firstChild) lato.style.setProperty('--lato-y', Math.max(bar.offsetHeight + 20, T.altezza() + 24 - y) + 'px');
    $('.st-read', bar).style.transform = 'scaleX(' + (max > 200 ? Math.min(1, Math.max(0, y / max)) : 0) + ')';
    bar.classList.toggle('scrolled', y > 8);
    var su = y < T.altezza() - 60;
    if (su !== suHero) { suHero = su; bar.classList.toggle('su-hero', su); paintNow(); }
    // Le schede in basso si nascondono mentre leggi e tornano appena scorri in su
    if (Math.abs(y - lastY) > 12) {
      tabs.classList.toggle('via', y > lastY && y > 160 && y < max - 40);
      lastY = y;
    }
    clearTimeout(saveTimer);
    if (y > 500) saveTimer = setTimeout(savePosition, 600);
  }
  function paintNow() {
    var span = $('.st-now span', bar);
    if (current && current.tagName !== 'H1') span.innerHTML = headHtml(current);
    else span.textContent = suHero ? 'Indice' : nome(info(curPath).subject) || pageTitle();
  }

  var chip;
  function offerResume(path, hasId) {
    if (chip) { chip.remove(); chip = null; }
    var p = positions()[path];
    if (hasId || !p) return;
    var h = heads.filter(function (x) { return x.id === p.id; })[0];
    if (!h || h.getBoundingClientRect().top < innerHeight * 1.5) return;
    chip = make('div', 'st-resume', '<button type="button" class="go">↓ Riprendi da <b>' + esc(p.s) + '</b></button><button type="button" class="no" aria-label="Chiudi">✕</button>');
    var mine = chip;
    function away() { mine.classList.add('via'); setTimeout(function () { mine.remove(); }, 250); }
    $('.go', chip).addEventListener('click', function () { away(); goTo(h); });
    $('.no', chip).addEventListener('click', away);
    document.body.appendChild(chip);
    setTimeout(away, 12000);
  }

  /* ───────── 2. Schede della materia ───────── */
  function paintTabs(i) {
    document.body.classList.toggle('st-has-tabs', !!i.subject);
    tabs.classList.remove('via');
    tabs.innerHTML = !i.subject ? '' : PAGINE.map(function (p) {
      return '<a href="#/' + i.subject + '/' + p.id + '"' + (p.id === i.page ? ' class="on" aria-current="page"' : '') + '>' +
        I(p.icona) + p.nome + '</a>';
    }).join('');
  }

  // Nel Programma, la riga "Materiale:" diventa una griglia di pulsanti con i progressi.
  function paintMaterial(i) {
    if (!i.subject || i.page !== '') return;
    var p = $$('p', section()).filter(function (x) { var b = x.firstElementChild; return b && b.tagName === 'STRONG' && /^Materiale/.test(b.textContent); })[0];
    if (!p) return;
    var grid = make('div', 'st-mat rif-skip');
    grid.innerHTML = PAGINE.slice(1).map(function (pg) {
      return '<a href="#/' + i.subject + '/' + pg.id + '"><i>' + I(pg.icona) + '</i><b>' + pg.nome + '</b><small data-p="' + pg.id + '"></small></a>';
    }).join('') + '<a href="#/ripasso?materia=' + i.subject + '"><i>' + I('ripasso') + '</i><b>Ripasso</b><small data-p="ripasso"></small></a>';
    p.replaceWith(grid);
    function put(id, txt) { var s = $('[data-p="' + id + '"]', grid); if (s) s.textContent = txt; }
    var pos = positions()['/' + i.subject + '/basi-teoria'];
    put('basi-teoria', pos ? 'Sei a: ' + pos.s : 'Da iniziare');
    put('formulario', 'Tutto in breve');
    [['esami-simili', 'riusciti'], ['esami-svolti', 'riusciti']].forEach(function (x) {
      page(i.subject, x[0]).then(function (md) {
        var tot = md.replace(/<!--[\s\S]*?-->/g, '').split('\n').filter(function (l) { return /^#{2,3} .*Esercizio\s+\d+/.test(l); }).length;
        var ok = store.keys('studio:es:' + i.subject + '/' + x[0] + '#').filter(function (k) { var v = store.json(k); return v && v.s === 'ok'; }).length;
        put(x[0], tot ? Math.min(ok, tot) + ' / ' + tot + ' ' + x[1] : 'Ancora vuoto');
      });
    });
    deck(i.subject).then(function (d) { put('ripasso', d.length ? plurale(d.length, 'carta', 'carte') : 'Nessuna carta'); });
  }

  // Precedente / Successivo: sotto il titolo va il nome della materia.
  function fixPagination() {
    $$('.pagination-item a').forEach(function (a) {
      var m = (a.getAttribute('href') || '').match(/^#\/([^/?]+)\//), sub = $('.pagination-item-subtitle', a);
      if (sub) sub.textContent = m ? nome(m[1]) : '';
      var tit = $('.pagination-item-title', a);
      if (tit) T.deEmoji(tit);
    });
  }

  /* ───────── 4. Ricerca ───────── */
  var pages = {}, searchIndex = null;
  function page(subject, name) {
    var url = subject + '/' + (name || 'README') + '.md';
    if (!pages[url]) pages[url] = fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { delete pages[url]; return ''; });
    return pages[url];
  }
  // Senza accenti e minuscolo, ma con la stessa lunghezza dell'originale.
  function flat(s) {
    return s.replace(/[^\x00-\x7f]/g, function (c) { var d = c.normalize('NFD'); return d.charAt(0); }).toLowerCase();
  }
  function cleanMd(s) {
    return s.replace(/<!--[\s\S]*?-->/g, ' ').replace(/^\s*```.*$/gm, ' ').replace(/<[^>\n]+>/g, ' ')
      .replace(/^\s*>\s?/gm, '').replace(/\[!\w+\]/g, ' ').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\*\*|__/g, '').replace(/^\s*(?:[-*]\s+(?:\[[ x]\]\s*)?|\|[\s:|-]+\|?$)/gim, ' ').replace(/\s\|\s/g, ' · ')
      .replace(/\s+/g, ' ').trim();
  }
  function buildSearch() {
    if (searchIndex) return searchIndex;
    var jobs = [];
    esami().forEach(function (e) {
      PAGINE.forEach(function (p) {
        jobs.push(page(e.slug, p.id).then(function (md) { return splitPage(e.slug, p, md); }));
      });
    });
    searchIndex = Promise.all([Promise.all(jobs), R.load ? R.load() : null]).then(function (r) {
      var secs = [].concat.apply([], r[0]);
      if (!secs.length) searchIndex = null; // rete assente: si riprova alla prossima apertura
      var boxes = r[1] ? Object.keys(r[1].boxes).map(function (k) { return r[1].boxes[k]; }).filter(function (b) { return b.title; }) : [];
      return { secs: secs, boxes: boxes.map(function (b) { return { b: b, ft: flat(b.title) }; }) };
    });
    return searchIndex;
  }
  function splitPage(subject, pg, md) {
    var out = [], cur = null, fence = false, k = -1;
    md.replace(/<!--[\s\S]*?-->/g, '').split('\n').forEach(function (line) {
      if (/^\s*(```|~~~)/.test(line)) fence = !fence;
      var m = !fence && line.match(/^(#{1,3})\s+(.*)$/);
      if (m) { k++; cur = { subject: subject, pg: pg, k: k, title: cleanMd(m[2]), lines: [] }; out.push(cur); }
      else if (cur) cur.lines.push(line);
    });
    out = out.filter(function (s) { return !/percorso dei mattoncini/i.test(s.title); }); // è solo un indice
    out.forEach(function (s) { s.text = cleanMd(s.lines.join('\n')); s.lines = null; s.ft = flat(s.title); s.fx = flat(s.text); });
    return out;
  }
  function tex(t) {
    try { return katex.renderToString(t, { throwOnError: false, macros: Object.assign({}, cfg.katexMacros || {}) }); } catch (e) { return esc(t); }
  }
  // Testo con formule e parole cercate evidenziate.
  function rich(s, words) {
    return s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+\$)/).map(function (part) {
      if (/^\$[\s\S]*\$$/.test(part) && part.length > 2) return tex(part.replace(/^\$+|\$+$/g, ''));
      var f = flat(part), marks = [];
      words.forEach(function (w) { var i = -1; while ((i = f.indexOf(w, i + 1)) >= 0) marks.push([i, i + w.length]); });
      marks.sort(function (a, b) { return a[0] - b[0]; });
      var html = '', pos = 0;
      marks.forEach(function (m) { if (m[0] < pos) return; html += esc(part.slice(pos, m[0])) + '<mark>' + esc(part.slice(m[0], m[1])) + '</mark>'; pos = m[1]; });
      return html + esc(part.slice(pos));
    }).join('');
  }
  function snippet(s, words) {
    var at = -1;
    words.forEach(function (w) { var i = s.fx.indexOf(w); if (i >= 0 && (at < 0 || i < at)) at = i; });
    if (at < 0) at = 0;
    // Il taglio cade sempre tra una parola e l'altra e mai dentro una formula.
    var parts = s.text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+\$|\s+)/).filter(Boolean), pos = 0, a = 0, i;
    for (i = 0; i < parts.length; i++) { if (pos + parts[i].length > at) break; pos += parts[i].length; }
    a = i; var back = 0;
    while (a > 0 && back < 40) back += parts[--a].length;
    var out = '', b = a;
    while (b < parts.length && (out.length < 150 || b <= i)) out += parts[b++];
    return (a > 0 ? '… ' : '') + rich(out, words) + (b < parts.length ? ' …' : '');
  }
  var VUOTE = /^(di|a|da|in|con|su|per|tra|fra|e|o|il|lo|la|i|gli|le|un|uno|una|del|dello|della|dell|dei|degli|delle|al|alla|nel|nella|sul|sulla)$/;
  function find(ix, q, subject) {
    var words = flat(q).split(/[\s'’]+/).filter(function (w) { return w.length > 1 && !VUOTE.test(w); });
    if (!words.length) return null;
    // "autovalori" trova anche "autovalore": si toglie la vocale finale delle parole lunghe
    var stems = words.map(function (w) { return w.length > 5 ? w.replace(/[aeiou]$/, '') : w; });
    var phrase = flat(q).trim();
    function all(t) { return stems.every(function (w) { return t.indexOf(w) >= 0; }); }
    var boxes = ix.boxes.filter(function (x) { return all(x.ft); }).map(function (x) {
      return { x: x.b, n: (x.ft === phrase ? 9 : x.ft.indexOf(phrase) === 0 ? 5 : 0) + (x.b.subject === subject ? 4 : 0) - x.ft.length / 100 };
    }).sort(function (a, b) { return b.n - a.n; });
    var peso = { 'basi-teoria': 3, formulario: 2, 'esami-simili': 1.5, 'esami-svolti': 1.5, '': 0 };
    var secs = ix.secs.filter(function (s) { return all(s.ft + ' ' + s.fx); }).map(function (s) {
      return { x: s, n: (all(s.ft) ? 10 : 0) + (s.fx.indexOf(phrase) >= 0 ? 3 : 0) + (s.subject === subject ? 4 : 0) + peso[s.pg.id] };
    }).sort(function (a, b) { return b.n - a.n; });
    return { words: stems, boxes: boxes, secs: secs };
  }
  var lastQuery = '', pending = null;
  function openSearch() {
    var here = info(curPath).subject, only = false, timer;
    var body = openSheet('Cerca', 'st-cerca');
    var box = make('div', 'st-q', '<input type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Teorema, definizione, parola…" aria-label="Cerca">' +
      (here ? '<label><input type="checkbox"> Solo in ' + esc(nome(here)) + '</label>' : ''));
    var res = make('div', 'st-res');
    body.appendChild(box); body.appendChild(res);
    var input = $('input[type=search]', box), chk = $('input[type=checkbox]', box);
    input.value = lastQuery;
    function run() {
      lastQuery = input.value;
      if (lastQuery.trim().length < 2) { res.innerHTML = '<p class="st-muted">Scrivi almeno due lettere. Per esempio: <i>Lagrange</i>, <i>base ortonormale</i>, <i>convergenza dominata</i>.</p>'; return; }
      if (!res.firstChild) res.innerHTML = '<p class="st-muted">Cerco…</p>';
      var q = lastQuery;
      buildSearch().then(function (ix) {
        if (q !== input.value) return;
        var r = find(ix, q, here);
        if (!r) { res.innerHTML = ''; return; }
        var ok = function (o) { return !only || o.x.subject === here; };
        var bs = r.boxes.filter(ok), ss = r.secs.filter(ok);
        if (!bs.length && !ss.length) { res.innerHTML = '<p class="st-muted">' + (ix.secs.length ? 'Nessun risultato per «' + esc(q) + '». Prova con una parola sola.' : 'Le pagine non si caricano: controlla la connessione.') + '</p>'; return; }
        res.innerHTML = (bs.length ? '<h4>Definizioni e teoremi</h4>' + bs.slice(0, 6).map(function (o) {
          var b = o.x;
          return '<button type="button" data-box="' + esc(b.key) + '"><small class="' + b.type.toLowerCase() + '">' + (b.type === 'DEF' ? 'Definizione' : 'Teorema') + ' · ' + esc(nome(b.subject)) + '</small><b>' + rich(b.title, r.words) + '</b></button>';
        }).join('') : '') + (ss.length ? '<h4>Nelle pagine <span>' + ss.length + '</span></h4>' + ss.slice(0, 25).map(function (o) {
          var s = o.x;
          return '<button type="button" data-sec="/' + s.subject + '/' + s.pg.id + '" data-k="' + s.k + '"><small>' + s.pg.tipo + ' · ' + esc(nome(s.subject)) + '</small><b>' + rich(s.title, r.words) + '</b><p>' + snippet(s, r.words) + '</p></button>';
        }).join('') + (ss.length > 25 ? '<p class="st-muted">Sono i primi 25 su ' + ss.length + ': aggiungi una parola per restringere.</p>' : '') : '');
      });
    }
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 160); });
    if (chk) chk.addEventListener('change', function () { only = chk.checked; run(); });
    res.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      closeSheet();
      closeSidebar();
      if (b.dataset.box) { if (R.open) R.open(b.dataset.box); return; }
      var k = +b.dataset.k;
      if (normPath(b.dataset.sec) === curPath) { goHead(k); return; }
      pending = { path: normPath(b.dataset.sec), k: k };
      location.hash = '#' + b.dataset.sec;
    });
    run();
    input.focus();
    input.select();
  }
  function closeSidebar() { if (innerWidth < 768 && document.body.classList.contains('close')) { var t = $('.sidebar-toggle'); if (t) t.click(); } }
  function goHead(k) { goTo(heads[k]); }

  /* ───────── 5. Esercizi: riuscito / da rifare ───────── */
  function esKey(h) {
    var i = info(curPath);
    if (i.page !== 'esami-simili' && i.page !== 'esami-svolti') return null;
    var m = headText(h).match(/Esercizio\s+(\d+)/);
    // Negli esercizi simili conta il numero, così si può cambiare il titolo senza perdere il segno.
    return m ? 'studio:es:' + i.subject + '/' + i.page + '#' + (i.page === 'esami-simili' ? m[1] : h.id) : null;
  }
  function markOf(h) {
    var k = esKey(h), v = k && store.json(k);
    return v ? '<em class="' + v.s + '">' + (v.s === 'ok' ? '✓' : '↻') + '</em>' : '';
  }
  function setupExercises() {
    var sec = section(), list = [];
    heads.forEach(function (h) {
      var key = esKey(h);
      if (!key) return;
      var nodes = [h], n = h.nextElementSibling;
      while (n && !/^H[123]$/.test(n.tagName) && !n.classList.contains('docsify-pagination-container')) { nodes.push(n); n = n.nextElementSibling; }
      var hr = nodes[nodes.length - 1].tagName === 'HR' ? nodes[nodes.length - 1] : null;
      var v = make('div', 'st-voto rif-skip', '<span>Com\'è andata?</span><button type="button" data-v="ok">✓ Riuscito</button><button type="button" data-v="no">↻ Da rifare</button>');
      if (hr) sec.insertBefore(v, hr); else nodes[nodes.length - 1].after(v);
      nodes.push(v);
      var es = { h: h, key: key, nodes: nodes, v: v, stars: (headText(h).match(/⭐/g) || []).length, title: headText(h).replace(/\s*⭐+/, ' ·') };
      list.push(es);
      v.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        var old = store.json(key);
        if (old && old.s === b.dataset.v) store.set(key, JSON.stringify({ s: '', t: Date.now() }));
        else store.set(key, JSON.stringify({ s: b.dataset.v, t: Date.now(), n: es.title }));
        paint();
      });
    });
    if (!list.length) return;
    var stars = list.some(function (e) { return e.stars; });
    var f = { stato: '', stelle: 0 };
    var panel = make('div', 'st-filtri rif-skip');
    panel.innerHTML = '<div class="bar"><span></span></div><p></p><div class="st-chips">' +
      '<button type="button" data-s="">Tutti</button><button type="button" data-s="todo">Da fare</button><button type="button" data-s="no">Da rifare</button>' +
      (stars ? '<i></i><button type="button" data-d="1" aria-label="Difficoltà 1">' + T.difficolta(1) + '</button><button type="button" data-d="2" aria-label="Difficoltà 2">' + T.difficolta(2) + '</button><button type="button" data-d="3" aria-label="Difficoltà 3">' + T.difficolta(3) + '</button>' : '') +
      '</div><p class="st-muted st-vuoto" hidden>Nessun esercizio con questi filtri.</p>';
    var first = $('h2', sec);
    if (first) sec.insertBefore(panel, first); else sec.appendChild(panel);
    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if ('s' in b.dataset) f.stato = b.dataset.s;
      if ('d' in b.dataset) f.stelle = f.stelle === +b.dataset.d ? 0 : +b.dataset.d;
      paint(true);
    });
    function paint(refilter) {
      var ok = 0, no = 0, shown = 0;
      list.forEach(function (e) {
        var v = store.json(e.key), s = v ? v.s : '';
        if (s === 'ok') ok++;
        if (s === 'no') no++;
        $$('button', e.v).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === s); });
        e.v.className = 'st-voto rif-skip ' + s;
        if (refilter) {
          var vis = (!f.stato || (f.stato === 'todo' ? !s : s === f.stato)) && (!f.stelle || e.stars === f.stelle);
          e.nodes.forEach(function (n) { n.hidden = !vis; });
          if (vis) shown++;
        }
      });
      $('.bar span', panel).style.width = Math.round(100 * ok / list.length) + '%';
      $('p', panel).innerHTML = '<b>' + ok + '</b> ' + (ok === 1 ? 'riuscito' : 'riusciti') + ' su ' + list.length + (no ? ' · <b>' + no + '</b> da rifare' : '');
      $$('.st-chips button', panel).forEach(function (b) {
        b.setAttribute('aria-pressed', 's' in b.dataset ? b.dataset.s === f.stato : +b.dataset.d === f.stelle);
      });
      if (refilter) { $('.st-vuoto', panel).hidden = shown > 0; track(); }
    }
    paint(false);
  }
  function toRedo() {
    return store.keys('studio:es:').map(function (k) {
      var v = store.json(k), m = k.match(/^studio:es:([^/]+)\/([^#]+)#(.*)$/);
      return v && v.s === 'no' && m ? { subject: m[1], page: m[2], id: m[3], n: v.n || 'Esercizio ' + m[3], t: v.t } : null;
    }).filter(Boolean).sort(function (a, b) { return a.t - b.t; });
  }

  /* ───────── 6. Ripasso a carte ─────────
     Una carta per ogni riquadro con titolo. Intervalli crescenti: chi risponde "La so"
     sale di un gradino, "Quasi" resta lì e torna domani, "Non la so" riparte da zero. */
  var GIORNI = [1, 3, 7, 16, 35, 90], NUOVE = 10, SESSIONE = 20;
  function deck(subject) {
    return (R.load ? R.load() : Promise.resolve(null)).then(function (ix) {
      if (!ix) return [];
      return Object.keys(ix.boxes).map(function (k) { return ix.boxes[k]; }).filter(function (b) {
        // I teoremi senza titolo non hanno una domanda chiara: restano fuori.
        return (!subject || b.subject === subject) && (b.rawTitle || (b.type === 'DEF' && b.title));
      });
    });
  }
  function card(b) { return store.json('studio:card:' + b.key); }
  function endOfDay() { var d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); }
  function stats(cards) {
    var s = { due: [], fresh: [], known: 0 }, end = endOfDay();
    cards.forEach(function (b) { var c = card(b); if (!c) s.fresh.push(b); else { if (c.d <= end) s.due.push(b); if (c.b >= 3) s.known++; } });
    s.due.sort(function (a, b) { return card(a).d - card(b).d; });
    return s;
  }
  function answer(b, v) {
    var c = card(b) || { b: 0 };
    c.b = v === 2 ? Math.min(c.b + 1, GIORNI.length) : v === 1 ? c.b : 0;
    var d = new Date();
    d.setHours(8, 0, 0, 0);
    d.setDate(d.getDate() + (v === 2 ? GIORNI[c.b - 1] : 1));
    c.d = d.getTime();
    c.t = Date.now();
    store.set('studio:card:' + b.key, JSON.stringify(c));
  }
  function render(md, subject) { return R.renderMd ? R.renderMd(md, subject) : esc(md); }

  function buildReview(el, subject) {
    el.innerHTML = '<p class="st-muted">Preparo le carte…</p>';
    deck(null).then(function (all) {
      if (!el.isConnected) return;
      if (!all.length) { el.innerHTML = '<p>Le carte non si caricano: controlla la connessione e riapri la pagina.</p>'; return; }
      subject && nome(subject) ? intro(el, all, subject) : choose(el, all);
    });
  }
  function choose(el, all) {
    section().classList.remove('st-sessione');
    var tot = stats(all);
    el.innerHTML = (tot.due.length ? '<button type="button" class="st-big" data-m="">Ripassa le carte in scadenza oggi <b>' + tot.due.length + '</b></button>' : '') +
      '<div class="st-mazzi">' + esami().map(function (e) {
        var cs = all.filter(function (b) { return b.subject === e.slug; }), s = stats(cs), pct = cs.length ? Math.round(100 * s.known / cs.length) : 0;
        return '<a data-materia="' + e.slug + '" href="#/ripasso?materia=' + e.slug + '"><i>' + window.Motivi(e.slug) + '</i><b>' + esc(e.nome) + '</b><div class="bar"><span style="width:' + pct + '%"></span></div>' +
          '<small>' + (s.due.length ? '<em>' + s.due.length + ' da ripassare</em> · ' : '') + s.known + ' / ' + cs.length + ' imparate</small></a>';
      }).join('') + '</div>';
    var big = $('.st-big', el);
    if (big) big.addEventListener('click', function () { session(el, tot.due.slice(0, SESSIONE), function () { choose(el, all); }); });
  }
  function intro(el, all, subject) {
    section().classList.remove('st-sessione');
    var cs = all.filter(function (b) { return b.subject === subject; }), s = stats(cs);
    var today = s.due.slice(0, SESSIONE), fresh = s.fresh.slice(0, Math.max(0, Math.min(NUOVE, SESSIONE - today.length)));
    var n = today.length + fresh.length;
    var tipi = {}; // sezioni della teoria, per ripassare un solo argomento
    cs.forEach(function (b) { if (b.sectionTitle) (tipi[b.sectionTitle] = tipi[b.sectionTitle] || []).push(b); });
    el.innerHTML = '<p><a href="#/ripasso">← Tutte le materie</a></p><h2>' + esc(nome(subject)) + '</h2>' +
      '<div class="st-conti"><div><b>' + s.due.length + '</b>da ripassare</div><div><b>' + s.fresh.length + '</b>mai viste</div><div><b>' + s.known + '</b>imparate</div></div>' +
      (n ? '<button type="button" class="st-big">Inizia: ' + plurale(n, 'carta', 'carte') + '</button>' :
        '<p>Per oggi hai finito. Le prossime carte tornano nei prossimi giorni.</p>') +
      '<details><summary>Ripassa un solo argomento</summary><div class="st-arg">' + Object.keys(tipi).map(function (t) {
        return '<button type="button" data-t="' + esc(t) + '">' + rich(t, []) + '<small>' + tipi[t].length + '</small></button>';
      }).join('') + '</div></details>';
    function back() { intro(el, all, subject); }
    var big = $('.st-big', el);
    if (big) big.addEventListener('click', function () { session(el, today.concat(fresh), back); });
    $('.st-arg', el).addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) session(el, tipi[b.dataset.t].slice(), back);
    });
  }
  function session(el, queue, back) {
    var subject0 = queue[0].subject, total = queue.length, done = 0, first = { ok: 0, no: 0 }, seen = {};
    section().classList.add('st-sessione'); // durante le carte restano solo le carte
    function next() {
      if (!queue.length) {
        el.innerHTML = '<div class="st-fine">' + window.Motivi(subject0) + '<h2>Sessione finita</h2><p><b>' + first.ok + '</b> su ' + total + ' ricordate al primo colpo.' +
          (first.no ? ' Le altre tornano domani.' : '') + '</p><button type="button" class="st-big">Continua</button></div>';
        $('.st-big', el).addEventListener('click', back);
        window.scrollTo(0, 0);
        return;
      }
      var b = queue.shift(), def = b.type === 'DEF';
      var titolo = b.rawTitle || b.title;
      el.innerHTML = '<div class="st-prog"><button type="button" class="st-esci">✕ Esci</button><div class="bar"><span style="width:' + Math.round(100 * done / total) + '%"></span></div><small>' + done + ' / ' + total + '</small></div>' +
        '<div class="st-carta ' + b.type.toLowerCase() + '"><small>' + (def ? 'Definizione' : 'Teorema') + ' · ' + esc(nome(b.subject)) + '</small>' +
        '<h3>' + render(titolo, b.subject).replace(/^\s*<p>|<\/p>\s*$/g, '') + '</h3>' +
        '<p class="st-dom">' + (def ? 'Dai la definizione, a voce o su carta.' : 'Enuncia ipotesi e tesi, a voce o su carta.') + '</p>' +
        '<div class="st-retro" hidden></div></div>' +
        '<div class="st-azioni"><button type="button" class="st-big" data-v="mostra">Mostra la risposta</button></div>';
      window.scrollTo(0, 0);
      $('.st-esci', el).addEventListener('click', back);
      var act = $('.st-azioni', el);
      act.addEventListener('click', function (e) {
        var x = e.target.closest('button');
        if (!x) return;
        if (x.dataset.v === 'mostra') {
          var r = $('.st-retro', el);
          r.innerHTML = render(b.md, b.subject);
          if (R.link) R.link(r, b.subject, b.key);
          r.appendChild(make('p', '', '<a href="#/' + b.subject + '/basi-teoria?id=rif-' + b.id + '">Apri nella teoria</a>'));
          r.hidden = false;
          $('.st-dom', el).hidden = true;
          act.innerHTML = '<button type="button" data-v="0" class="no">Non la so</button><button type="button" data-v="1" class="meh">Quasi</button><button type="button" data-v="2" class="ok">La so</button>';
          return;
        }
        var v = +x.dataset.v;
        if (!seen[b.key]) { // conta solo la prima risposta: rivedere subito la carta non la promuove
          seen[b.key] = true;
          answer(b, v);
          first[v === 2 ? 'ok' : 'no']++;
        }
        if (v === 0) queue.splice(Math.min(4, queue.length), 0, b); else done++;
        next();
      });
    }
    next();
  }

  /* ───────── Home: riprendi e oggi ───────── */
  // Ultime pagine lette, dalla più recente
  function recenti() {
    var pos = positions();
    return Object.keys(pos).filter(function (k) { return info(k).subject; }).sort(function (a, b) { return pos[b].t - pos[a].t; }).map(function (k) {
      var i = info(k), pg = PAGINE.filter(function (p) { return p.id === i.page; })[0];
      return { k: k, i: i, id: pos[k].id, s: pos[k].s, dove: nome(i.subject) + (pg ? ' · ' + pg.nome : '') };
    });
  }
  // Testata della pagina: il titolo del file Markdown passa qui, nell'articolo resta nascosto.
  function paintHero(i) {
    var h1 = heads[0] && heads[0].tagName === 'H1' ? heads[0] : null, o = null, slug = i.subject;
    if (h1 && i.subject) {
      var e = esami().filter(function (x) { return x.slug === i.subject; })[0], home = i.page === '';
      o = { motivo: slug, titolo: home ? e.nome : headText(h1).replace(/^.*?\s[–-]\s/, '').replace(/^[^\p{L}]+/u, ''), su: home ? '' : '<a class="su" href="#/' + slug + '/">' + esc(e.nome) + '</a>' };
      if (home) {
        o.giu = '<p class="giu">' + e.cfu + ' CFU · codice ' + esc(e.codice) + '<br>' + (e.data ? 'Appello del ' + new Date(e.data + 'T09:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Data dell\'appello da fissare') + '</p>';
        var tab = $('table', section()); // CFU, codice e data sono già nella testata
        if (tab && /CFU/.test(tab.textContent)) {
          var utile = tab.rows[1] && tab.rows[1].cells[3] ? tab.rows[1].cells[3].textContent.trim() : '';
          if (/\p{L}/u.test(utile)) o.giu = o.giu.replace('</p>', '<br>Utile anche per ' + esc(utile) + '</p>');
          tab.hidden = true;
        }
      }
    } else if (h1 && $('#dashboard')) {
      var p = recenti()[0];
      slug = p ? p.i.subject : 'analisi-2';
      o = p ? { casa: true, motivo: slug, su: '<p class="su">' + esc(p.dove.replace(/ · Esercizi$/, '') + (/^Esercizio \d+ · /.test(p.s) ? ' · ' + p.s.split(' · ')[0] : '')) + '</p>', titolo: p.s.replace(/^Esercizio \d+ · /, ''), giu: '<a class="vai" href="#' + esc(p.k) + '?id=' + encodeURIComponent(p.id) + '">Riprendi a leggere</a>' }
        : { casa: true, motivo: slug, titolo: 'Studio Matematica', giu: '<p class="giu">' + esami().length + ' esami da preparare. Scegli una materia e comincia.</p><a class="vai" href="#/piano-esami">Da dove inizio?</a>' };
    }
    if (h1) { h1.hidden = !!o; if (!o) T.deEmoji(h1); }
    T.testata(o);
    T.colore(slug || (curPath === '/ripasso' ? (location.hash.match(/materia=([a-z0-9-]+)/) || [])[1] : null));
  }

  function paintHome() {
    var r = $('#resume'), o = $('#oggi');
    if (r) {
      var last = recenti().slice(1, 3);
      r.className = 'st-altre rif-skip';
      r.innerHTML = last.map(function (p) {
        return '<a data-materia="' + p.i.subject + '" href="#' + esc(p.k) + '?id=' + encodeURIComponent(p.id) + '"><i>' + window.Motivi(p.i.subject) + '</i><div><small>' + esc(p.dove) + '</small><b>' + esc(p.s) + '</b></div></a>';
      }).join('');
    }
    if (o) {
      var redo = toRedo();
      deck(null).then(function (all) {
        if (!o.isConnected) return;
        var due = stats(all).due.length;
        o.innerHTML = '<a href="#/ripasso"><i>' + I('ripasso') + '</i><div><b>' + (due ? plurale(due, 'carta da ripassare', 'carte da ripassare') + ' oggi' : 'Ripassa definizioni e teoremi') + '</b><small>' +
          (due ? 'Definizioni e teoremi in scadenza' : plurale(all.length, 'carta', 'carte') + ' dalla teoria, a intervalli crescenti') + '</small></div></a>' +
          (redo.length ? '<details><summary>↻ ' + plurale(redo.length, 'esercizio da rifare', 'esercizi da rifare') + '</summary>' + redo.slice(0, 12).map(function (e, n) {
            return '<a href="#/' + e.subject + '/' + e.page + '" data-n="' + n + '"><small>' + esc(nome(e.subject)) + '</small> ' + esc(e.n) + '</a>';
          }).join('') + '</details>' : '');
        $$('[data-n]', o).forEach(function (a) {
          a.addEventListener('click', function () { var e = redo[+a.dataset.n]; pending = { path: '/' + e.subject + '/' + e.page, es: 'studio:es:' + e.subject + '/' + e.page + '#' + e.id }; });
        });
      });
    }
  }

  /* ───────── 7. Trasferire i progressi ───────── */
  function exportCode() {
    var o = {};
    store.keys('studio:').forEach(function (k) { o[k] = store.get(k); });
    var bytes = new TextEncoder().encode(JSON.stringify(o)), s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return 'STUDIO1:' + btoa(s);
  }
  // Unisce senza cancellare: spunte = basta averle su un dispositivo; carte ed esercizi = vince il più recente.
  function importCode(code) {
    var m = code.replace(/\s+/g, '').match(/^STUDIO1:([A-Za-z0-9+/=]+)$/);
    if (!m) throw new Error('formato');
    var o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1]), function (c) { return c.charCodeAt(0); })));
    var n = 0;
    Object.keys(o).forEach(function (k) {
      var v = o[k], mine = store.get(k);
      if (k.indexOf('studio:') !== 0 || typeof v !== 'string' || v === mine) return;
      if (/^studio:(task|check|tappa):/.test(k)) { if (v === '1') { store.set(k, v); n++; } return; }
      if (/^studio:(card|es):/.test(k)) {
        var a = JSON.parse(v), b = store.json(k);
        if (a && typeof a.t === 'number' && (!b || a.t > b.t)) { store.set(k, v); n++; }
        return;
      }
      if (k === 'studio:pos') {
        var pa = JSON.parse(v) || {}, pb = positions();
        Object.keys(pa).forEach(function (p) { if (/^\/[a-z0-9-]+\//.test(p) && pa[p] && (!pb[p] || pa[p].t > pb[p].t)) pb[p] = pa[p]; });
        store.set(k, JSON.stringify(pb));
      }
    });
    return n;
  }
  function buildTransfer(el) {
    el.innerHTML = '<button type="button" class="st-big" data-a="copia">1. Copia i progressi da questo dispositivo</button>' +
      '<label for="st-in">2. Sull\'altro dispositivo, incolla qui il codice</label>' +
      '<textarea id="st-in" rows="3" placeholder="STUDIO1:…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>' +
      '<button type="button" class="st-big chiaro" data-a="importa">Aggiungi i progressi</button><p role="status"></p>';
    var ta = $('textarea', el), msg = $('p', el);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.a === 'copia') {
        var code = exportCode();
        var fall = function () { ta.value = code; ta.focus(); ta.select(); msg.textContent = 'Il codice è nel riquadro: selezionalo tutto e copialo.'; };
        if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { msg.textContent = 'Copiato. Ora apri il sito sull\'altro dispositivo e incollalo in questa pagina.'; }, fall); else fall();
      } else {
        try { var n = importCode(ta.value); msg.textContent = n ? 'Fatto: ' + plurale(n, 'elemento aggiornato', 'elementi aggiornati') + '.' : 'I progressi erano già aggiornati.'; ta.value = ''; }
        catch (err) { msg.textContent = 'Il codice non è completo: ricopialo dall\'inizio alla fine.'; }
      }
    });
  }

  /* ───────── Collegamento a Docsify ───────── */
  function plugin(hook, vm) {
    hook.doneEach(function () {
      buildChrome();
      if (!bar) return;
      closeSheet();
      clearTimeout(saveTimer);
      curPath = normPath(vm.route.path);
      var i = info(curPath), q = vm.route.query || {};
      section().classList.remove('st-sessione');
      heads = $$('h1,h2,h3', section());
      current = null;
      lastY = 0;
      paintTabs(i);
      setupExercises();
      paintHero(i);
      paintMaterial(i);
      T.titoli(section());
      T.menu();
      paintSide();
      suHero = null;
      paintNow();
      track();
      paintHome();
      var rv = $('#ripasso'), tr = $('#trasferisci');
      if (rv) buildReview(rv, q.materia);
      if (tr) buildTransfer(tr);
      if (pending && pending.path === curPath) {
        var p = pending;
        setTimeout(function () { p.es ? goTo(heads.filter(function (h) { return esKey(h) === p.es; })[0]) : goHead(p.k); }, 60);
      } else {
        offerResume(curPath, !!q.id);
        // Docsify scorre da solo fino a ?id=... in mezzo secondo: poi si corregge la posizione.
        if (q.id) setTimeout(function () { var t = document.getElementById(q.id); if (t && normPath(vm.route.path) === curPath) goTo(t); }, 650);
      }
      pending = null;
      setTimeout(fixPagination, 0);
      setTimeout(track, 100);
    });
    hook.ready(function () {
      window.addEventListener('scroll', onScroll, { passive: true });
      // Docsify non ridisegna la pagina se cambia solo "?materia=...": ci pensa questo.
      window.addEventListener('hashchange', function () {
        var rv = $('#ripasso'), m = location.hash.match(/^#\/ripasso(?:\.md)?(?:\?(?:.*&)?materia=([a-z0-9-]+))?/);
        if (rv && m) { T.colore(m[1]); buildReview(rv, m[1]); window.scrollTo(0, 0); }
      });
    });
  }

  /* ---------- Versione nuova del sito ---------- */
  // Una scheda lasciata aperta (o l'app nella schermata Home) resta alla versione con cui è stata caricata.
  // Su GitHub Pages "Last-Modified" cambia a ogni pubblicazione: se cambia, si propone di ricaricare.
  function watchUpdates() {
    var base = null, last = 0;
    function check() {
      if (document.hidden || Date.now() - last < 60000) return;
      last = Date.now();
      fetch('index.html', { method: 'HEAD', cache: 'no-store' }).then(function (r) {
        var v = r.ok && r.headers.get('Last-Modified');
        if (!v) return;
        if (!base) base = v;
        else if (v !== base && !$('.st-update')) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'st-update';
          b.textContent = 'Il sito è stato aggiornato. Ricarica';
          b.addEventListener('click', function () { location.reload(); });
          document.body.appendChild(b);
        }
      }).catch(function () { last = 0; });
    }
    check();
    document.addEventListener('visibilitychange', check);
    window.addEventListener('pageshow', check);
    setInterval(check, 5 * 60000);
  }
  if (window.fetch) window.addEventListener('load', watchUpdates);

  cfg.plugins = (cfg.plugins || []).concat([plugin]);
})();
