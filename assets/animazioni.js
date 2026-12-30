/* Animazioni interattive del workspace.
   In una pagina Markdown basta scrivere (con una riga vuota prima e dopo):

     <div class="anim" data-anim="gradiente"></div>

   Attributi facoltativi: data-preset="..." (configurazione iniziale), data-titolo="...".
   Tutto è disegnato su <canvas> da questo file: niente video da scaricare, funziona
   offline, si adatta a iPhone/iPad (tocco, trascinamento, tema chiaro/scuro).
   Le scene sono in assets/animazioni-scene.js. */
(function () {
  'use strict';
  var SCENES = {};
  window.STUDIO_ANIM = { scene: SCENES, attive: [] };

  var darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : { matches: false };
  var reduceMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function palette() {
    return (window.Aspetto ? window.Aspetto.scuro() : darkMQ.matches) ? {
      dark: true, bg: '#1b1e25', fg: '#e6e9ef', muted: '#9aa3b2', grid: '#262a33', axis: '#596173',
      blue: '#8fb3ff', orange: '#ff9f6b', green: '#5cc28b', gold: '#e0b050', purple: '#b69cff',
      red: '#ff7b7b', teal: '#4fd1c5', pink: '#f28cc4'
    } : {
      dark: false, bg: '#ffffff', fg: '#1f2430', muted: '#6b7280', grid: '#eef1f6', axis: '#a0a7b4',
      blue: '#1f5fbf', orange: '#d9622b', green: '#2e8b57', gold: '#b7791f', purple: '#6f42c1',
      red: '#c53030', teal: '#0d9488', pink: '#c2378a'
    };
  }
  function hexRgb(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgba(h, a) { var c = hexRgb(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function mix(h1, h2, t) {
    var a = hexRgb(h1), b = hexRgb(h2);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }

  // Numeri all'italiana: virgola decimale. tnum per KaTeX, num per testo semplice.
  function num(x, d) {
    if (d == null) d = 2;
    if (!isFinite(x)) return x > 0 ? '+∞' : (x < 0 ? '−∞' : '—');
    if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
    return x.toFixed(d).replace('.', ',').replace('-', '−');
  }
  function tnum(x, d) {
    if (d == null) d = 2;
    if (!isFinite(x)) return x > 0 ? '+\\infty' : (x < 0 ? '-\\infty' : '\\text{—}');
    if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
    return x.toFixed(d).replace('.', '{,}');
  }
  function tex(s, display) {
    if (!window.katex) return s;
    try {
      return katex.renderToString(s, {
        throwOnError: false, displayMode: !!display,
        macros: Object.assign({}, (window.$docsify && window.$docsify.katexMacros) || {})
      });
    } catch (e) { return s; }
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }

  /* ───────── Vista: sistema di coordinate dentro un rettangolo del canvas ───────── */
  function View(stage, box, opt) {
    this.S = stage; this.box0 = box.slice(); this.opt = opt || {};
    this.layout();
  }
  View.prototype.layout = function () {
    var S = this.S, r = this.opt.rect || [0, 0, 1, 1];
    var pad = this.opt.pad == null ? 0 : this.opt.pad;
    this.px = r[0] * S.w + pad; this.py = r[1] * S.h + pad;
    this.pw = r[2] * S.w - 2 * pad; this.ph = r[3] * S.h - 2 * pad;
    var b = this.box0.slice();
    if (this.opt.equal) {
      var sx = this.pw / (b[1] - b[0]), sy = this.ph / (b[3] - b[2]), s = Math.min(sx, sy);
      var ex = (this.pw / s - (b[1] - b[0])) / 2, ey = (this.ph / s - (b[3] - b[2])) / 2;
      b = [b[0] - ex, b[1] + ex, b[2] - ey, b[3] + ey];
    }
    this.x0 = b[0]; this.x1 = b[1]; this.y0 = b[2]; this.y1 = b[3];
    this.sx = this.pw / (this.x1 - this.x0); this.sy = this.ph / (this.y1 - this.y0);
  };
  View.prototype.setBox = function (box) { this.box0 = box.slice(); this.layout(); };
  View.prototype.X = function (x) { return this.px + (x - this.x0) * this.sx; };
  View.prototype.Y = function (y) { return this.py + this.ph - (y - this.y0) * this.sy; };
  View.prototype.ix = function (X) { return this.x0 + (X - this.px) / this.sx; };
  View.prototype.iy = function (Y) { return this.y0 + (this.py + this.ph - Y) / this.sy; };
  View.prototype.inside = function (X, Y) { return X >= this.px && X <= this.px + this.pw && Y >= this.py && Y <= this.py + this.ph; };
  View.prototype.clip = function () {
    var c = this.S.ctx; c.save(); c.beginPath(); c.rect(this.px, this.py, this.pw, this.ph); c.clip();
  };
  View.prototype.unclip = function () { this.S.ctx.restore(); };
  function stroke(c, col, lw, dash) {
    c.strokeStyle = col; c.lineWidth = lw || 1.5; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]);
  }
  View.prototype.line = function (x1, y1, x2, y2, col, lw, dash) {
    var c = this.S.ctx; c.beginPath(); c.moveTo(this.X(x1), this.Y(y1)); c.lineTo(this.X(x2), this.Y(y2));
    stroke(c, col, lw, dash);
  };
  // pts: [[x,y],...]; opzioni: close, fill
  View.prototype.poly = function (pts, col, lw, o) {
    o = o || {};
    if (pts.length < 2) return;
    var c = this.S.ctx; c.beginPath();
    var pen = false;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!p || !isFinite(p[0]) || !isFinite(p[1])) { pen = false; continue; }
      var X = this.X(p[0]), Y = this.Y(p[1]);
      if (pen) c.lineTo(X, Y); else { c.moveTo(X, Y); pen = true; }
    }
    if (o.close) c.closePath();
    if (o.fill) { c.fillStyle = o.fill; c.fill(); }
    if (col) stroke(c, col, lw, o.dash);
  };
  // grafico di y = f(x) su [a, b]; i salti (asintoti) interrompono la linea
  View.prototype.fn = function (f, a, b, col, lw, o) {
    a = a == null ? this.x0 : a; b = b == null ? this.x1 : b;
    var n = Math.max(60, Math.round((b - a) * this.sx / 2)), pts = [], lim = (this.y1 - this.y0) * 4;
    for (var i = 0; i <= n; i++) {
      var x = a + (b - a) * i / n, y = f(x);
      pts.push(isFinite(y) && y < this.y1 + lim && y > this.y0 - lim ? [x, y] : null);
    }
    this.poly(pts, col, lw, o);
  };
  View.prototype.arrow = function (x, y, dx, dy, col, lw, head) {
    var c = this.S.ctx, X1 = this.X(x), Y1 = this.Y(y), X2 = this.X(x + dx), Y2 = this.Y(y + dy);
    var L = Math.hypot(X2 - X1, Y2 - Y1);
    if (L < 0.5) return;
    lw = lw || 2; head = Math.min(head || (6 + lw * 2.2), L * 0.6);
    var ux = (X2 - X1) / L, uy = (Y2 - Y1) / L;
    c.beginPath(); c.moveTo(X1, Y1); c.lineTo(X2 - ux * head * 0.7, Y2 - uy * head * 0.7); stroke(c, col, lw);
    c.beginPath(); c.moveTo(X2, Y2);
    c.lineTo(X2 - ux * head - uy * head * 0.45, Y2 - uy * head + ux * head * 0.45);
    c.lineTo(X2 - ux * head + uy * head * 0.45, Y2 - uy * head - ux * head * 0.45);
    c.closePath(); c.fillStyle = col; c.fill();
  };
  View.prototype.dot = function (x, y, r, col, ring) {
    var c = this.S.ctx; c.beginPath(); c.arc(this.X(x), this.Y(y), r || 4, 0, 2 * Math.PI);
    c.fillStyle = col; c.fill();
    if (ring) { c.lineWidth = 2; c.strokeStyle = ring; c.stroke(); }
  };
  View.prototype.text = function (s, x, y, col, o) {
    o = o || {};
    var c = this.S.ctx;
    c.font = (o.bold ? '600 ' : '') + (o.size || 13) + 'px -apple-system, system-ui, sans-serif';
    c.fillStyle = col || this.S.P.fg; c.textAlign = o.align || 'left'; c.textBaseline = o.base || 'middle';
    var X = (o.px ? x : this.X(x)) + (o.dx || 0), Y = (o.px ? y : this.Y(y)) + (o.dy || 0);
    if (o.halo !== false) { c.lineWidth = 3; c.strokeStyle = rgba(this.S.P.bg, 0.85); c.strokeText(s, X, Y); }
    c.fillText(s, X, Y);
  };
  View.prototype.rect = function (x, y, w, h, fill, col, lw) {
    var c = this.S.ctx, X = this.X(x), Y = this.Y(y + h);
    c.beginPath(); c.rect(X, Y, w * this.sx, h * this.sy);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (col) stroke(c, col, lw || 1);
  };
  // assi con tacche; o.step / o.stepY, o.labels
  View.prototype.axes = function (o) {
    o = o || {};
    var P = this.S.P, c = this.S.ctx;
    var stx = o.step || niceStep((this.x1 - this.x0) / 6), sty = o.stepY || o.step || niceStep((this.y1 - this.y0) / 5);
    if (o.grid !== false) {
      c.beginPath();
      for (var gx = Math.ceil(this.x0 / stx) * stx; gx <= this.x1; gx += stx) { c.moveTo(this.X(gx), this.py); c.lineTo(this.X(gx), this.py + this.ph); }
      for (var gy = Math.ceil(this.y0 / sty) * sty; gy <= this.y1; gy += sty) { c.moveTo(this.px, this.Y(gy)); c.lineTo(this.px + this.pw, this.Y(gy)); }
      stroke(c, P.grid, 1);
    }
    var ax = clamp(0, this.y0, this.y1), ay = clamp(0, this.x0, this.x1);
    if (o.xAxis !== false) this.line(this.x0, ax, this.x1, ax, P.axis, 1.2);
    if (o.yAxis !== false) this.line(ay, this.y0, ay, this.y1, P.axis, 1.2);
    if (o.labels !== false) {
      var fx = o.fmtX || function (v) { return num(v, decimals(stx)); };
      var fy = o.fmtY || function (v) { return num(v, decimals(sty)); };
      // etichette dentro il canvas: se l'asse è sul bordo, vanno dal lato interno
      var below = this.Y(ax) + 18 <= this.S.h, left = this.X(ay) - 34 >= 0;
      for (var tx = Math.ceil(this.x0 / stx) * stx; tx <= this.x1 + 1e-9; tx += stx) {
        if (Math.abs(tx) < stx / 2 && o.yAxis !== false) continue;
        if (this.X(tx) < this.px + 10 || this.X(tx) > this.px + this.pw - 10) continue;
        if (o.xAxis !== false) this.text(fx(tx), tx, ax, P.muted, { size: 11, align: 'center', base: below ? 'top' : 'bottom', dy: below ? 4 : -4 });
      }
      for (var ty = Math.ceil(this.y0 / sty) * sty; ty <= this.y1 + 1e-9; ty += sty) {
        if (Math.abs(ty) < sty / 2 && o.xAxis !== false) continue;
        if (this.Y(ty) < this.py + 8 || this.Y(ty) > this.py + this.ph - 8) continue;
        if (o.yAxis !== false) this.text(fy(ty), ay, ty, P.muted, { size: 11, align: left ? 'right' : 'left', dx: left ? -5 : 5 });
      }
    }
  };
  function decimals(step) {
    for (var d = 0; d < 6; d++) if (Math.abs(step * Math.pow(10, d) - Math.round(step * Math.pow(10, d))) < 1e-6) return d;
    return 6;
  }
  function niceStep(raw) {
    var p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }
  // Campiona f su una griglia della vista (per curve di livello)
  View.prototype.sample = function (f, nx) {
    nx = nx || 90;
    var ny = Math.max(10, Math.round(nx * this.ph / this.pw));
    var v = new Float64Array((nx + 1) * (ny + 1));
    for (var j = 0; j <= ny; j++) for (var i = 0; i <= nx; i++) {
      v[j * (nx + 1) + i] = f(this.x0 + (this.x1 - this.x0) * i / nx, this.y0 + (this.y1 - this.y0) * j / ny);
    }
    return { nx: nx, ny: ny, v: v, x0: this.x0, x1: this.x1, y0: this.y0, y1: this.y1 };
  };
  // Curve di livello (marching squares)
  View.prototype.contour = function (g, levels, col, lw, dash) {
    var c = this.S.ctx, nx = g.nx, ny = g.ny, v = g.v, self = this;
    var dx = (g.x1 - g.x0) / nx, dy = (g.y1 - g.y0) / ny;
    c.beginPath();
    levels.forEach(function (L) {
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
        var k = j * (nx + 1) + i;
        var a = v[k], b = v[k + 1], cc = v[k + nx + 2], d = v[k + nx + 1];
        if (!(isFinite(a) && isFinite(b) && isFinite(cc) && isFinite(d))) continue;
        var x = g.x0 + i * dx, y = g.y0 + j * dy, pts = [];
        if ((a < L) !== (b < L)) pts.push([x + dx * (L - a) / (b - a), y]);
        if ((b < L) !== (cc < L)) pts.push([x + dx, y + dy * (L - b) / (cc - b)]);
        if ((d < L) !== (cc < L)) pts.push([x + dx * (L - d) / (cc - d), y + dy]);
        if ((a < L) !== (d < L)) pts.push([x, y + dy * (L - a) / (d - a)]);
        if (pts.length === 2) seg(pts[0], pts[1]);
        else if (pts.length === 4) {
          var m = (a + b + cc + d) / 4;
          if ((m < L) === (a < L)) { seg(pts[0], pts[1]); seg(pts[2], pts[3]); }
          else { seg(pts[0], pts[3]); seg(pts[1], pts[2]); }
        }
      }
    });
    function seg(p, q) { c.moveTo(self.X(p[0]), self.Y(p[1])); c.lineTo(self.X(q[0]), self.Y(q[1])); }
    stroke(c, col, lw || 1.2, dash);
  };
  // Mappa a colori di f (valori in [-1, 1]) dietro la vista, ricalcolata solo se serve
  View.prototype.heat = function (f, key, res) {
    var P = this.S.P;
    key = key + '|' + P.dark + '|' + [this.x0, this.x1, this.y0, this.y1].join(',');
    if (this._heatKey !== key) {
      res = res || 150;
      var nx = res, ny = Math.max(10, Math.round(res * this.ph / this.pw));
      var cv = this._heatCv || (this._heatCv = document.createElement('canvas'));
      cv.width = nx; cv.height = ny;
      var cx = cv.getContext('2d'), img = cx.createImageData(nx, ny), d = img.data;
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
        var x = this.x0 + (this.x1 - this.x0) * (i + 0.5) / nx, y = this.y1 - (this.y1 - this.y0) * (j + 0.5) / ny;
        var t = clamp(f(x, y), -1, 1);
        if (!isFinite(t)) t = 0;
        var col = mix(P.bg, t > 0 ? P.orange : P.blue, Math.pow(Math.abs(t), 0.85) * (P.dark ? 0.7 : 0.6));
        var k = 4 * (j * nx + i);
        d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255;
      }
      cx.putImageData(img, 0, 0);
      this._heatKey = key;
    }
    var c = this.S.ctx; c.save(); c.imageSmoothingEnabled = true;
    c.drawImage(this._heatCv, this.px, this.py, this.pw, this.ph); c.restore();
  };

  /* ───────── Palco: canvas + controlli + ciclo di animazione ───────── */
  function Stage(host, scene) {
    var S = this;
    S.host = host; S.scene = scene; S.views = []; S.handles = []; S.outs = [];
    S.t = 0; S.playing = false; S.visible = true; S.dirty = true; S.holdT = 0;
    S.P = palette();
    host.innerHTML = '';
    host.classList.add('anim-ready', 'rif-skip');
    if (!host.hasAttribute('data-senza-titolo')) {
      var head = el('div', 'anim-head');
      head.appendChild(el('span', 'anim-badge', '🎬'));
      head.appendChild(el('span', 'anim-title', host.getAttribute('data-titolo') || scene.title));
      host.appendChild(head);
    }
    S.box = el('div', 'anim-canvas');
    S.canvas = el('canvas');
    S.canvas.setAttribute('role', 'img');
    S.canvas.setAttribute('aria-label', scene.title);
    S.box.appendChild(S.canvas);
    host.appendChild(S.box);
    S.hint = el('div', 'anim-hint');
    S.ctrl = el('div', 'anim-controls');
    S.out = el('div', 'anim-readout');
    S.leg = el('div', 'anim-legend');
    host.appendChild(S.leg);
    host.appendChild(S.ctrl);
    host.appendChild(S.out);
    S.ctx = S.canvas.getContext('2d');
    S.ratio = scene.ratio || 0.62;

    scene.setup(S);

    if (S.step) {
      S.playBtn = el('button', 'anim-btn anim-play', '▶︎');
      S.playBtn.type = 'button';
      S.playBtn.setAttribute('aria-label', 'Avvia o metti in pausa');
      S.playBtn.addEventListener('click', function () { S.setPlaying(!S.playing); });
      S.ctrl.insertBefore(S.playBtn, S.ctrl.firstChild);
    }
    if (S.reset) {
      var rb = el('button', 'anim-btn', '↺');
      rb.type = 'button'; rb.title = 'Ricomincia'; rb.setAttribute('aria-label', 'Ricomincia');
      rb.addEventListener('click', function () { S.t = 0; S.holdT = 0; S.reset(); S.redraw(); });
      S.ctrl.insertBefore(rb, S.playBtn ? S.playBtn.nextSibling : S.ctrl.firstChild);
    }
    if (S.hintText) { S.hint.textContent = S.hintText; host.insertBefore(S.hint, S.leg); }
    S.legendItems = S.legendItems || scene.legend || null;
    S.drawLegend();
    if (!S.ctrl.children.length) S.ctrl.style.display = 'none';

    S.bindPointer();
    S.resize();
    if (window.ResizeObserver) { S.ro = new ResizeObserver(function () { S.resize(); }); S.ro.observe(S.box); }
    if (window.IntersectionObserver) {
      S.io = new IntersectionObserver(function (es) {
        S.visible = es[es.length - 1].isIntersecting;
        if (S.visible) S.kick();
      }, { rootMargin: '80px' });
      S.io.observe(S.canvas);
    }
    if (S.step && S.autoplay !== false && !reduceMQ.matches) S.setPlaying(true);
    S.redraw();
  }
  var SP = Stage.prototype;
  // Legenda: [[colore, tipo, etichetta], ...]; colore = chiave della tavolozza (blue, orange, …),
