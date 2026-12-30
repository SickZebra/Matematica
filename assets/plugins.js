/* Plugin del workspace: formule KaTeX, checklist cliccabili, dashboard. */
(function () {
  var cfg = window.$docsify;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ───────── 1. Formule: $...$ e $$...$$ con KaTeX ─────────
     Le formule vengono sostituite da segnaposto PRIMA del Markdown (così _ * \\ non
     vengono rovinati) e renderizzate DOPO. Funziona anche dentro > [!TIP] e <details>. */
  function mathPlugin(hook) {
    var rendered = [];
    function render(tex, display) {
      try {
        return katex.renderToString(tex, {
          displayMode: display, throwOnError: false, macros: Object.assign({}, cfg.katexMacros || {})
        });
      } catch (e) { return '<code>' + tex + '</code>'; }
    }
    hook.beforeEach(function (md) {
      rendered = [];
      var codes = [];
      md = md.replace(/(```[\s\S]*?```|`[^`\n]+`)/g, function (m) {
        codes.push(m); return '⁣C' + (codes.length - 1) + '⁣';
      });
      md = md.replace(/\\\$/g, '⁣S⁣');
      md = md.replace(/\$\$([\s\S]+?)\$\$/g, function (m, tex) {
        tex = tex.replace(/^[ \t]*>[ \t]?/gm, ''); // formule dentro i riquadri > [!TIP]
        rendered.push({ html: render(tex, true), display: true });
        return 'KTX' + (rendered.length - 1) + 'XTK';
      });
      md = md.replace(/\$([^\s$](?:[^$\n]*?[^\s$])?)\$/g, function (m, tex) {
        rendered.push({ html: render(tex, false), display: false });
        return 'KTX' + (rendered.length - 1) + 'XTK';
      });
      md = md.replace(/⁣S⁣/g, '&#36;');
      md = md.replace(/⁣C(\d+)⁣/g, function (m, i) { return codes[+i]; });
      return md;
    });
    hook.afterEach(function (html) {
      html = html.replace(/<p>\s*KTX(\d+)XTK\s*<\/p>/g, function (m, i) {
        return '<div class="math-block">' + rendered[+i].html + '</div>';
      });
      return html.replace(/KTX(\d+)XTK/g, function (m, i) {
        var r = rendered[+i];
        return r.display ? '<span class="math-block">' + r.html + '</span>' : r.html;
      });
    });
  }

  /* ───────── 2. Checklist cliccabili (programma d'esame) ─────────
     "- [ ] argomento" diventa una casella che puoi spuntare. Lo stato resta salvato
     su questo dispositivo, legato al TESTO dell'argomento (non alla posizione), così
     aggiungere o riordinare voci non sposta le spunte.
     "- [x]" nel file = fatto per sempre, su tutti i dispositivi: vince sempre sul
     dispositivo e la casella non si può togliere dal sito. */
  var TASK_RE = /^\s*[-*+]\s+\[( |x|X)\]\s+(.*)$/;

  // Righe "- [ ]" / "- [x]" del Markdown sorgente, saltando i blocchi di codice.
  function parseTasks(md) {
    var tasks = [], inFence = false;
    md.split('\n').forEach(function (line) {
      if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; return; }
      if (inFence) return;
      var m = line.match(TASK_RE);
      if (m) tasks.push({ text: m[2].replace(/\s+/g, ' ').trim(), fileDone: m[1] !== ' ' });
    });
    return tasks;
  }
  function keyFor(file, text) { return 'studio:task:' + file + ':' + text; }
  function oldKeyFor(file, i) { return 'studio:check:' + file + ':' + i; }

  // Stato di una voce: il file vince; altrimenti lo stato salvato sul dispositivo.
  // Migra una volta le vecchie chiavi per posizione (studio:check:file:i).
  function taskDone(file, i, task) {
    if (task.fileDone) return true;
    var key = keyFor(file, task.text);
    var saved = store.get(key);
    if (saved === null) {
      var old = store.get(oldKeyFor(file, i));
      if (old !== null) { store.set(key, old); saved = old; }
    }
    return saved === '1';
  }
  function routeOf(vm) { return (vm.route.file || '').replace(/^\//, ''); }

  function checklistPlugin(hook, vm) {
    var tasks = [];
    // Gira prima del plugin delle formule: legge il testo originale delle voci.
    hook.beforeEach(function (md) { tasks = parseTasks(md); return md; });
    hook.doneEach(function () {
      var file = routeOf(vm);
      var boxes = document.querySelectorAll('.markdown-section input[type=checkbox]');
      if (boxes.length !== tasks.length) return; // struttura inattesa: non salvare nulla di sbagliato
      boxes.forEach(function (box, i) {
        var task = tasks[i];
        box.checked = taskDone(file, i, task);
        box.disabled = task.fileDone;
        if (task.fileDone) box.title = 'Segnato come fatto nel file';
        var li = box.closest('li');
        if (li) { li.classList.add('task'); li.classList.toggle('done', box.checked); }
        box.addEventListener('change', function () {
          store.set(keyFor(file, task.text), box.checked ? '1' : '0');
          if (li) li.classList.toggle('done', box.checked);
          updateLocalBar(boxes);
        });
      });
      if (boxes.length) updateLocalBar(boxes);
    });
  }
  function updateLocalBar(boxes) {
    var bar = document.getElementById('page-progress');
    var section = document.querySelector('.markdown-section');
    if (!bar && section) {
      bar = document.createElement('div');
      bar.id = 'page-progress';
      section.insertBefore(bar, section.querySelector('h1') ? section.querySelector('h1').nextSibling : section.firstChild);
    }
    var done = Array.prototype.filter.call(boxes, function (b) { return b.checked; }).length;
    var pct = Math.round(100 * done / boxes.length);
    bar.innerHTML = '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
      '<small>' + done + ' / ' + boxes.length + ' argomenti completati (' + pct + '%)</small>';
  }

  /* ───────── 3. Dashboard nella Home ───────── */
  function countdown(dateStr) {
    if (!dateStr) return { txt: 'Data da fissare', cls: 'muted' };
    var d = new Date(dateStr + 'T00:00:00'), oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    var days = Math.round((d - oggi) / 86400000);
    var fmt = d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' });
    if (days < 0) return { txt: fmt + ' · passato', cls: 'muted' };
    if (days === 0) return { txt: 'OGGI!', cls: 'urgent' };
    return { txt: fmt + ' · tra ' + days + ' gg', cls: days <= 14 ? 'urgent' : (days <= 45 ? 'soon' : '') };
  }

  function progressOf(slug, md) {
    var file = slug + '/README.md';
    var tasks = parseTasks(md), done = 0;
    tasks.forEach(function (t, i) { if (taskDone(file, i, t)) done++; });
    return { done: done, total: tasks.length };
  }

  function dashboardPlugin(hook) {
    hook.doneEach(function () {
      var el = document.getElementById('dashboard');
      if (el) buildDashboard(el);
    });
  }

  function buildDashboard(el) {
    // Prima gli esami con una data, dal più vicino
    function peso(e) { return e.data && countdown(e.data).txt.indexOf('passato') < 0 ? e.data : '9'; }
    var esami = ((window.STUDIO && window.STUDIO.esami) || []).slice().sort(function (a, b) { return peso(a) < peso(b) ? -1 : peso(a) > peso(b) ? 1 : 0; });
    var cfuTot = esami.reduce(function (s, e) { return s + e.cfu; }, 0);
    el.innerHTML =
      '<div class="dash-summary"><h2>Le tue materie</h2><span><b>' + esami.length + '</b> esami · <b>' + cfuTot + '</b> CFU<span id="dash-global"></span></span></div>' +
      '<div class="cards">' + esami.map(function (e) {
        var c = countdown(e.data);
        return '<a class="card" data-materia="' + e.slug + '" href="#/' + e.slug + '/">' + (window.Motivi ? window.Motivi(e.slug) : '') +
          '<span class="card-name">' + e.nome + '</span>' +
          '<small>' + e.cfu + ' CFU' + (e.data ? ' · <span class="' + (c.cls === 'urgent' || c.cls === 'soon' ? 'presto' : '') + '">' + c.txt + '</span>' : '') + '</small>' +
          '<div class="bar"><span id="bar-' + e.slug + '"></span></div><small id="pct-' + e.slug + '">…</small></a>';
      }).join('') + '</div>';

    var tot = { done: 0, total: 0, cfuDone: 0 };
    var pending = esami.length;
    esami.forEach(function (e) {
      fetch(e.slug + '/README.md', { cache: 'no-cache' })
        .then(function (r) { return r.text(); })
        .then(function (md) {
          var p = progressOf(e.slug, md);
          var pct = p.total ? Math.round(100 * p.done / p.total) : 0;
          var bar = document.getElementById('bar-' + e.slug);
          var lab = document.getElementById('pct-' + e.slug);
          if (bar) bar.style.width = pct + '%';
          if (lab) lab.textContent = pct + '% del programma';
          tot.done += p.done; tot.total += p.total; tot.cfuDone += e.cfu * (p.total ? p.done / p.total : 0);
        })
        .catch(function () {})
        .then(function () {
          if (--pending === 0) {
            var g = document.getElementById('dash-global');
            if (g) g.innerHTML = ' · <b>' + Math.round(100 * tot.cfuDone / cfuTot) + '%</b> del programma';
          }
        });
    });
  }

  cfg.plugins = (cfg.plugins || []).concat([checklistPlugin, mathPlugin, dashboardPlugin]);
})();
