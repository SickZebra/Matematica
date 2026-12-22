/* Rimandi cliccabili: definizioni e teoremi a portata di tocco.

   Come funziona
   - All'avvio legge i file basi-teoria.md di tutte le materie e crea un indice dei
     riquadri > [!DEF] e > [!THM] (titolo = testo in grassetto iniziale).
   - In ogni pagina le parole che nominano una definizione o un teorema diventano
     tappabili (prima occorrenza per sezione). Il tocco apre una scheda in basso con
     l'enunciato, i prerequisiti, i punti in cui è usato ("Usato in") e il link al testo.
   - Dentro la scheda i rimandi sono a loro volta tappabili: si seguono le catene e si
     torna indietro con ←.
   - I link a una sezione di basi-teoria.md aprono un'anteprima della sezione.
   - Rimando esplicito nel Markdown: [testo](rif:slug) oppure [testo](rif:materia/slug).
   - Nel riquadro si possono aggiungere sinonimi o fissare l'id:
       > <!-- rif: alias = rango, rango di una matrice; id = rango -->
     Con "alias = -" il riquadro non viene collegato automaticamente; con "locale" il
     titolo non viene collegato dalle altre materie.
   Tutto è calcolato nel browser: nessun indice da rigenerare quando cambi i file. */
(function (root) {
  'use strict';

  /* ═════════════ 1. Parte "pura": analisi del Markdown (testabile in Node) ═════════════ */

  var TYPES = { DEF: 'Definizione', THM: 'Teorema' };

  // Stesso algoritmo di Docsify per gli id dei titoli (con "_" davanti alle cifre).
  function slugHeading(str) {
    return str.trim().toLowerCase()
      .replace(/<[^>]+>/g, '')
      .replace(/[ -⁯⸀-⹿\\'!"#$%&()*+,./:;<=>?@[\]^`{|}~]/g, '')
      .replace(/\s/g, '-').replace(/-+/g, '-')
      .replace(/^(\d)/, '_$1');
  }
  // Testo semplice da Markdown inline (per titoli e confronti).
  function plain(md) {
    return md
      .replace(/\$\$[\s\S]*?\$\$/g, ' ')
      .replace(/\$[^$\n]*\$/g, ' ')
      .replace(/`[^`]*`/g, ' ')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[*_]{1,3}([^*_]+)[*_]{1,3}/g, '$1')
      .replace(/\s+/g, ' ').trim();
  }
  function slugId(str) {
    return plain(str).toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/['’]/g, ' ')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function headingText(line) {
    return line.replace(/^#+\s*/, '').replace(/\s*#+\s*$/, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '');
  }

  var GENERIC = /^(teorema|lemma|corollario|proposizione|definizione|criterio|formula|propriet[aà]|osservazione|esempio|caso|nota|secondo teorema|teorema fondamentale|teorema di struttura|enunciato)$/i;
  var NAMED = /^(?:primo |secondo |terzo )?(?:teorema|teoremi|lemma|criterio|formula|formule|identit[aà]|disuguaglianza|principio|legge|leggi)\s+(?:di|del|della|dei|delle|dello|degli)\s+(.+)$/i;
  // Parole troppo comuni per diventare link da sole (restano raggiungibili dal titolo completo
  // o con un rimando esplicito [testo](rif:...)).
  var STOP = ('aperti aperto chiusi chiuso chiusa base campo classe completa completo composizione ' +
    'costante continua continuo dimensione domini dominio equivalenti esatta eventi finito formule ' +
    'funzione funzioni grado gruppo ideale immagine indice indipendenti interno invariante legge ' +
    'limitato lunghezza misura norma normale nucleo nullo ordine orbita orbite palle periodo positivo ' +
    'posizione potenza primo quoziente relazione relazioni restrizioni segno senza soluzione teoria ' +
    'termini tangente unicità densità derivazione omogenea omogenee classificazione proiezione azione ' +
    'anello estensione algebrica algebrico geometrica atomica canonico cardinale conservazione ' +
    'ortogonale vettoriale invarianza stabile costanti modello script hamilton weierstrass ' +
    'curva curve totale uniforme limite limiti semplice conseguenze grafico sostegno simmetria ' +
    'simmetrie differenziabile flusso area cauchy').split(' ');
  var CROSS = /^(?:primo |secondo |terzo )?(teorema|teoremi|lemma|criterio|formula|formule|identit[aà]|disuguaglianza|principio|legge|leggi|equazione|equazioni|metodo|regola|test)\s/i;
  var LEADING = /^(per|in|che|non|nello|nella|ogni|a|ad|di|il|la|lo|le|gli|un|una|se|con|da|ben)\s/i;

  // Termini che richiamano un riquadro: titolo, nome proprio, termini in grassetto delle definizioni.
  function termsFor(box, explicitAlias) {
    var out = [];
    function add(t) {
      t = t.replace(/\s+/g, ' ').replace(/^[\s,;:.]+|[\s,;:.]+$/g, '');
      if (!t || /\$/.test(t) || t.length < 4 || GENERIC.test(t)) return;
      if (/[.]|\s-$/.test(t) || LEADING.test(t)) return;
      if (!/\s/.test(t) && (t.length < 5 || STOP.indexOf(t.toLowerCase()) >= 0)) return;
      if (out.indexOf(t) < 0) out.push(t);
    }
    if (explicitAlias) {
      if (explicitAlias.trim() === '-') return [];
      explicitAlias.split(',').forEach(add);
    }
    if (box.rawTitle && !/\$/.test(box.rawTitle)) {
      var t = plain(box.rawTitle).replace(/[.:]+$/, '');
      var noPar = t.replace(/\s*\([^)]*\)/g, '').trim();
      add(noPar);
      var named = noPar.match(NAMED);
      if (named && /^[A-ZÀ-Ý]/.test(named[1])) add(named[1]);
      if (box.type === 'DEF') {
        // "Base e dimensione" → base, dimensione; "Invertibili, divisori dello zero, domini"
        noPar.split(/,\s*|\s+e\s+/).forEach(function (p) { if (p !== noPar) add(p); });
      }
    }
    if (box.type === 'DEF') {
      // termini definiti: grassetto nel corpo (salvo il titolo)
      var body = box.md.replace(/^\s*\*\*[^*]+\*\*/, '');
      var re = /\*\*([^*$]{4,60})\*\*/g, m;
      while ((m = re.exec(body))) add(plain(m[1]).replace(/[.:]+$/, ''));
    }
    return out;
  }

  function parseTheory(subject, md) {
    var lines = md.split('\n');
    var sections = [], boxes = [], used = {};
    var sec = { slug: '', title: '', boxes: [], prereq: '' };
    var inFence = false, i = 0;
    function uniq(id) {
      var base = id || 'riquadro', k = 1;
      while (used[id]) id = base + '-' + (++k);
      used[id] = true;
      return id;
    }
    while (i < lines.length) {
      var line = lines[i];
      if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
      if (!inFence && /^##\s/.test(line)) {
        var title = headingText(line);
        sec = { slug: slugHeading(title), title: title, boxes: [], prereq: '' };
        sections.push(sec);
        i++; continue;
      }
      var m = !inFence && line.match(/^>\s*\[!(DEF|THM|PREREQ)\]\s*$/i);
      if (m) {
        var type = m[1].toUpperCase(), body = [];
        i++;
        while (i < lines.length && /^>/.test(lines[i])) { body.push(lines[i].replace(/^>\s?/, '')); i++; }
        var text = body.join('\n');
        if (type === 'PREREQ') { sec.prereq = text.trim(); continue; }
        var meta = {};
        text = text.replace(/<!--\s*rif:([\s\S]*?)-->\s*\n?/g, function (all, inner) {
          inner.split(';').forEach(function (kv) {
            var p = kv.split('=');
            if (p.length >= 2) meta[p[0].trim().toLowerCase()] = p.slice(1).join('=').trim();
            else if (p[0].trim()) meta[p[0].trim().toLowerCase()] = true;
          });
          return '';
        }).trim();
        var tm = text.match(/^\*\*([^*]+?)\*\*/);
        var rawTitle = tm ? tm[1].replace(/[.:]\s*$/, '').trim() : '';
        // Senza titolo: si usa il primo termine in grassetto ("L'**ordine** di g è ...")
        var fb = !rawTitle && text.match(/\*\*([^*$]{3,60})\*\*/);
        var label = rawTitle ? plain(rawTitle) : (fb ? plain(fb[1]).replace(/[.:]+$/, '') : '');
        var box = {
          subject: subject, type: type, md: text, rawTitle: rawTitle,
          title: label ? label.charAt(0).toUpperCase() + label.slice(1) : '',
          section: sec.slug, sectionTitle: sec.title
        };
        var nth = sec.boxes.length + 1;
        box.id = uniq(meta.id || (label ? slugId(label) : slugId(sec.title || 'riquadro') + '-' + nth));
        box.key = subject + '/' + box.id;
        box.terms = termsFor(box, typeof meta.alias === 'string' ? meta.alias : '');
        box.local = !!meta.locale;
        sec.boxes.push(box.key);
        boxes.push(box);
        continue;
      }
      i++;
    }
    return { subject: subject, sections: sections, boxes: boxes };
  }

  /* Confronto parola per parola, tollerante a plurali italiani (autovalore/autovalori,
     polinomio/polinomi, caratteristico/caratteristiche), accenti, apostrofi e trattini. */
  var WORD = /[\p{L}\p{N}]+/gu;
  function stem(w) {
    w = w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (w.length >= 4 && /^[a-z]+$/.test(w)) {
      w = w.replace(/[aeiou]{1,2}$/, '');
      w = w.replace(/([cg])h$/, '$1');
    }
    return w;
  }
  function tokens(text) {
    var out = [], m;
    WORD.lastIndex = 0;
    while ((m = WORD.exec(text))) out.push({ s: stem(m[0]), i: m.index, e: m.index + m[0].length });
    return out;
  }
  var SEP = /^[ \t\u00a0'’–-]+$|^\s*\n?\s*$/;

  /* Indice globale. Per materia: termine → riquadro; i termini ambigui (due riquadri
     diversi nella stessa materia) vengono scartati, salvo che uno sia il titolo completo. */
  function buildIndex(parsed) {
    var idx = { boxes: {}, sections: {}, bySubject: {}, cross: {}, subjects: [] };
    var crossCount = {};
    parsed.forEach(function (p) {
      idx.subjects.push(p.subject);
      var terms = {}, clash = {};
      p.sections.forEach(function (s) { idx.sections[p.subject + '#' + s.slug] = Object.assign({ subject: p.subject }, s); });
      p.boxes.forEach(function (b) {
        idx.boxes[b.key] = b;
        b.terms.forEach(function (t, k) {
          var low = tokens(t).map(function (x) { return x.s; }).join(' ');
          if (!low) return;
          var full = k === 0; // il primo termine è il titolo (o il primo alias esplicito)
          if (terms[low] && terms[low].key !== b.key) {
            if (full && !terms[low].full) terms[low] = { key: b.key, full: true };
            else if (!(terms[low].full && !full)) clash[low] = true;
          } else if (!terms[low]) terms[low] = { key: b.key, full: full };
          // Rimandi tra materie diverse: solo titoli completi di risultati con un nome
          // ("Teorema di ...", "Legge di ...", almeno tre parole), mai titoli generici
          if (full && b.type === 'THM' && !b.local && t.split(/\s+/).length >= 3 && CROSS.test(t)) {
            crossCount[low] = (crossCount[low] || 0) + 1;
            idx.cross[low] = b.key;
          }
        });
      });
      Object.keys(clash).forEach(function (k) { delete terms[k]; });
      idx.bySubject[p.subject] = terms;
    });
    Object.keys(crossCount).forEach(function (k) { if (crossCount[k] > 1) delete idx.cross[k]; });
    return idx;
  }

  // Matcher per una pagina della materia `subject` (null = pagine generali).
  function makeMatcher(idx, subject) {
    var map = {};
    Object.keys(idx.cross).forEach(function (t) { map[t] = idx.cross[t]; });
    if (subject && idx.bySubject[subject]) {
      var own = idx.bySubject[subject];
      Object.keys(own).forEach(function (t) { map[t] = own[t].key; });
    }
    var byFirst = {}, n = 0;
    Object.keys(map).forEach(function (t) {
      var words = t.split(' ');
      (byFirst[words[0]] = byFirst[words[0]] || []).push({ words: words, key: map[t] });
      n++;
    });
    if (!n) return null;
    Object.keys(byFirst).forEach(function (k) { byFirst[k].sort(function (a, b) { return b.words.length - a.words.length; }); });
    return {
      // restituisce [{index, length, key}] sul testo dato (occorrenze non sovrapposte)
      find: function (text) {
        var tk = tokens(text), out = [];
        for (var i = 0; i < tk.length; i++) {
          var cands = byFirst[tk[i].s];
          if (!cands) continue;
          for (var c = 0; c < cands.length; c++) {
            var w = cands[c].words, ok = i + w.length <= tk.length;
            for (var j = 1; ok && j < w.length; j++) {
              ok = tk[i + j].s === w[j] && SEP.test(text.slice(tk[i + j - 1].e, tk[i + j].i));
            }
            if (ok) {
              var end = tk[i + w.length - 1].e;
              out.push({ index: tk[i].i, length: end - tk[i].i, key: cands[c].key });
              i += w.length - 1;
              break;
            }
          }
        }
        return out;
      }
    };
  }

  /* "Usato in": per ogni riquadro, le sezioni (di tutte le materie) che lo nominano
     o che lo richiamano con un link rif:. */
  function computeBacklinks(idx, texts) {
    var back = {}, cache = {};
    texts.forEach(function (doc) {
      var matcher = cache[doc.subject] || (cache[doc.subject] = makeMatcher(idx, doc.subject));
      var cur = { slug: '', title: '' }, buf = [];
      function flush() {
        if (!buf.length || /percorso/i.test(cur.title)) { buf = []; return; }
        var txt = buf.join('\n'), seen = {};
        var clean = txt.replace(/\$\$[\s\S]*?\$\$/g, ' ').replace(/\$[^$\n]*\$/g, ' ').replace(/`[^`]*`/g, ' ');
        var own = {};
        (idx.sections[doc.subject + '#' + cur.slug] || { boxes: [] }).boxes.forEach(function (k) { own[k] = true; });
        if (doc.page !== 'basi-teoria') own = {};
        if (matcher) matcher.find(clean).forEach(function (r) { seen[r.key] = true; });
        var rr = /\]\(rif:([^)\s]+)\)/g, m;
        while ((m = rr.exec(txt))) {
          var key = m[1].indexOf('/') > 0 ? m[1] : doc.subject + '/' + m[1];
          if (idx.boxes[key]) seen[key] = true;
        }
        Object.keys(seen).forEach(function (k) {
          if (own[k]) return;
          (back[k] = back[k] || []).push({ subject: doc.subject, page: doc.page, section: cur.slug, title: cur.title });
        });
        buf = [];
      }
      var inFence = false;
      doc.md.split('\n').forEach(function (line) {
        if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
        if (!inFence && /^##\s/.test(line)) {
          flush();
          var t = headingText(line);
          cur = { slug: slugHeading(t), title: t };
          return;
        }
        if (/^#\s/.test(line)) return;
        buf.push(line);
      });
      flush();
    });
    return back;
  }

  var core = {
    slugHeading: slugHeading, slugId: slugId, plain: plain, parseTheory: parseTheory,
    stem: stem, buildIndex: buildIndex, makeMatcher: makeMatcher,
    computeBacklinks: computeBacklinks, TYPES: TYPES
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = core; return; }

  /* ═════════════ 2. Parte nel browser ═════════════ */
  var cfg = root.$docsify;
  var vmRef = null;
  var state = { idx: null, back: null, ready: null, matchers: {}, extra: {}, stack: [] };

  function esami() { return (root.STUDIO && root.STUDIO.esami) || []; }
  function nomeMateria(slug) {
    var e = esami().filter(function (x) { return x.slug === slug; })[0];
    return e ? e.nome : slug;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function getText(url) {
    return fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; });
  }

  // Legge tutte le basi-teoria.md (una volta per sessione; offline le dà il service worker).
  function load() {
    if (state.ready) return state.ready;
    state.ready = Promise.all(esami().map(function (e) {
      return getText(e.slug + '/basi-teoria.md').then(function (md) { return { subject: e.slug, page: 'basi-teoria', md: md }; });
    })).then(function (docs) {
      docs = docs.filter(function (d) { return d.md; });
      state.idx = buildIndex(docs.map(function (d) { return parseTheory(d.subject, d.md); }));
      state.back = computeBacklinks(state.idx, docs);
      return state.idx;
    });
    return state.ready;
  }

  // "Usato in" dagli esercizi e dal formulario della materia: caricati alla prima apertura.
  function loadExtra(subject) {
    if (state.extra[subject]) return state.extra[subject];
    var pages = ['formulario', 'esami-simili', 'esami-svolti', 'README'];
    state.extra[subject] = Promise.all(pages.map(function (pg) {
      return getText(subject + '/' + pg + '.md').then(function (md) { return { subject: subject, page: pg, md: md }; });
    })).then(function (docs) {
      return computeBacklinks(state.idx, docs.filter(function (d) { return d.md; }));
    });
    return state.extra[subject];
  }

  function matcherFor(subject) {
    var k = subject || '_';
    if (!(k in state.matchers)) state.matchers[k] = makeMatcher(state.idx, subject);
    return state.matchers[k];
  }

  function pageInfo(path) {
    var parts = (path || '/').replace(/^\//, '').split('/');
    var subject = esami().some(function (e) { return e.slug === parts[0]; }) ? parts[0] : null;
    var page = subject ? ((parts[1] || 'README').replace(/\.md$/, '') || 'README') : null;
    return { subject: subject, page: page };
  }
  function boxHref(b) { return '#/' + b.subject + '/basi-teoria?id=rif-' + b.id; }
  function sectionHref(subject, page, slug) {
    return '#/' + subject + '/' + (page === 'README' ? '' : page) + (slug ? '?id=' + encodeURIComponent(slug) : '');
  }

  // Risolve "slug" o "materia/slug" (prima nella materia corrente, poi ovunque).
  function resolve(ref, subject) {
    ref = decodeURIComponent(ref.replace(/^rif:/, ''));
    var B = state.idx.boxes;
    if (B[ref]) return ref;
    if (subject && B[subject + '/' + ref]) return subject + '/' + ref;
    var hit = Object.keys(B).filter(function (k) { return k.split('/')[1] === ref; });
    return hit[0] || null;
  }

  /* ───── Markdown → HTML per le schede (stesse formule e link del sito) ───── */
  function renderMd(md, subject) {
    var math = [];
    var macros = Object.assign({}, cfg.katexMacros || {});
    function tex(t, display) {
      try { return root.katex.renderToString(t, { displayMode: display, throwOnError: false, macros: macros }); }
      catch (e) { return '<code>' + esc(t) + '</code>'; }
    }
    // link relativi alla pagina di teoria della materia del riquadro
    md = md.replace(/\]\(#([^)\s]+)\)/g, '](/' + subject + '/basi-teoria.md#$1)');
    md = md.replace(/\$\$([\s\S]+?)\$\$/g, function (m, t) { math.push(tex(t, true)); return 'RIFM' + (math.length - 1) + 'MFIR'; });
    md = md.replace(/\$([^\s$](?:[^$\n]*?[^\s$])?)\$/g, function (m, t) { math.push(tex(t, false)); return 'RIFM' + (math.length - 1) + 'MFIR'; });
    var html = vmRef && vmRef.compiler && vmRef.compiler._marked ? vmRef.compiler._marked(md) : (root.marked ? root.marked(md) : esc(md));
    html = html.replace(/<p>\s*RIFM(\d+)MFIR\s*<\/p>/g, function (m, i) { return '<div class="math-block">' + math[+i] + '</div>'; });
    return html.replace(/RIFM(\d+)MFIR/g, function (m, i) { return math[+i]; });
  }

  /* ───── Collegamenti nel DOM ───── */
  var SKIP = 'a,code,pre,h1,h2,h3,h4,h5,h6,.katex,.math-block,summary,button,input,script,style,.rif-skip,.alert > .title,p.title';

  function markLink(a, key) {
    var b = state.idx.boxes[key];
    a.classList.add('rif', 'rif-' + b.type.toLowerCase());
    a.setAttribute('data-rif', key);
    a.setAttribute('href', boxHref(b));
    a.removeAttribute('target');
    a.removeAttribute('rel');
  }

  // [testo](rif:slug) e link alle sezioni di basi-teoria.md
  function linkExplicit(rootEl, subject, skipBefore) {
    rootEl.querySelectorAll('a[href]').forEach(function (a) {
      if (a.hasAttribute('data-rif') || a.hasAttribute('data-sez')) return;
      if (a.closest('.rif-skip, h1, h2, h3, h4')) return; // titoli e pulsanti restano navigazione normale
      var href = a.getAttribute('href');
      if (/^rif:/.test(href)) {
        var key = resolve(href, subject);
        if (key) markLink(a, key); else a.classList.add('rif-rotto');
        return;
      }
      if (skipBefore && skipBefore(a)) return;
      var m = href.match(/^#\/([^/?#]+)\/basi-teoria(?:\.md)?\?id=([^&]+)/);
      if (m) {
        var id = decodeURIComponent(m[2]);
        if (id.indexOf('rif-') === 0) {
          var k = m[1] + '/' + id.slice(4);
          if (state.idx.boxes[k]) markLink(a, k);
        } else if (state.idx.sections[m[1] + '#' + id]) {
          a.classList.add('rif-sez');
          a.setAttribute('data-sez', m[1] + '#' + id);
        }
      }
    });
  }

  // Parole che nominano un riquadro → link (prima occorrenza per sezione).
  function autoLink(rootEl, subject, exclude) {
    var matcher = matcherFor(subject);
    if (!matcher) return;
    var seen = {};
    if (exclude) seen[exclude] = true;
    var blocks = rootEl.children;
    for (var bi = 0; bi < blocks.length; bi++) {
      var block = blocks[bi];
      if (block.tagName === 'H2') { seen = {}; if (exclude) seen[exclude] = true; continue; }
      if (block.id === 'rif-sheet' || block.classList.contains('rif-skip')) continue;
      var own = block.getAttribute && block.getAttribute('data-rif-own');
      var walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          if (!n.nodeValue || n.nodeValue.length < 4 || !/[\p{L}]{4}/u.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
          var p = n.parentElement;
          return p && !p.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      var nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        var text = node.nodeValue;
        var hits = matcher.find(text).filter(function (h) {
          if (seen[h.key] || h.key === own) return false;
          seen[h.key] = true;
          return true;
        });
        if (!hits.length) return;
        var frag = document.createDocumentFragment(), pos = 0;
        hits.forEach(function (h) {
          if (h.index > pos) frag.appendChild(document.createTextNode(text.slice(pos, h.index)));
          var a = document.createElement('a');
          a.textContent = text.substr(h.index, h.length);
          markLink(a, h.key);
          a.classList.add('rif-auto');
          frag.appendChild(a);
          pos = h.index + h.length;
        });
        if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
        node.parentNode.replaceChild(frag, node);
      });
    }
  }

  function backlinksOf(key) {
    return (state.back && state.back[key]) || [];
  }

  // Nella pagina di teoria: id stabili sui riquadri e pulsante "Collegamenti".
  function decorateTheory(section, subject) {
    var boxes = state.idx ? Object.keys(state.idx.boxes).map(function (k) { return state.idx.boxes[k]; })
      .filter(function (b) { return b.subject === subject; }) : [];
    var els = section.querySelectorAll('.alert.def, .alert.thm');
    if (els.length !== boxes.length) return; // struttura inattesa: meglio non collegare a caso
    els.forEach(function (el, i) {
      var b = boxes[i];
      el.id = 'rif-' + b.id;
      el.setAttribute('data-rif-own', b.key);
      var n = backlinksOf(b.key).length;
      var chip = document.createElement('a');
      chip.className = 'rif-chip rif-skip';
      chip.setAttribute('href', boxHref(b));
      chip.setAttribute('data-rif', b.key);
      chip.textContent = n ? '🔗 Usato in ' + n + (n === 1 ? ' punto' : ' punti') : '🔗 Collegamenti';
      el.appendChild(chip);
    });
  }

  function decoratePage(vm) {
    var section = document.querySelector('.markdown-section');
    if (!section || !state.idx) return;
    var info = pageInfo(vm.route.path);
    // Il "Percorso dei mattoncini" in testa alla teoria resta navigazione normale.
    var h2s = section.querySelectorAll('h2'), skipBefore = null;
    if (info.page === 'basi-teoria' && h2s.length > 1 && /percorso/i.test(h2s[0].textContent)) {
      skipBefore = function (a) { return !!(a.compareDocumentPosition(h2s[1]) & Node.DOCUMENT_POSITION_FOLLOWING); };
    }
    if (info.page === 'basi-teoria') decorateTheory(section, info.subject);
    linkExplicit(section, info.subject, skipBefore);
    autoLink(section, info.subject, null);
    var q = vm.route.query && vm.route.query.id;
    if (q && /^rif-/.test(q)) {
      var t = document.getElementById(q);
      if (t) {
        t.scrollIntoView({ block: 'start' });
        t.classList.add('rif-flash');
        setTimeout(function () { t.classList.remove('rif-flash'); }, 2200);
      }
    }
  }

  /* ───── Scheda in basso (bottom sheet) ───── */
  var sheet;
  function ensureSheet() {
    if (sheet) return sheet;
    sheet = document.createElement('div');
    sheet.id = 'rif-sheet';
    sheet.hidden = true;
    sheet.innerHTML =
      '<div class="rif-backdrop"></div>' +
      '<div class="rif-panel" role="dialog" aria-modal="true" aria-label="Rimando">' +
      '<div class="rif-head"><button type="button" class="rif-back" aria-label="Indietro">←</button>' +
      '<div class="rif-crumbs"></div>' +
      '<button type="button" class="rif-close" aria-label="Chiudi">✕</button></div>' +
      '<div class="rif-body"></div></div>';
    document.body.appendChild(sheet);
    sheet.querySelector('.rif-backdrop').addEventListener('click', close);
    sheet.querySelector('.rif-close').addEventListener('click', close);
    sheet.querySelector('.rif-back').addEventListener('click', function () {
      state.stack.pop();
      show();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });
    return sheet;
  }
  function close() {
    if (!sheet) return;
    sheet.classList.remove('open');
    state.stack = [];
    setTimeout(function () { if (!sheet.classList.contains('open')) sheet.hidden = true; }, 220);
    document.documentElement.classList.remove('rif-lock');
  }
  function open(view) {
    ensureSheet();
    var top = state.stack[state.stack.length - 1];
    if (top && top.kind === view.kind && top.key === view.key) return;
    state.stack.push(view);
    show();
  }
  function viewTitle(v) {
    if (v.kind === 'box') { var b = state.idx.boxes[v.key]; return b.title || TYPES[b.type]; }
    var s = state.idx.sections[v.key]; return s ? s.title : '';
  }
  function show() {
    var v = state.stack[state.stack.length - 1];
    if (!v) return close();
    var body = sheet.querySelector('.rif-body');
    sheet.querySelector('.rif-back').style.visibility = state.stack.length > 1 ? 'visible' : 'hidden';
    // Catena seguita: mostra gli ultimi due passi (← torna indietro di uno)
    var tail = state.stack.slice(-2);
    sheet.querySelector('.rif-crumbs').innerHTML = (state.stack.length > 2 ? '… › ' : '') + tail.map(function (x, i) {
      var t = esc(viewTitle(x));
      return i === tail.length - 1 ? '<b>' + t + '</b>' : '<span>' + t + '</span>';
    }).join(' › ');
    body.innerHTML = v.kind === 'box' ? boxView(v.key) : sectionView(v.key);
    body.scrollTop = 0;
    var subject = v.kind === 'box' ? state.idx.boxes[v.key].subject : state.idx.sections[v.key].subject;
    body.querySelectorAll('.rif-md').forEach(function (el) {
      linkExplicit(el, subject, null);
      autoLink(el, subject, v.kind === 'box' ? v.key : null);
    });
    if (v.kind === 'box') fillUsedIn(body, v.key);
    sheet.hidden = false;
    document.documentElement.classList.add('rif-lock');
    requestAnimationFrame(function () { sheet.classList.add('open'); });
  }

  function boxView(key) {
    var b = state.idx.boxes[key];
    var sec = state.idx.sections[b.subject + '#' + b.section];
    var md = b.rawTitle ? b.md.replace(/^\s*\*\*[^*]+?\*\*\s*/, '') : b.md;
    var html =
      '<div class="rif-kind rif-' + b.type.toLowerCase() + '">' + TYPES[b.type] + ' · ' + esc(nomeMateria(b.subject)) + '</div>' +
      '<h3 class="rif-title">' + esc(b.title || TYPES[b.type]) + '</h3>' +
      '<div class="rif-md rif-content rif-' + b.type.toLowerCase() + '">' + renderMd(md, b.subject) + '</div>';
    if (sec && sec.prereq) {
      html += '<div class="rif-prereq"><div class="rif-label">Prerequisiti</div><div class="rif-md">' + renderMd(sec.prereq, b.subject) + '</div></div>';
    }
    var others = sec ? sec.boxes.filter(function (k) { return k !== key; }) : [];
    html += '<div class="rif-actions">' +
      '<a class="rif-btn" href="' + boxHref(b) + '" data-go="1">📖 Apri nel testo</a>' +
      (sec ? '<a class="rif-btn rif-btn-light" href="#" data-sez="' + esc(b.subject + '#' + b.section) + '">§ ' + esc(sec.title) + '</a>' : '') +
      '</div>';
    html += '<div class="rif-used"><div class="rif-label">Usato in</div><div class="rif-used-list">…</div></div>';
    return html;
  }

  function sectionView(key) {
    var s = state.idx.sections[key];
    if (!s) return '<p>Sezione non trovata.</p>';
    var html = '<div class="rif-kind">Sezione · ' + esc(nomeMateria(s.subject)) + '</div>' +
      '<h3 class="rif-title">' + esc(s.title) + '</h3>';
    if (s.prereq) html += '<div class="rif-prereq"><div class="rif-label">Prerequisiti</div><div class="rif-md">' + renderMd(s.prereq, s.subject) + '</div></div>';
    if (s.boxes.length) {
      html += '<div class="rif-label">In questa sezione</div><ul class="rif-list">' + s.boxes.map(function (k) {
        var b = state.idx.boxes[k];
        return '<li><a class="rif rif-' + b.type.toLowerCase() + '" href="' + boxHref(b) + '" data-rif="' + esc(k) + '">' +
          '<span class="rif-tag">' + (b.type === 'DEF' ? 'Def' : 'Thm') + '</span> ' + esc(b.title || TYPES[b.type]) + '</a></li>';
      }).join('') + '</ul>';
    }
    html += '<div class="rif-actions"><a class="rif-btn" data-go="1" href="' + sectionHref(s.subject, 'basi-teoria', s.slug) + '">📖 Vai alla sezione</a></div>';
    return html;
  }

  function usedItem(u) {
    var where = u.page === 'basi-teoria' ? 'Teoria' : ({ formulario: 'Formulario', 'esami-simili': 'Esercizi simili', 'esami-svolti': 'Esami svolti', README: 'Programma' }[u.page] || u.page);
    var sezKey = u.subject + '#' + u.section;
    var attrs = u.page === 'basi-teoria' && state.idx.sections[sezKey]
      ? ' data-sez="' + esc(sezKey) + '"' : ' data-go="1"';
    return '<li><a href="' + sectionHref(u.subject, u.page, u.section) + '"' + attrs + '>' +
      '<small>' + esc(where) + '</small> ' + esc(u.title || nomeMateria(u.subject)) + '</a></li>';
  }
  function fillUsedIn(body, key) {
    var b = state.idx.boxes[key];
    var list = body.querySelector('.rif-used-list');
    function paint(extra) {
      if (!list.isConnected) return;
      var all = backlinksOf(key).concat(extra || []);
      if (!all.length) { list.innerHTML = '<p class="rif-muted">Per ora nessun altro punto lo richiama.</p>'; return; }
      var groups = {};
      all.forEach(function (u) { (groups[u.subject] = groups[u.subject] || []).push(u); });
      var order = Object.keys(groups).sort(function (x, y) { return (x === b.subject ? -1 : 0) - (y === b.subject ? -1 : 0); });
      list.innerHTML = order.map(function (s) {
        return (order.length > 1 || s !== b.subject ? '<div class="rif-group">' + esc(nomeMateria(s)) + '</div>' : '') +
          '<ul class="rif-list">' + groups[s].map(usedItem).join('') + '</ul>';
      }).join('');
    }
    paint(null);
    loadExtra(b.subject).then(function (extraBack) { paint(extraBack[key] || []); });
  }

  // Un solo gestore per tutti i tocchi su rimandi (pagina e scheda).
  function onClick(e) {
    var a = e.target.closest && e.target.closest('a[data-rif], a[data-sez], #rif-sheet a[data-go], #rif-sheet a[href^="#/"]');
    if (!a || !state.idx) return;
    var inSheet = !!a.closest('#rif-sheet');
    if (a.hasAttribute('data-rif')) {
      e.preventDefault();
      open({ kind: 'box', key: a.getAttribute('data-rif') });
    } else if (a.hasAttribute('data-sez')) {
      e.preventDefault();
      open({ kind: 'sez', key: a.getAttribute('data-sez') });
    } else if (inSheet) {
      close(); // link normale nella scheda: si naviga e la scheda si chiude
    }
  }

  function plugin(hook, vm) {
    vmRef = vm;
    load();
    hook.doneEach(function () {
      var path = vm.route.path;
      close();
      load().then(function () { if (vm.route.path === path) decoratePage(vm); });
    });
  }

  if (cfg) {
    document.addEventListener('click', onClick);
    cfg.plugins = (cfg.plugins || []).concat([plugin]);
    // Usati da studio-app.js (ricerca e ripasso)
    core.load = load;
    core.renderMd = renderMd;
    core.link = function (el, subject, own) { linkExplicit(el, subject, null); autoLink(el, subject, own); };
    core.open = function (key) { open({ kind: 'box', key: key }); };
  }
  root.Rimandi = core;
})(this);