// tipo = arrow | line | dash | dot | area | ring | grad (sfondo blu→arancione); etichetta con $LaTeX$
SP.legend = function (items) { this.legendItems = items; this.drawLegend(); };
  SP.drawLegend = function () {
    var S = this, items = S.legendItems, P = palette();
    S.legDark = P.dark;
    if (!S.leg) return;
    if (!items || !items.length) { S.leg.style.display = 'none'; return; }
    S.leg.style.display = '';
    S.leg.innerHTML = '<span class="anim-legend-title">Legenda</span>' + items.map(function (it) {
      var c = P[it[0]] || it[0], t = it[1], sw;
      if (t === 'arrow') sw = '<line x1="2" y1="8" x2="19" y2="8" stroke="' + c + '" stroke-width="2.5"/><path d="M17 3 L24 8 L17 13 Z" fill="' + c + '"/>';
      else if (t === 'dash') sw = '<line x1="2" y1="8" x2="24" y2="8" stroke="' + c + '" stroke-width="2.5" stroke-dasharray="5 3"/>';
      else if (t === 'dot') sw = '<circle cx="13" cy="8" r="5" fill="' + c + '"/>';
      else if (t === 'ring') sw = '<circle cx="13" cy="8" r="5" fill="' + P.bg + '" stroke="' + c + '" stroke-width="2"/>';
      else if (t === 'area') sw = '<rect x="3" y="2" width="20" height="12" rx="2" fill="' + rgba(c, 0.45) + '" stroke="' + c + '"/>';
      else if (t === 'grad') sw = '<defs><linearGradient id="lg' + c.slice(1) + '"><stop offset="0" stop-color="' + P.blue + '"/><stop offset=".5" stop-color="' + P.bg + '"/><stop offset="1" stop-color="' + P.orange + '"/></linearGradient></defs><rect x="2" y="2" width="22" height="12" rx="2" fill="url(#lg' + c.slice(1) + ')" stroke="' + P.axis + '"/>';
      else sw = '<line x1="2" y1="8" x2="24" y2="8" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>';
      return '<span class="anim-legend-item"><svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true">' + sw + '</svg>' + inlineTex(it[2]) + '</span>';
    }).join('');
  };
  SP.param = function (name, def) { var v = this.host.getAttribute('data-' + name); return v == null || v === '' ? def : v; };
  SP.view = function (box, opt) { var v = new View(this, box, opt); this.views.push(v); return v; };
  SP.setPlaying = function (on) {
    this.playing = on;
    if (this.playBtn) { this.playBtn.innerHTML = on ? '❚❚' : '▶︎'; this.playBtn.classList.toggle('on', on); }
    this.last = 0;
    this.kick();
  };
  SP.hold = function (sec) { this.holdT = sec; };
  SP.kick = function () { var S = this; if (!S.raf) S.raf = requestAnimationFrame(function (ts) { S.frame(ts); }); };
  SP.redraw = function () { this.dirty = true; this.kick(); };
  SP.frame = function (ts) {
    var S = this;
    S.raf = 0;
    if (!S.canvas.isConnected) { S.dispose(); return; }
    if (!S.w) { S.last = 0; return; } // non ancora misurato: ci pensa resize()
    var dt = S.last ? Math.min(0.05, (ts - S.last) / 1000) : 1 / 60;
    S.last = ts;
    if (S.playing && S.step && S.visible) {
      if (S.holdT > 0) S.holdT -= dt;
      else { S.t += dt; S.step(dt); }
      S.dirty = true;
    }
    if (S.dirty && S.visible) { S.render(); S.dirty = false; }
    if (S.playing && S.visible) S.kick(); else S.last = 0;
  };
  SP.resize = function () {
    var S = this, w = Math.round(S.box.clientWidth);
    if (!w) return;
    var h = Math.round(w * S.ratio), maxH = Math.max(260, window.innerHeight * (S.host.closest('#anim-viewer') ? 0.56 : 0.68));
    if (h > maxH) h = Math.round(maxH);
    if (w === S.w && h === S.h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    S.w = w; S.h = h; S.dpr = dpr;
    S.canvas.width = Math.round(w * dpr); S.canvas.height = Math.round(h * dpr);
    S.canvas.style.height = h + 'px';
    S.views.forEach(function (v) { v.layout(); });
    if (S.onResize) S.onResize();
    S.redraw();
  };
  SP.render = function () {
    var S = this, c = S.ctx;
    S.P = palette();
    if (S.legendItems && S.legDark !== S.P.dark) S.drawLegend();
    c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
    c.fillStyle = S.P.bg; c.fillRect(0, 0, S.w, S.h);
    S.draw(S.P);
    S.handles.forEach(function (h) {
      if (h.hidden && h.hidden()) return;
      var p = h.get(), v = h.view, X = v.X(p[0]), Y = v.Y(p[1]), on = S.drag === h;
      c.beginPath(); c.arc(X, Y, on ? 17 : 13, 0, 2 * Math.PI); c.fillStyle = rgba(h.color || S.P.blue, on ? 0.3 : 0.16); c.fill();
      c.beginPath(); c.arc(X, Y, 6.5, 0, 2 * Math.PI); c.fillStyle = h.color || S.P.blue; c.fill();
      c.lineWidth = 2; c.strokeStyle = S.P.bg; c.stroke();
    });
  };
  SP.dispose = function () {
    if (this.ro) this.ro.disconnect();
    if (this.io) this.io.disconnect();
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0; this.playing = false;
    var list = window.STUDIO_ANIM.attive, i = list.indexOf(this);
    if (i >= 0) list.splice(i, 1);
  };

  // Punti trascinabili: {view, get: () => [x, y], set: (x, y) => {}, color}
  SP.handle = function (h) { this.handles.push(h); return h; };
  SP.bindPointer = function () {
    var S = this, cv = S.canvas, lastTouch = 0, start = null;
    function loc(cx, cy) { var r = cv.getBoundingClientRect(); return [cx - r.left, cy - r.top]; }
    function hit(p) {
      var best = null, bd = 32;
      S.handles.forEach(function (h) {
        if (h.hidden && h.hidden()) return;
        var q = h.get(), d = Math.hypot(h.view.X(q[0]) - p[0], h.view.Y(q[1]) - p[1]);
        if (d < bd) { bd = d; best = h; }
      });
      return best;
    }
    function move(p) {
      var h = S.drag, v = h.view;
      h.set(clamp(v.ix(p[0]), v.x0, v.x1), clamp(v.iy(p[1]), v.y0, v.y1));
      S.redraw();
    }
    function tap(p) {
      if (!S.tap) return;
      var v = S.tapView || S.views[0];
      if (v.inside(p[0], p[1])) { S.tap(v.ix(p[0]), v.iy(p[1])); S.redraw(); }
    }
    // Tocco: si blocca lo scorrimento della pagina SOLO se il dito parte da un punto trascinabile
    cv.addEventListener('touchstart', function (e) {
      lastTouch = Date.now();
      if (e.touches.length !== 1) { S.drag = null; return; }
      var p = loc(e.touches[0].clientX, e.touches[0].clientY), h = hit(p);
      if (h) { e.preventDefault(); S.drag = h; S.dragged = true; S.redraw(); }
      else start = { p: p, t: Date.now() };
    }, { passive: false });
    cv.addEventListener('touchmove', function (e) {
      if (!S.drag) { start = null; return; }
      e.preventDefault();
      move(loc(e.touches[0].clientX, e.touches[0].clientY));
    }, { passive: false });
    cv.addEventListener('touchend', function (e) {
      lastTouch = Date.now();
      if (S.drag) { S.drag = null; S.redraw(); return; }
      if (start && Date.now() - start.t < 500 && e.changedTouches.length) {
        var p = loc(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        if (Math.hypot(p[0] - start.p[0], p[1] - start.p[1]) < 12) tap(p);
      }
      start = null;
    });
    cv.addEventListener('touchcancel', function () { S.drag = null; start = null; });
    // Mouse / trackpad
    cv.addEventListener('mousedown', function (e) {
      if (Date.now() - lastTouch < 800) return;
      var p = loc(e.clientX, e.clientY), h = hit(p);
      if (h) {
        e.preventDefault(); S.drag = h;
        var mm = function (ev) { move(loc(ev.clientX, ev.clientY)); };
        var mu = function () { S.drag = null; S.redraw(); window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); };
        window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu);
      } else tap(p);
    });
    cv.addEventListener('mousemove', function (e) {
      if (S.drag || Date.now() - lastTouch < 800) return;
      cv.style.cursor = hit(loc(e.clientX, e.clientY)) ? 'grab' : (S.tap ? 'crosshair' : '');
    });
  };

  /* ───────── Controlli ───────── */
  function control(S, labelTex, input, extra) {
    var wrap = el('label', 'anim-field');
    if (labelTex) {
      // "testo $formula": la parte dopo $ è LaTeX
      var k = labelTex.indexOf('$');
      wrap.appendChild(el('span', 'anim-label', k < 0 ? labelTex : labelTex.slice(0, k) + tex(labelTex.slice(k + 1))));
    }
    wrap.appendChild(input);
    if (extra) wrap.appendChild(extra);
    S.ctrl.appendChild(wrap);
    return wrap;
  }
  // {label, min, max, step, value, fmt(v), change(v)}; label che inizia con $ = LaTeX
  SP.range = function (o) {
    var S = this, inp = el('input'), val = el('span', 'anim-val');
    inp.type = 'range'; inp.min = o.min; inp.max = o.max; inp.step = o.step || 1; inp.value = o.value;
    var r = { value: +o.value };
    var wrap = control(S, o.label, inp, val);
    wrap.classList.add('anim-range');
    function show() { val.textContent = o.fmt ? o.fmt(r.value) : num(r.value, (o.step || 1) < 1 ? ((o.step || 1) < 0.1 ? 2 : 1) : 0); }
    inp.addEventListener('input', function () { r.value = +inp.value; show(); if (o.change) o.change(r.value); S.redraw(); });
    r.set = function (v) { inp.value = v; r.value = +inp.value; show(); };
    r.setMax = function (m) { inp.max = m; if (r.value > m) r.set(m); };
    r.show = function (b) { wrap.style.display = b ? '' : 'none'; };
    show();
    return r;
  };
  // {label, options: [[valore, testo], ...], value, change(v)}
  SP.select = function (o) {
    var S = this, sel = el('select');
    o.options.forEach(function (op) { var e = el('option', null, op[1]); e.value = op[0]; sel.appendChild(e); });
    sel.value = o.value != null ? o.value : o.options[0][0];
    if (sel.selectedIndex < 0) sel.value = o.options[0][0];
    var r = { value: sel.value };
    var wrap = control(S, o.label, sel);
    sel.addEventListener('change', function () { r.value = sel.value; if (o.change) o.change(r.value); S.redraw(); });
    r.set = function (v) { sel.value = v; r.value = sel.value; };
    r.show = function (b) { wrap.style.display = b ? '' : 'none'; };
    return r;
  };
  SP.toggle = function (o) {
    var S = this, inp = el('input');
    inp.type = 'checkbox'; inp.checked = !!o.value;
    var r = { value: !!o.value };
    var wrap = control(S, null, inp, el('span', 'anim-label', o.label));
    wrap.classList.add('anim-check');
    inp.addEventListener('change', function () { r.value = inp.checked; if (o.change) o.change(r.value); S.redraw(); });
    return r;
  };
  SP.button = function (text, fn) {
    var S = this, b = el('button', 'anim-btn anim-btn-text', text);
    b.type = 'button';
    b.addEventListener('click', function () { fn(); S.redraw(); });
    S.ctrl.appendChild(b);
    return b;
  };
  // Riga di lettura: .tex("...") con KaTeX, .html("..."); aggiorna il DOM solo se cambia
  SP.line = function () {
    var e = el('div', 'anim-line'), last = null;
    this.out.appendChild(e);
    return {
      tex: function (s) { if (s !== last) { last = s; e.innerHTML = tex(s); } },
      html: function (s) { if (s !== last) { last = s; e.innerHTML = s; } },
      show: function (b) { e.style.display = b ? '' : 'none'; }
    };
  };

  /* ───────── Montaggio nelle pagine Docsify ───────── */
  /* ───────── Pulsanti e visore a schermo intero ─────────
     Nella pagina ogni animazione è un pulsante (nel punto del testo e sotto il titolo
     della sezione). Toccandolo si apre il visore: animazione grande, controlli e la
     spiegazione di cosa succede. Il canvas esiste solo mentre il visore è aperto. */
  function inlineTex(s) { // "testo con $formula$" → HTML con KaTeX
    return String(s).replace(/\$([^$]+)\$/g, function (m, t) { return tex(t); }).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }
  function shortTitle(sc) { return sc.title.split(':')[0]; }
  var viewer = null;

  function closeViewer() {
    if (!viewer) return;
    if (viewer.stage) viewer.stage.dispose();
    document.removeEventListener('keydown', viewer.onKey);
    viewer.root.parentNode && viewer.root.parentNode.removeChild(viewer.root);
    document.documentElement.classList.remove('anim-lock');
    var back = viewer.from; viewer = null;
    if (back && back.isConnected && back.focus) { try { back.focus({ preventScroll: true }); } catch (e) {} }
  }

  function openViewer(host, from) {
    closeViewer();
    var sc = SCENES[host.getAttribute('data-anim')];
    if (!sc) return;
    var root = el('div', null);
    root.id = 'anim-viewer';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', sc.title);
    root.innerHTML = '<div class="av-backdrop"></div><div class="av-panel"><div class="av-head">' +
      '<span class="av-title">🎬 ' + (host.getAttribute('data-titolo') || sc.title) + '</span>' +
      '<button type="button" class="av-close" aria-label="Chiudi">✕</button></div>' +
      '<div class="av-body"><div class="av-stage"></div><div class="av-explain"></div></div></div>';
    document.body.appendChild(root);
    document.documentElement.classList.add('anim-lock');
    var stageHost = el('div', 'anim');
    ['data-anim', 'data-preset', 'data-curva'].forEach(function (a) { if (host.hasAttribute(a)) stageHost.setAttribute(a, host.getAttribute(a)); });
    stageHost.setAttribute('data-senza-titolo', '');
    root.querySelector('.av-stage').appendChild(stageHost);

    // Spiegazione: cosa succede, cosa provare, e il paragrafo della sezione
    var ex = sc.explain || {}, html = '';
    if (ex.cosa) html += '<h4>📖 Cosa succede</h4><ul>' + ex.cosa.map(function (t) { return '<li>' + inlineTex(t) + '</li>'; }).join('') + '</ul>';
    if (ex.prova) html += '<h4>👆 Prova a</h4><ul>' + ex.prova.map(function (t) { return '<li>' + inlineTex(t) + '</li>'; }).join('') + '</ul>';
    var p = host.previousElementSibling;
    if (p && p.tagName === 'P' && /In movimento/.test(p.textContent)) {
      var c = p.cloneNode(true), st = c.querySelector('strong');
      if (st && /In movimento/.test(st.textContent)) st.parentNode.removeChild(st);
      c.querySelectorAll('a').forEach(function (a) { a.replaceWith.apply(a, a.childNodes); });
      html += '<h4>📍 In questa sezione</h4><p>' + c.innerHTML.trim() + '</p>';
    }
    root.querySelector('.av-explain').innerHTML = html;

    viewer = { root: root, from: from, onKey: function (e) { if (e.key === 'Escape') closeViewer(); } };
    root.querySelector('.av-close').addEventListener('click', closeViewer);
    root.querySelector('.av-backdrop').addEventListener('click', closeViewer);
    document.addEventListener('keydown', viewer.onKey);
    try { viewer.stage = new Stage(stageHost, sc); window.STUDIO_ANIM.attive.push(viewer.stage); }
    catch (e) { stageHost.innerHTML = '<div class="anim-missing">Errore nell\'animazione.</div>'; if (window.console) console.error(e); }
    root.querySelector('.av-close').focus({ preventScroll: true });
  }

  function makeButton(cls, label, host) {
    var b = el('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', function () { openViewer(host, b); });
    return b;
  }

  function mountAll() {
    closeViewer();
    var list = window.STUDIO_ANIM.attive;
    for (var i = list.length - 1; i >= 0; i--) if (!list[i].canvas.isConnected) list[i].dispose();
    document.querySelectorAll('.markdown-section .anim[data-anim]:not(.anim-ready)').forEach(function (host) {
      host.classList.add('anim-ready', 'rif-skip', 'anim-card');
      var sc = SCENES[host.getAttribute('data-anim')];
      if (!sc) { host.innerHTML = '<div class="anim-missing">Animazione non trovata: ' + host.getAttribute('data-anim') + '</div>'; return; }
      var title = host.getAttribute('data-titolo') || sc.title;
      host.innerHTML = '';
      host.appendChild(makeButton('anim-open', '<span class="anim-open-icon">▶︎</span><span class="anim-open-text"><b>Apri l’animazione</b>' +
        '<small>' + title + '</small><small class="anim-open-sub">a schermo intero, con la spiegazione passo per passo</small></span>', host));
      // Pulsante anche sotto il titolo della sezione, così si vede subito
      var h = host.previousElementSibling;
      while (h && !/^H[1-3]$/.test(h.tagName)) h = h.previousElementSibling;
      if (h && h.tagName !== 'H1') {
        var bar = h.nextElementSibling;
        if (!bar || !bar.classList.contains('anim-pills')) { bar = el('div', 'anim-pills rif-skip'); h.parentNode.insertBefore(bar, h.nextSibling); }
        bar.appendChild(makeButton('anim-pill', '🎬 <span>Animazione:</span> ' + shortTitle(sc), host));
      }
    });
    // Link diretti a un'animazione (…?id=anim-…): si porta il pulsante in vista e si apre il visore
    var m = location.hash.match(/[?&]id=(anim-[\w-]+)/);
    var target = m && document.getElementById(m[1]);
    if (target) {
      setTimeout(function () {
        var y = target.getBoundingClientRect().top + window.pageYOffset - 90;
        window.scrollTo(0, Math.max(0, y));
        openViewer(target, target.querySelector('button'));
      }, 80);
    }
  }
  function onTheme() { window.STUDIO_ANIM.attive.forEach(function (s) { s.redraw(); }); }
  if (window.Aspetto) window.Aspetto.quando(onTheme);
  else if (darkMQ.addEventListener) darkMQ.addEventListener('change', onTheme);
  else if (darkMQ.addListener) darkMQ.addListener(onTheme);

  window.STUDIO_ANIM.util = { num: num, tnum: tnum, tex: tex, rgba: rgba, mix: mix, clamp: clamp, niceStep: niceStep };
  window.STUDIO_ANIM.mount = mountAll;
  window.STUDIO_ANIM.apri = openViewer;
  window.STUDIO_ANIM.chiudi = closeViewer;

  var cfg = window.$docsify = window.$docsify || {};
  cfg.plugins = (cfg.plugins || []).concat([function (hook) { hook.doneEach(mountAll); }]);
})();
