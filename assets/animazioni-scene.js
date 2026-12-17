/* Scene delle animazioni (motore in assets/animazioni.js).
   Ogni scena: { title, ratio, setup(S) } dove setup crea viste, controlli e definisce
   S.draw(P) (disegno), facoltativi S.step(dt) (animazione), S.reset(), S.tap(x, y). */
(function () {
  'use strict';
  var A = window.STUDIO_ANIM;
  if (!A) return;
  var SC = A.scene, U = A.util, num = U.num, tnum = U.tnum, clamp = U.clamp, rgba = U.rgba;
  var PI = Math.PI;

  function grad(f, x, y) {
    var h = 1e-5;
    return [(f(x + h, y) - f(x - h, y)) / (2 * h), (f(x, y + h) - f(x, y - h)) / (2 * h)];
  }
  function range(a, b, s) { var r = []; for (var v = a; v <= b + 1e-9; v += s) r.push(+v.toFixed(6)); return r; }
  function pmat(a, b, c, d) {
    return '\\begin{pmatrix}' + tnum(a, 1) + ' & ' + tnum(b, 1) + '\\\\' + tnum(c, 1) + ' & ' + tnum(d, 1) + '\\end{pmatrix}';
  }

  /* ═════════════ ANALISI II ═════════════ */

  /* Limiti in due variabili lungo cammini diversi */
  SC['limite-direzioni'] = {
    title: 'Limiti in due variabili: il valore dipende dal cammino?',
    ratio: 0.78,
    setup: function (S) {
      var F = {
        a: { t: 'f(x,y)=\\dfrac{xy}{x^2+y^2}', f: function (x, y) { return x * y / (x * x + y * y); } },
        b: { t: 'f(x,y)=\\dfrac{x^2y}{x^4+y^2}', f: function (x, y) { return x * x * y / (x * x * x * x + y * y); } },
        c: { t: 'f(x,y)=\\dfrac{x^2y}{x^2+y^2}', f: function (x, y) { return x * x * y / (x * x + y * y); } }
      };
      var V = S.view([-1.7, 1.7, -1.3, 1.3], { equal: true });
      var fs = S.select({ label: 'Funzione', value: S.param('preset', 'a'),
        options: [['a', 'xy / (x² + y²)'], ['b', 'x²y / (x⁴ + y²)'], ['c', 'x²y / (x² + y²)']] });
      var path = S.select({ label: 'Cammino', options: [['r', 'retta'], ['p', 'parabola y = kx²']],
        change: function () { upd(); } });
      var th = S.range({ label: '$\\theta', min: 0, max: 360, step: 1, value: 30, fmt: function (v) { return v + '°'; } });
      var k = S.range({ label: '$k', min: -2, max: 2, step: 0.1, value: 1 });
      function upd() { th.show(path.value === 'r'); k.show(path.value === 'p'); }
      upd();
      var s = 1.5, L1 = S.line(), L2 = S.line(), L3 = S.line();
      function gam(s) {
        if (path.value === 'r') { var a = th.value * PI / 180; return [s * Math.cos(a), s * Math.sin(a)]; }
        return [s, k.value * s * s];
      }
      S.step = function (dt) { s -= dt * 0.45; if (s <= 0.002) { s = 1.5; S.hold(1.2); } };
      S.reset = function () { s = 1.5; };
      S.hintText = 'Il punto corre verso l’origine lungo il cammino scelto: guarda il valore di f.';
      S.draw = function (P) {
        var f = F[fs.value].f;
        V.heat(function (x, y) { return f(x, y); }, fs.value);
        V.axes({ step: 0.5, labels: false });
        var pts = [];
        for (var i = 0; i <= 120; i++) pts.push(gam(1.6 - 1.6 * i / 120));
        V.poly(pts, P.fg, 1.2, { dash: [5, 5] });
        var tr = [];
        for (var j = 0; j <= 60; j++) tr.push(gam(1.6 - (1.6 - s) * j / 60));
        V.poly(tr, P.fg, 3);
        var p = gam(s);
        V.dot(0, 0, 5, P.bg, P.fg);
        V.dot(p[0], p[1], 7, P.purple, P.bg);
        var e = 1e-7, q = gam(e);
        L1.tex(F[fs.value].t);
        L2.tex('f(\\gamma(s)) = ' + tnum(f(p[0], p[1]), 3) + '\\quad\\text{con } s = ' + tnum(s, 2));
        L3.tex('\\lim_{s\\to 0^+} f(\\gamma(s)) = ' + tnum(f(q[0], q[1]), 3));
      };
    }
  };

  /* Gradiente, curve di livello e derivata direzionale */
  SC['gradiente'] = {
    title: 'Gradiente, curve di livello e derivate direzionali',
    ratio: 0.75,
    setup: function (S) {
      var F = {
        ell: { t: 'f = x^2 + 2y^2', f: function (x, y) { return x * x + 2 * y * y; }, lv: [0.25, 0.75, 1.5, 2.5, 3.75, 5.25, 7, 9], sc: 0.22 },
        sel: { t: 'f = x^2 - y^2', f: function (x, y) { return x * x - y * y; }, lv: range(-5, 5, 0.75), sc: 0.22 },
        col: { t: 'f = e^{-(x-1)^2-y^2} + e^{-(x+1)^2-(y-0{,}5)^2}', f: function (x, y) {
          return Math.exp(-(x - 1) * (x - 1) - y * y) + Math.exp(-(x + 1) * (x + 1) - (y - 0.5) * (y - 0.5)); },
          lv: range(0.1, 1.1, 0.12), sc: 1.1 }
      };
      var V = S.view([-3, 3, -2.2, 2.2], { equal: true });
      var fs = S.select({ label: 'Funzione', value: S.param('preset', 'ell'),
        options: [['ell', 'paraboloide x² + 2y²'], ['sel', 'sella x² − y²'], ['col', 'due colline']], change: function () { g = null; } });
      var th = S.range({ label: 'direzione v', min: 0, max: 359, step: 1, value: 20, fmt: function (v) { return v + '°'; } });
      var P0 = [1.2, 0.8], g = null, gk = '';
      S.handle({ view: V, get: function () { return P0; }, set: function (x, y) { P0 = [x, y]; } });
      S.onResize = function () { g = null; };
      S.step = function (dt) { th.set((th.value + dt * 35) % 360); };
      S.hintText = 'Trascina il punto P. La freccia blu è il gradiente, quella arancione la direzione v.';
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var D = F[fs.value];
        if (!g || gk !== fs.value) { g = V.sample(D.f, 110); gk = fs.value; }
        V.axes({ step: 1 });
        V.contour(g, D.lv, rgba(P.purple, 0.55), 1.3);
        var x = P0[0], y = P0[1], gr = grad(D.f, x, y), n = Math.hypot(gr[0], gr[1]);
        V.contour(g, [D.f(x, y)], P.purple, 2.6);
        if (n > 1e-6) {
          var tx = -gr[1] / n, ty = gr[0] / n;
          V.line(x - 2 * tx, y - 2 * ty, x + 2 * tx, y + 2 * ty, P.muted, 1.2, [6, 5]);
        }
        var a = th.value * PI / 180, v = [Math.cos(a), Math.sin(a)], dv = gr[0] * v[0] + gr[1] * v[1];
        V.arrow(x, y, gr[0] * D.sc, gr[1] * D.sc, P.blue, 3);
        V.arrow(x, y, v[0], v[1], P.orange, 2.5);
        // proiezione del gradiente su v: lunghezza = derivata direzionale
        V.line(x + gr[0] * D.sc, y + gr[1] * D.sc, x + dv * D.sc * v[0], y + dv * D.sc * v[1], P.muted, 1, [3, 3]);
        V.line(x, y, x + dv * D.sc * v[0], y + dv * D.sc * v[1], P.green, 5);
        V.text('P', x, y, P.fg, { dx: -12, dy: -12, bold: true });
        L1.tex(D.t + ',\\qquad \\nabla f(P) = (' + tnum(gr[0]) + ',\\ ' + tnum(gr[1]) + ')');
        L2.tex('D_v f(P) = \\langle \\nabla f(P), v\\rangle = \\norm{\\nabla f(P)}\\cos\\alpha = ' + tnum(dv));
        var cosA = n > 1e-9 ? dv / n : 0;
        L3.html(n < 1e-6 ? '<b>Punto critico:</b> gradiente nullo, tutte le derivate direzionali valgono 0.'
          : cosA > 0.995 ? '<b>v parallelo al gradiente:</b> massima crescita, D<sub>v</sub>f = |∇f|.'
          : cosA < -0.995 ? '<b>v opposto al gradiente:</b> massima decrescita.'
          : Math.abs(cosA) < 0.03 ? '<b>v tangente alla curva di livello:</b> D<sub>v</sub>f = 0.'
          : 'Il segmento verde è la proiezione del gradiente su v: la sua lunghezza (con segno) è D<sub>v</sub>f.');
      };
    }
  };

  /* Moltiplicatori di Lagrange sul cerchio */
  SC['lagrange'] = {
    title: 'Moltiplicatori di Lagrange: ∇f parallelo a ∇g',
    ratio: 0.95,
    setup: function (S) {
      var F = {
        lin: { t: 'f = x + 2y', f: function (x, y) { return x + 2 * y; }, lv: range(-4, 4, 0.5) },
        xy: { t: 'f = xy', f: function (x, y) { return x * y; }, lv: range(-2, 2, 0.2) },
        par: { t: 'f = y - x^2', f: function (x, y) { return y - x * x; }, lv: range(-4, 2, 0.25) }
      };
      var V = S.view([-2, 2, -1.75, 1.75], { equal: true, rect: [0, 0, 1, 0.7] });
      var W = S.view([0, 2 * PI, -1, 1], { rect: [0.06, 0.73, 0.92, 0.25] });
      var fs = S.select({ label: 'Funzione', value: S.param('preset', 'lin'),
        options: [['lin', 'x + 2y'], ['xy', 'xy'], ['par', 'y − x²']], change: function () { g = null; prep(); } });
      var phi = 0.3, g = null, crit = [], fmin, fmax, prevS = null;
      function fOn(t) { return F[fs.value].f(Math.cos(t), Math.sin(t)); }
      function cross(t) { // ∇f × ∇g (con ∇g = (2x, 2y)): nullo nei punti critici vincolati
        var x = Math.cos(t), y = Math.sin(t), gr = grad(F[fs.value].f, x, y);
        return gr[0] * y - gr[1] * x;
      }
      function prep() {
        crit = []; fmin = 1e9; fmax = -1e9;
        var N = 720;
        for (var i = 0; i < N; i++) {
          var t = 2 * PI * i / N, t2 = 2 * PI * (i + 1) / N, v = fOn(t);
          fmin = Math.min(fmin, v); fmax = Math.max(fmax, v);
          var c1 = cross(t), c2 = cross(t2);
          if (c1 === 0 || c1 * c2 < 0) { var a = t, b = t2; for (var k = 0; k < 40; k++) { var m = (a + b) / 2; if (cross(a) * cross(m) <= 0) b = m; else a = m; } crit.push((a + b) / 2); }
        }
        var pad = (fmax - fmin) * 0.15 + 0.05;
        W.setBox([0, 2 * PI, fmin - pad, fmax + pad]);
      }
      prep();
      S.onResize = function () { g = null; };
      S.handle({ view: V, get: function () { return [Math.cos(phi), Math.sin(phi)]; },
        set: function (x, y) { phi = (Math.atan2(y, x) + 2 * PI) % (2 * PI); } });
      S.step = function (dt) {
        var old = phi, nw = phi + dt * 0.55;
        for (var i = 0; i < crit.length; i++) {
          var c = crit[i] <= old ? crit[i] + 2 * PI : crit[i];
          if (c <= nw) { phi = crit[i]; S.hold(1.4); return; }
        }
        phi = nw % (2 * PI);
      };
      S.hintText = 'Il punto percorre il vincolo x² + y² = 1 (puoi anche trascinarlo). Si ferma dove ∇f ∥ ∇g.';
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = F[fs.value];
        if (!g) g = V.sample(D.f, 110);
        V.clip();
        V.axes({ step: 1, labels: false });
        V.contour(g, D.lv, rgba(P.purple, 0.45), 1.2);
        var x = Math.cos(phi), y = Math.sin(phi), fx = D.f(x, y);
        V.contour(g, [fx], P.purple, 2.4);
        var circ = []; for (var i = 0; i <= 120; i++) circ.push([Math.cos(2 * PI * i / 120), Math.sin(2 * PI * i / 120)]);
        V.poly(circ, P.fg, 3);
        crit.forEach(function (c) { V.dot(Math.cos(c), Math.sin(c), 3.5, P.gold); });
        var gf = grad(D.f, x, y), nf = Math.hypot(gf[0], gf[1]);
        if (nf > 1e-9) V.arrow(x, y, 0.55 * gf[0] / nf, 0.55 * gf[1] / nf, P.blue, 3);
        V.arrow(x, y, 0.4 * x, 0.4 * y, P.green, 3);
        V.unclip();
        V.text('∇f', x + 0.62 * gf[0] / (nf || 1), y + 0.62 * gf[1] / (nf || 1), P.blue, { bold: true, dx: 6 });
        V.text('∇g', x * 1.45, y * 1.45, P.green, { bold: true, dx: 6 });
        // grafico di f lungo il vincolo
        W.axes({ step: PI / 2, stepY: U.niceStep((W.y1 - W.y0) / 3), fmtX: function (v) { return ['0', 'π/2', 'π', '3π/2', '2π'][Math.round(v / (PI / 2))] || ''; } });
        W.fn(fOn, 0, 2 * PI, P.purple, 2.2);
        crit.forEach(function (c) { W.dot(c, fOn(c), 4, P.gold); });
        W.line(phi, W.y0, phi, W.y1, P.muted, 1, [4, 4]);
        W.dot(phi, fx, 6, P.blue, P.bg);
        W.text('f(cos φ, sin φ)', W.x0, W.y1, P.muted, { size: 11, base: 'top', dx: 4, dy: 2 });
        var cr = gf[0] * y - gf[1] * x, sinA = nf > 1e-9 ? cr / nf : 0, lam = (gf[0] * 2 * x + gf[1] * 2 * y) / 4;
        L1.tex(D.t + ',\\quad g = x^2+y^2-1,\\quad f(P) = ' + tnum(fx));
        L2.html(Math.abs(sinA) < 0.01
          ? '<b>Punto critico vincolato:</b> ' + U.tex('\\nabla f = \\lambda\\nabla g,\\ \\lambda = ' + tnum(lam)) + '. La curva di livello di f è tangente al vincolo.'
          : 'Qui ∇f ha una componente lungo il vincolo: muovendosi sul cerchio f cambia ancora.');
      };
    }
  };

  /* Lavoro di un campo lungo una curva */
  SC['lavoro'] = {
    title: 'Lavoro di un campo vettoriale lungo una curva',
    ratio: 0.82,
    setup: function (S) {
      var FF = {
        con: { t: 'F = (y,\\ x+y) = \\nabla\\big(xy + \\tfrac{y^2}{2}\\big)', F: function (x, y) { return [y, x + y]; } },
        rot: { t: 'F = (-y,\\ x)', F: function (x, y) { return [-y, x]; } },
        vor: { t: 'F = \\Big(\\dfrac{-y}{x^2+y^2},\\ \\dfrac{x}{x^2+y^2}\\Big)', F: function (x, y) { var r = x * x + y * y; return [-y / r, x / r]; } }
      };
      var CUR = {
        arc: function (t) { return [Math.cos(t * PI / 2), Math.sin(t * PI / 2)]; },
        spz: function (t) { return t < 0.5 ? [1, 2 * t] : [1 - 2 * (t - 0.5), 1]; },
        cer: function (t) { return [Math.cos(2 * PI * t), Math.sin(2 * PI * t)]; }
      };
      var V = S.view([-1.6, 1.6, -1.35, 1.5], { equal: true });
      var fs = S.select({ label: 'Campo', value: S.param('preset', 'con'),
        options: [['con', 'conservativo'], ['rot', 'rotazionale (−y, x)'], ['vor', 'vortice (chiuso, non esatto)']], change: function () { prep(); } });
      var cs = S.select({ label: 'Curva', value: S.param('curva', 'arc'), options: [['arc', 'A → B: quarto di cerchio'], ['spz', 'A → B: spezzata'], ['cer', 'circonferenza chiusa']],
        change: function () { prep(); } });
      var N = 600, pts, W, u = 0;
      function prep() {
        pts = []; W = [0];
        var F = FF[fs.value].F, c = CUR[cs.value];
        for (var i = 0; i <= N; i++) pts.push(c(i / N));
        for (var j = 1; j <= N; j++) {
          var a = pts[j - 1], b = pts[j], m = F((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
          W.push(W[j - 1] + m[0] * (b[0] - a[0]) + m[1] * (b[1] - a[1]));
        }
        u = 0;
      }
      prep();
      S.step = function (dt) {
        if (u >= 1) { u = 0; return; }
        u += dt / 5;
        if (u >= 1) { u = 1; S.hold(2); }
      };
      S.reset = function () { u = 0; };
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var F = FF[fs.value].F;
        V.axes({ step: 0.5, labels: false });
        for (var gx = -1.5; gx <= 1.51; gx += 0.25) for (var gy = -1.25; gy <= 1.41; gy += 0.25) {
          var f = F(gx, gy), m = Math.hypot(f[0], f[1]);
          if (!isFinite(m) || m < 1e-9) continue;
          var l = 0.17 * Math.tanh(m / 1.2) + 0.03;
          V.arrow(gx - f[0] / m * l / 2, gy - f[1] / m * l / 2, f[0] / m * l, f[1] / m * l, rgba(P.purple, 0.5), 1.3, 5);
        }
        V.poly(pts, P.muted, 2, { dash: [6, 5] });
        var i = Math.round(u * N), tr = pts.slice(0, i + 1);
        V.poly(tr, P.blue, 3.5);
        if (cs.value !== 'cer') { V.text('A', 1, 0, P.fg, { bold: true, dx: 10, dy: 8 }); V.text('B', 0, 1, P.fg, { bold: true, dx: -12, dy: -10 }); V.dot(1, 0, 4, P.fg); V.dot(0, 1, 4, P.fg); }
        if (fs.value === 'vor') V.dot(0, 0, 5, P.bg, P.red);
        var p = pts[Math.min(i, N)], q = pts[Math.min(i + 1, N)], o = pts[Math.max(i - 1, 0)];
        var T = [q[0] - o[0], q[1] - o[1]], tn = Math.hypot(T[0], T[1]) || 1;
        var f0 = F(p[0], p[1]), fm = Math.hypot(f0[0], f0[1]), sc = 0.45 / Math.max(1, fm);
        V.arrow(p[0], p[1], f0[0] * sc, f0[1] * sc, P.orange, 3);
        V.arrow(p[0], p[1], 0.35 * T[0] / tn, 0.35 * T[1] / tn, P.green, 2.5);
        V.dot(p[0], p[1], 6, P.blue, P.bg);
        var dot = (f0[0] * T[0] + f0[1] * T[1]) / tn;
        L1.tex(FF[fs.value].t);
        L2.tex('\\int_{\\gamma} F\\cdot\\dd\\gamma \\;=\\; ' + tnum(W[i], 3) + (u >= 1 ? '\\quad(\\text{totale})' : ''));
        L3.html('Freccia arancione: F; verde: tangente. Il lavoro cresce dove F·T &gt; 0 (adesso F·T = ' + num(dot) + ').');
      };
    }
  };

  /* Coordinate polari: il rettangolo diventa un disco, l'area si moltiplica per ρ */
  SC['polari'] = {
    title: 'Cambio di variabili in coordinate polari: perché compare ρ',
    ratio: 0.85,
    setup: function (S) {
      var R = 1.5, NR = 6, NT = 12, dr = R / NR, dt = 2 * PI / NT;
      var V = S.view([-1.75, 1.75, -1.75, 1.75], { equal: true });
      var sv = S.range({ label: 'deformazione', min: 0, max: 1, step: 0.01, value: 0, fmt: function (v) { return Math.round(v * 100) + '%'; } });
      var ring = S.range({ label: 'anello', min: 0, max: NR - 1, step: 1, value: 4, fmt: function (v) { return 'ρ ∈ [' + num(v * dr, 2) + '; ' + num((v + 1) * dr, 2) + ']'; } });
      var dir = 1;
      function T(r, t, s) {
        var a = [r - R / 2, (t - PI) / 2], b = [r * Math.cos(t), r * Math.sin(t)];
        return [(1 - s) * a[0] + s * b[0], (1 - s) * a[1] + s * b[1]];
      }
      S.step = function (d) {
        var v = sv.value + dir * d * 0.3;
        if (v >= 1) { v = 1; dir = -1; S.hold(1.8); }
        if (v <= 0) { v = 0; dir = 1; S.hold(1.2); }
        sv.set(v);
      };
      S.hintText = 'A 0% vedi il rettangolo nel piano (ρ, θ), a 100% la sua immagine nel piano (x, y).';
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var s = sv.value, i, j, k, pts;
        V.axes({ step: 0.5, labels: false });
        var r0 = ring.value * dr, t0 = dt;
        pts = [];
        for (k = 0; k <= 12; k++) pts.push(T(r0, t0 + dt * k / 12, s));
        for (k = 0; k <= 12; k++) pts.push(T(r0 + dr, t0 + dt * (1 - k / 12), s));
        V.poly(pts, P.orange, 2.5, { close: true, fill: rgba(P.orange, 0.35) });
        for (i = 0; i <= NR; i++) {
          pts = []; for (k = 0; k <= 96; k++) pts.push(T(i * dr, 2 * PI * k / 96, s));
          V.poly(pts, i === 0 ? P.red : rgba(P.blue, 0.85), i === 0 ? 3 : 1.4);
        }
        for (j = 0; j <= NT; j++) {
          pts = []; for (k = 0; k <= 20; k++) pts.push(T(R * k / 20, j * dt, s));
          V.poly(pts, rgba(P.green, 0.85), 1.4);
        }
        if (s < 0.15) { V.text('ρ →', 0, -PI / 2, P.muted, { dy: 16, align: 'center' }); V.text('θ ↑', -R / 2, 0, P.muted, { dx: -10, align: 'right' }); }
        var rm = r0 + dr / 2;
        L1.tex('\\text{rettangolo: } \\Delta\\rho\\,\\Delta\\theta = ' + tnum(dr * dt, 3) + '\\qquad \\text{settore: } \\tfrac{\\Delta\\theta}{2}(\\rho_2^2-\\rho_1^2) = \\rho_m\\,\\Delta\\rho\\,\\Delta\\theta = ' + tnum(rm * dr * dt, 3));
        L2.tex('\\dd x\\,\\dd y = \\abs{\\det D\\Phi}\\,\\dd\\rho\\,\\dd\\theta = \\rho\\,\\dd\\rho\\,\\dd\\theta \\quad(\\text{il lato } \\rho=0 \\text{, in rosso, collassa nell\'origine})');
      };
    }
  };

  /* ═════════════ EQUAZIONI DIFFERENZIALI ═════════════ */

  function rk4(F, x, y, h) {
    var k1 = F(x, y), k2 = F(x + h / 2 * k1[0], y + h / 2 * k1[1]);
    var k3 = F(x + h / 2 * k2[0], y + h / 2 * k2[1]), k4 = F(x + h * k3[0], y + h * k3[1]);
    return [x + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), y + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
  }

  /* Ritratti di fase: sistemi lineari 2×2 e sistemi non lineari classici */
  SC['ritratto-fase'] = {
    title: 'Ritratto di fase: le soluzioni scorrono lungo il campo',
    ratio: 0.8,
    setup: function (S) {
      var LIN = {
        sella: [1, 1, 4, -2], nodo: [-2, 1, 0, -1], fuoco: [-0.3, -1, 1, -0.3], centro: [0, 1, -2, 0], instabile: [0.25, -1, 1, 0.25]
      };
      var NL = {
        pendolo: { t: '\\dot x = y,\\quad \\dot y = -\\sin x', F: function (x, y) { return [y, -Math.sin(x)]; }, box: [-7, 7, -3.4, 3.4],
          eq: [[-2 * PI, 0], [-PI, 0], [0, 0], [PI, 0], [2 * PI, 0]], note: 'Pendolo: centri in (2kπ, 0), selle in ((2k+1)π, 0). Le orbite chiuse sono oscillazioni, quelle ondulate rotazioni complete.' },
        lv: { t: '\\dot x = x(1-y),\\quad \\dot y = y(x-1)', F: function (x, y) { return [x * (1 - y), y * (x - 1)]; }, box: [-0.2, 3.6, -0.2, 3],
          eq: [[0, 0], [1, 1]], note: 'Lotka–Volterra: H = x − ln x + y − ln y è un integrale primo, quindi le orbite attorno a (1, 1) sono chiuse.' },
        vdp: { t: '\\dot x = y,\\quad \\dot y = (1-x^2)\\,y - x', F: function (x, y) { return [y, (1 - x * x) * y - x]; }, box: [-4, 4, -4, 4],
          eq: [[0, 0]], note: 'Van der Pol: l’origine è un fuoco instabile e tutte le orbite (tranne l’equilibrio) tendono a un ciclo limite.' }
      };
      var V = S.view([-3, 3, -2.4, 2.4], { equal: true });
      var pre = S.select({ label: 'Sistema', value: S.param('preset', 'sella'), options: [
        ['sella', 'lineare: sella'], ['nodo', 'lineare: nodo stabile'], ['fuoco', 'lineare: fuoco stabile'], ['instabile', 'lineare: fuoco instabile'],
        ['centro', 'lineare: centro'], ['custom', 'lineare: scegli A'], ['pendolo', 'pendolo'], ['lv', 'Lotka–Volterra'], ['vdp', 'Van der Pol']],
        change: function () { setup(); } });
      var m = [0, 0, 0, 0].map(function (v, i) {
        return S.range({ label: '$' + 'abcd'.charAt(i), min: -3, max: 3, step: 0.1, value: [-1, 2, -1, 0.5][i], change: function () { orbits = []; respawnAll(); } });
      });
      var parts = [], orbits = [], NP = 0;
      function isLin() { return !NL[pre.value]; }
      function mat() { return pre.value === 'custom' ? m.map(function (r) { return r.value; }) : LIN[pre.value]; }
      function field() {
        if (!isLin()) return NL[pre.value].F;
        var a = mat();
        return function (x, y) { return [a[0] * x + a[1] * y, a[2] * x + a[3] * y]; };
      }
      function spawn(p) {
        p.x = V.x0 + Math.random() * (V.x1 - V.x0); p.y = V.y0 + Math.random() * (V.y1 - V.y0);
        p.age = 0; p.max = 2 + Math.random() * 4; p.tr = [[p.x, p.y]];
      }
      function respawnAll() { parts.forEach(spawn); }
      function setup() {
        m.forEach(function (r) { r.show(pre.value === 'custom'); });
        V.setBox(isLin() ? [-3, 3, -2.4, 2.4] : NL[pre.value].box);
        orbits = [];
        NP = S.w < 500 ? 160 : 260;
        parts = []; for (var i = 0; i < NP; i++) { var p = {}; spawn(p); p.age = Math.random() * p.max; parts.push(p); }
      }
      S.onResize = function () { parts.forEach(function (p) { spawn(p); p.age = Math.random() * p.max; }); };
      S.step = function (dt) {
        var F = field(), h = Math.min(dt, 0.04) * 0.9, W = V.x1 - V.x0, H = V.y1 - V.y0;
        parts.forEach(function (p) {
          var q = rk4(F, p.x, p.y, h);
          p.x = q[0]; p.y = q[1]; p.age += dt;
          p.tr.push([p.x, p.y]); if (p.tr.length > 14) p.tr.shift();
          if (p.age > p.max || !isFinite(p.x) || p.x < V.x0 - W * 0.1 || p.x > V.x1 + W * 0.1 || p.y < V.y0 - H * 0.1 || p.y > V.y1 + H * 0.1) spawn(p);
        });
      };
      S.tap = function (x, y) {
        var F = field(), pts = [], W = (V.x1 - V.x0) * 2;
        [-1, 1].forEach(function (sg) {
          var a = [x, y], seg = [];
          for (var i = 0; i < 3000; i++) {
            a = rk4(F, a[0], a[1], sg * 0.01);
            if (!isFinite(a[0]) || Math.abs(a[0]) > W || Math.abs(a[1]) > W) break;
            seg.push(a);
          }
          if (sg < 0) pts = seg.reverse().concat([[x, y]]); else pts = pts.concat(seg);
        });
        orbits.push({ p: pts, x: x, y: y });
        if (orbits.length > 5) orbits.shift();
      };
      S.reset = function () { orbits = []; respawnAll(); };
      S.hintText = 'Tocca il piano per tracciare l’orbita che passa da quel punto.';
      setup();
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var F = field();
        V.clip();
        V.axes({ step: niceAx(), labels: true });
        var st = (V.x1 - V.x0) / 18;
        for (var gx = V.x0 + st / 2; gx < V.x1; gx += st) for (var gy = V.y0 + st / 2; gy < V.y1; gy += st) {
          var f = F(gx, gy), n = Math.hypot(f[0], f[1]);
          if (n < 1e-9) continue;
          V.arrow(gx, gy, f[0] / n * st * 0.45, f[1] / n * st * 0.45, rgba(P.muted, 0.45), 1, 4);
        }
        if (isLin()) {
          var a = mat(), tr = a[0] + a[3], de = a[0] * a[3] - a[1] * a[2], di = tr * tr - 4 * de;
          if (di > 1e-9) [(tr + Math.sqrt(di)) / 2, (tr - Math.sqrt(di)) / 2].forEach(function (l) {
            var v = Math.abs(a[1]) > 1e-9 ? [a[1], l - a[0]] : Math.abs(a[2]) > 1e-9 ? [l - a[3], a[2]] : (Math.abs(l - a[0]) < 1e-9 ? [1, 0] : [0, 1]);
            var n = Math.hypot(v[0], v[1]) || 1;
            V.line(-10 * v[0] / n, -10 * v[1] / n, 10 * v[0] / n, 10 * v[1] / n, rgba(l < 0 ? P.green : P.red, 0.8), 2, [8, 6]);
          });
        }
        var c = S.ctx;
        c.lineCap = 'round';
        parts.forEach(function (p) {
          var alpha = Math.min(1, p.age * 2, (p.max - p.age) * 2);
          if (alpha <= 0) return;
          V.poly(p.tr, rgba(P.blue, 0.55 * alpha), 1.8);
        });
        orbits.forEach(function (o) { V.poly(o.p, P.orange, 2.6); V.dot(o.x, o.y, 4, P.orange); });
        var eqs = isLin() ? [[0, 0]] : NL[pre.value].eq;
        eqs.forEach(function (e) { V.dot(e[0], e[1], 5, P.bg, P.fg); });
        c.lineCap = 'butt';
        V.unclip();
        if (isLin()) {
          var A2 = mat(), t2 = A2[0] + A2[3], d2 = A2[0] * A2[3] - A2[1] * A2[2], D2 = t2 * t2 - 4 * d2, kind, eig;
          if (Math.abs(d2) < 1e-9) kind = 'degenere: det A = 0, c’è una retta di equilibri';
          else if (d2 < 0) kind = 'sella (instabile): autovalori reali di segno opposto';
          else if (Math.abs(D2) < 1e-9) kind = 'nodo degenere (autovalore doppio), ' + (t2 < 0 ? 'stabile' : 'instabile');
          else if (D2 > 0) kind = 'nodo ' + (t2 < 0 ? 'stabile' : 'instabile') + ': autovalori reali dello stesso segno';
          else if (Math.abs(t2) < 1e-9) kind = 'centro (stabile, non asintoticamente): autovalori immaginari puri';
          else kind = 'fuoco ' + (t2 < 0 ? 'stabile' : 'instabile') + ': autovalori complessi, Re λ ' + (t2 < 0 ? '< 0' : '> 0');
          eig = D2 >= 0 ? '\\lambda_{1,2} = ' + tnum((t2 + Math.sqrt(D2)) / 2) + ',\\ ' + tnum((t2 - Math.sqrt(D2)) / 2)
            : '\\lambda_{1,2} = ' + tnum(t2 / 2) + ' \\pm ' + tnum(Math.sqrt(-D2) / 2) + 'i';
          L1.tex('\\dot X = AX,\\quad A = ' + pmat(A2[0], A2[1], A2[2], A2[3]) + ',\\quad \\operatorname{tr}A = ' + tnum(t2, 1) + ',\\ \\det A = ' + tnum(d2, 2));
          L2.tex(eig);
          L3.html('<b>' + kind.charAt(0).toUpperCase() + kind.slice(1) + '.</b> Tratteggio: autospazi (verde se λ &lt; 0, rosso se λ &gt; 0).');
        } else {
          L1.tex(NL[pre.value].t); L2.html(NL[pre.value].note); L3.html('');
        }
      };
      function niceAx() { return U.niceStep((V.x1 - V.x0) / 7); }
    }
  };

  /* Iterate di Picard */
  SC['picard'] = {
    title: 'Iterate di Picard: le approssimazioni convergono alla soluzione',
    ratio: 0.72,
    setup: function (S) {
      var PR = {
        exp: { t: "y' = y,\\ y(0) = 1", f: function (t, y) { return y; }, ex: function (t) { return Math.exp(t); }, box: [-1.2, 1.2, -0.6, 3.6] },
        quad: { t: "y' = y^2,\\ y(0) = 1", f: function (t, y) { return y * y; }, ex: function (t) { return t < 1 ? 1 / (1 - t) : NaN; }, box: [-1.2, 1.2, -0.6, 6] },
        lin: { t: "y' = t - y,\\ y(0) = 1", f: function (t, y) { return t - y; }, ex: function (t) { return t - 1 + 2 * Math.exp(-t); }, box: [-1.2, 1.2, -0.6, 4.8] }
      };
      var V = S.view([-1.2, 1.2, -0.6, 3.6], { pad: 4 });
      var pr = S.select({ label: 'Problema', value: S.param('preset', 'exp'),
        options: [['exp', "y' = y"], ['quad', "y' = y²"], ['lin', "y' = t − y"]], change: function () { prep(); } });
      var K = 9, kk = S.range({ label: 'iterata $k', min: 0, max: K, step: 1, value: 0 });
      var N = 480, it = [], ts = [];
      function prep() {
        var D = PR[pr.value], a = D.box[0], b = D.box[1], c = N / 2, i;
        V.setBox(D.box);
        ts = []; for (i = 0; i <= N; i++) ts.push(a + (b - a) * i / N);
        var y = ts.map(function () { return 1; });
        it = [y];
        for (var k = 1; k <= K; k++) {
          var g = ts.map(function (t, j) { return D.f(t, y[j]); }), z = new Array(N + 1);
          z[c] = 1;
          for (i = c + 1; i <= N; i++) z[i] = z[i - 1] + (g[i - 1] + g[i]) / 2 * (ts[i] - ts[i - 1]);
          for (i = c - 1; i >= 0; i--) z[i] = z[i + 1] - (g[i + 1] + g[i]) / 2 * (ts[i + 1] - ts[i]);
          y = z.map(function (v) { return clamp(v, -1e6, 1e6); });
          it.push(y);
        }
      }
      prep();
      var acc = 0;
      S.step = function (dt) {
        acc += dt;
        if (acc > 1.1) { acc = 0; if (kk.value >= K) { kk.set(0); S.hold(0.6); } else kk.set(kk.value + 1); }
      };
      S.reset = function () { kk.set(0); acc = 0; };
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var D = PR[pr.value], k = kk.value;
        V.clip();
        V.axes({ step: 0.5, stepY: 1 });
        if (pr.value === 'quad') V.line(1, V.y0, 1, V.y1, P.red, 1, [4, 4]);
        for (var j = 0; j < k; j++) V.poly(ts.map(function (t, i) { return [t, it[j][i]]; }), rgba(P.blue, 0.12 + 0.3 * j / Math.max(1, k)), 1.2);
        V.fn(D.ex, V.x0, V.x1, P.orange, 2.5, { dash: [7, 5] });
        V.poly(ts.map(function (t, i) { return [t, it[k][i]]; }), P.blue, 3);
        V.dot(0, 1, 5, P.fg);
        V.unclip();
        var err = 0;
        ts.forEach(function (t, i) { if (Math.abs(t) <= 0.5) err = Math.max(err, Math.abs(it[k][i] - D.ex(t))); });
        var poly = '';
        if (pr.value === 'exp') {
          var terms = ['1', 't', '\\tfrac{t^2}{2}', '\\tfrac{t^3}{6}', '\\tfrac{t^4}{24}'];
          poly = k <= 4 ? terms.slice(0, k + 1).join(' + ') : '1 + t + \\tfrac{t^2}{2!} + \\dots + \\tfrac{t^{' + k + '}}{' + k + '!}';
          poly = ',\\quad y_{' + k + '}(t) = ' + poly;
        }
        L1.tex(D.t + ',\\qquad y_{k+1}(t) = 1 + \\int_0^t f(s, y_k(s))\\dd s');
        L2.tex('y_0(t) \\equiv 1' + poly);
        L3.tex('\\max_{\\abs t \\le 1/2}\\abs{y_{' + k + '}(t) - y(t)} = ' + tnum(err, 4) + (pr.value === 'quad' ? '\\quad(\\text{la soluzione esplode in } t=1)' : ''));
      };
    }
  };

  /* ═════════════ PROBABILITÀ ═════════════ */

  function normPdf(z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * PI); }
  function normCdf(z) { // Abramowitz–Stegun 7.1.26
    var t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
    var e = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z / 2);
    return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
  }
  var DIST = {
    unif: { n: 'uniforme su [0, 1]', mu: 0.5, sd: Math.sqrt(1 / 12), r: function () { return Math.random(); } },
    expo: { n: 'esponenziale (λ = 1)', mu: 1, sd: 1, r: function () { return -Math.log(1 - Math.random()); } },
    bern: { n: 'Bernoulli (p = 0,2)', mu: 0.2, sd: 0.4, r: function () { return Math.random() < 0.2 ? 1 : 0; }, disc: true },
    dado: { n: 'dado', mu: 3.5, sd: Math.sqrt(35 / 12), r: function () { return 1 + Math.floor(Math.random() * 6); } },
    moneta: { n: 'moneta', mu: 0.5, sd: 0.5, r: function () { return Math.random() < 0.5 ? 1 : 0; } },
    cauchy: { n: 'Cauchy', mu: 0, sd: NaN, r: function () { return Math.tan(PI * (Math.random() - 0.5)); } }
  };

  /* Teorema del limite centrale */
  SC['tlc'] = {
    title: 'Teorema del limite centrale: le somme standardizzate diventano gaussiane',
    ratio: 0.66,
    setup: function (S) {
      var V = S.view([-4, 4, 0, 0.6], { pad: 6, rect: [0, 0, 1, 0.91] });
      var ds = S.select({ label: 'Legge di X', value: S.param('preset', 'expo'), options: [['unif', 'uniforme [0, 1]'], ['expo', 'esponenziale'], ['bern', 'Bernoulli (0,2)']], change: function () { clear(); } });
      var ns = S.select({ label: '$n', value: '1', options: [1, 2, 3, 5, 10, 30, 100].map(function (v) { return [String(v), String(v)]; }), change: function () { clear(); } });
      var bins, N, w, lattice, z0, MAXN = 30000;
      function clear() {
        var D = DIST[ds.value], n = +ns.value;
        N = 0; lattice = !!D.disc;
        if (lattice) { w = 1 / (D.sd * Math.sqrt(n)); z0 = -n * D.mu / (D.sd * Math.sqrt(n)); bins = new Float64Array(n + 1); }
        else { w = 0.2; bins = new Float64Array(40); }
        S.setPlaying(true);
      }
      S.step = function () {
        var D = DIST[ds.value], n = +ns.value, batch = Math.min(400, 20 + N / 15);
        for (var b = 0; b < batch; b++) {
          var s = 0;
          for (var i = 0; i < n; i++) s += D.r();
          if (lattice) bins[s]++;
          else { var z = (s - n * D.mu) / (D.sd * Math.sqrt(n)), k = Math.floor((z + 4) / w); if (k >= 0 && k < bins.length) bins[k]++; }
          N++;
        }
        if (N >= MAXN) S.setPlaying(false);
      };
      S.reset = function () { clear(); };
      clear();
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var i, x, hmax = 0.45, dist = 0, cum = 0;
        for (i = 0; i < bins.length; i++) hmax = Math.max(hmax, bins[i] / (Math.max(N, 1) * w));
        V.setBox([-4, 4, 0, Math.min(1.3, hmax * 1.12)]);
        V.axes({ step: 1, stepY: 0.1, yAxis: false });
        for (i = 0; i < bins.length; i++) {
          var h = bins[i] / (Math.max(N, 1) * w);
          x = lattice ? z0 + i * w - w / 2 : -4 + i * w;
          if (x > 4.5 || x + w < -4.5) continue;
          if (h > 0) V.rect(x, 0, w, h, rgba(P.blue, 0.45), rgba(P.blue, 0.9), 1);
          cum += bins[i] / Math.max(N, 1);
          if (N) dist = Math.max(dist, Math.abs(cum - normCdf(x + w)));
        }
        V.fn(normPdf, -4, 4, P.orange, 3);
        V.text('densità N(0, 1)', 1.25, normPdf(1.25), P.orange, { dx: 8, dy: -10, size: 12, bold: true });
        L1.tex('Z_n = \\dfrac{X_1 + \\dots + X_n - n\\mu}{\\sigma\\sqrt n}\\quad\\text{con } X_i \\sim \\text{' + DIST[ds.value].n + '},\\ n = ' + ns.value);
        L2.tex('\\text{campioni: } ' + N + ',\\qquad \\sup_z \\abs{F_{Z_n}(z) - \\Phi(z)} \\approx ' + tnum(dist, 3));
      };
    }
  };

  /* Legge dei grandi numeri */
  SC['lgn'] = {
    title: 'Legge dei grandi numeri: le medie campionarie si stabilizzano',
    ratio: 0.66,
    setup: function (S) {
      var V = S.view([0, 4, 0, 1], { pad: 6, rect: [0.1, 0, 0.9, 0.91] });
      var ds = S.select({ label: 'Legge', value: S.param('preset', 'moneta'), options: [['moneta', 'moneta'], ['dado', 'dado'], ['expo', 'esponenziale'], ['cauchy', 'Cauchy (E|X| = ∞)']], change: function () { clear(); } });
      var eps = S.range({ label: '$\\varepsilon', min: 0.02, max: 0.5, step: 0.01, value: 0.1 });
      var M = 8, NMAX = 10000, mean, sum, n, tt;
      var BOX = { moneta: [0, 1], dado: [1, 6], expo: [0, 3], cauchy: [-4, 4] };
      function clear() {
        mean = []; sum = []; n = 0; tt = 0;
        for (var k = 0; k < M; k++) { mean.push(new Float64Array(NMAX + 1)); sum.push(0); }
        var b = BOX[ds.value]; V.setBox([0, 4, b[0], b[1]]);
        S.setPlaying(true);
      }
      S.step = function (dt) {
        tt += dt;
        var target = Math.min(NMAX, Math.floor(Math.pow(10, 0.62 * tt)) + 1), D = DIST[ds.value];
        while (n < target) {
          n++;
          for (var k = 0; k < M; k++) { sum[k] += D.r(); mean[k][n] = sum[k] / n; }
        }
        if (n >= NMAX) S.setPlaying(false);
      };
      S.reset = function () { clear(); };
      clear();
      var cols = ['blue', 'orange', 'green', 'purple', 'red', 'teal', 'gold', 'pink'];
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = DIST[ds.value], e = eps.value, out = 0;
        V.axes({ step: 1, stepY: U.niceStep((V.y1 - V.y0) / 4), fmtX: function (v) { return String(Math.round(Math.pow(10, v))); }, yAxis: true });
        V.clip();
        if (ds.value !== 'cauchy') {
          V.rect(0, D.mu - e, 4, 2 * e, rgba(P.green, 0.16));
          V.line(0, D.mu, 4, D.mu, P.green, 1.5, [6, 4]);
        }
        for (var k = 0; k < M; k++) {
          var pts = [];
          for (var j = 0; j <= 400; j++) {
            var m = Math.round(Math.pow(10, 4 * j / 400));
            if (m > n) { pts.push([Math.log10(n), mean[k][n]]); break; }
            pts.push([Math.log10(m), mean[k][m]]);
          }
          V.poly(pts, P[cols[k]], 1.7);
          if (n && Math.abs(mean[k][n] - D.mu) >= e) out++;
        }
        V.unclip();
        V.text('n (scala logaritmica)', V.x1, V.y1, P.muted, { align: 'right', base: 'top', dy: 4, dx: -4, size: 11 });
        L1.tex('\\bar X_n = \\tfrac{1}{n}(X_1+\\dots+X_n),\\quad n = ' + n + (ds.value !== 'cauchy' ? ',\\quad \\mu = ' + tnum(D.mu, 1) : ''));
        L2.html(ds.value === 'cauchy'
          ? '<b>Cauchy:</b> E|X| = ∞, la legge dei grandi numeri non si applica: le medie continuano a saltare (X̄<sub>n</sub> ha ancora legge di Cauchy).'
          : 'Traiettorie fuori dalla fascia μ ± ε adesso: <b>' + out + ' su ' + M + '</b>. La legge debole dice che P(|X̄<sub>n</sub> − μ| ≥ ε) → 0.');
      };
    }
  };

  /* ═════════════ GEOMETRIA I ═════════════ */

  /* Autovettori: v e Av allineati */
  SC['autovettori'] = {
    title: 'Autovettori: le direzioni che la matrice non ruota',
    ratio: 0.85,
    setup: function (S) {
      var PRE = { sim: [2, 1, 1, 2], tri: [1, 1, 0, 2], shear: [1, 1, 0, 1], rot: [0, -1, 1, 0] };
      var V = S.view([-3.3, 3.3, -3.1, 3.1], { equal: true });
      var ps = S.select({ label: 'Matrice', value: S.param('preset', 'sim'), options: [['sim', 'simmetrica'], ['tri', 'triangolare'], ['shear', 'taglio (non diagonalizzabile)'], ['rot', 'rotazione di 90°'], ['custom', 'scegli A']],
        change: function () { upd(); } });
      var m = [0, 0, 0, 0].map(function (v, i) {
        return S.range({ label: '$' + 'abcd'.charAt(i), min: -2.5, max: 2.5, step: 0.1, value: [1.5, 0.5, 1, 1][i] });
      });
      var gridT = S.toggle({ label: 'griglia trasformata', value: false });
      function upd() { m.forEach(function (r) { r.show(ps.value === 'custom'); }); }
      upd();
      function A() { return ps.value === 'custom' ? m.map(function (r) { return r.value; }) : PRE[ps.value]; }
      function eig(a) { // [[λ, angolo mod π], ...]
        var tr = a[0] + a[3], de = a[0] * a[3] - a[1] * a[2], di = tr * tr - 4 * de, out = [];
        if (di < -1e-9) return out;
        di = Math.max(0, di);
        var ls = di < 1e-9 ? [tr / 2] : [(tr + Math.sqrt(di)) / 2, (tr - Math.sqrt(di)) / 2];
        ls.forEach(function (l) {
          if (Math.abs(a[1]) < 1e-9 && Math.abs(a[2]) < 1e-9) {
            if (Math.abs(a[0] - a[3]) < 1e-9) return;
            out.push([l, Math.abs(l - a[0]) < 1e-9 ? 0 : PI / 2]); return;
          }
          var v = Math.abs(a[1]) > 1e-9 ? [a[1], l - a[0]] : [l - a[3], a[2]];
          out.push([l, (Math.atan2(v[1], v[0]) + 2 * PI) % PI]);
        });
        return out;
      }
      var phi = 0.15;
      S.handle({ view: V, get: function () { return [Math.cos(phi), Math.sin(phi)]; }, set: function (x, y) { phi = (Math.atan2(y, x) + 2 * PI) % (2 * PI); } });
      S.step = function (dt) {
        var old = phi, nw = phi + dt * 0.5, E = eig(A());
        for (var i = 0; i < E.length; i++) for (var r = 0; r < 4; r++) {
          var c = E[i][1] + r * PI;
          if (c > old + 1e-6 && c <= nw) { phi = c % (2 * PI); S.hold(1.5); return; }
        }
        phi = nw % (2 * PI);
      };
      S.hintText = 'Trascina la punta di v sul cerchio unitario: Av (arancione) è la sua immagine.';
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var a = A(), i, k, pts;
        V.axes({ step: 1, labels: false });
        if (gridT.value) {
          for (k = -4; k <= 4; k++) {
            V.line(a[0] * k - a[1] * 6, a[2] * k - a[3] * 6, a[0] * k + a[1] * 6, a[2] * k + a[3] * 6, rgba(P.teal, 0.45), 1);
            V.line(a[1] * k - a[0] * 6, a[3] * k - a[2] * 6, a[1] * k + a[0] * 6, a[3] * k + a[2] * 6, rgba(P.teal, 0.45), 1);
          }
        }
        pts = []; for (i = 0; i <= 120; i++) { var t = 2 * PI * i / 120; pts.push([Math.cos(t), Math.sin(t)]); }
        V.poly(pts, P.muted, 1.4);
        V.poly(pts.map(function (p) { return [a[0] * p[0] + a[1] * p[1], a[2] * p[0] + a[3] * p[1]]; }), rgba(P.orange, 0.6), 1.6, { dash: [5, 4] });
        var E = eig(a);
        E.forEach(function (e) { var c = Math.cos(e[1]), s = Math.sin(e[1]); V.line(-6 * c, -6 * s, 6 * c, 6 * s, rgba(P.green, 0.5), 1.5, [8, 6]); });
        var v = [Math.cos(phi), Math.sin(phi)], Av = [a[0] * v[0] + a[1] * v[1], a[2] * v[0] + a[3] * v[1]];
        var cr = v[0] * Av[1] - v[1] * Av[0], par = Math.abs(cr) < 1e-3, lam = v[0] * Av[0] + v[1] * Av[1];
        V.line(-6 * v[0], -6 * v[1], 6 * v[0], 6 * v[1], rgba(P.blue, 0.35), 1, [3, 4]);
        V.arrow(0, 0, Av[0], Av[1], par ? P.green : P.orange, par ? 4 : 3);
        V.arrow(0, 0, v[0], v[1], par ? P.green : P.blue, 3);
        V.text('v', v[0] * 1.15, v[1] * 1.15, P.blue, { bold: true, align: 'center' });
        V.text('Av', Av[0] * 1.08 + 0.12, Av[1] * 1.08 + 0.12, par ? P.green : P.orange, { bold: true, align: 'center' });
        var tr = a[0] + a[3], de = a[0] * a[3] - a[1] * a[2], di = tr * tr - 4 * de;
        L1.tex('A = ' + pmat(a[0], a[1], a[2], a[3]) + ',\\quad p_A(\\lambda) = \\lambda^2 - ' + tnum(tr, 1) + '\\lambda + ' + tnum(de, 2));
        L2.tex(di < -1e-9 ? '\\lambda_{1,2} = ' + tnum(tr / 2) + '\\pm ' + tnum(Math.sqrt(-di) / 2) + 'i \\notin \\R\\ \\Rightarrow\\ \\text{nessun autovettore reale}'
          : (Math.abs(di) < 1e-9 ? '\\lambda = ' + tnum(tr / 2) + '\\ \\text{(doppio)}' : '\\lambda_1 = ' + tnum((tr + Math.sqrt(di)) / 2) + ',\\ \\lambda_2 = ' + tnum((tr - Math.sqrt(di)) / 2))
            + (Math.abs(di) < 1e-9 && E.length === 1 ? ',\\ \\dim V_\\lambda = 1 < 2 = \\mu_a(\\lambda)' : ''));
        L3.html(par ? '<b>Av è parallelo a v:</b> ' + U.tex('Av = ' + tnum(lam) + '\\,v') + ', v è un autovettore.'
          : 'Av non è un multiplo di v. Tratteggio verde: gli autospazi. L’ellisse tratteggiata è l’immagine del cerchio unitario.');
      };
    }
  };

  /* ═════════════ FISICA ═════════════ */

  /* Oscillatore smorzato */
  SC['oscillatore'] = {
    title: 'Oscillatore armonico smorzato: tre regimi',
    ratio: 0.8,
    setup: function (S) {
      var w0 = 2, T = 10;
      var M = S.view([-1.9, 1.9, -0.5, 0.5], { rect: [0, 0, 1, 0.3] });
      var G = S.view([0, T, -1.15, 1.15], { rect: [0.07, 0.34, 0.91, 0.64] });
      var gs = S.range({ label: '$\\gamma', min: 0, max: 4, step: 0.05, value: +S.param('preset', 0.3), change: function () { t = 0; } });
      var t = 0;
      function x(t) {
        var g = gs.value;
        if (Math.abs(g - w0) < 1e-9) return Math.exp(-g * t) * (1 + g * t);
        if (g < w0) { var w = Math.sqrt(w0 * w0 - g * g); return Math.exp(-g * t) * (Math.cos(w * t) + g / w * Math.sin(w * t)); }
        var d = Math.sqrt(g * g - w0 * w0), r1 = -g + d, r2 = -g - d;
        return (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
      }
      S.step = function (dt) { t += dt; if (t > T) { t = 0; S.hold(0.8); } };
      S.reset = function () { t = 0; };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var g = gs.value, X = x(t);
        // molla e massa
        M.line(-1.8, -0.35, -1.8, 0.35, P.fg, 4);
        var xm = X * 0.9, wall = -1.8, left = xm - 0.18, n = 14, pts = [[wall, 0]];
        for (var i = 1; i < n; i++) pts.push([wall + (left - wall) * i / n, i % 2 ? 0.14 : -0.14]);
        pts.push([left, 0]);
        M.poly(pts, P.muted, 2);
        M.rect(left, -0.2, 0.36, 0.4, P.blue, P.fg, 1.5);
        M.line(0, -0.42, 0, 0.42, P.muted, 1, [3, 3]);
        M.text('x = 0', 0, -0.45, P.muted, { size: 11, align: 'center', base: 'top' });
        // grafico x(t)
        G.axes({ step: 1, stepY: 0.5 });
        if (g < w0) { G.fn(function (s) { return Math.exp(-g * s); }, 0, T, rgba(P.purple, 0.6), 1.2, { dash: [5, 4] }); G.fn(function (s) { return -Math.exp(-g * s); }, 0, T, rgba(P.purple, 0.6), 1.2, { dash: [5, 4] }); }
        G.fn(x, 0, T, rgba(P.blue, 0.25), 2);
        G.fn(x, 0, Math.max(t, 0.001), P.blue, 3);
        G.dot(t, X, 6, P.blue, P.bg);
        G.text('x(t)', 0, 1.1, P.muted, { size: 11, dx: 6 });
        G.text('t', T, 0, P.muted, { size: 11, dx: -10, dy: -10 });
        var reg = Math.abs(g - w0) < 1e-9 ? '<b>Smorzamento critico</b> (γ = ω₀): ritorno all’equilibrio più rapido senza oscillare.'
          : g < w0 ? (g === 0 ? '<b>Nessuno smorzamento:</b> oscillazione armonica di pulsazione ω₀.' : '<b>Sottosmorzato</b> (γ &lt; ω₀): oscilla con pulsazione ' + U.tex('\\omega = \\sqrt{\\omega_0^2-\\gamma^2} = ' + tnum(Math.sqrt(w0 * w0 - g * g))) + ' dentro l’inviluppo ' + U.tex('\\pm e^{-\\gamma t}') + '.')
          : '<b>Sovrasmorzato</b> (γ &gt; ω₀): torna a 0 lentamente, senza oscillare.';
        L1.tex('\\ddot x + 2\\gamma\\dot x + \\omega_0^2 x = 0,\\quad \\omega_0 = 2,\\ \\gamma = ' + tnum(g) + ',\\quad x(0) = 1,\\ \\dot x(0) = 0');
        L2.html(reg);
      };
    }
  };

  /* Campo elettrico di due cariche */
  SC['campo-cariche'] = {
    title: 'Campo elettrico e potenziale di due cariche',
    ratio: 0.75,
    setup: function (S) {
      var V = S.view([-3, 3, -2.2, 2.2], { equal: true });
      var cf = S.select({ label: 'Cariche', value: S.param('preset', 'dip'), options: [['dip', 'dipolo (+q, −q)'], ['ug', 'uguali (+q, +q)'], ['as', 'asimmetriche (+2q, −q)']], change: function () { set(); } });
      var Q = [{ x: -1, y: 0, q: 1 }, { x: 1, y: 0, q: -1 }], lines = [], g = null, ph = 0;
      function set() { var v = { dip: [1, -1], ug: [1, 1], as: [2, -1] }[cf.value]; Q[0].q = v[0]; Q[1].q = v[1]; dirty(); }
      function dirty() { lines = null; g = null; }
      function E(x, y) {
        var ex = 0, ey = 0;
        Q.forEach(function (c) { var dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r3 = r2 * Math.sqrt(r2); ex += c.q * dx / r3; ey += c.q * dy / r3; });
        return [ex, ey];
      }
      function pot(x, y) { var v = 0; Q.forEach(function (c) { v += c.q / Math.hypot(x - c.x, y - c.y); }); return clamp(v, -12, 12); }
      function trace() {
        lines = [];
        Q.forEach(function (c) {
          if (c.q <= 0) return;
          var nl = 14 * c.q;
          for (var k = 0; k < nl; k++) {
            var a = 2 * PI * (k + 0.5) / nl, p = [c.x + 0.1 * Math.cos(a), c.y + 0.1 * Math.sin(a)], pts = [p], len = 0;
            for (var i = 0; i < 700; i++) {
              var e = E(p[0], p[1]), n = Math.hypot(e[0], e[1]), h = 0.025;
              var m = [p[0] + h / 2 * e[0] / n, p[1] + h / 2 * e[1] / n], e2 = E(m[0], m[1]), n2 = Math.hypot(e2[0], e2[1]);
              p = [p[0] + h * e2[0] / n2, p[1] + h * e2[1] / n2]; pts.push(p); len += h;
              if (Math.abs(p[0]) > 6 || Math.abs(p[1]) > 5) break;
              var hitNeg = Q.some(function (d) { return d.q < 0 && Math.hypot(p[0] - d.x, p[1] - d.y) < 0.08; });
              if (hitNeg) break;
            }
            lines.push({ p: pts, len: len });
          }
        });
      }
      Q.forEach(function (c) { S.handle({ view: V, color: null, get: function () { return [c.x, c.y]; }, set: function (x, y) { c.x = x; c.y = y; dirty(); } }); });
      S.onResize = function () { g = null; };
      S.step = function (dt) { ph = (ph + dt * 0.5) % 1; };
      S.hintText = 'Trascina le cariche. Linee piene: linee di campo; tratteggio: equipotenziali.';
      set();
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        if (!lines) trace();
        if (!g) g = V.sample(pot, 120);
        V.clip();
        V.axes({ step: 1, labels: false });
        V.contour(g, [-3, -1.5, -0.8, -0.4, -0.2, 0, 0.2, 0.4, 0.8, 1.5, 3], rgba(P.purple, 0.55), 1.2, [4, 4]);
        lines.forEach(function (l) { V.poly(l.p, rgba(P.blue, 0.8), 1.5); });
        // puntini che scorrono lungo le linee di campo (da + verso −)
        lines.forEach(function (l, j) {
          var N = l.p.length;
          for (var s = 0; s < 3; s++) {
            var u = (ph + s / 3 + (j % 3) * 0.11) % 1, idx = Math.floor(u * (N - 1));
            V.dot(l.p[idx][0], l.p[idx][1], 2.6, P.orange);
          }
        });
        V.unclip();
        Q.forEach(function (c, i) {
          var col = c.q > 0 ? P.red : P.blue;
          S.handles[i].color = col;
        });
        L1.tex('\\vec E(\\vec r) = k\\sum_i q_i\\,\\frac{\\vec r - \\vec r_i}{\\abs{\\vec r - \\vec r_i}^3},\\qquad V(\\vec r) = k\\sum_i \\frac{q_i}{\\abs{\\vec r - \\vec r_i}}');
        L2.html('Le linee di campo escono dalle cariche positive (rosse) ed entrano in quelle negative (blu); sono sempre perpendicolari alle equipotenziali, perché ' + U.tex('\\vec E = -\\nabla V') + '.');
      };
    }
  };

  /* Equazione delle onde: formula di d'Alembert */
  SC['dalembert'] = {
    title: 'Formula di d’Alembert: due onde che viaggiano in versi opposti',
    ratio: 0.6,
    setup: function (S) {
      var L = 10, V = S.view([-0.3, 10.3, -1.25, 1.25], { pad: 4 });
      var md = S.select({ label: 'Corda', value: S.param('preset', 'inf'), options: [['inf', 'infinita'], ['fix', 'estremi fissi in 0 e L']], change: function () { t = 0; } });
      var sp = S.range({ label: 'velocità', min: 0.5, max: 3, step: 0.5, value: 1.5, fmt: function (v) { return '×' + num(v, 1); } });
      var t = 0, c = 1;
      function phi(x) { return Math.exp(-Math.pow((x - 3.5) / 0.55, 2)); }
      function Phi(x) {
        if (md.value === 'inf') return phi(x);
        var m = ((x % (2 * L)) + 2 * L) % (2 * L);
        return m <= L ? phi(m) : -phi(2 * L - m);
      }
      S.step = function (dt) { t += dt * sp.value; if (md.value === 'fix' && t > 2 * L / c) t -= 2 * L / c; if (md.value === 'inf' && t > 9) { t = 0; S.hold(0.8); } };
      S.reset = function () { t = 0; };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        V.axes({ step: 1, stepY: 0.5, labels: false });
        V.fn(phi, 0, L, rgba(P.muted, 0.35), 1.5, { dash: [3, 4] });
        V.fn(function (x) { return Phi(x - c * t) / 2; }, V.x0, V.x1, P.blue, 1.6, { dash: [7, 5] });
        V.fn(function (x) { return Phi(x + c * t) / 2; }, V.x0, V.x1, P.orange, 1.6, { dash: [7, 5] });
        V.fn(function (x) { return (Phi(x - c * t) + Phi(x + c * t)) / 2; }, md.value === 'fix' ? 0 : V.x0, md.value === 'fix' ? L : V.x1, P.fg, 3.2);
        if (md.value === 'fix') { V.line(0, -0.4, 0, 0.4, P.fg, 4); V.line(L, -0.4, L, 0.4, P.fg, 4); }
        L1.tex('u(x,t) = \\tfrac12\\big[\\varphi(x - ct) + \\varphi(x + ct)\\big],\\quad u(x,0) = \\varphi(x),\\ u_t(x,0) = 0,\\quad t = ' + tnum(t, 1));
        L2.html(md.value === 'fix'
          ? 'Estremi fissi: si usa l’estensione <b>dispari e 2L-periodica</b> di φ. Arrivata a un estremo, ogni metà si riflette <b>capovolta</b>.'
          : 'Il profilo iniziale (grigio) si divide in due metà uguali: la blu viaggia verso destra, l’arancione verso sinistra, con velocità c.');
      };
    }
  };

  /* ═════════════ ANALISI REALE ═════════════ */

  /* Riemann (strisce verticali) contro Lebesgue (strati orizzontali) */
  SC['lebesgue'] = {
    title: 'Riemann contro Lebesgue: strisce verticali e strati orizzontali',
    ratio: 0.7,
    setup: function (S) {
      var V = S.view([-0.03, 1.03, -0.06, 1.05], { pad: 6 });
      function f(x) { return 0.55 + 0.25 * Math.sin(2 * PI * x) + 0.15 * Math.sin(6 * PI * x + 1); }
      var ms = S.select({ label: 'Metodo', value: S.param('preset', 'leb'), options: [['rie', 'Riemann (somme inferiori)'], ['leb', 'Lebesgue (funzioni semplici)']] });
      var kk = S.range({ label: 'suddivisioni', min: 1, max: 6, step: 1, value: 2, fmt: function (v) { return String(Math.pow(2, v)); } });
      var acc = 0;
      S.step = function (dt) {
        acc += dt;
        if (acc > 1.2) { acc = 0; if (kk.value >= 6) { kk.set(1); ms.set(ms.value === 'rie' ? 'leb' : 'rie'); S.hold(0.4); } else kk.set(kk.value + 1); }
      };
      var COLS = 600, L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var n = Math.pow(2, kk.value), approx = 0, i, j;
        V.axes({ step: 0.25, stepY: 0.25 });
        if (ms.value === 'rie') {
          for (i = 0; i < n; i++) {
            var a = i / n, b = (i + 1) / n, m = 1e9;
            for (j = 0; j <= 50; j++) m = Math.min(m, f(a + (b - a) * j / 50));
            V.rect(a, 0, b - a, m, rgba(P.blue, 0.4), P.blue, 1);
            approx += m * (b - a);
          }
        } else {
          var dy = 1 / n, hk = Math.floor(n * 0.45);
          for (var k = 0; k < n; k++) {
            var y1 = (k + 1) * dy, col = k === hk ? P.orange : (k % 2 ? P.green : P.teal), start = null;
            for (i = 0; i <= COLS; i++) {
              var x = i / COLS, inS = i < COLS && f(x + 0.5 / COLS) >= y1;
              if (inS && start === null) start = x;
              if (!inS && start !== null) {
                V.rect(start, k * dy, x - start, dy, rgba(col, k === hk ? 0.55 : 0.38), null);
                if (k === hk) V.line(start, -0.03, x, -0.03, P.orange, 4);
                start = null;
              }
            }
            if (k < n - 1 && n <= 16) V.line(0, y1, 1, y1, rgba(P.muted, 0.5), 1, [3, 3]);
          }
          for (i = 0; i < COLS; i++) approx += Math.floor(f((i + 0.5) / COLS) / dy) * dy / COLS;
        }
        V.fn(f, 0, 1, P.orange, 3);
        L1.tex((ms.value === 'rie' ? 's(f, P_n) = \\sum_i \\big(\\inf_{I_i} f\\big)\\abs{I_i}' : '\\int \\varphi_n = \\sum_k \\Delta y\\cdot m\\big(\\{f \\ge y_{k+1}\\}\\big)') + ' = ' + tnum(approx, 4) + ',\\qquad \\int_0^1 f = 0{,}5500');
        L2.html(ms.value === 'rie'
          ? 'Riemann divide il <b>dominio</b> in intervalli (le “strisce”) e prende il valore minimo su ciascuno.'
          : 'Lebesgue divide i <b>valori</b> in strati di altezza Δy: ogni strato è lungo quanto la misura dell’insieme {f ≥ y}. Lo strato arancione e la sua misura (sotto l’asse) sono un esempio.');
      };
    }
  };

  /* ═════════════ MATLAB / CALCOLO NUMERICO ═════════════ */

  /* Metodo di Newton */
  SC['newton'] = {
    title: 'Metodo di Newton: si segue la tangente fino all’asse x',
    ratio: 0.72,
    setup: function (S) {
      var PR = {
        cub: { t: 'f(x) = x^3 - 2x - 5', f: function (x) { return x * x * x - 2 * x - 5; }, d: function (x) { return 3 * x * x - 2; }, box: [-1, 4, -12, 30], x0: 3.6 },
        cos: { t: 'f(x) = \\cos x - x', f: function (x) { return Math.cos(x) - x; }, d: function (x) { return -Math.sin(x) - 1; }, box: [-1.5, 3.5, -4, 2.5], x0: 3 },
        atan: { t: 'f(x) = \\arctan x', f: Math.atan, d: function (x) { return 1 / (1 + x * x); }, box: [-6, 6, -1.8, 1.8], x0: 1.45 }
      };
      var V = S.view([-1, 4, -12, 30], { pad: 4 });
      var ps = S.select({ label: 'Funzione', value: S.param('preset', 'cub'), options: [['cub', 'x³ − 2x − 5'], ['cos', 'cos x − x'], ['atan', 'arctan x']],
        change: function () { var D = PR[ps.value]; V.setBox(D.box); x0 = D.x0; restart(); } });
      var x0 = PR[ps.value].x0, it = [], ph = 0;
      V.setBox(PR[ps.value].box);
      function iterate() {
        var D = PR[ps.value]; it = [x0];
        for (var k = 0; k < 7; k++) { var x = it[k], d = D.d(x); if (Math.abs(d) < 1e-12 || !isFinite(x) || Math.abs(x) > 1e6) break; it.push(x - D.f(x) / d); }
      }
      function restart() { ph = 0; }
      S.handle({ view: V, color: null, get: function () { return [x0, 0]; }, set: function (x) { x0 = x; ph = 0; } });
      S.step = function (dt) { ph += dt / 1.3; if (ph > it.length + 0.5) { ph = 0; S.hold(0.6); } };
      S.reset = function () { ph = 0; };
      S.hintText = 'Trascina il punto iniziale x₀ sull’asse x (con arctan x prova |x₀| > 1,39: il metodo diverge).';
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = PR[ps.value];
        iterate();
        V.clip();
        V.axes({});
        V.fn(D.f, V.x0, V.x1, P.blue, 3);
        var steps = Math.min(it.length - 1, Math.floor(ph));
        for (var k = 0; k <= steps && k < it.length - 1; k++) {
          var x = it[k], y = D.f(x), u = k < Math.floor(ph) ? 1 : ph - k, nx = it[k + 1];
          var u1 = clamp(u / 0.35, 0, 1), u2 = clamp((u - 0.35) / 0.65, 0, 1);
          var fade = k < steps - 2 ? 0.35 : 1;
          V.line(x, 0, x, y * u1, rgba(P.muted, fade), 1.2, [4, 3]);
          if (u2 > 0) {
            V.line(x, y, x + (nx - x) * u2, y + D.d(x) * (nx - x) * u2, rgba(P.orange, fade), 2);
            if (u2 >= 1) V.dot(nx, 0, 4, rgba(P.orange, fade));
          }
          V.dot(x, y, 3.5, rgba(P.blue, fade));
        }
        V.unclip();
        var rows = it.slice(0, Math.min(it.length, Math.floor(ph) + 1)).map(function (x, k) {
          return '<tr><td>' + k + '</td><td>' + num(x, 10) + '</td><td>' + (k ? num(Math.abs(x - it[k - 1]), 10) : '') + '</td></tr>';
        }).join('');
        L1.tex(D.t + ',\\qquad x_{k+1} = x_k - \\dfrac{f(x_k)}{f\'(x_k)}');
        L2.html('<table class="anim-table"><tr><th>k</th><th>x<sub>k</sub></th><th>|x<sub>k</sub> − x<sub>k−1</sub>|</th></tr>' + rows + '</table>');
      };
    }
  };

  /* ═════════════ STORIA DELLA MATEMATICA ═════════════ */

  /* Archimede: poligoni inscritti e circoscritti */
  SC['esaustione'] = {
    title: 'Archimede: π stretto tra poligoni inscritti e circoscritti',
    ratio: 0.72,
    setup: function (S) {
      var V = S.view([-1.35, 1.35, -1.3, 1.3], { equal: true });
      var NS = [6, 12, 24, 48, 96];
      var ns = S.select({ label: 'Lati', options: NS.map(function (n) { return [String(n), String(n)]; }) });
      var acc = 0;
      S.step = function (dt) { acc += dt; if (acc > 1.6) { acc = 0; var i = NS.indexOf(+ns.value); ns.set(String(NS[(i + 1) % NS.length])); if (i === NS.length - 1) S.hold(1); } };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var n = +ns.value, i, a, ins = [], cir = [], R = 1 / Math.cos(PI / n);
        for (i = 0; i <= n; i++) { a = 2 * PI * i / n + PI / 2; ins.push([Math.cos(a), Math.sin(a)]); }
        for (i = 0; i <= n; i++) { a = 2 * PI * (i + 0.5) / n + PI / 2; cir.push([R * Math.cos(a), R * Math.sin(a)]); }
        V.poly(cir, P.orange, 2);
        var c = []; for (i = 0; i <= 200; i++) c.push([Math.cos(2 * PI * i / 200), Math.sin(2 * PI * i / 200)]);
        V.poly(c, P.fg, 2.5);
        V.poly(ins, P.blue, 2, { fill: rgba(P.blue, 0.18) });
        var lo = n * Math.sin(PI / n), hi = n * Math.tan(PI / n);
        L1.tex('n\\sin\\frac{\\pi}{n} < \\pi < n\\tan\\frac{\\pi}{n}:\\qquad ' + tnum(lo, 5) + ' < \\pi < ' + tnum(hi, 5) + '\\qquad(n = ' + n + ')');
        L2.html(n === 96 ? 'Con 96 lati Archimede ottenne ' + U.tex('3\\tfrac{10}{71} < \\pi < 3\\tfrac17') + ', cioè 3,1408 &lt; π &lt; 3,1429.'
          : 'Semiperimetro del poligono inscritto (blu) e circoscritto (arancione) a un cerchio di raggio 1. Ogni passo raddoppia i lati.');
      };
    }
  };

  /* ═════════════ ALGEBRA I ═════════════ */

  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }

  /* Sottogruppi ciclici e laterali in Z_n */
  SC['laterali'] = {
    title: 'Laterali in ℤₙ: il gruppo si divide in copie traslate di H',
    ratio: 0.8,
    setup: function (S) {
      var V = S.view([-1.35, 1.35, -1.3, 1.3], { equal: true });
      var nr = S.range({ label: '$n', min: 2, max: 24, step: 1, value: +S.param('preset', 12), change: function (v) { ar.setMax(v - 1); restart(); } });
      var ar = S.range({ label: 'generatore $a', min: 0, max: 11, step: 1, value: 8, change: function () { restart(); } });
      var ph = 99;
      function restart() { ph = 0; }
      S.step = function (dt) {
        ph += dt / 0.55;
        var n = nr.value, d = gcd(ar.value, n), hs = n / d;
        if (ph > hs + d + 3) { ph = 0; S.hold(0.4); }
      };
      S.reset = restart;
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var n = nr.value, a = ar.value % n, d = gcd(a, n) || n, hs = n / d, i;
        var cols = [P.blue, P.orange, P.green, P.purple, P.red, P.teal, P.gold, P.pink];
        function pos(k) { var t = PI / 2 - 2 * PI * k / n; return [Math.cos(t), Math.sin(t)]; }
        var circ = []; for (i = 0; i <= 120; i++) circ.push([Math.cos(2 * PI * i / 120), Math.sin(2 * PI * i / 120)]);
        V.poly(circ, rgba(P.muted, 0.4), 1);
        // fase 1: cammino 0 → a → 2a → ... ; fase 2: si colorano i laterali uno alla volta
        var walk = Math.min(hs, ph), shown = clamp(Math.floor(ph - hs), 0, d);
        if (ph >= 99) { walk = hs; shown = d; }
        var pts = [pos(0)];
        for (i = 1; i <= Math.floor(walk); i++) pts.push(pos(i * a % n));
        var fr = walk - Math.floor(walk);
        if (fr > 0 && Math.floor(walk) < hs) {
          var p1 = pos(Math.floor(walk) * a % n), p2 = pos((Math.floor(walk) + 1) * a % n);
          pts.push([p1[0] + (p2[0] - p1[0]) * fr, p1[1] + (p2[1] - p1[1]) * fr]);
        }
        V.poly(pts, P.blue, 2.5);
        for (i = 0; i < n; i++) {
          var p = pos(i), r = i % d, col = r < shown ? cols[r % cols.length] : (r === 0 && walk >= hs ? cols[0] : P.muted);
          V.dot(p[0], p[1], n > 16 ? 9 : 12, col, P.bg);
          V.text(String(i), p[0] * 1.18, p[1] * 1.18, P.fg, { align: 'center', size: n > 16 ? 11 : 13, bold: true });
        }
        var H = []; for (i = 0; i < hs; i++) H.push(i * d);
        L1.tex('H = \\langle ' + a + '\\rangle = \\langle ' + (d === n ? 0 : d) + '\\rangle = \\{' + (H.length > 12 ? H.slice(0, 6).join(', ') + ', \\dots' : H.join(', ')) + '\\}\\ \\text{in } \\Z_{' + n + '}');
        L2.tex('\\abs H = \\frac{n}{\\gcd(a,n)} = ' + hs + ',\\qquad [\\Z_{' + n + '} : H] = ' + d + '\\ \\text{laterali: } H,\\ 1+H,\\ \\dots');
        L3.tex('\\text{Lagrange: } ' + n + ' = \\abs{\\Z_{' + n + '}} = \\abs H\\cdot[\\Z_{' + n + '}:H] = ' + hs + '\\cdot ' + d);
      };
    }
  };

  /* ═════════════ GEOMETRIA II ═════════════ */

  /* Rivestimento R → S¹ e sollevamento dei cammini */
  SC['rivestimento'] = {
    title: 'Il rivestimento ℝ → S¹: sollevare un laccio e contarne i giri',
    ratio: 0.9,
    setup: function (S) {
      var V = S.view([-1.9, 1.9, -1.75, 1.65], { equal: true });
      var LO = {
        g1: { n: 'un giro antiorario', th: function (t) { return t; }, deg: 1 },
        g2: { n: 'due giri', th: function (t) { return 2 * t; }, deg: 2 },
        gm: { n: 'un giro orario', th: function (t) { return -t; }, deg: -1 },
        av: { n: 'avanti e indietro', th: function (t) { return 0.7 * Math.sin(2 * PI * t); }, deg: 0 }
      };
      var ls = S.select({ label: 'Laccio', value: S.param('preset', 'g1'), options: Object.keys(LO).map(function (k) { return [k, LO[k].n]; }), change: function () { u = 0; } });
      var u = 0, H = 0.5, ZB = -1.35, K = 0.33;
      function proj(x, y, z) { return [x, K * y + z]; }
      function helix(s) { return proj(Math.cos(2 * PI * s), Math.sin(2 * PI * s), (s - 0.35) * H); }
      S.step = function (dt) { if (u >= 1) { u = 0; return; } u += dt / 4.5; if (u >= 1) { u = 1; S.hold(1.6); } };
      S.reset = function () { u = 0; };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = LO[ls.value], i, s, pts = [], back = [];
        // elica: le parti dietro (sin > 0) più chiare
        for (i = 0; i <= 900; i++) {
          s = -1.3 + 3.6 * i / 900;
          var p = helix(s), behind = Math.sin(2 * PI * s) > 0;
          (behind ? back : pts).push(p); (behind ? pts : back).push(null);
        }
        V.poly(back, rgba(P.muted, 0.35), 1.5);
        V.poly(pts, P.muted, 2);
        for (var k = -1; k <= 2; k++) { var q = helix(k); V.dot(q[0], q[1], 4, P.fg); V.text(num(k, 0), q[0], q[1], P.fg, { dx: 10, size: 12, bold: true }); }
        var base = []; for (i = 0; i <= 120; i++) base.push(proj(Math.cos(2 * PI * i / 120), Math.sin(2 * PI * i / 120), ZB));
        V.poly(base, P.fg, 2.5);
        V.text('S¹', -1.05, ZB, P.fg, { align: 'right', bold: true });
        V.text('ℝ', -1.05, helix(2)[1], P.fg, { align: 'right', bold: true });
        var path = [], lift = [];
        for (i = 0; i <= 200 * u; i++) {
          var t = i / 200, th = D.th(t);
          path.push(proj(Math.cos(2 * PI * th) * (1 + 0.025 * th), Math.sin(2 * PI * th) * (1 + 0.025 * th), ZB));
          lift.push(helix(th));
        }
        V.poly(path, P.orange, 3.5);
        V.poly(lift, P.blue, 3.5);
        var thu = D.th(u), cp = proj(Math.cos(2 * PI * thu), Math.sin(2 * PI * thu), ZB), lp = helix(thu);
        V.line(lp[0], lp[1], cp[0], cp[1], P.muted, 1, [4, 4]);
        V.dot(cp[0], cp[1], 6, P.orange, P.bg);
        V.dot(lp[0], lp[1], 6, P.blue, P.bg);
        L1.tex('p : \\R \\to S^1,\\ p(s) = e^{2\\pi i s},\\qquad \\gamma(t) = e^{2\\pi i\\,\\theta(t)},\\quad \\tilde\\gamma(t) = \\theta(t)');
        L2.tex(u >= 1 ? '\\tilde\\gamma(1) - \\tilde\\gamma(0) = ' + D.deg + ' = \\deg\\gamma \\in \\Z \\cong \\pi_1(S^1)' : '\\tilde\\gamma(t) = ' + tnum(thu, 2) + '\\quad(\\text{il sollevamento parte da } 0 \\in p^{-1}(1) = \\Z)');
      };
    }
  };
})();
