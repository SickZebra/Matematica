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

  /* ═════════════ NUOVE SCENE (seconda serie) ═════════════ */

  /* Serie di Fourier: somme parziali e fenomeno di Gibbs */
  SC['fourier'] = {
    title: 'Serie di Fourier: le somme parziali si avvicinano alla funzione',
    ratio: 0.62,
    setup: function (S) {
      var V = S.view([-2 * PI, 2 * PI, -1.6, 1.6], { pad: 4, rect: [0, 0, 1, 0.92] });
      function per(x) { return x - 2 * PI * Math.floor((x + PI) / (2 * PI)); }
      var F = {
        quad: { t: 'f(x) = \\operatorname{sgn} x', f: function (x) { var y = per(x); return y > 0 ? 1 : (y < 0 ? -1 : 0); },
          S: function (x, N) { var s = 0; for (var k = 1; k <= N; k += 2) s += Math.sin(k * x) / k; return 4 / PI * s; },
          ser: '\\tfrac{4}{\\pi}\\sum_{k \\text{ dispari}} \\tfrac{\\sin kx}{k}', box: [-1.6, 1.6] },
        saw: { t: 'f(x) = x', f: function (x) { return per(x); },
          S: function (x, N) { var s = 0; for (var k = 1; k <= N; k++) s += 2 * (k % 2 ? 1 : -1) * Math.sin(k * x) / k; return s; },
          ser: '\\sum_{k\\ge1} \\tfrac{2(-1)^{k+1}}{k}\\sin kx', box: [-4, 4] },
        tri: { t: 'f(x) = \\abs x', f: function (x) { return Math.abs(per(x)); },
          S: function (x, N) { var s = 0; for (var k = 1; k <= N; k += 2) s += Math.cos(k * x) / (k * k); return PI / 2 - 4 / PI * s; },
          ser: '\\tfrac{\\pi}{2} - \\tfrac{4}{\\pi}\\sum_{k \\text{ dispari}} \\tfrac{\\cos kx}{k^2}', box: [-0.6, 3.8] }
      };
      var fs = S.select({ label: 'Funzione', value: S.param('preset', 'quad'), options: [['quad', 'onda quadra'], ['saw', 'dente di sega'], ['tri', 'onda triangolare']],
        change: function () { var b = F[fs.value].box; V.setBox([-2 * PI, 2 * PI, b[0], b[1]]); } });
      var nr = S.range({ label: '$N', min: 1, max: 60, step: 1, value: 1 });
      V.setBox([-2 * PI, 2 * PI, F[fs.value].box[0], F[fs.value].box[1]]);
      var acc = 0;
      S.step = function (dt) {
        acc += dt;
        var wait = nr.value < 10 ? 0.7 : 0.18;
        if (acc > wait) { acc = 0; if (nr.value >= 60) { nr.set(1); S.hold(0.8); } else nr.set(nr.value + 1); }
      };
      S.reset = function () { nr.set(1); };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = F[fs.value], N = nr.value, err = 0, M = 2000, mx = -1e9;
        V.axes({ step: PI, stepY: 1, fmtX: function (v) { var k = Math.round(v / PI); return k === 0 ? '0' : (k === 1 ? 'π' : k === -1 ? '−π' : num(k, 0) + 'π'); } });
        V.fn(D.f, V.x0, V.x1, rgba(P.orange, 0.85), 2, { dash: [6, 4] });
        V.fn(function (x) { return D.S(x, N); }, V.x0, V.x1, P.blue, 2.6);
        for (var i = 0; i < M; i++) { var x = -PI + 2 * PI * (i + 0.5) / M, d = D.f(x) - D.S(x, N); err += d * d * 2 * PI / M; if (x > 0) mx = Math.max(mx, D.S(x, N)); }
        L1.tex(D.t + '\\ \\text{su } (-\\pi, \\pi) \\sim ' + D.ser + ',\\qquad N = ' + N);
        L2.tex('\\norm{f - S_N f}_{L^2(-\\pi,\\pi)}^2 = ' + tnum(err, 4) + (fs.value === 'quad' ? '\\qquad \\max S_N f = ' + tnum(mx, 3) + '\\ (\\text{Gibbs: non scende sotto } \\approx 1{,}179)' : (fs.value === 'tri' ? '\\qquad(\\text{coefficienti } \\sim 1/k^2\\text{: convergenza uniforme})' : '')));
      };
    }
  };

  /* Modi di convergenza: controesempi classici */
  SC['convergenza'] = {
    title: 'Tipi di convergenza: i controesempi in movimento',
    ratio: 0.66,
    setup: function (S) {
      var V = S.view([-0.05, 1.05, -0.3, 4.4], { pad: 4, rect: [0, 0, 1, 0.92] });
      var C = {
        alt: { n: 'n·1(0, 1/n)', box: [-0.05, 1.05, -0.3, 8.6], f: function (x, n) { return x > 0 && x < 1 / n ? n : 0; },
          I: function (n) { return 1; }, note: 'Converge a 0 <b>in ogni punto</b> ma ∫f<sub>n</sub> = 1 per ogni n: niente convergenza in L¹. Non c’è una dominante integrabile (sup<sub>n</sub> f<sub>n</sub> ≈ 1/x).' },
        mac: { n: 'macchina da scrivere', box: [-0.05, 1.05, -0.3, 1.6], f: function (x, n) { var k = Math.floor(Math.log2(n)), j = n - Math.pow(2, k); return x >= j / Math.pow(2, k) && x <= (j + 1) / Math.pow(2, k) ? 1 : 0; },
          I: function (n) { return 1 / Math.pow(2, Math.floor(Math.log2(n))); }, note: 'L’intervallo si restringe e scorre: ∫f<sub>n</sub> → 0 (convergenza in L¹ e in misura) ma in <b>nessun punto</b> f<sub>n</sub>(x) converge: il valore torna a 1 a ogni passata.' },
        pot: { n: 'xⁿ su [0, 1]', box: [-0.05, 1.05, -0.15, 1.2], f: function (x, n) { return x >= 0 && x <= 1 ? Math.pow(x, n) : 0; },
          I: function (n) { return 1 / (n + 1); }, note: 'Converge puntualmente (a 0 per x &lt; 1, a 1 in x = 1) ma <b>non uniformemente</b>: sup|f<sub>n</sub> − f| = 1. Il limite è discontinuo anche se le f<sub>n</sub> sono continue.' },
        inf: { n: '1[n, n+1] su ℝ', box: [-0.3, 10.3, -0.15, 1.3], f: function (x, n) { return x >= n && x <= n + 1 ? 1 : 0; },
          I: function (n) { return 1; }, note: 'La massa “scappa all’infinito”: f<sub>n</sub> → 0 in ogni punto, ma ∫f<sub>n</sub> = 1. È l’altro modo in cui fallisce la convergenza dominata.' }
      };
      var cs = S.select({ label: 'Successione', value: S.param('preset', 'mac'), options: Object.keys(C).map(function (k) { return [k, C[k].n]; }), change: function () { V.setBox(C[cs.value].box); n = 1; hist = []; x0 = (V.x0 + V.x1) / 2.4; } });
      var n = 1, acc = 0, hist = [], x0 = 0.4;
      V.setBox(C[cs.value].box);
      S.handle({ view: V, color: null, get: function () { return [x0, 0]; }, set: function (x) { x0 = x; hist = []; } });
      S.step = function (dt) { acc += dt; if (acc > 0.7) { acc = 0; n++; if (n > (cs.value === 'inf' ? 9 : 32)) { n = 1; hist = []; S.hold(0.6); } hist.push(C[cs.value].f(x0, n)); if (hist.length > 14) hist.shift(); } };
      S.reset = function () { n = 1; hist = []; };
      S.hintText = 'Il punto x₀ sull’asse si trascina: sotto vedi la successione dei valori fₙ(x₀).';
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var D = C[cs.value];
        V.axes({});
        for (var g = Math.max(1, n - 3); g < n; g++) V.fn(function (x) { return D.f(x, g); }, V.x0, V.x1, rgba(P.blue, 0.15 + 0.12 * (g - n + 3)), 1.5);
        V.fn(function (x) { return D.f(x, n); }, V.x0, V.x1, P.blue, 3);
        V.line(x0, 0, x0, D.f(x0, n), P.orange, 2, [4, 3]);
        V.dot(x0, D.f(x0, n), 4.5, P.orange);
        L1.tex('f_{' + n + '}:\\quad \\int f_{' + n + '} = ' + tnum(D.I(n), 3) + ',\\qquad f_{' + n + '}(x_0) = ' + tnum(D.f(x0, n), 2) + '\\ \\ (x_0 = ' + tnum(x0, 2) + ')');
        L2.html('Valori recenti f<sub>n</sub>(x₀): <b>' + (hist.length ? hist.map(function (v) { return num(v, v % 1 ? 2 : 0); }).join(', ') : '—') + '</b>');
        L3.html(D.note);
      };
    }
  };

  /* Convoluzione: la funzione ribaltata scorre */
  SC['convoluzione'] = {
    title: 'Convoluzione: (f ∗ g)(x) è l’area del prodotto f(τ) g(x − τ)',
    ratio: 0.82,
    setup: function (S) {
      var V = S.view([-2.5, 3.5, -0.2, 1.3], { rect: [0.04, 0.02, 0.94, 0.46] });
      var W = S.view([-2.5, 3.5, -0.1, 1.1], { rect: [0.04, 0.54, 0.94, 0.42] });
      function box(a, b) { return function (t) { return t >= a && t <= b ? 1 : 0; }; }
      var PR = {
        bb: { n: '1[0,1] ∗ 1[0,1]', f: box(0, 1), g: box(0, 1), t: 'f = g = \\mathbf 1_{[0,1]}\\ \\Rightarrow\\ f * g \\text{ è la funzione triangolo}' },
        be: { n: '1[0,1] ∗ esponenziale', f: box(0, 1), g: function (t) { return t >= 0 ? Math.exp(-2 * t) : 0; }, t: 'f = \\mathbf 1_{[0,1]},\\ g(t) = e^{-2t}\\mathbf 1_{t\\ge0}' },
        mol: { n: 'gradino ∗ mollificatore', f: function (t) { return t >= 0 && t <= 2 ? 1 : 0; }, g: function (t) { return Math.abs(t) < 0.5 ? Math.exp(-1 / (1 - 4 * t * t)) / 0.443993816 : 0; }, t: 'f = \\mathbf 1_{[0,2]},\\ g = \\text{mollificatore } C^\\infty \\text{ su } [-\\tfrac12, \\tfrac12]\\ \\Rightarrow\\ f*g \\in C^\\infty' }
      };
      var ps = S.select({ label: 'Funzioni', value: S.param('preset', 'bb'), options: Object.keys(PR).map(function (k) { return [k, PR[k].n]; }), change: function () { prep(); } });
      var x = -1.5, conv = [], X0 = -2.5, X1 = 3.5, NX = 300, ymax = 1.1;
      function cv(xx) { var D = PR[ps.value], s = 0, M = 600, a = -3, b = 4; for (var i = 0; i < M; i++) { var t = a + (b - a) * (i + 0.5) / M; s += D.f(t) * D.g(xx - t); } return s * (b - a) / M; }
      function prep() { conv = []; ymax = 0.2; for (var i = 0; i <= NX; i++) { var v = cv(X0 + (X1 - X0) * i / NX); conv.push(v); ymax = Math.max(ymax, v); } W.setBox([X0, X1, -0.1 * ymax, ymax * 1.2]); x = -1.5; }
      prep();
      S.handle({ view: W, color: null, get: function () { return [x, 0]; }, set: function (xx) { x = xx; } });
      S.step = function (dt) { x += dt * 0.7; if (x > 3.3) { x = -1.8; S.hold(0.8); } };
      S.hintText = 'In alto: f (arancione) e g(x − τ) ribaltata e traslata (blu); l’area viola è il loro prodotto. In basso: f ∗ g fino a x.';
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = PR[ps.value], i, pts = [];
        V.axes({ step: 1, stepY: 0.5 });
        for (i = 0; i <= 400; i++) { var t = -2.5 + 6 * i / 400; pts.push([t, D.f(t) * D.g(x - t)]); }
        V.poly([[-2.5, 0]].concat(pts, [[3.5, 0]]), null, 0, { fill: rgba(P.purple, 0.35), close: true });
        V.fn(D.f, V.x0, V.x1, P.orange, 2.4);
        V.fn(function (t) { return D.g(x - t); }, V.x0, V.x1, P.blue, 2.4);
        V.text('τ', V.x1, 0, P.muted, { dx: -10, dy: -10 });
        W.axes({ step: 1, stepY: U.niceStep(W.y1 / 3) });
        var tr = [];
        for (i = 0; i <= NX; i++) { var xx = X0 + (X1 - X0) * i / NX; if (xx > x) break; tr.push([xx, conv[i]]); }
        W.poly(conv.map(function (v, k) { return [X0 + (X1 - X0) * k / NX, v]; }), rgba(P.purple, 0.25), 1.5);
        W.poly(tr, P.purple, 3);
        var c = cv(x);
        W.dot(x, c, 5.5, P.purple, P.bg);
        L1.tex(D.t);
        L2.tex('(f * g)(x) = \\int_{\\R} f(\\tau)\\,g(x - \\tau)\\dd\\tau = ' + tnum(c, 3) + '\\quad(x = ' + tnum(x, 2) + ')');
      };
    }
  };

  /* Indice di avvolgimento */
  SC['indice'] = {
    title: 'Indice di avvolgimento: quante volte la curva gira attorno a z₀',
    ratio: 0.85,
    setup: function (S) {
      var V = S.view([-2.4, 2.4, -2, 2], { equal: true });
      var CU = {
        cer: { n: 'circonferenza', g: function (t) { return [1.4 * Math.cos(t), 1.4 * Math.sin(t)]; } },
        lim: { n: 'lumaca (cappio interno)', g: function (t) { var r = 0.75 + 1.5 * Math.cos(t); return [r * Math.cos(t) - 0.7, r * Math.sin(t)]; } },
        otto: { n: 'otto', g: function (t) { return [1.7 * Math.sin(t), 1.2 * Math.sin(2 * t)]; } },
        due: { n: 'due giri', g: function (t) { var r = 1.1 + 0.35 * Math.cos(t / 2 + 0.6); return [r * Math.cos(2 * t), r * Math.sin(2 * t)]; } }
      };
      var cs = S.select({ label: 'Curva', value: S.param('preset', 'lim'), options: Object.keys(CU).map(function (k) { return [k, CU[k].n]; }), change: function () { prep(); } });
      var N = 400, pts = [], z = [0.2, 0.15], u = 0;
      function prep() { pts = []; for (var i = 0; i <= N; i++) pts.push(CU[cs.value].g(2 * PI * i / N)); u = 0; }
      function ind(x, y, upto) {
        var s = 0, m = upto == null ? N : upto;
        for (var i = 1; i <= m; i++) {
          var a = Math.atan2(pts[i - 1][1] - y, pts[i - 1][0] - x), b = Math.atan2(pts[i][1] - y, pts[i][0] - x), d = b - a;
          if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; s += d;
        }
        return s;
      }
      prep();
      S.handle({ view: V, color: null, get: function () { return z; }, set: function (x, y) { z = [x, y]; u = 0; } });
      S.step = function (dt) { if (u >= 1) { u = 0; return; } u += dt / 4.5; if (u >= 1) { u = 1; S.hold(1.5); } };
      S.reset = function () { u = 0; };
      S.hintText = 'Trascina z₀: il colore di fondo indica l’indice di ogni regione (arancione 1, più scuro 2, blu −1).';
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        V.heat(function (x, y) { return ind(x, y) / (2 * PI) / 2; }, 'ind' + cs.value, 90);
        V.axes({ step: 1, labels: false });
        V.poly(pts, P.fg, 2.5);
        var k = Math.round(u * N), q = pts[k];
        V.poly(pts.slice(0, k + 1), P.purple, 4);
        V.line(z[0], z[1], q[0], q[1], P.orange, 2);
        V.dot(q[0], q[1], 5, P.purple, P.bg);
        var arg = ind(z[0], z[1], k), tot = ind(z[0], z[1]);
        // arco che mostra l'angolo accumulato
        var a0 = Math.atan2(pts[0][1] - z[1], pts[0][0] - z[0]), arc = [];
        for (var i = 0; i <= 120; i++) { var r = 0.18 + 0.05 * Math.abs(arg) * i / 120 / PI, a = a0 + arg * i / 120; arc.push([z[0] + r * Math.cos(a), z[1] + r * Math.sin(a)]); }
        V.poly(arc, P.orange, 2);
        V.text('z₀', z[0], z[1], P.fg, { dx: 12, dy: 12, bold: true });
        L1.tex('\\operatorname{Ind}_\\gamma(z_0) = \\frac{1}{2\\pi i}\\oint_\\gamma \\frac{\\dd z}{z - z_0} = \\frac{\\Delta \\arg(\\gamma - z_0)}{2\\pi} = ' + Math.round(tot / (2 * PI)));
        L2.tex('\\text{angolo percorso finora: } ' + tnum(arg / (2 * PI), 2) + '\\cdot 2\\pi');
      };
    }
  };

  /* Forma quadratica / Hessiana: minimo, massimo, sella */
  SC['hessiana'] = {
    title: 'Forme quadratiche e Hessiana: minimo, massimo o sella?',
    ratio: 0.78,
    setup: function (S) {
      var V = S.view([-2, 2, -1.6, 1.6], { equal: true });
      var a = S.range({ label: '$a', min: -2, max: 2, step: 0.1, value: 1 });
      var b = S.range({ label: '$b', min: -2, max: 2, step: 0.05, value: 0.3 });
      var c = S.range({ label: '$c', min: -2, max: 2, step: 0.1, value: 1 });
      var dir = 1;
      S.step = function (dt) { var v = b.value + dir * dt * 0.4; if (v > 1.8) { v = 1.8; dir = -1; } if (v < -1.8) { v = -1.8; dir = 1; } b.set(Math.round(v * 100) / 100); };
      S.autoplay = false;
      S.hintText = '▶︎ fa variare b: guarda le curve di livello passare da ellissi a rette parallele a iperboli quando det H cambia segno.';
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var A = a.value, B = b.value, Cc = c.value;
        function q(x, y) { return A * x * x + 2 * B * x * y + Cc * y * y; }
        V.heat(function (x, y) { return Math.tanh(q(x, y) / 2); }, [A, B, Cc].join(','), 110);
        V.axes({ step: 1, labels: false });
        var g = V.sample(q, 80), lv = [];
        for (var k = 1; k <= 8; k++) { lv.push(0.25 * k * k); lv.push(-0.25 * k * k); }
        V.contour(g, lv, rgba(P.fg, 0.55), 1.2);
        V.contour(g, [0], P.fg, 1.8, [5, 4]);
        var tr = A + Cc, de = A * Cc - B * B, di = Math.sqrt(Math.max(0, tr * tr / 4 - de)), l1 = tr / 2 + di, l2 = tr / 2 - di;
        [l1, l2].forEach(function (l, i) {
          var v = Math.abs(B) > 1e-9 ? [B, l - A] : (i === 0 ? (A >= Cc ? [1, 0] : [0, 1]) : (A >= Cc ? [0, 1] : [1, 0]));
          var n = Math.hypot(v[0], v[1]); V.line(-3 * v[0] / n, -3 * v[1] / n, 3 * v[0] / n, 3 * v[1] / n, l > 0 ? P.orange : P.blue, 2, [8, 5]);
        });
        var kind = Math.abs(de) < 1e-9 ? 'det H = 0: <b>caso degenere</b>, il test del secondo ordine non decide.'
          : de < 0 ? 'det H &lt; 0: autovalori di segno opposto, forma <b>indefinita</b>, l’origine è un <b>punto di sella</b>.'
          : A > 0 ? 'det H &gt; 0 e a &gt; 0: forma <b>definita positiva</b>, l’origine è un <b>minimo</b>.'
          : 'det H &gt; 0 e a &lt; 0: forma <b>definita negativa</b>, l’origine è un <b>massimo</b>.';
        L1.tex('q(x,y) = ax^2 + 2bxy + cy^2,\\quad H = ' + '\\begin{pmatrix}' + tnum(A, 1) + ' & ' + tnum(B, 2) + '\\\\' + tnum(B, 2) + ' & ' + tnum(Cc, 1) + '\\end{pmatrix}');
        L2.tex('\\det H = ac - b^2 = ' + tnum(de, 2) + ',\\qquad \\lambda_1 = ' + tnum(l1) + ',\\ \\lambda_2 = ' + tnum(l2));
        L3.html(kind + ' Tratteggi colorati: gli autovettori (assi principali), arancione se λ &gt; 0, blu se λ &lt; 0.');
      };
    }
  };

  /* Coniche come luogo fuoco-direttrice */
  SC['coniche'] = {
    title: 'Coniche: |PF| = e · d(P, direttrice)',
    ratio: 0.8,
    setup: function (S) {
      var V = S.view([-3.2, 2.2, -2.2, 2.2], { equal: true });
      var es = S.range({ label: 'eccentricità $e', min: 0, max: 2, step: 0.01, value: +S.param('preset', 0.6) });
      var th = 0.8;
      function r(t) { return 1 / (1 + es.value * Math.cos(t)); }
      S.step = function (dt) {
        th += dt * 0.7;
        var e = es.value;
        if (e >= 1) { var lim = Math.acos(-1 / e) - 0.12; if (th > lim) th = -lim; }
        else if (th > PI) th -= 2 * PI;
      };
      S.hintText = 'Muovi e: 0 circonferenza, tra 0 e 1 ellisse, 1 parabola, oltre 1 iperbole (qui il ramo vicino al fuoco).';
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var e = es.value, pts = [], i, t;
        V.clip();
        V.axes({ step: 1, labels: false });
        var tmax = e >= 1 ? Math.acos(-1 / e) - 1e-3 : PI;
        for (i = 0; i <= 600; i++) { t = -tmax + 2 * tmax * i / 600; var rr = r(t); pts.push([rr * Math.cos(t), rr * Math.sin(t)]); }
        V.poly(pts, P.blue, 3);
        if (e > 0.02) V.line(1 / e, -5, 1 / e, 5, P.purple, 2, [7, 5]);
        V.dot(0, 0, 5, P.red);
        var R = r(th), px = R * Math.cos(th), py = R * Math.sin(th);
        V.line(0, 0, px, py, P.orange, 2.5);
        if (e > 0.02) V.line(px, py, 1 / e, py, P.green, 2.5);
        V.dot(px, py, 6, P.blue, P.bg);
        V.unclip();
        V.text('F', 0, 0, P.red, { dx: -12, dy: 12, bold: true });
        V.text('P', px, py, P.fg, { dx: 10, dy: -12, bold: true });
        var kind = e < 0.005 ? 'circonferenza' : e < 0.995 ? 'ellisse' : e < 1.005 ? 'parabola' : 'iperbole';
        L1.tex('r(\\theta) = \\frac{p}{1 + e\\cos\\theta},\\ p = 1,\\quad e = ' + tnum(e) + '\\ \\Rightarrow\\ \\text{' + kind + '}');
        L2.html(e > 0.02 ? '|PF| = ' + num(R) + ' (arancione), distanza dalla direttrice x = 1/e = ' + num(1 / e - px) + ' (verde): il rapporto è sempre <b>' + num(R / (1 / e - px)) + ' = e</b>.'
          : 'Con e = 0 la direttrice va all’infinito e resta la circonferenza di raggio p attorno al fuoco.');
      };
    }
  };

  /* Tavola di Galton */
  SC['galton'] = {
    title: 'Tavola di Galton: dalla binomiale alla gaussiana',
    ratio: 0.95,
    setup: function (S) {
      var V = S.view([-9, 9, -1, 15], { equal: false, rect: [0.03, 0.02, 0.94, 0.96] });
      var nr = S.range({ label: 'righe $n', min: 4, max: 16, step: 1, value: 12, change: function () { clear(); } });
      var balls = [], bins, N, acc = 0;
      function clear() { balls = []; bins = new Array(nr.value + 1).fill(0); N = 0; S.setPlaying(true); }
      clear();
      function rowY(k) { return 14 - k * (8 / nr.value); }
      S.step = function (dt) {
        acc += dt;
        var rate = N < 30 ? 0.12 : 0.035;
        while (acc > rate) { acc -= rate; var steps = []; for (var i = 0; i < nr.value; i++) steps.push(Math.random() < 0.5 ? -1 : 1); balls.push({ s: steps, t: 0 }); }
        balls.forEach(function (b) { b.t += dt * 9; });
        balls = balls.filter(function (b) {
          if (b.t >= nr.value + 1) { var k = b.s.filter(function (v) { return v > 0; }).length; bins[k]++; N++; return false; }
          return true;
        });
        if (N >= 3000) S.setPlaying(false);
      };
      S.reset = function () { clear(); };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var n = nr.value, w = 16 / (n + 1), i, k;
        function xOf(pos) { return pos * w / 2; }
        for (k = 0; k < n; k++) for (i = 0; i <= k; i++) V.dot(xOf(2 * i - k), rowY(k), 2.5, P.muted);
        balls.forEach(function (b) {
          var r = Math.min(Math.floor(b.t), n), fr = b.t - Math.floor(b.t), pos = 0;
          for (var j = 0; j < r; j++) pos += b.s[j];
          var x, y;
          if (b.t < n) { var nxt = pos + b.s[r]; x = xOf(pos + (nxt - pos) * fr); y = rowY(r) - (8 / n) * fr + 0.4 * Math.sin(PI * fr); }
          else { x = xOf(pos); y = rowY(n) - (b.t - n) * 2; }
          V.dot(x, y, 4, P.orange);
        });
        var maxc = 1; bins.forEach(function (c) { maxc = Math.max(maxc, c); });
        var H = 5.2, sc = H / Math.max(maxc, N * binom(n, Math.floor(n / 2)) * 1.05 || 1);
        for (k = 0; k <= n; k++) { var x0 = xOf(2 * k - n); V.rect(x0 - w / 2 + 0.05, -0.8, w - 0.1, bins[k] * sc, rgba(P.blue, 0.5), P.blue, 1); }
        if (N > 0) {
          var pts = [];
          for (var z = -n; z <= n; z += 0.05) { var m = n / 2, sd = Math.sqrt(n) / 2, kk = (z + n) / 2; pts.push([xOf(z), -0.8 + N * Math.exp(-Math.pow(kk - m, 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * PI)) * sc]); }
          V.poly(pts, P.purple, 2.5);
        }
        L1.tex('\\text{posizione finale} \\sim \\mathrm{Bin}(n, \\tfrac12),\\quad P(k) = \\binom{n}{k}2^{-n},\\quad n = ' + n + ',\\ \\text{palline: } ' + N);
        L2.html('Ogni chiodo manda la pallina a destra o a sinistra con probabilità 1/2. La curva viola è la densità normale N(n/2, n/4) (de Moivre–Laplace, caso particolare del TLC).');
      };
      function binom(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return r / Math.pow(2, n); }
    }
  };

  /* Monte Carlo per π */
  SC['montecarlo'] = {
    title: 'Metodo Monte Carlo: stimare π con punti a caso',
    ratio: 0.62,
    setup: function (S) {
      var V = S.view([0, 1, 0, 1], { equal: true, rect: [0, 0, 0.5, 1], pad: 10 });
      var W = S.view([0, 4, 2.6, 3.7], { rect: [0.56, 0.04, 0.41, 0.84] });
      var pts = [], hits = 0, hist = [];
      function clear() { pts = []; hits = 0; hist = []; S.setPlaying(true); }
      S.step = function () {
        var batch = pts.length < 300 ? 3 : (pts.length < 3000 ? 20 : 80);
        for (var i = 0; i < batch && pts.length < 10000; i++) {
          var x = Math.random(), y = Math.random(), h = x * x + y * y <= 1;
          pts.push([x, y, h]); if (h) hits++;
          var n = pts.length; if (n === Math.round(Math.pow(10, Math.round(Math.log10(n) * 40) / 40))) hist.push([Math.log10(n), 4 * hits / n]);
        }
        if (pts.length >= 10000) S.setPlaying(false);
      };
      S.reset = clear;
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        V.rect(0, 0, 1, 1, null, P.muted, 1.5);
        var c = []; for (var i = 0; i <= 60; i++) c.push([Math.cos(PI / 2 * i / 60), Math.sin(PI / 2 * i / 60)]);
        var ctx = S.ctx;
        pts.forEach(function (p) { ctx.fillStyle = p[2] ? P.orange : P.blue; ctx.fillRect(V.X(p[0]) - 1, V.Y(p[1]) - 1, 2, 2); });
        V.poly(c, P.fg, 2);
        W.axes({ step: 1, stepY: 0.5, fmtX: function (v) { return String(Math.round(Math.pow(10, v))); } });
        W.line(0, PI, 4, PI, P.green, 1.5, [6, 4]);
        W.poly(hist, P.purple, 2);
        var n = pts.length, est = n ? 4 * hits / n : NaN;
        L1.tex('\\pi \\approx 4\\cdot\\frac{\\#\\{\\text{punti nel quarto di cerchio}\\}}{n} = ' + (n ? tnum(est, 4) : '?') + ',\\quad n = ' + n);
        L2.html('Per la legge forte dei grandi numeri la stima converge a π; per il TLC l’errore tipico è ' + U.tex('\\sigma/\\sqrt n') + ' con σ = 4√(p(1−p)) ≈ 1,64: ' + (n ? '≈ ' + num(1.64 / Math.sqrt(n), 3) : '') + '. A destra la stima al crescere di n (scala log).');
      };
    }
  };

  /* Moto del proiettile */
  SC['proiettile'] = {
    title: 'Moto del proiettile: componenti indipendenti',
    ratio: 0.66,
    setup: function (S) {
      var g = 9.81;
      var V = S.view([-1, 42, -2, 22], { equal: true, pad: 6 });
      var vr = S.range({ label: '$v_0', min: 5, max: 20, step: 0.5, value: 16, fmt: function (v) { return num(v, 1) + ' m/s'; }, change: function () { t = 0; } });
      var ar = S.range({ label: '$\\theta', min: 5, max: 85, step: 1, value: 60, fmt: function (v) { return v + '°'; }, change: function () { t = 0; } });
      var t = 0;
      S.step = function (dt) { var T = 2 * vr.value * Math.sin(ar.value * PI / 180) / g; t += dt; if (t > T) { t = T; S.hold(1); S.step = st2; } };
      var st1 = S.step;
      function st2() { t = 0; S.step = st1; }
      S.reset = function () { t = 0; S.step = st1; };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var v0 = vr.value, a = ar.value * PI / 180, vx = v0 * Math.cos(a), vy = v0 * Math.sin(a), T = 2 * vy / g, R = vx * T, H = vy * vy / (2 * g);
        V.axes({ step: 5, stepY: 5 });
        // gittata massima a 45°
        V.fn(function (x) { var c = Math.SQRT1_2; return x * 1 - g * x * x / (2 * v0 * v0 * c * c); }, 0, v0 * v0 / g, rgba(P.muted, 0.5), 1.3, { dash: [4, 4] });
        V.fn(function (x) { return x * Math.tan(a) - g * x * x / (2 * vx * vx); }, 0, R, rgba(P.blue, 0.35), 2);
        var x = vx * t, y = vy * t - g * t * t / 2, vyt = vy - g * t;
        var tr = []; for (var s = 0; s <= t; s += T / 100) tr.push([vx * s, vy * s - g * s * s / 2]); tr.push([x, y]);
        V.poly(tr, P.blue, 3);
        var k = 0.35;
        V.arrow(x, y, vx * k, 0, P.green, 2.2);
        V.arrow(x, y, 0, vyt * k, P.orange, 2.2);
        V.arrow(x, y, vx * k, vyt * k, P.fg, 2);
        V.line(x, 0, x, y, rgba(P.green, 0.5), 1, [3, 3]);
        V.line(0, y, x, y, rgba(P.orange, 0.5), 1, [3, 3]);
        V.dot(x, y, 6, P.red, P.bg);
        L1.tex('x = v_0\\cos\\theta\\,t,\\quad y = v_0\\sin\\theta\\,t - \\tfrac12 g t^2,\\qquad R = \\frac{v_0^2\\sin 2\\theta}{g} = ' + tnum(R, 1) + '\\,\\mathrm m,\\quad h_{\\max} = ' + tnum(H, 1) + '\\,\\mathrm m');
        L2.html('Freccia verde: v<sub>x</sub> costante; arancione: v<sub>y</sub> = v<sub>0</sub> sin θ − g t, che cambia segno nel punto più alto. Tratteggio grigio: la traiettoria a 45°, che ha la gittata massima ' + num(v0 * v0 / g, 1) + ' m.');
      };
    }
  };

  /* Interferenza di due sorgenti */
  SC['interferenza'] = {
    title: 'Interferenza di due sorgenti coerenti',
    ratio: 0.7,
    setup: function (S) {
      var V = S.view([-1, 9, -3.5, 3.5], { equal: true, rect: [0, 0, 0.8, 1] });
      var I = S.view([0, 1.15, -3.5, 3.5], { rect: [0.81, 0, 0.19, 1] });
      var dr = S.range({ label: 'distanza $d', min: 0.4, max: 3, step: 0.1, value: 1.6 });
      var lr = S.range({ label: '$\\lambda', min: 0.3, max: 1.2, step: 0.05, value: 0.6 });
      var ph = 0, SCR = 8.5;
      S.step = function (dt) { ph = (ph + dt * 1.2) % 1; };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var d = dr.value, k = 2 * PI / lr.value, w = 2 * PI * ph;
        V.heat(function (x, y) {
          if (x < 0) return 0;
          var r1 = Math.hypot(x, y - d / 2), r2 = Math.hypot(x, y + d / 2);
          return 0.5 * (Math.cos(k * r1 - w) / Math.sqrt(0.3 + r1) + Math.cos(k * r2 - w) / Math.sqrt(0.3 + r2)) * 1.4;
        }, 'w' + d + '|' + lr.value + '|' + ph.toFixed(3), 130);
        V.line(SCR, V.y0, SCR, V.y1, P.fg, 2);
        V.dot(0, d / 2, 5, P.fg); V.dot(0, -d / 2, 5, P.fg);
        I.axes({ grid: false, labels: false, yAxis: false, xAxis: false });
        var pts = [];
        for (var y = I.y0; y <= I.y1; y += 0.02) { var dd = Math.hypot(SCR, y - d / 2) - Math.hypot(SCR, y + d / 2); pts.push([Math.pow(Math.cos(k * dd / 2), 2), y]); }
        I.poly([[0, I.y0]].concat(pts, [[0, I.y1]]), null, 0, { fill: rgba(P.gold, 0.45), close: true });
        I.poly(pts, P.gold, 2);
        I.text('intensità', 0.05, I.y1, P.muted, { size: 11, base: 'top', dy: 4 });
        L1.tex('\\Delta r = r_1 - r_2,\\qquad I \\propto \\cos^2\\!\\Big(\\frac{\\pi\\,\\Delta r}{\\lambda}\\Big),\\qquad \\text{massimi per } d\\sin\\theta = m\\lambda');
        L2.html('Dove le creste di un’onda incontrano le creste dell’altra l’intensità è massima, dove incontrano i ventri si annulla. Aumentando d o diminuendo λ le frange si infittiscono: ' + U.tex('\\sin\\theta_1 = \\lambda/d = ' + tnum(lr.value / d, 2)) + '.');
      };
    }
  };

  /* Metodo di Eulero */
  SC['eulero'] = {
    title: 'Metodo di Eulero: piccoli passi lungo la tangente',
    ratio: 0.7,
    setup: function (S) {
      var PR = {
        exp: { t: "y' = y,\\ y(0) = 1", f: function (t, y) { return y; }, ex: Math.exp, T: 2, box: [-0.1, 2.1, -0.3, 8] },
        osc: { t: "y' = -2ty,\\ y(0) = 1", f: function (t, y) { return -2 * t * y; }, ex: function (t) { return Math.exp(-t * t); }, T: 2.5, box: [-0.1, 2.6, -0.3, 1.3] },
        log: { t: "y' = y(2 - y),\\ y(0) = 0{,}2", f: function (t, y) { return y * (2 - y); }, ex: function (t) { return 2 / (1 + 9 * Math.exp(-2 * t)); }, T: 4, y0: 0.2, box: [-0.1, 4.1, -0.1, 2.4] }
      };
      var V = S.view([-0.1, 2.1, -0.3, 8], { pad: 4, rect: [0, 0, 1, 0.92] });
      var ps = S.select({ label: 'Problema', value: S.param('preset', 'exp'), options: [['exp', "y' = y"], ['osc', "y' = −2ty"], ['log', 'logistica']], change: function () { V.setBox(PR[ps.value].box); u = 0; } });
      var hr = S.range({ label: 'passo $h', min: 0.05, max: 0.5, step: 0.05, value: 0.25, change: function () { u = 0; } });
      var heun = S.toggle({ label: 'confronta con Heun (ordine 2)', value: false });
      V.setBox(PR[ps.value].box);
      var u = 0;
      function run(h, m2) {
        var D = PR[ps.value], t = 0, y = D.y0 || 1, out = [[t, y]], n = Math.round(D.T / h);
        for (var i = 0; i < n; i++) {
          var k1 = D.f(t, y);
          if (m2) { var k2 = D.f(t + h, y + h * k1); y += h * (k1 + k2) / 2; } else y += h * k1;
          t += h; out.push([t, y]);
        }
        return out;
      }
      S.step = function (dt) { if (u >= 1) { u = 0; return; } u += dt / 3; if (u >= 1) { u = 1; S.hold(1.5); } };
      S.reset = function () { u = 0; };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = PR[ps.value], h = hr.value, E = run(h), Hn = run(h, true), m = Math.max(1, Math.round(u * (E.length - 1)));
        V.axes({});
        V.fn(D.ex, 0, D.T, P.orange, 2.4, { dash: [7, 4] });
        V.poly(E.slice(0, m + 1), P.blue, 2.6);
        E.slice(0, m + 1).forEach(function (p) { V.dot(p[0], p[1], 3.5, P.blue); });
        if (m < E.length - 1) { var p = E[m], s = D.f(p[0], p[1]); V.line(p[0], p[1], p[0] + h * 1.6, p[1] + s * h * 1.6, rgba(P.blue, 0.5), 1.2, [3, 3]); }
        if (heun.value) V.poly(Hn.slice(0, m + 1), P.green, 2.2);
        var eE = Math.abs(E[E.length - 1][1] - D.ex(D.T)), eE2 = Math.abs(run(h / 2).slice(-1)[0][1] - D.ex(D.T)), eH = Math.abs(Hn[Hn.length - 1][1] - D.ex(D.T));
        L1.tex(D.t + ',\\qquad y_{k+1} = y_k + h\\,f(t_k, y_k)');
        L2.tex('\\text{errore in } T = ' + tnum(D.T, 1) + ':\\ \\text{Eulero } ' + tnum(eE, 4) + '\\ (\\text{con } h/2:\\ ' + tnum(eE2, 4) + ')' + (heun.value ? ',\\ \\text{Heun } ' + tnum(eH, 4) : '') + '\\quad \\Rightarrow\\ \\text{dimezzare } h \\text{ circa dimezza l\'errore}');
      };
    }
  };

  /* Equazione del calore */
  SC['calore'] = {
    title: 'Equazione del calore: le frequenze alte si spengono per prime',
    ratio: 0.72,
    setup: function (S) {
      var NM = 80;
      var V = S.view([-0.1, PI + 0.1, -0.15, 1.25], { pad: 4, rect: [0, 0, 1, 0.72] });
      var B = S.view([0.4, 12.6, 0, 1], { rect: [0.06, 0.76, 0.9, 0.22] });
      var IC = {
        grad: { n: 'gradino', f: function (x) { return x > PI / 4 && x < 3 * PI / 4 ? 1 : 0; } },
        tri: { n: 'triangolo', f: function (x) { return 1 - Math.abs(2 * x / PI - 1); } },
        due: { n: 'due picchi', f: function (x) { return Math.exp(-Math.pow((x - 0.9) / 0.15, 2)) + 0.8 * Math.exp(-Math.pow((x - 2.2) / 0.25, 2)); } }
      };
      var ic = S.select({ label: 'Dato iniziale', value: S.param('preset', 'grad'), options: Object.keys(IC).map(function (k) { return [k, IC[k].n]; }), change: function () { prep(); } });
      var b = [], t = 0;
      function prep() {
        var f = IC[ic.value].f, M = 1000; b = [0];
        for (var n = 1; n <= NM; n++) { var s = 0; for (var i = 0; i < M; i++) { var x = PI * (i + 0.5) / M; s += f(x) * Math.sin(n * x); } b.push(2 / M * s); }
        t = 0;
      }
      prep();
      function u(x) { var s = 0; for (var n = 1; n <= NM; n++) s += b[n] * Math.exp(-n * n * t) * Math.sin(n * x); return s; }
      S.step = function (dt) { t += dt * (0.004 + t * 0.6); if (t > 2.5) { t = 0; S.hold(1); } };
      S.reset = function () { t = 0; };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        V.axes({ step: PI / 4, stepY: 0.5, fmtX: function (v) { return ['0', 'π/4', 'π/2', '3π/4', 'π'][Math.round(v / (PI / 4))] || ''; } });
        V.fn(IC[ic.value].f, 0, PI, rgba(P.muted, 0.6), 1.3, { dash: [4, 4] });
        V.fn(u, 0, PI, P.red, 3);
        V.line(0, -0.1, 0, 0.1, P.fg, 3); V.line(PI, -0.1, PI, 0.1, P.fg, 3);
        var mx = 0.05; for (var n = 1; n <= 12; n++) mx = Math.max(mx, Math.abs(b[n]));
        for (n = 1; n <= 12; n++) { var h = Math.abs(b[n] * Math.exp(-n * n * t)) / mx; B.rect(n - 0.35, 0, 0.7, h, rgba(P.blue, 0.6), P.blue, 1); }
        B.text('|b_n| e^(−n²t), n = 1…12', 12.6, 1, P.muted, { size: 11, align: 'right', base: 'top' });
        L1.tex('u_t = u_{xx},\\ u(0,t) = u(\\pi,t) = 0,\\qquad u(x,t) = \\sum_{n\\ge1} b_n e^{-n^2 t}\\sin nx,\\quad t = ' + tnum(t, 3));
        L2.html('Il modo n decade come e<sup>−n²t</sup>: gli spigoli del dato (fatti di frequenze alte) si arrotondano subito, poi resta solo il primo modo sin x. Il massimo non cresce mai (principio del massimo).');
      };
    }
  };

  /* Metodo di bisezione */
  SC['bisezione'] = {
    title: 'Metodo di bisezione: dimezzare l’intervallo che contiene la radice',
    ratio: 0.72,
    setup: function (S) {
      var PR = {
        cub: { t: 'f(x) = x^3 - 2x - 5,\\ [a, b] = [1, 3]', f: function (x) { return x * x * x - 2 * x - 5; }, a: 1, b: 3, box: [0.7, 3.3, -9, 17] },
        cos: { t: 'f(x) = \\cos x - x,\\ [a, b] = [0, 1{,}5]', f: function (x) { return Math.cos(x) - x; }, a: 0, b: 1.5, box: [-0.2, 1.7, -1.6, 1.2] }
      };
      var V = S.view([0.7, 3.3, -9, 17], { pad: 4, rect: [0, 0, 1, 0.92] });
      var ps = S.select({ label: 'Funzione', value: S.param('preset', 'cub'), options: [['cub', 'x³ − 2x − 5'], ['cos', 'cos x − x']], change: function () { V.setBox(PR[ps.value].box); k = 0; } });
      V.setBox(PR[ps.value].box);
      var k = 0, acc = 0, K = 12;
      function iters() { var D = PR[ps.value], a = D.a, b = D.b, out = [[a, b]]; for (var i = 0; i < K; i++) { var m = (a + b) / 2; if (D.f(a) * D.f(m) <= 0) b = m; else a = m; out.push([a, b]); } return out; }
      S.step = function (dt) { acc += dt; if (acc > 1) { acc = 0; k++; if (k > K) { k = 0; S.hold(0.5); } } };
      S.reset = function () { k = 0; };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = PR[ps.value], it = iters(), cur = it[Math.min(k, K)];
        V.axes({});
        V.rect(cur[0], V.y0, cur[1] - cur[0], V.y1 - V.y0, rgba(P.green, 0.14));
        V.fn(D.f, V.x0, V.x1, P.blue, 3);
        for (var i = 0; i <= Math.min(k, K); i++) { var yy = V.y0 + (V.y1 - V.y0) * (0.04 + 0.025 * i); V.line(it[i][0], yy, it[i][1], yy, rgba(P.green, i === k ? 1 : 0.45), i === k ? 4 : 2); }
        V.dot(cur[0], D.f(cur[0]), 5, D.f(cur[0]) < 0 ? P.red : P.orange); V.dot(cur[1], D.f(cur[1]), 5, D.f(cur[1]) < 0 ? P.red : P.orange);
        var m = (cur[0] + cur[1]) / 2; V.line(m, 0, m, D.f(m), P.purple, 1.5, [4, 3]);
        L1.tex(D.t + ',\\qquad k = ' + k + ':\\ [a_k, b_k] = [' + tnum(cur[0], 6) + ',\\ ' + tnum(cur[1], 6) + ']');
        L2.tex('b_k - a_k = \\frac{b - a}{2^k} = ' + tnum(cur[1] - cur[0], 6) + '\\quad(\\text{un bit di precisione in più a ogni passo})');
      };
    }
  };

  /* ═════════════ TERZA SERIE ═════════════ */

  function simpson(f, a, b, n) {
    n = n || 40; if (n % 2) n++;
    var h = (b - a) / n, s = f(a) + f(b);
    for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
    return s * h / 3;
  }
  function smooth(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * PI * v); }

  /* Analisi II §14: teorema della funzione implicita */
  SC['implicita'] = {
    title: 'Funzione implicita (Dini): quando la curva F = 0 è un grafico',
    ratio: 0.78,
    setup: function (S) {
      var F = {
        cer: { t: 'F(x,y) = x^2 + y^2 - 1', f: function (x, y) { return x * x + y * y - 1; }, p: [0.6, 0.8], box: [-1.8, 1.8, -1.35, 1.35], lv: range(-0.9, 2.5, 0.35) },
        fol: { t: 'F(x,y) = x^3 + y^3 - 3xy', f: function (x, y) { return x * x * x + y * y * y - 3 * x * y; }, p: [1.5, 1.2], box: [-2.3, 2.3, -2, 2], lv: range(-3, 3, 0.75) },
        ell: { t: 'F(x,y) = y^2 - x^3 + x', f: function (x, y) { return y * y - x * x * x + x; }, p: [1.4, 1.3], box: [-1.6, 2.2, -1.9, 1.9], lv: range(-2, 2, 0.5) }
      };
      var V = S.view([-1.8, 1.8, -1.35, 1.35], { equal: true });
      var g = null, P0, dir = [1, 0];
      var fs = S.select({ label: 'Curva', value: S.param('preset', 'cer'),
        options: [['cer', 'circonferenza'], ['fol', 'folium di Cartesio'], ['ell', 'cubica y² = x³ − x']],
        change: function () { start(); } });
      function D() { return F[fs.value]; }
      function proj(p) {
        var f = D().f, x = p[0], y = p[1];
        for (var i = 0; i < 30; i++) {
          var v = f(x, y), gr = grad(f, x, y), n2 = gr[0] * gr[0] + gr[1] * gr[1];
          if (n2 < 1e-10 || Math.abs(v) < 1e-12) break;
          x -= v * gr[0] / n2; y -= v * gr[1] / n2;
        }
        return [x, y];
      }
      function start() { V.setBox(D().box); g = null; P0 = proj(D().p); dir = [1, 0]; }
      start();
      S.onResize = function () { g = null; };
      S.handle({ view: V, get: function () { return P0; }, set: function (x, y) { P0 = proj([x, y]); } });
      S.step = function (dt) {
        var f = D().f, gr = grad(f, P0[0], P0[1]), n = Math.hypot(gr[0], gr[1]);
        var t = n > 1e-6 ? [-gr[1] / n, gr[0] / n] : dir;
        if (t[0] * dir[0] + t[1] * dir[1] < 0) t = [-t[0], -t[1]];
        dir = t;
        P0 = proj([P0[0] + t[0] * dt * 0.45, P0[1] + t[1] * dt * 0.45]);
        if (!V.inside(V.X(P0[0]), V.Y(P0[1]))) start();
      };
      S.hintText = 'Trascina il punto P lungo la curva blu. Il riquadro verde è l\u2019intorno in cui la curva è il grafico di y = g(x).';
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var d = D(), f = d.f;
        if (!g) g = V.sample(f, 120);
        V.axes({ step: 1 });
        V.contour(g, d.lv, rgba(P.muted, 0.45), 1);
        V.contour(g, [0], P.blue, 3);
        var x0 = P0[0], y0 = P0[1], gr = grad(f, x0, y0), n = Math.hypot(gr[0], gr[1]);
        var k = n > 1e-6 ? Math.abs(gr[1]) / n : 0;
        if (k > 0.08) {
          var h = 0.75 * k, br = [[x0, y0]];
          [-1, 1].forEach(function (s) {
            var y = y0, x = x0, pts = [];
            for (var i = 1; i <= 50; i++) {
              x = x0 + s * h * i / 50;
              var yp = y;
              for (var j = 0; j < 10; j++) { var fy = (f(x, y + 1e-5) - f(x, y - 1e-5)) / 2e-5; if (Math.abs(fy) < 1e-9) break; y -= f(x, y) / fy; }
              if (!isFinite(y) || Math.abs(y - yp) > 0.2 || Math.abs(f(x, y)) > 1e-4) break;
              pts.push([x, y]);
            }
            br = s < 0 ? pts.reverse().concat(br) : br.concat(pts);
          });
          var ys = br.map(function (p) { return p[1]; }), ya = Math.min.apply(null, ys) - 0.12, yb = Math.max.apply(null, ys) + 0.12;
          V.rect(br[0][0], ya, br[br.length - 1][0] - br[0][0], yb - ya, rgba(P.green, 0.12), P.green, 1.5);
          V.poly(br, P.orange, 5);
        }
        if (n > 1e-6) {
          var tx = -gr[1] / n, ty = gr[0] / n;
          V.line(x0 - 1.2 * tx, y0 - 1.2 * ty, x0 + 1.2 * tx, y0 + 1.2 * ty, P.muted, 1.3, [6, 5]);
          V.arrow(x0, y0, 0.55 * gr[0] / n, 0.55 * gr[1] / n, P.purple, 2.5);
        }
        V.dot(x0, y0, 6, P.fg, P.bg);
        V.text('P', x0, y0, P.fg, { dx: 12, dy: -12, bold: true });
        L1.tex(d.t + ',\\qquad P = (' + tnum(x0, 2) + ',\\ ' + tnum(y0, 2) + ')');
        if (n < 1e-3) {
          L2.tex('\\nabla F(P) = (0,\\ 0)');
          L3.html('<b>Punto singolare:</b> il gradiente è nullo, qui la curva si incrocia e non è grafico in nessuna delle due variabili.');
        } else if (k <= 0.08) {
          L2.tex('\\partial_y F(P) = ' + tnum(gr[1], 2) + ' \\approx 0,\\qquad \\partial_x F(P) = ' + tnum(gr[0], 2));
          L3.html('<b>Tangente verticale:</b> Dini rispetto a y non si applica, vicino a P la curva non è un grafico y = g(x). Visto che ∂<sub>x</sub>F ≠ 0, è però un grafico x = h(y).');
        } else {
          L2.tex('\\partial_y F(P) = ' + tnum(gr[1], 2) + ' \\neq 0,\\qquad g\'(x_0) = -\\frac{\\partial_x F}{\\partial_y F} = ' + tnum(-gr[0] / gr[1], 2));
          L3.html('<b>Dini si applica:</b> nel riquadro verde la curva è il grafico di una funzione y = g(x) (tratto arancione), con la pendenza scritta sopra.');
        }
      };
    }
  };

  /* Analisi II §22: integrali doppi per fette (Fubini) */
  SC['fubini'] = {
    title: 'Fubini: l\u2019integrale doppio come somma di fette',
    ratio: 0.95,
    setup: function (S) {
      var DOM = {
        par: { t: 'D = \\{(x,y):\\ x^2 \\le y \\le \\sqrt{x}\\}', lo: function (x) { return x * x; }, hi: Math.sqrt, lo2: function (y) { return y * y; }, hi2: Math.sqrt },
        tri: { t: 'D = \\{(x,y):\\ 0 \\le y \\le x \\le 1\\}', lo: function () { return 0; }, hi: function (x) { return x; }, lo2: function (y) { return y; }, hi2: function () { return 1; } },
        qd: { t: 'D = \\{x, y \\ge 0,\\ x^2 + y^2 \\le 1\\}', lo: function () { return 0; }, hi: function (x) { return Math.sqrt(Math.max(0, 1 - x * x)); }, lo2: function () { return 0; }, hi2: function (y) { return Math.sqrt(Math.max(0, 1 - y * y)); } }
      };
      var FN = { uno: { t: 'f = 1', f: function () { return 1; } }, xy: { t: 'f = x + y', f: function (x, y) { return x + y; } } };
      var V = S.view([-0.12, 1.12, -0.1, 1.1], { equal: true, rect: [0, 0, 1, 0.6], pad: 6 });
      var W = S.view([0, 1, 0, 1.5], { rect: [0.06, 0.64, 0.9, 0.34], pad: 4 });
      var ds = S.select({ label: 'Dominio', value: S.param('preset', 'par'), options: [['par', 'tra x² e √x'], ['tri', 'triangolo'], ['qd', 'quarto di disco']] });
      var fsel = S.select({ label: 'Funzione', options: [['uno', 'f = 1 (area)'], ['xy', 'f = x + y']] });
      var ori = S.select({ label: 'Fette', options: [['v', 'verticali (prima dy)'], ['h', 'orizzontali (prima dx)']], change: function () { s = 0; } });
      var s = 0;
      S.step = function (dt) { s += dt / 5; if (s > 1) { s = 0; S.hold(1); } };
      S.reset = function () { s = 0; };
      function A(t) {
        var d = DOM[ds.value], f = FN[fsel.value].f;
        if (ori.value === 'v') return simpson(function (y) { return f(t, y); }, d.lo(t), d.hi(t), 30);
        return simpson(function (x) { return f(x, t); }, d.lo2(t), d.hi2(t), 30);
      }
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var d = DOM[ds.value], v = ori.value === 'v', N = 120, i, t;
        V.axes({ step: 0.5 });
        var up = [], dn = [];
        for (i = 0; i <= N; i++) { t = i / N; up.push([t, d.hi(t)]); dn.push([t, d.lo(t)]); }
        V.poly(dn.concat(up.reverse()), P.blue, 2, { close: true, fill: rgba(P.blue, 0.12) });
        // parte già "affettata"
        var M = Math.max(1, Math.round(s * 40));
        for (i = 0; i < M; i++) {
          t = (i + 0.5) / 40; if (t > s) break;
          if (v) V.line(t, d.lo(t), t, d.hi(t), rgba(P.purple, 0.35), 3);
          else V.line(d.lo2(t), t, d.hi2(t), t, rgba(P.purple, 0.35), 3);
        }
        if (v) { V.line(s, d.lo(s), s, d.hi(s), P.orange, 5); V.text('x = ' + num(s, 2), s, 0, P.orange, { base: 'top', dy: 6, align: 'center', bold: true }); }
        else { V.line(d.lo2(s), s, d.hi2(s), s, P.orange, 5); V.text('y = ' + num(s, 2), 0, s, P.orange, { align: 'right', dx: -6, bold: true }); }
        // grafico della funzione fetta
        var vals = [], mx = 0;
        for (i = 0; i <= 80; i++) { var a = A(i / 80); vals.push([i / 80, a]); mx = Math.max(mx, a); }
        W.setBox([0, 1, 0, Math.max(0.5, mx * 1.15)]);
        W.axes({ step: 0.25, stepY: U.niceStep(Math.max(0.5, mx * 1.15) / 3) });
        var part = vals.filter(function (p) { return p[0] <= s; });
        part.push([s, A(s)]);
        W.poly([[0, 0]].concat(part, [[s, 0]]), null, 0, { close: true, fill: rgba(P.purple, 0.3) });
        W.poly(vals, P.purple, 2.5);
        W.dot(s, A(s), 5, P.orange);
        var acc = simpson(A, 0, s, 40), tot = simpson(A, 0, 1, 60);
        var other = ori.value === 'v'
          ? simpson(function (y) { return simpson(function (x) { return FN[fsel.value].f(x, y); }, d.lo2(y), d.hi2(y), 30); }, 0, 1, 60)
          : simpson(function (x) { return simpson(function (y) { return FN[fsel.value].f(x, y); }, d.lo(x), d.hi(x), 30); }, 0, 1, 60);
        L1.tex(d.t + ',\\qquad ' + FN[fsel.value].t);
        L2.tex(v ? 'A(x) = \\int_{\\varphi_1(x)}^{\\varphi_2(x)} f(x,y)\\,\\dd y = ' + tnum(A(s), 3)
                 : 'B(y) = \\int_{\\psi_1(y)}^{\\psi_2(y)} f(x,y)\\,\\dd x = ' + tnum(A(s), 3));
        L3.tex('\\int_0^{' + tnum(s, 2) + '} = ' + tnum(acc, 3) + '\\ \\longrightarrow\\ \\iint_D f = ' + tnum(tot, 4) + '\\quad(\\text{altro ordine: } ' + tnum(other, 4) + ')');
      };
    }
  };

  /* Analisi II §24: Gauss–Green, la circolazione è la somma dei piccoli vortici */
  SC['gauss-green'] = {
    title: 'Gauss–Green: la circolazione sul bordo è la somma dei vortici interni',
    ratio: 0.8,
    setup: function (S) {
      var FS = {
        vor: { t: 'F = (-y,\\ x)', r: '\\operatorname{rot} F = 2', F: function (x, y) { return [-y, x]; }, rot: function () { return 2; } },
        tag: { t: 'F = (y^2,\\ 0)', r: '\\operatorname{rot} F = -2y', F: function (x, y) { return [y * y, 0]; }, rot: function (x, y) { return -2 * y; } },
        con: { t: 'F = (2x,\\ 2y) = \\nabla(x^2+y^2)', r: '\\operatorname{rot} F = 0', F: function (x, y) { return [2 * x, 2 * y]; }, rot: function () { return 0; } }
      };
      var R = [-1.2, 1.2, -0.6, 1.0];
      var V = S.view([-1.65, 1.65, -1.0, 1.4], { equal: true });
      var fs = S.select({ label: 'Campo', value: S.param('preset', 'vor'), options: [['vor', 'vortice (−y, x)'], ['tag', 'taglio (y², 0)'], ['con', 'gradiente (2x, 2y)']] });
      var nn = S.range({ label: 'celle per lato', min: 1, max: 6, step: 1, value: 3 });
      var t = 0;
      S.step = function (dt) { t += dt / 6; if (t >= 1) { t = 0; S.hold(1); } };
      S.reset = function () { t = 0; };
      var per = 2 * (R[1] - R[0]) + 2 * (R[3] - R[2]);
      function bp(u) { // punto del bordo (antiorario) e tangente, u in [0,1]
        var L = u * per, w = R[1] - R[0], h = R[3] - R[2];
        if (L < w) return [[R[0] + L, R[2]], [1, 0]];
        L -= w; if (L < h) return [[R[1], R[2] + L], [0, 1]];
        L -= h; if (L < w) return [[R[1] - L, R[3]], [-1, 0]];
        L -= w; return [[R[0], R[3] - Math.min(L, h)], [0, -1]];
      }
      function circ(u) {
        var F = FS[fs.value].F, n = Math.max(4, Math.round(400 * u)), s = 0;
        for (var i = 0; i < n; i++) { var q = bp(u * (i + 0.5) / n), v = F(q[0][0], q[0][1]); s += (v[0] * q[1][0] + v[1] * q[1][1]) * per * u / n; }
        return s;
      }
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var D = FS[fs.value], n = nn.value, i, j, mr = 1e-9;
        for (j = 0; j <= 10; j++) mr = Math.max(mr, Math.abs(D.rot(0, R[2] + (R[3] - R[2]) * j / 10)));
        V.heat(function (x, y) { return x < R[0] || x > R[1] || y < R[2] || y > R[3] ? 0 : D.rot(x, y) / (mr || 1) * 0.8; }, 'gg' + fs.value, 80);
        V.axes({ step: 1, labels: false });
        for (i = -3; i <= 3; i++) for (j = -2; j <= 3; j++) {
          var x = i * 0.5, y = j * 0.45 - 0.1, v = D.F(x, y), m = Math.hypot(v[0], v[1]);
          if (m > 1e-6) V.arrow(x, y, 0.22 * v[0] / Math.max(1, m), 0.22 * v[1] / Math.max(1, m), rgba(P.purple, 0.5), 1.3);
        }
        var cw = (R[1] - R[0]) / n, ch = (R[3] - R[2]) / n;
        for (i = 1; i < n; i++) {
          V.line(R[0] + i * cw, R[2], R[0] + i * cw, R[3], P.muted, 1, [4, 4]);
          V.line(R[0], R[2] + i * ch, R[1], R[2] + i * ch, P.muted, 1, [4, 4]);
        }
        for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
          var cx = R[0] + (i + 0.5) * cw, cy = R[2] + (j + 0.5) * ch, r = D.rot(cx, cy);
          if (Math.abs(r) < 1e-6) continue;
          var rad = 0.3 * Math.min(cw, ch) * (0.5 + 0.5 * Math.abs(r) / mr), arc = [], sg = r > 0 ? 1 : -1;
          for (var k = 0; k <= 24; k++) { var a = sg * (0.4 + 5.2 * k / 24); arc.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]); }
          var col = r > 0 ? P.orange : P.blue, e = arc[24], e2 = arc[22];
          V.poly(arc, col, 2);
          V.arrow(e2[0], e2[1], e[0] - e2[0], e[1] - e2[1], col, 2, 8);
        }
        V.rect(R[0], R[2], R[1] - R[0], R[3] - R[2], null, P.fg, 2.5);
        [0.12, 0.37, 0.62, 0.87].forEach(function (u) { var q = bp(u); V.arrow(q[0][0] - 0.08 * q[1][0], q[0][1] - 0.08 * q[1][1], 0.16 * q[1][0], 0.16 * q[1][1], P.fg, 2.5); });
        var tr = [];
        for (i = 0; i <= 120; i++) tr.push(bp(t * i / 120)[0]);
        V.poly(tr, P.green, 5);
        var q = bp(t)[0];
        V.dot(q[0], q[1], 6, P.green, P.bg);
        var dbl = simpson(function (y) { return simpson(function (x) { return D.rot(x, y); }, R[0], R[1], 20); }, R[2], R[3], 20);
        L1.tex(D.t + ',\\qquad ' + D.r);
        L2.tex('\\int_{\\text{tratto verde}} F\\cdot \\dd r = ' + tnum(circ(t), 3));
        L3.tex('\\oint_{\\partial R} F\\cdot \\dd r = ' + tnum(circ(1), 3) + ' = \\iint_R \\operatorname{rot} F\\,\\dd x\\,\\dd y = ' + tnum(dbl, 3));
      };
    }
  };

  /* Geometria I §7: Gram–Schmidt nel piano */
  SC['gram-schmidt'] = {
    title: 'Gram–Schmidt: da una base qualunque a una base ortonormale',
    ratio: 0.75,
    setup: function (S) {
      var V = S.view([-2.3, 2.3, -1.7, 1.7], { equal: true });
      var v1 = [1.6, 0.5], v2 = [0.7, 1.3], t = 0;
      S.handle({ view: V, get: function () { return v1; }, set: function (x, y) { v1 = [x, y]; } });
      S.handle({ view: V, get: function () { return v2; }, set: function (x, y) { v2 = [x, y]; } });
      S.step = function (dt) { t += dt / 1.6; if (t >= 4) { t = 0; S.hold(1.2); } };
      S.reset = function () { t = 0; };
      S.hintText = 'Trascina le punte di v₁ (blu) e v₂ (arancione): il procedimento riparte dai nuovi vettori.';
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      function lerp(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
      S.draw = function (P) {
        V.axes({ step: 1 });
        var c = []; for (var i = 0; i <= 80; i++) c.push([Math.cos(2 * PI * i / 80), Math.sin(2 * PI * i / 80)]);
        V.poly(c, P.muted, 1, { dash: [4, 4] });
        var n1 = Math.hypot(v1[0], v1[1]) || 1e-9, e1 = [v1[0] / n1, v1[1] / n1];
        var pr = v2[0] * e1[0] + v2[1] * e1[1], p = [pr * e1[0], pr * e1[1]], w = [v2[0] - p[0], v2[1] - p[1]];
        var nw = Math.hypot(w[0], w[1]), e2 = nw > 1e-9 ? [w[0] / nw, w[1] / nw] : [0, 0];
        var st = Math.floor(t), u = smooth(t - st);
        V.arrow(0, 0, v1[0], v1[1], st >= 1 ? rgba(P.blue, 0.35) : P.blue, 3);
        V.arrow(0, 0, v2[0], v2[1], st >= 3 ? rgba(P.orange, 0.35) : P.orange, 3);
        V.text('v₁', v1[0], v1[1], P.blue, { dx: 10, dy: -8, bold: true });
        V.text('v₂', v2[0], v2[1], P.orange, { dx: 10, dy: -8, bold: true });
        if (st >= 1) { var a = st === 1 ? lerp(v1, e1, u) : e1; V.arrow(0, 0, a[0], a[1], P.green, 4); V.text('e₁', a[0], a[1], P.green, { dx: 6, dy: 14, bold: true }); }
        if (st >= 2) {
          var uu = st === 2 ? u : 1, pp = lerp([0, 0], p, uu);
          V.line(v2[0], v2[1], v2[0] - w[0] * uu, v2[1] - w[1] * uu, P.muted, 1.5, [5, 4]);
          V.arrow(0, 0, pp[0], pp[1], P.purple, 3);
          if (uu > 0.95) V.arrow(p[0], p[1], w[0], w[1], P.teal, 3);
        }
        if (st >= 3) {
          var b = lerp(w, e2, u); V.arrow(0, 0, b[0], b[1], P.green, 4); V.text('e₂', b[0], b[1], P.green, { dx: -18, dy: -8, bold: true });
          if (u > 0.9 && nw > 1e-6) { var q = 0.18; V.poly([[q * e1[0], q * e1[1]], [q * (e1[0] + e2[0]), q * (e1[1] + e2[1])], [q * e2[0], q * e2[1]]], P.fg, 1.5); }
        }
        var steps = [
          '\\text{Passo 0: base } v_1 = (' + tnum(v1[0], 1) + ',\\ ' + tnum(v1[1], 1) + '),\\ v_2 = (' + tnum(v2[0], 1) + ',\\ ' + tnum(v2[1], 1) + ')',
          '\\text{Passo 1: } e_1 = \\frac{v_1}{\\norm{v_1}} = (' + tnum(e1[0], 2) + ',\\ ' + tnum(e1[1], 2) + ')',
          '\\text{Passo 2: } w_2 = v_2 - \\langle v_2, e_1\\rangle e_1,\\quad \\langle v_2, e_1\\rangle = ' + tnum(pr, 2),
          '\\text{Passo 3: } e_2 = \\frac{w_2}{\\norm{w_2}} = (' + tnum(e2[0], 2) + ',\\ ' + tnum(e2[1], 2) + ')'];
        L1.tex(steps[st]);
        L2.tex('\\langle e_1, e_2\\rangle = ' + tnum(e1[0] * e2[0] + e1[1] * e2[1], 2) + ',\\quad \\norm{e_1} = \\norm{e_2} = 1');
        L3.html(nw < 0.05 ? '<b>Attenzione:</b> v₁ e v₂ sono (quasi) paralleli, w₂ ≈ 0 e non si può normalizzare: i vettori non sono linearmente indipendenti.'
          : 'Il tratteggio grigio va da v₂ alla sua proiezione su e₁: togliendo la proiezione (viola) resta w₂ (verde acqua), perpendicolare a e₁.');
      };
    }
  };

  /* Fisica II §13: induzione, barretta che scorre sulle rotaie */
  SC['induzione'] = {
    title: 'Induzione: la barretta sulle rotaie e la legge di Faraday–Lenz',
    ratio: 0.9,
    setup: function (S) {
      var V = S.view([-0.5, 4.6, -0.45, 1.5], { equal: true, rect: [0, 0, 1, 0.58] });
      var W = S.view([-6, 0, -1.6, 1.6], { rect: [0.08, 0.62, 0.9, 0.36], pad: 4 });
      var Bs = S.range({ label: 'campo $B', min: -1, max: 1, step: 0.1, value: 0.8, fmt: function (v) { return num(v, 1) + ' T'; } });
      var om = S.range({ label: 'velocità $\\omega', min: 0.4, max: 2.5, step: 0.1, value: 1 });
      var t = 0;
      S.step = function (dt) { t += dt; };
      S.reset = function () { t = 0; };
      function X(tt) { return 2.3 + 1.3 * Math.sin(om.value * tt); }
      function Vv(tt) { return 1.3 * om.value * Math.cos(om.value * tt); }
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var B = Bs.value, x = X(t), v = Vv(t), Lr = 1, Rr = 1, eps = -B * Lr * v, I = eps / Rr;
        // campo B: puntini (uscente) o croci (entrante)
        for (var i = 0; i < 10; i++) for (var j = 0; j < 4; j++) {
          var px = -0.25 + i * 0.5, py = -0.25 + j * 0.5;
          if (Math.abs(B) < 0.05) continue;
          if (B > 0) { V.dot(px, py, 2.2, P.muted); }
          else { V.line(px - 0.06, py - 0.06, px + 0.06, py + 0.06, P.muted, 1.3); V.line(px - 0.06, py + 0.06, px + 0.06, py - 0.06, P.muted, 1.3); }
        }
        V.rect(0, 0, x, Lr, rgba(P.blue, 0.18));
        V.line(0, 0, 4.4, 0, P.fg, 3); V.line(0, Lr, 4.4, Lr, P.fg, 3);
        // resistenza a zig-zag sul lato sinistro
        var zz = [[0, 0], [0, 0.3]]; for (var k = 0; k < 6; k++) zz.push([k % 2 ? 0.08 : -0.08, 0.33 + k * 0.067]); zz.push([0, 0.7], [0, 1]);
        V.poly(zz, P.fg, 2.5);
        V.rect(x - 0.06, -0.12, 0.12, Lr + 0.24, P.gold, P.fg, 1.5);
        V.arrow(x, 0.5, 0.45 * v / 1.3, 0, P.green, 3);
        if (Math.abs(I) > 0.02) {
          var s = I > 0 ? 1 : -1, lw = 1.5 + 2.5 * Math.min(1, Math.abs(I) / 1.5);
          // s = +1: corrente antioraria (in basso verso destra, sulla barretta verso l'alto)
          V.arrow(x / 2 - 0.25 * s, 0, 0.5 * s, 0, P.orange, lw);
          V.arrow(x / 2 + 0.25 * s, Lr, -0.5 * s, 0, P.orange, lw);
          V.arrow(x + 0.22, 0.5 - 0.2 * s, 0, 0.4 * s, P.orange, lw);
          var Fm = -B * B * Lr * Lr * v / Rr;
          V.arrow(x, 0.85, 0.5 * Fm, 0, P.red, 2.5);
        }
        V.text('B ' + (B > 0 ? 'uscente' : B < 0 ? 'entrante' : 'nullo'), 4.45, 1.32, P.muted, { align: 'right', size: 12 });
        // grafici di Φ(t) ed ε(t) negli ultimi 6 secondi
        W.axes({ step: 1, stepY: 1, labels: false });
        W.fn(function (s2) { return B * Lr * X(t + s2) / 2.3; }, -6, 0, P.blue, 2.5);
        W.fn(function (s2) { return -B * Lr * Vv(t + s2) / 1.3; }, -6, 0, P.orange, 2.5);
        W.dot(0, B * Lr * x / 2.3, 4, P.blue); W.dot(0, eps / 1.3, 4, P.orange);
        W.text('ultimi 6 s', -6, 1.6, P.muted, { size: 11, base: 'top', dx: 4, dy: 2 });
        L1.tex('\\Phi(B) = B\\,L\\,x = ' + tnum(B * Lr * x, 2) + '\\ \\text{Wb},\\qquad v = ' + tnum(v, 2) + '\\ \\text{m/s}');
        L2.tex('\\mathcal E = -\\frac{\\dd \\Phi}{\\dd t} = -B\\,L\\,v = ' + tnum(eps, 2) + '\\ \\text{V},\\qquad I = \\frac{\\mathcal E}{R} = ' + tnum(I, 2) + '\\ \\text{A}');
        L3.html(Math.abs(I) < 0.02 ? 'Il flusso è fermo (barretta all’inversione o B nullo): niente corrente.'
          : '<b>Lenz:</b> il flusso ' + (B * v > 0 ? 'aumenta' : 'diminuisce') + ', la corrente gira in senso ' + (I > 0 ? 'antiorario' : 'orario') + ' per opporsi alla variazione. La forza rossa sulla barretta frena sempre il moto.');
      };
    }
  };

  /* Fisica II §10: moto di una carica in un campo magnetico (ed elettrico) */
  SC['lorentz'] = {
    title: 'Forza di Lorentz: cerchi e derive di una carica nel campo magnetico',
    ratio: 0.75,
    setup: function (S) {
      var V = S.view([-3, 3, -2.2, 2.2], { equal: true });
      var qs = S.select({ label: 'Carica', value: S.param('preset', 'pos'), options: [['pos', 'positiva (q > 0)'], ['neg', 'negativa (q < 0)']], change: function () { reset(); } });
      var Bs = S.range({ label: 'campo $B', min: 0.5, max: 2, step: 0.1, value: 1, change: function () { reset(); } });
      var Es = S.range({ label: 'campo $E', min: 0, max: 0.8, step: 0.05, value: 0, change: function () { reset(); } });
      var p, v, trail;
      function reset() { p = [-1.5, 0]; v = [0, 1]; if (qs.value === 'neg') p = [1.5, 0]; trail = [p.slice()]; }
      reset();
      S.reset = reset;
      S.step = function (dt) {
        var q = qs.value === 'pos' ? 1 : -1, B = Bs.value, E = Es.value, n = 8, h = Math.min(dt, 0.05) / n * 2;
        for (var k = 0; k < n; k++) { // metodo di Boris
          var vm = [v[0], v[1] + q * E * h / 2], tt = q * B * h / 2;
          var vp = [vm[0] + vm[1] * tt, vm[1] - vm[0] * tt], ss = 2 * tt / (1 + tt * tt);
          v = [vm[0] + vp[1] * ss, vm[1] - vp[0] * ss];
          v[1] += q * E * h / 2;
          p = [p[0] + v[0] * h, p[1] + v[1] * h];
        }
        trail.push(p.slice()); if (trail.length > 900) trail.shift();
        if (p[0] > 3.2 || p[0] < -3.2) { p[0] = p[0] > 0 ? -3 : 3; trail = [p.slice()]; }
      };
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var q = qs.value === 'pos' ? 1 : -1, B = Bs.value, E = Es.value;
        for (var i = -6; i <= 6; i++) for (var j = -4; j <= 4; j++) V.dot(i * 0.5, j * 0.5, 1.8, rgba(P.muted, 0.6));
        if (E > 0) for (var k = -2; k <= 2; k++) V.arrow(k * 1.4, -2.1, 0, 0.5 + E, rgba(P.teal, 0.8), 2);
        V.poly(trail, P.blue, 2.5);
        var F = [q * (v[1] * B), q * (E - v[0] * B)];
        V.arrow(p[0], p[1], 0.6 * v[0], 0.6 * v[1], P.green, 3);
        V.arrow(p[0], p[1], 0.45 * F[0], 0.45 * F[1], P.orange, 3);
        V.dot(p[0], p[1], 7, q > 0 ? P.red : P.blue, P.bg);
        V.text(q > 0 ? '+' : '−', p[0], p[1], '#fff', { align: 'center', bold: true, size: 12, halo: false });
        L1.tex('\\vec F = q\\,(\\vec E + \\vec v \\times \\vec B),\\qquad \\vec B \\text{ uscente dallo schermo}');
        L2.tex('r = \\frac{m v}{\\abs{q} B} = ' + tnum(1 / B, 2) + ',\\qquad T = \\frac{2\\pi m}{\\abs{q} B} = ' + tnum(2 * PI / B, 2));
        L3.tex(E > 0 ? 'v_{\\text{deriva}} = \\frac{E}{B} = ' + tnum(E / B, 2) + '\\ \\text{verso } \\vec E\\times\\vec B\\ (\\text{uguale per ogni segno di } q)'
          : '\\vec F \\perp \\vec v:\\ \\text{la forza non compie lavoro, } \\abs{\\vec v} \\text{ resta } ' + tnum(Math.hypot(v[0], v[1]), 2));
      };
    }
  };

  /* Fisica I §7: leggi di Keplero, aree uguali in tempi uguali */
  SC['keplero'] = {
    title: 'Keplero: l\u2019orbita ellittica e le aree uguali in tempi uguali',
    ratio: 0.72,
    setup: function (S) {
      var V = S.view([-2.05, 1.3, -1.25, 1.25], { equal: true });
      var es = S.range({ label: 'eccentricità $e', min: 0, max: 0.85, step: 0.05, value: 0.6 });
      var K = 12, tau = 0;
      S.step = function (dt) { tau = (tau + dt / 8) % 1; };
      S.reset = function () { tau = 0; };
      function Ecc(M, e) { var E = M; for (var i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
      function pos(M, e) { var E = Ecc(M, e); return [Math.cos(E) - e, Math.sqrt(1 - e * e) * Math.sin(E), E]; }
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var e = es.value, i, j, cur = Math.floor(tau * K);
        V.axes({ step: 1, labels: false });
        for (i = 0; i < K; i++) {
          var sec = [[0, 0]];
          for (j = 0; j <= 20; j++) { var q = pos(2 * PI * (i + j / 20) / K, e); sec.push([q[0], q[1]]); }
          var col = i % 2 ? P.orange : P.blue;
          V.poly(sec, i === cur ? col : null, 1.5, { close: true, fill: rgba(col, i === cur ? 0.45 : 0.14) });
        }
        var orb = []; for (i = 0; i <= 120; i++) { var o = pos(2 * PI * i / 120, e); orb.push([o[0], o[1]]); }
        V.poly(orb, P.fg, 2);
        V.dot(0, 0, 9, P.gold); V.dot(-2 * e, 0, 3, P.muted);
        var p = pos(2 * PI * tau, e), Ed = 2 * PI / (1 - e * Math.cos(p[2])), vx = -Math.sin(p[2]) * Ed, vy = Math.sqrt(1 - e * e) * Math.cos(p[2]) * Ed, r = Math.hypot(p[0], p[1]);
        V.line(0, 0, p[0], p[1], P.muted, 1.2, [4, 3]);
        V.arrow(p[0], p[1], 0.06 * vx, 0.06 * vy, P.green, 3);
        V.dot(p[0], p[1], 7, P.blue, P.bg);
        L1.tex('r = ' + tnum(r, 2) + ',\\quad \\abs{v} = ' + tnum(Math.hypot(vx, vy), 2) + ',\\qquad r_{\\min} = a(1-e) = ' + tnum(1 - e, 2) + ',\\ r_{\\max} = a(1+e) = ' + tnum(1 + e, 2));
        L2.tex('\\frac{\\dd A}{\\dd t} = \\frac{\\abs{\\vec L}}{2m} = \\text{costante:\\ ogni spicchio ha area } \\frac{\\pi a b}{' + K + '} = ' + tnum(PI * Math.sqrt(1 - e * e) / K, 3));
      };
    }
  };

  /* Fisica I §10: urti in una dimensione */
  SC['urti'] = {
    title: 'Urti in una dimensione: si conserva la quantità di moto, non sempre l\u2019energia',
    ratio: 0.85,
    setup: function (S) {
      var V = S.view([0, 10, -0.6, 1.6], { rect: [0, 0, 1, 0.42], pad: 6 });
      var W = S.view([0, 6.5, -3.4, 3.4], { rect: [0.04, 0.47, 0.94, 0.5], pad: 6 });
      var ms = S.range({ label: 'masse $m_2/m_1', min: 0.2, max: 5, step: 0.1, value: 1, change: function () { reset(); } });
      var es = S.range({ label: 'restituzione $e', min: 0, max: 1, step: 0.05, value: 1, change: function () { reset(); } });
      var v2s = S.range({ label: 'velocità $v_2', min: -1.5, max: 1, step: 0.1, value: -0.5, change: function () { reset(); } });
      var x1, x2, u1, u2, hit, before;
      function w(m) { return 0.35 + 0.35 * Math.sqrt(m); }
      function reset() { x1 = 2; x2 = 7; u1 = 1.5; u2 = v2s.value; hit = false; before = null; }
      reset();
      S.reset = reset;
      S.step = function (dt) {
        var m1 = 1, m2 = ms.value, e = es.value;
        x1 += u1 * dt; x2 += u2 * dt;
        if (!hit && x1 + w(m1) / 2 >= x2 - w(m2) / 2 && u1 > u2) {
          before = [u1, u2];
          var pt = m1 * u1 + m2 * u2, a = (pt + m2 * e * (u2 - u1)) / (m1 + m2), b = (pt + m1 * e * (u1 - u2)) / (m1 + m2);
          u1 = a; u2 = b; hit = true;
        }
        if (x1 < -1 || x2 > 11 || (x1 > 11 && x2 > 11)) { S.hold(1); reset(); }
      };
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var m1 = 1, m2 = ms.value, e = es.value;
        V.line(0, -0.05, 10, -0.05, P.axis, 2);
        V.rect(x1 - w(m1) / 2, 0, w(m1), w(m1), rgba(P.blue, 0.8), P.blue, 1);
        V.rect(x2 - w(m2) / 2, 0, w(m2), w(m2), rgba(P.orange, 0.8), P.orange, 1);
        V.arrow(x1, w(m1) + 0.2, 0.8 * u1, 0, P.blue, 2.5);
        V.arrow(x2, w(m2) + 0.2, 0.8 * u2, 0, P.orange, 2.5);
        var xc = (m1 * x1 + m2 * x2) / (m1 + m2);
        V.poly([[xc, -0.05], [xc - 0.15, -0.45], [xc + 0.15, -0.45]], null, 0, { close: true, fill: P.purple });
        V.text('CM', xc, -0.45, P.purple, { align: 'center', base: 'top', dy: 2, size: 11, bold: true });
        // barre: p1, p2, p totale | K1, K2, K totale
        var p1 = m1 * u1, p2 = m2 * u2, K1 = m1 * u1 * u1 / 2, K2 = m2 * u2 * u2 / 2, K0 = 1.125 + m2 * v2s.value * v2s.value / 2;
        W.line(0, 0, 6.5, 0, P.axis, 1.2);
        function bar(x, val, col, lab) { W.rect(x - 0.32, Math.min(0, val), 0.64, Math.abs(val), rgba(col, 0.7), col, 1); W.text(lab, x, -3.4, P.muted, { align: 'center', base: 'bottom', size: 11 }); }
        bar(0.5, p1, P.blue, 'p₁'); bar(1.3, p2, P.orange, 'p₂'); bar(2.1, p1 + p2, P.purple, 'p tot');
        bar(3.9, K1, P.blue, 'K₁'); bar(4.7, K2, P.orange, 'K₂'); bar(5.5, K1 + K2, P.purple, 'K tot');
        W.line(5.1, K0, 5.9, K0, P.fg, 1.5, [4, 3]);
        W.text('quantità di moto', 1.3, 3.4, P.muted, { align: 'center', base: 'top', size: 11 });
        W.text('energia cinetica', 4.7, 3.4, P.muted, { align: 'center', base: 'top', size: 11 });
        L1.tex('m_1 v_1 + m_2 v_2 = ' + tnum(p1 + p2, 2) + '\\ (\\text{costante}),\\qquad v_{CM} = ' + tnum((p1 + p2) / (m1 + m2), 2));
        L2.tex('K = ' + tnum(K1 + K2, 2) + ',\\quad K_{\\text{iniziale}} = ' + tnum(K0, 2) + (hit ? ',\\quad \\Delta K = ' + tnum(K1 + K2 - K0, 2) : '') + (e === 1 ? '\\ (\\text{urto elastico})' : e === 0 ? '\\ (\\text{completamente anelastico})' : ''));
      };
    }
  };

  /* Probabilità II §22: vettore normale bidimensionale */
  SC['normale2d'] = {
    title: 'Vettori normali: ellissi di concentrazione e correlazione',
    ratio: 0.8,
    setup: function (S) {
      var V = S.view([-3.4, 3.4, -2.8, 2.8], { equal: true });
      var rs = S.range({ label: 'correlazione $\\rho', min: -0.95, max: 0.95, step: 0.05, value: S.param('preset', '0.7') * 1, change: function () { pts = []; } });
      var ss = S.range({ label: '$\\sigma_Y', min: 0.5, max: 1.5, step: 0.1, value: 1, change: function () { pts = []; } });
      var pts = [];
      S.step = function () { if (pts.length < 1500) for (var i = 0; i < 12; i++) { var z1 = gauss(), z2 = gauss(), r = rs.value; pts.push([z1, ss.value * (r * z1 + Math.sqrt(1 - r * r) * z2)]); } else S.setPlaying(false); };
      S.reset = function () { pts = []; };
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var r = rs.value, sy = ss.value, i;
        V.axes({ step: 1 });
        var col = rgba(P.blue, 0.45);
        for (i = 0; i < pts.length; i++) V.dot(pts[i][0], pts[i][1], 1.8, col);
        [1, 2].forEach(function (c) {
          var e = []; for (var k = 0; k <= 100; k++) { var a = 2 * PI * k / 100; e.push([c * Math.cos(a), c * sy * (r * Math.cos(a) + Math.sqrt(1 - r * r) * Math.sin(a))]); }
          V.poly(e, P.purple, c === 1 ? 2.5 : 1.8, { dash: c === 2 ? [6, 4] : null });
        });
        // assi principali: autovettori della matrice di covarianza
        var a = 1, b = r * sy, d = sy * sy, tr = a + d, det = a * d - b * b, l1 = tr / 2 + Math.sqrt(tr * tr / 4 - det), l2 = tr / 2 - Math.sqrt(tr * tr / 4 - det);
        [l1, l2].forEach(function (l) {
          var vx = Math.abs(b) > 1e-9 ? b : (l === a ? 1 : 0), vy = Math.abs(b) > 1e-9 ? l - a : (l === a ? 0 : 1), n = Math.hypot(vx, vy);
          if (n < 1e-9) return;
          V.line(-2 * Math.sqrt(l) * vx / n, -2 * Math.sqrt(l) * vy / n, 2 * Math.sqrt(l) * vx / n, 2 * Math.sqrt(l) * vy / n, P.green, 1.6, [3, 4]);
        });
        V.fn(function (x) { return r * sy * x; }, V.x0, V.x1, P.orange, 2.5);
        var inside = 0;
        for (i = 0; i < pts.length; i++) { var x = pts[i][0], y = pts[i][1] / sy, q = (x * x - 2 * r * x * y + y * y) / (1 - r * r); if (q <= 1) inside++; }
        L1.tex('\\Sigma = ' + pmat(1, r * sy, r * sy, sy * sy) + ',\\qquad \\rho = ' + tnum(r, 2));
        L2.tex('\\mathbb E[Y \\mid X = x] = \\rho\\,\\frac{\\sigma_Y}{\\sigma_X}\\,x = ' + tnum(r * sy, 2) + '\\,x');
        L3.tex('\\text{dentro l\'ellisse interna: } ' + (pts.length ? tnum(100 * inside / pts.length, 1) : '0') + '\\%\\ \\text{su } ' + pts.length + '\\ \\text{punti}\\quad(\\text{teorico } 1 - e^{-1/2} \\approx 39{,}3\\%)');
      };
    }
  };

  /* Algebra I §9: permutazioni e cicli */
  SC['permutazioni'] = {
    title: 'Permutazioni: cicli, ordine e segno',
    ratio: 0.8,
    setup: function (S) {
      var n = 8, V = S.view([-1.45, 1.45, -1.3, 1.3], { equal: true });
      var PRE = { a: [2, 3, 1, 5, 4, 6, 8, 7], b: [2, 3, 4, 5, 6, 7, 8, 1], c: [3, 2, 1, 4, 5, 6, 7, 8], d: [2, 3, 4, 1, 6, 7, 5, 8] };
      var sig = PRE.a.map(function (x) { return x - 1; }), k = 0, u = 0;
      var ps = S.select({ label: 'Permutazione', value: S.param('preset', 'a'),
        options: [['a', '(1 2 3)(4 5)(7 8)'], ['b', '8-ciclo'], ['c', 'trasposizione (1 3)'], ['d', '(1 2 3 4)(5 6 7)']],
        change: function (v) { sig = PRE[v].map(function (x) { return x - 1; }); k = 0; u = 0; } });
      sig = PRE[ps.value].map(function (x) { return x - 1; });
      S.button('🎲 Casuale', function () {
        for (var i = n - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = sig[i]; sig[i] = sig[j]; sig[j] = t; }
        k = 0; u = 0;
      });
      function cycles() {
        var seen = [], cs = [];
        for (var i = 0; i < n; i++) if (!seen[i]) { var c = [], j = i; while (!seen[j]) { seen[j] = true; c.push(j); j = sig[j]; } cs.push(c); }
        return cs;
      }
      function pw(i, m) { for (var t = 0; t < m; t++) i = sig[i]; return i; }
      function pt(i) { var a = PI / 2 - 2 * PI * i / n; return [Math.cos(a), Math.sin(a)]; }
      S.step = function (dt) { u += dt / 1.1; if (u >= 1) { u = 0; k++; S.hold(0.4); } };
      S.reset = function () { k = 0; u = 0; };
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      var COLS = ['blue', 'orange', 'green', 'purple', 'red', 'teal', 'gold', 'pink'];
      S.draw = function (P) {
        var cs = cycles(), cid = [], i;
        cs.forEach(function (c, h) { c.forEach(function (j) { cid[j] = h; }); });
        var ord = cs.reduce(function (a, c) { return a * c.length / gcd(a, c.length); }, 1);
        for (i = 0; i < n; i++) {
          var a = pt(i), b = pt(sig[i]), col = P[COLS[cid[i] % 8]];
          if (sig[i] === i) { V.dot(a[0] * 1.18, a[1] * 1.18, 6, P.bg, col); continue; }
          var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), sh = 0.16 / L;
          V.arrow(a[0] + dx * sh, a[1] + dy * sh, dx * (1 - 2 * sh), dy * (1 - 2 * sh), rgba(col, 0.55), 2);
        }
        for (i = 0; i < n; i++) { var q = pt(i); V.text(String(i + 1), q[0] * 1.2, q[1] * 1.2, P.muted, { align: 'center', size: 12 }); }
        var kk = k % ord, uu = smooth(u);
        for (i = 0; i < n; i++) {
          var from = pt(pw(i, kk)), to = pt(pw(i, kk + 1)), x = from[0] + (to[0] - from[0]) * uu, y = from[1] + (to[1] - from[1]) * uu;
          V.dot(x, y, 12, P[COLS[cid[i] % 8]], P.bg);
          V.text(String(i + 1), x, y, '#fff', { align: 'center', bold: true, size: 12, halo: false });
        }
        var notation = cs.filter(function (c) { return c.length > 1; }).map(function (c) { return '(' + c.map(function (j) { return j + 1; }).join('\\ ') + ')'; }).join('') || '\\mathrm{id}';
        var sign = (n - cs.length) % 2 ? -1 : 1;
        L1.tex('\\sigma = ' + notation + ',\\qquad \\text{lunghezze dei cicli: } ' + cs.map(function (c) { return c.length; }).sort(function (a, b) { return b - a; }).join(',\\,'));
        L2.tex('\\operatorname{ord}(\\sigma) = \\operatorname{mcm} = ' + ord + ',\\qquad \\operatorname{sgn}(\\sigma) = (-1)^{n - \\#\\text{cicli}} = (-1)^{' + (n - cs.length) + '} = ' + (sign > 0 ? '+1' : '-1'));
        L3.tex('\\text{gettoni mostrati: } \\sigma^{' + kk + '}' + (kk === 0 && k > 0 ? '\\ =\\ \\mathrm{id}\\ (\\text{tutti a casa dopo } ' + ord + '\\ \\text{passi})' : ''));
      };
    }
  };

  /* Geometria II §10–11: omotopia di lacci nel piano bucato */
  SC['omotopia'] = {
    title: 'Omotopia di lacci nel piano bucato',
    ratio: 0.75,
    setup: function (S) {
      var V = S.view([-2.1, 2.1, -1.55, 1.55], { equal: true });
      var C = {
        contr: { g0: function (s) { return [1 + 0.55 * Math.cos(s), 0.3 + 0.55 * Math.sin(s)]; }, g1: function () { return [1, 0.3]; } },
        giro: { g0: function (s) { return [Math.cos(s), Math.sin(s)]; }, g1: function (s) { return [1.5 * Math.cos(s) + 0.3 * Math.cos(3 * s), 0.8 * Math.sin(s)]; } },
        viet: { g0: function (s) { return [Math.cos(s), Math.sin(s)]; }, g1: function () { return [1.3, 0]; } }
      };
      var cs = S.select({ label: 'Caso', value: S.param('preset', 'contr'),
        options: [['contr', 'laccio che non gira intorno al buco'], ['giro', 'due lacci che girano una volta'], ['viet', 'giro intorno al buco → costante']], change: function () { t = 0; } });
      var t = 0, dirn = 1;
      S.step = function (dt) { t += dirn * dt / 3; if (t > 1) { t = 1; dirn = -1; S.hold(1.2); } if (t < 0) { t = 0; dirn = 1; S.hold(0.8); } };
      S.reset = function () { t = 0; dirn = 1; };
      function H(s, tt) { var c = C[cs.value], a = c.g0(s), b = c.g1(s); return [(1 - tt) * a[0] + tt * b[0], (1 - tt) * a[1] + tt * b[1]]; }
      function wind(f) { var w = 0, prev = null; for (var i = 0; i <= 200; i++) { var p = f(2 * PI * i / 200), a = Math.atan2(p[1], p[0]); if (prev !== null) { var d = a - prev; if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; w += d; } prev = a; } return Math.round(w / (2 * PI)); }
      function loop(tt) { var r = []; for (var i = 0; i <= 160; i++) r.push(H(2 * PI * i / 160, tt)); return r; }
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var c = C[cs.value], i, j, tc = null, pc = null;
        V.axes({ step: 1, labels: false });
        for (i = 0; i <= 100 && tc === null; i++) for (j = 0; j < 160; j++) { var q = H(2 * PI * j / 160, i / 100); if (Math.hypot(q[0], q[1]) < 0.03) { tc = i / 100; pc = q; break; } }
        for (i = 1; i < 5; i++) V.poly(loop(i / 5), rgba(P.muted, 0.35), 1);
        V.poly(loop(0), P.blue, 2.5); V.poly(loop(1), P.orange, 2.5);
        var bad = tc !== null && t >= tc - 0.01;
        var cur = loop(t);
        V.poly(cur, bad ? P.red : P.purple, 4);
        if (cs.value !== 'giro') { var e0 = c.g1(0); V.dot(e0[0], e0[1], 5, P.orange); }
        if (pc && bad) V.dot(pc[0], pc[1], 9, 'rgba(0,0,0,0)', P.red);
        V.dot(0, 0, 8, P.bg, P.fg);
        V.line(-0.05, -0.05, 0.05, 0.05, P.fg, 1.5); V.line(-0.05, 0.05, 0.05, -0.05, P.fg, 1.5);
        L1.tex('H(s, t) = (1-t)\\,\\gamma_0(s) + t\\,\\gamma_1(s),\\quad t = ' + tnum(t, 2) + ',\\qquad \\operatorname{Ind}(\\gamma_0) = ' + wind(c.g0) + ',\\ \\operatorname{Ind}(\\gamma_1) = ' + wind(c.g1));
        L2.html(tc === null ? '<b>Omotopia valida:</b> nessun laccio intermedio passa per il buco, quindi γ₀ e γ₁ sono omotopi in ℝ² ∖ {0} e hanno lo stesso indice.'
          : '<b>Non è un’omotopia in ℝ² ∖ {0}:</b> per t ≈ ' + num(tc, 2) + ' il laccio passa per il buco (cerchio rosso). Non è un caso: gli indici sono diversi, quindi nessuna deformazione può evitarlo.');
      };
    }
  };

  /* Analisi reale §6: funzioni semplici che crescono verso f (convergenza monotona) */
  SC['monotona'] = {
    title: 'Convergenza monotona: funzioni semplici che crescono verso f',
    ratio: 0.72,
    setup: function (S) {
      var FN = {
        sin: { t: 'f(x) = 1{,}5 + \\sin(6x)', f: function (x) { return 1.5 + Math.sin(6 * x); }, I: 1.5 + (1 - Math.cos(6)) / 6, top: 2.8 },
        qua: { t: 'f(x) = 3x^2', f: function (x) { return 3 * x * x; }, I: 1, top: 3.3 },
        rad: { t: 'f(x) = 1/\\sqrt{x}\\ (\\text{illimitata})', f: function (x) { return 1 / Math.sqrt(Math.max(x, 1e-12)); }, I: 2, top: 7.6 }
      };
      var V = S.view([0, 1, 0, 2.8], { pad: 6 });
      var fs = S.select({ label: 'Funzione', value: S.param('preset', 'sin'), options: [['sin', '1,5 + sin 6x'], ['qua', '3x²'], ['rad', '1/√x']], change: function () { V.setBox([0, 1, 0, FN[fs.value].top]); } });
      V.setBox([0, 1, 0, FN[fs.value].top]);
      var ns = S.range({ label: '$n', min: 1, max: 7, step: 1, value: 1 });
      var acc = 0;
      S.step = function (dt) { acc += dt; if (acc > 1.3) { acc = 0; ns.set(ns.value >= 7 ? 1 : ns.value + 1); if (ns.value === 7) S.hold(1.5); } };
      function sn(f, n) { return function (x) { return Math.min(n, Math.floor(Math.pow(2, n) * f(x)) / Math.pow(2, n)); }; }
      function integ(g) { var s = 0, N = 4000; for (var i = 0; i < N; i++) s += g((i + 0.5) / N); return s / N; }
      var L1 = S.line(), L2 = S.line();
      S.draw = function (P) {
        var D = FN[fs.value], n = ns.value, s = sn(D.f, n), sp = sn(D.f, n - 1), N = Math.round(V.pw), i;
        V.axes({ step: 0.25 });
        if (n <= 4) for (i = 1; i < Math.pow(2, n) * Math.min(n, V.y1); i++) { var y = i / Math.pow(2, n); if (y < V.y1) V.line(0, y, 1, y, rgba(P.muted, 0.18), 1); }
        var pts = [[0, 0]];
        for (i = 0; i <= N; i++) { var x = i / N; pts.push([x, s(x)]); }
        pts.push([1, 0]);
        V.poly(pts, P.blue, 1.5, { close: true, fill: rgba(P.blue, 0.3) });
        if (n > 1) { var pr = []; for (i = 0; i <= N; i++) pr.push([i / N, sp(i / N)]); V.poly(pr, P.muted, 1.4, { dash: [5, 4] }); }
        V.fn(D.f, 0.0005, 1, P.orange, 2.5);
        if (fs.value === 'rad') V.line(0, n, 1, n, P.red, 1.2, [3, 3]);
        L1.tex(D.t + ',\\qquad s_n = \\min\\Big(n,\\ \\frac{\\lfloor 2^n f\\rfloor}{2^n}\\Big),\\ n = ' + n);
        L2.tex('\\int_0^1 s_n = ' + tnum(integ(s), 4) + '\\ \\nearrow\\ \\int_0^1 f = ' + tnum(D.I, 4));
      };
    }
  };

  /* Matlab §12: formule di quadratura */
  SC['quadratura'] = {
    title: 'Integrazione numerica: punto medio, trapezi e Simpson',
    ratio: 0.72,
    setup: function (S) {
      var FN = {
        sin: { t: '\\int_0^{\\pi} \\sin x\\,\\dd x = 2', f: Math.sin, a: 0, b: PI, I: 2, box: [-0.15, 3.3, -0.15, 1.2] },
        exp: { t: '\\int_0^1 e^x\\,\\dd x = e - 1', f: Math.exp, a: 0, b: 1, I: Math.E - 1, box: [-0.06, 1.06, -0.15, 2.9] },
        run: { t: '\\int_{-1}^1 \\frac{\\dd x}{1+25x^2} = \\tfrac25\\arctan 5', f: function (x) { return 1 / (1 + 25 * x * x); }, a: -1, b: 1, I: 0.4 * Math.atan(5), box: [-1.1, 1.1, -0.12, 1.15] }
      };
      var V = S.view([-0.15, 3.3, -0.15, 1.2], { pad: 6 });
      var fs = S.select({ label: 'Integrale', value: S.param('preset', 'sin'), options: [['sin', 'sin x su [0, π]'], ['exp', 'eˣ su [0, 1]'], ['run', 'Runge su [−1, 1]']], change: function () { V.setBox(FN[fs.value].box); } });
      V.setBox(FN[fs.value].box);
      var ms = S.select({ label: 'Metodo', options: [['mid', 'punto medio'], ['trap', 'trapezi'], ['simp', 'Simpson']] });
      var ns = S.range({ label: 'sottointervalli $n', min: 1, max: 16, step: 1, value: 2 });
      var acc = 0;
      S.step = function (dt) { acc += dt; if (acc > 1) { acc = 0; ns.set(ns.value >= 16 ? 1 : ns.value + 1); if (ns.value === 16) S.hold(1.5); } };
      function Q(m, f, a, b, n) {
        var h = (b - a) / n, s = 0, i;
        if (m === 'mid') { for (i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; }
        if (m === 'trap') { s = (f(a) + f(b)) / 2; for (i = 1; i < n; i++) s += f(a + i * h); return s * h; }
        if (n % 2) n++;
        return simpson(f, a, b, n);
      }
      var L1 = S.line(), L2 = S.line(), L3 = S.line();
      S.draw = function (P) {
        var D = FN[fs.value], f = D.f, m = ms.value, n = ns.value, i, j;
        if (m === 'simp' && n % 2) n++;
        var h = (D.b - D.a) / n, fill = rgba(P.blue, 0.25);
        V.axes({});
        for (i = 0; i < n; i++) {
          var x0 = D.a + i * h, x1 = x0 + h;
          if (m === 'mid') { var y = f(x0 + h / 2); V.rect(x0, 0, h, y, fill, P.blue, 1.2); V.dot(x0 + h / 2, y, 3.5, P.blue); }
          else if (m === 'trap') { V.poly([[x0, 0], [x0, f(x0)], [x1, f(x1)], [x1, 0]], P.blue, 1.2, { close: true, fill: fill }); V.dot(x0, f(x0), 3.5, P.blue); }
        }
        if (m === 'simp') for (i = 0; i < n; i += 2) {
          var a = D.a + i * h, c = a + h, b = c + h, fa = f(a), fc = f(c), fb = f(b), par = [[a, 0]];
          for (j = 0; j <= 30; j++) { var x = a + 2 * h * j / 30, la = (x - c) * (x - b) / (2 * h * h), lc = -(x - a) * (x - b) / (h * h), lb = (x - a) * (x - c) / (2 * h * h); par.push([x, fa * la + fc * lc + fb * lb]); }
          par.push([b, 0]);
          V.poly(par, P.blue, 1.2, { close: true, fill: fill });
          V.dot(a, fa, 3.5, P.blue); V.dot(c, fc, 3.5, P.blue); V.dot(b, fb, 3.5, P.blue);
        }
        V.fn(f, D.a, D.b, P.orange, 2.5);
        var q = Q(m, f, D.a, D.b, n), err = Math.abs(q - D.I), err2 = Math.abs(Q(m, f, D.a, D.b, 2 * n) - D.I);
        var name = { mid: 'Q^{\\text{pm}}_n', trap: 'Q^{\\text{tr}}_n', simp: 'Q^{\\text{S}}_n' }[m];
        L1.tex(D.t + ' \\approx ' + tnum(D.I, 6) + ',\\qquad n = ' + n + (m === 'simp' && ns.value % 2 ? '\\ (\\text{Simpson vuole } n \\text{ pari})' : ''));
        L2.tex(name + ' = ' + tnum(q, 6) + ',\\qquad \\text{errore} = ' + (err < 1e-9 ? '< 10^{-9}' : err.toExponential(2).replace('.', '{,}').replace(/e([+-])(\d+)/, function (m0, sg, d) { return '\\cdot 10^{' + (sg === '-' ? '-' : '') + d + '}'; })));
        L3.tex('\\frac{\\text{errore}(n)}{\\text{errore}(2n)} = ' + (err2 > 1e-13 ? tnum(err / err2, 1) : '\\text{---}') + '\\quad(\\text{atteso: } ' + (m === 'simp' ? '2^4 = 16' : '2^2 = 4') + ')');
      };
    }
  };




  /* Spiegazioni mostrate nel visore (📖 Cosa succede / 👆 Prova a) */
  var EX = {
 "limite-direzioni": {
  "cosa": [
   "Lo sfondo colora il valore di $f$: arancione dove $f>0$, blu dove $f<0$, bianco vicino a $0$.",
   "Il punto viola corre verso l'origine lungo il cammino tratteggiato (una retta di angolo $\\theta$ o la parabola $y=kx^2$).",
   "Sotto leggi $f(\\gamma(s))$ mentre $s\\to 0^+$ e il limite lungo quel cammino.",
   "Se due cammini danno limiti diversi, il limite in $(0,0)$ **non esiste**. Se esiste, deve coincidere con il limite lungo ogni cammino."
  ],
  "prova": [
   "Con $\\frac{xy}{x^2+y^2}$ cambia $\\theta$: il limite è $\\frac12\\sin 2\\theta$, diverso per ogni direzione.",
   "Con $\\frac{x^2y}{x^4+y^2}$ tutte le rette danno $0$; scegli la parabola con $k=1$ e ottieni $\\frac12$.",
   "Con $\\frac{x^2y}{x^2+y^2}$ ogni cammino dà $0$: qui il limite esiste perché $\\abs f\\le\\abs y$."
  ]
 },
 "gradiente": {
  "cosa": [
   "Le ellissi (o iperboli) viola sono le curve di livello $f=c$; quella più scura passa per $P$.",
   "La freccia blu è $\\nabla f(P)$: è sempre **perpendicolare** alla curva di livello e punta dove $f$ cresce di più.",
   "La freccia arancione è un versore $v$ che ruota. Il segmento verde è la proiezione di $\\nabla f$ su $v$: la sua lunghezza con segno è $D_vf(P)=\\langle\\nabla f(P),v\\rangle$.",
   "Quando $v$ è tangente alla curva di livello il segmento verde sparisce: $D_vf=0$."
  ],
  "prova": [
   "Trascina P vicino all'origine: il gradiente si accorcia, nel punto critico si annulla.",
   "Scegli la sella: in $(0,0)$ il gradiente è nullo ma non c'è né massimo né minimo.",
   "Metti in pausa e sposta il cursore della direzione per trovare a mano il massimo di D<sub>v</sub>f."
  ]
 },
 "lagrange": {
  "cosa": [
   "Il cerchio nero è il vincolo $g(x,y)=x^2+y^2-1=0$; le linee viola sono le curve di livello di $f$.",
   "Il punto percorre il vincolo. In ogni posizione vedi $\\nabla f$ (blu) e $\\nabla g$ (verde, perpendicolare al cerchio).",
   "Nel grafico in basso c'è $f$ ristretta al vincolo, $\\varphi\\mapsto f(\\cos\\varphi,\\sin\\varphi)$.",
   "L'animazione si ferma dove $\\nabla f\\parallel\\nabla g$: lì la curva di livello è **tangente** al vincolo e il grafico in basso ha un massimo o un minimo. È la condizione $\\nabla f=\\lambda\\nabla g$."
  ],
  "prova": [
   "Trascina il punto lungo il cerchio e guarda quando la curva di livello scura diventa tangente.",
   "Con $f=y-x^2$ ci sono quattro punti critici: due massimi e due minimi vincolati."
  ]
 },
 "lavoro": {
  "cosa": [
   "Le frecce viola sono il campo $F$; la curva tratteggiata è il cammino $\\gamma$.",
   "Il punto blu percorre la curva: la freccia arancione è $F$ in quel punto, quella verde la tangente.",
   "Il lavoro $\\int_\\gamma F\\cdot\\dd\\gamma$ cresce dove $F$ e la tangente formano un angolo acuto e cala dove è ottuso.",
   "Un campo è conservativo se il lavoro dipende solo da partenza e arrivo, cioè se ogni curva chiusa dà $0$."
  ],
  "prova": [
   "Con il campo conservativo confronta quarto di cerchio e spezzata da A a B: stesso lavoro.",
   "Con il campo $(-y,x)$ i due cammini danno $\\frac{\\pi}2$ e $2$: non è conservativo.",
   "Con il vortice scegli la circonferenza: il lavoro vale $2\\pi$ anche se la forma è chiusa."
  ]
 },
 "polari": {
  "cosa": [
   "A $0\\%$ vedi il rettangolo $[0,R]\\times[0,2\\pi]$ del piano $(\\rho,\\theta)$ diviso in celle uguali.",
   "Andando verso $100\\%$ ogni punto si sposta in $(\\rho\\cos\\theta,\\rho\\sin\\theta)$: il rettangolo si avvolge nel disco.",
   "La cella arancione ha area $\\Delta\\rho\\,\\Delta\\theta$ prima e $\\rho_m\\,\\Delta\\rho\\,\\Delta\\theta$ dopo: più è lontana dall'origine, più si allarga.",
   "Il lato $\\rho=0$ (rosso) collassa in un punto. Per questo $\\dd x\\,\\dd y=\\rho\\,\\dd\\rho\\,\\dd\\theta$."
  ],
  "prova": [
   "Cambia l'anello e confronta le due aree nella riga sotto.",
   "Metti in pausa a metà deformazione per seguire una singola cella."
  ]
 },
 "ritratto-fase": {
  "cosa": [
   "Ogni scia blu è una soluzione $X(t)$ che scorre seguendo il campo (le freccine grigie).",
   "Il cerchietto è l'equilibrio. Per i sistemi lineari le rette tratteggiate sono gli autospazi: verdi se attraggono ($\\lambda<0$), rosse se respingono ($\\lambda>0$).",
   "La classificazione dipende da $\\operatorname{tr}A$ e $\\det A$: sella se $\\det A<0$, nodo o fuoco se $\\det A>0$, centro se in più $\\operatorname{tr}A=0$ con autovalori complessi."
  ],
  "prova": [
   "Tocca il piano: compare in arancione l'orbita che passa per quel punto.",
   "Con «scegli A» muovi i coefficienti e guarda il passaggio da nodo a fuoco quando $(\\operatorname{tr}A)^2-4\\det A$ diventa negativo.",
   "Pendolo, Lotka–Volterra e Van der Pol sono esempi non lineari: orbite chiuse, rotazioni e un ciclo limite."
  ]
 },
 "picard": {
  "cosa": [
   "Si parte dalla costante $y_0(t)\\equiv1$ e si applica più volte $y_{k+1}(t)=y_0+\\int_0^t f(s,y_k(s))\\dd s$.",
   "La curva blu è l'iterata attuale, quelle chiare le precedenti, la tratteggiata arancione la soluzione vera.",
   "Vicino a $t_0=0$ le iterate si incollano subito alla soluzione: la riga sotto mostra l'errore su $\\abs t\\le\\frac12$."
  ],
  "prova": [
   "Con $y'=y$ le iterate sono i polinomi di Taylor di $e^t$.",
   "Con $y'=y^2$ la soluzione esplode in $t=1$: lontano da $0$ le iterate non convergono, ed è per questo che il teorema è locale."
  ]
 },
 "tlc": {
  "cosa": [
   "Ogni campione è la somma di $n$ variabili indipendenti con la legge scelta, standardizzata: $Z_n=\\frac{S_n-n\\mu}{\\sigma\\sqrt n}$.",
   "Le barre blu sono l'istogramma dei campioni, la curva arancione la densità normale standard.",
   "Con $n=1$ vedi la legge di partenza; aumentando $n$ l'istogramma prende la forma a campana qualunque fosse la legge iniziale."
  ],
  "prova": [
   "Parti dall'esponenziale con n = 1 (molto asimmetrica) e prova n = 5, 30, 100.",
   "Con la Bernoulli guarda le barre: restano discrete ma l'inviluppo diventa gaussiano.",
   "Osserva la distanza $\\sup\\abs{F_{Z_n}-\\Phi}$: scende al crescere di $n$."
  ]
 },
 "lgn": {
  "cosa": [
   "Otto esperimenti indipendenti: per ognuno la curva è la media $\\bar X_n$ dei primi $n$ lanci.",
   "L'asse orizzontale è in scala logaritmica, così vedi da $n=1$ a $n=10\\,000$.",
   "La fascia verde è $\\mu\\pm\\varepsilon$: col tempo tutte le traiettorie ci entrano e ci restano."
  ],
  "prova": [
   "Stringi $\\varepsilon$: servono più lanci, ma alla fine entrano lo stesso.",
   "Scegli Cauchy: $\\mathbb E\\abs X=\\infty$ e le medie continuano a saltare, la legge non vale."
  ]
 },
 "autovettori": {
  "cosa": [
   "La freccia blu $v$ gira sul cerchio unitario, quella arancione è la sua immagine $Av$.",
   "Quando $Av$ è parallelo a $v$ la scena si ferma e le frecce diventano verdi: $v$ è un **autovettore** e $Av=\\lambda v$.",
   "Il tratteggio arancione è l'immagine del cerchio (un'ellisse), quello verde gli autospazi."
  ],
  "prova": [
   "Simmetrica: gli autospazi sono perpendicolari e sono gli assi dell'ellisse (teorema spettrale).",
   "Rotazione di 90°: v e Av non sono mai paralleli, niente autovettori reali.",
   "Taglio: una sola direzione invariante, la matrice non è diagonalizzabile.",
   "Attiva la griglia trasformata per vedere come A deforma tutto il piano."
  ]
 },
 "oscillatore": {
  "cosa": [
   "In alto la massa sulla molla, in basso il grafico di $x(t)$ che si disegna mentre si muove.",
   "Lo smorzamento $\\gamma$ confrontato con $\\omega_0=2$ decide il regime.",
   "Sottosmorzato ($\\gamma<\\omega_0$): oscillazioni dentro l'inviluppo tratteggiato $\\pm e^{-\\gamma t}$."
  ],
  "prova": [
   "Porta $\\gamma$ a $0$: oscillazione armonica che non si smorza.",
   "Metti $\\gamma=2$ (critico) e poi $\\gamma=4$: confronta quale torna prima a $0$."
  ]
 },
 "campo-cariche": {
  "cosa": [
   "Le linee blu sono le linee di campo: escono dalle cariche positive (rosse) ed entrano nelle negative (blu).",
   "I puntini arancioni scorrono lungo le linee e mostrano il verso del campo.",
   "Le linee tratteggiate sono le equipotenziali $V=\\text{cost}$: tagliano sempre le linee di campo ad angolo retto."
  ],
  "prova": [
   "Trascina le cariche e guarda le linee ridisegnarsi.",
   "Con due cariche uguali c'è un punto in mezzo dove il campo si annulla.",
   "Con +2q e −q metà delle linee va all'infinito."
  ]
 },
 "dalembert": {
  "cosa": [
   "Il profilo grigio è la posizione iniziale della corda, ferma all'istante 0.",
   "Si divide in due metà uguali: la blu va a destra ($\\varphi(x-ct)/2$), l'arancione a sinistra ($\\varphi(x+ct)/2$). La corda (nero) è la loro somma.",
   "Con gli estremi fissi le onde rimbalzano capovolte: è l'effetto dell'estensione dispari del dato."
  ],
  "prova": [
   "Passa a «estremi fissi» e segui un'onda fino al rimbalzo.",
   "Cambia la velocità per seguire meglio la sovrapposizione."
  ]
 },
 "lebesgue": {
  "cosa": [
   "Riemann divide l'asse x in intervalli e su ognuno prende il valore minimo: rettangoli verticali.",
   "Lebesgue divide l'asse y in strati di altezza $\\Delta y$ e per ogni strato misura l'insieme $\\{f\\ge y\\}$: strati orizzontali.",
   "Lo strato arancione e il segmento sotto l'asse mostrano un esempio di insieme di livello e della sua misura."
  ],
  "prova": [
   "Aumenta le suddivisioni e confronta i due valori con l'integrale 0,55.",
   "Guarda come cambia lo strato arancione: a volte è fatto di più intervalli separati."
  ]
 },
 "newton": {
  "cosa": [
   "Da $x_k$ si sale sulla curva, si traccia la tangente e la si segue fino all'asse: lì c'è $x_{k+1}=x_k-\\frac{f(x_k)}{f'(x_k)}$.",
   "Ogni passo resta disegnato più chiaro, così vedi le iterate avvicinarsi alla radice.",
   "Nella tabella la differenza tra iterate successive: vicino alla radice le cifre esatte circa raddoppiano a ogni passo."
  ],
  "prova": [
   "Trascina il punto iniziale x₀ sull'asse.",
   "Con $\\arctan x$ prova $x_0=1{,}2$ (converge) e $x_0=1{,}5$ (diverge)."
  ]
 },
 "esaustione": {
  "cosa": [
   "Il cerchio ha raggio 1; in blu il poligono inscritto, in arancione quello circoscritto.",
   "I semiperimetri valgono $n\\sin\\frac\\pi n$ e $n\\tan\\frac\\pi n$ e stringono $\\pi$ da sotto e da sopra.",
   "Archimede partì dall'esagono e raddoppiò i lati fino a 96."
  ],
  "prova": [
   "Ferma l'animazione e scegli tu il numero di lati.",
   "Guarda quante cifre di π sono corrette a ogni raddoppio."
  ]
 },
 "laterali": {
  "cosa": [
   "I punti sono gli elementi di $\\Z_n$ disposti come un orologio.",
   "Prima il poligono blu somma $a$ ripetutamente partendo da $0$ fino a tornare a $0$: i vertici formano $H=\\langle a\\rangle$.",
   "Poi si colorano i laterali $H, 1+H, 2+H,\\dots$: sono copie ruotate di $H$, tutte della stessa grandezza e disgiunte. Da qui $\\abs G=\\abs H\\cdot[G:H]$."
  ],
  "prova": [
   "Con $n=12$ prova $a=8$, $a=5$ (genera tutto) e $a=6$.",
   "Scegli $n$ primo: ogni $a\\ne0$ genera tutto il gruppo."
  ]
 },
 "rivestimento": {
  "cosa": [
   "In basso la circonferenza $S^1$, in alto l'elica che rappresenta $\\R$; la proiezione $p$ schiaccia l'elica sul cerchio.",
   "Il laccio arancione sul cerchio si solleva in un cammino blu sull'elica che parte da 0.",
   "Il punto d'arrivo è un intero: è il numero di giri, cioè il grado. È l'isomorfismo $\\pi_1(S^1)\\cong\\Z$."
  ],
  "prova": [
   "Confronta «due giri» (arriva a 2) e «avanti e indietro» (torna a 0).",
   "Con il giro orario il sollevamento scende a −1."
  ]
 },
 "fourier": {
  "cosa": [
   "La linea tratteggiata è la funzione, quella blu la somma parziale con le prime N armoniche.",
   "Aumentando $N$ la somma si avvicina alla funzione; l'errore $\\norm{f-S_Nf}_{L^2}^2$ tende a $0$ (Parseval).",
   "Vicino ai salti dell'onda quadra resta un picco del 9% circa: è il fenomeno di Gibbs, la convergenza non è uniforme."
  ],
  "prova": [
   "Confronta l'onda quadra con quella triangolare: la triangolare è continua e converge molto più in fretta.",
   "Ferma l'animazione e porta N a 60: il picco di Gibbs si stringe ma non si abbassa."
  ]
 },
 "convergenza": {
  "cosa": [
   "La curva blu è il termine attuale f<sub>n</sub>, quelle chiare i precedenti.",
   "Il punto arancione segue il valore $f_n(x_0)$; la riga sotto elenca gli ultimi valori.",
   "Ogni successione è un controesempio: converge in un senso ma non in un altro."
  ],
  "prova": [
   "Macchina da scrivere: l'integrale va a 0 ma il valore in x₀ torna a 1 a ogni passata.",
   "Fuga in altezza: va a 0 in ogni punto ma l'integrale resta 1.",
   "xⁿ: convergenza puntuale ma non uniforme."
  ]
 },
 "convoluzione": {
  "cosa": [
   "In alto: $f(\\tau)$ in arancione e $g(x-\\tau)$ in blu, cioè $g$ ribaltata e spostata di $x$.",
   "L'area viola è $\\int f(\\tau)\\,g(x-\\tau)\\dd\\tau=(f*g)(x)$.",
   "In basso il grafico di $f*g$ si disegna mentre $x$ avanza."
  ],
  "prova": [
   "Trascina il punto in basso per scegliere x.",
   "Con il mollificatore il gradino diventa una curva liscia: la convoluzione regolarizza."
  ]
 },
 "indice": {
  "cosa": [
   "Il segmento arancione unisce $z_0$ al punto che percorre la curva; l'arco vicino a $z_0$ conta l'angolo accumulato.",
   "Alla fine del giro l'angolo è un multiplo di $2\\pi$: il multiplo è l'indice $\\operatorname{Ind}_\\gamma(z_0)$.",
   "Il colore di fondo indica l'indice di ogni regione."
  ],
  "prova": [
   "Trascina z₀ dentro il cappio interno della lumaca: indice 2.",
   "Portalo fuori dalla curva: indice 0.",
   "Con l'otto le due metà hanno indice +1 e −1."
  ]
 },
 "hessiana": {
  "cosa": [
   "Le linee sono le curve di livello di $q(x,y)=ax^2+2bxy+cy^2$; lo sfondo colora il segno di $q$.",
   "Il segno di $\\det H=ac-b^2$ decide: ellissi se positivo (minimo o massimo), iperboli se negativo (sella).",
   "Le rette colorate sono gli autovettori di H, cioè gli assi principali."
  ],
  "prova": [
   "Premi ▶︎: b varia e vedi le ellissi aprirsi in iperboli quando det H passa per 0.",
   "Metti a e c negativi: il minimo diventa un massimo."
  ]
 },
 "coniche": {
  "cosa": [
   "Il punto rosso è il fuoco $F$, la linea tratteggiata la direttrice.",
   "Il punto $P$ percorre la conica: il segmento arancione è $\\abs{PF}$, quello verde la distanza dalla direttrice.",
   "Il loro rapporto è sempre l'eccentricità $e$."
  ],
  "prova": [
   "Muovi e: 0 circonferenza, sotto 1 ellisse, 1 parabola, sopra 1 iperbole."
  ]
 },
 "galton": {
  "cosa": [
   "Ogni pallina urta un chiodo per riga e va a destra o a sinistra con probabilità 1/2.",
   "La casella finale conta i passi a destra: ha legge $\\mathrm{Bin}(n,\\frac12)$.",
   "Con tante palline l'istogramma si avvicina alla curva normale viola."
  ],
  "prova": [
   "Cambia il numero di righe e riparti.",
   "All'inizio l'istogramma è irregolare: aspetta che arrivino centinaia di palline."
  ]
 },
 "montecarlo": {
  "cosa": [
   "Si lanciano punti a caso nel quadrato unitario: arancioni se cadono nel quarto di cerchio, blu altrimenti.",
   "La frazione di punti arancioni tende a $\\frac\\pi4$, quindi $4\\cdot$frazione stima $\\pi$.",
   "A destra la stima al crescere di $n$: oscilla e si stabilizza attorno a $\\pi$ (legge dei grandi numeri)."
  ],
  "prova": [
   "Ricomincia più volte: ogni volta il percorso della stima è diverso, ma l'errore si riduce come 1/√n."
  ]
 },
 "proiettile": {
  "cosa": [
   "Il moto orizzontale e quello verticale sono indipendenti.",
   "La freccia verde $v_x$ resta costante, quella arancione $v_y$ diminuisce di $g$ ogni secondo e cambia segno nel punto più alto.",
   "La traiettoria è una parabola; il tratteggio grigio è il lancio a 45°."
  ],
  "prova": [
   "Prova 30° e 60°: stessa gittata.",
   "Porta l'angolo a 45° per la gittata massima."
  ]
 },
 "interferenza": {
  "cosa": [
   "Due sorgenti in fase emettono onde circolari: arancione le creste, blu i ventri.",
   "Dove si incontrano creste con creste l'onda si rinforza, dove creste incontrano ventri si annulla.",
   "A destra l'intensità sullo schermo, $\\propto\\cos^2(\\pi\\Delta r/\\lambda)$."
  ],
  "prova": [
   "Aumenta la distanza d: le frange si infittiscono.",
   "Aumenta λ: si allargano."
  ]
 },
 "eulero": {
  "cosa": [
   "La tratteggiata è la soluzione esatta, la spezzata blu il metodo di Eulero: da ogni punto si va avanti di $h$ lungo la tangente.",
   "L'errore si accumula passo dopo passo.",
   "La riga sotto confronta l'errore finale con passo h e h/2."
  ],
  "prova": [
   "Riduci h: la spezzata si avvicina.",
   "Attiva Heun: con lo stesso passo è molto più preciso (ordine 2)."
  ]
 },
 "calore": {
  "cosa": [
   "La curva rossa è la temperatura $u(x,t)$ su una sbarra con gli estremi a $0$; la tratteggiata il dato iniziale.",
   "La soluzione è una somma di modi $b_n e^{-n^2t}\\sin nx$; le barre in basso mostrano quanto pesa ciascun modo.",
   "I modi alti si spengono quasi subito: gli spigoli si arrotondano e alla fine resta solo sin x."
  ],
  "prova": [
   "Scegli i due picchi: si fondono in un'unica gobba.",
   "Guarda le barre: la prima resta per ultima."
  ]
 },
 "bisezione": {
  "cosa": [
   "La fascia verde è l'intervallo $[a_k,b_k]$ in cui $f$ cambia segno, quindi contiene una radice (teorema degli zeri).",
   "A ogni passo si guarda il segno nel punto medio e si tiene la metà giusta.",
   "Le barre verdi in basso mostrano gli intervalli: la lunghezza si dimezza, $\\frac{b-a}{2^k}$."
  ],
  "prova": [
   "Conta quanti passi servono per tre cifre decimali esatte (circa 10)."
  ]
 },
 "implicita": {
  "cosa": [
   "La curva blu è l'insieme di livello $F(x,y)=0$; le linee grigie sono gli altri livelli di $F$.",
   "La freccia viola è la direzione di $\\nabla F(P)$, perpendicolare alla curva; il tratteggio è la retta tangente.",
   "Se $\\partial_y F(P)\\neq 0$ il teorema di Dini garantisce un rettangolo (verde) in cui la curva è il grafico di una funzione $y=g(x)$: è il tratto arancione.",
   "La pendenza del grafico si ottiene senza esplicitare $g$: $g'(x_0)=-\\frac{\\partial_x F}{\\partial_y F}$.",
   "Il rettangolo si stringe quando la tangente si avvicina alla verticale e sparisce quando $\\partial_y F=0$."
  ],
  "prova": [
   "Trascina P in cima alla circonferenza e poi sul lato destro: guarda il rettangolo che si chiude.",
   "Nel folium porta P nell'origine: il gradiente è nullo e la curva si incrocia.",
   "Sulla cubica $y^2=x^3-x$ cerca i tre punti con tangente verticale (sull'asse $x$)."
  ]
 },
 "fubini": {
  "cosa": [
   "La regione azzurra è il dominio $D$. Il segmento arancione è una fetta: tutti i punti di $D$ con la stessa $x$ (o la stessa $y$).",
   "Su ogni fetta si calcola un integrale semplice: $A(x)=\\int_{\\varphi_1(x)}^{\\varphi_2(x)} f(x,y)\\,\\dd y$. Il grafico in basso mostra $A$.",
   "L'area viola sotto il grafico cresce mentre la fetta scorre: alla fine vale $\\int_a^b A(x)\\,\\dd x=\\iint_D f$.",
   "Il teorema di Fubini dice che affettando nell'altro verso si ottiene lo stesso numero: lo vedi nella riga \"altro ordine\"."
  ],
  "prova": [
   "Passa alle fette orizzontali: il grafico in basso cambia, il totale no.",
   "Con il triangolo e $f=1$ la funzione fetta è una retta: l'area è $\\frac12$.",
   "Scegli $f=x+y$: ora le fette pesano di più dove $x$ e $y$ sono grandi."
  ]
 },
 "gauss-green": {
  "cosa": [
   "Il rettangolo nero è la regione $R$, percorsa in senso antiorario. Il punto verde lo percorre e accumula la circolazione $\\int F\\cdot\\dd r$.",
   "Lo sfondo colora $\\operatorname{rot}F=\\partial_x F_2-\\partial_y F_1$: arancione se positivo (vortice antiorario), blu se negativo.",
   "Ogni cella ha una freccia circolare: è la piccola circolazione sul suo bordo, che vale circa il rotore per l'area della cella.",
   "Sommando le celle, i lati interni (tratteggiati) vengono percorsi due volte in versi opposti e si cancellano: resta solo il bordo esterno.",
   "Per questo $\\oint_{\\partial R}F\\cdot\\dd r=\\iint_R\\operatorname{rot}F$: è la formula di Gauss–Green."
  ],
  "prova": [
   "Aumenta le celle: le frecce si moltiplicano, ma il totale non cambia.",
   "Scegli il taglio $(y^2,0)$: i vortici cambiano verso a metà altezza.",
   "Con il campo gradiente il rotore è zero e la circolazione sul bordo è nulla: è un campo conservativo."
  ]
 },
 "gram-schmidt": {
  "cosa": [
   "Si parte da due vettori indipendenti qualunque $v_1$ (blu) e $v_2$ (arancione).",
   "Passo 1: $v_1$ si accorcia fino al cerchio unitario e diventa $e_1=\\frac{v_1}{\\norm{v_1}}$ (verde).",
   "Passo 2: si proietta $v_2$ su $e_1$ (freccia viola, $\\langle v_2,e_1\\rangle e_1$) e si toglie la proiezione: resta $w_2$ (verde acqua), perpendicolare a $e_1$.",
   "Passo 3: si normalizza $w_2$ e si ottiene $e_2$. Il quadratino indica l'angolo retto: $\\{e_1,e_2\\}$ è una base ortonormale."
  ],
  "prova": [
   "Avvicina $v_2$ alla retta di $v_1$: $w_2$ si accorcia e quando sono paralleli il procedimento si blocca.",
   "Scambia i ruoli spostando $v_1$: la base finale cambia, ma $e_1$ ha sempre la direzione di $v_1$."
  ]
 },
 "induzione": {
  "cosa": [
   "Due rotaie (nere) chiuse da una resistenza a sinistra e una barretta dorata che scorre avanti e indietro. Il campo $B$ è uniforme: i puntini indicano che esce dallo schermo, le croci che entra.",
   "L'area azzurra è la superficie del circuito: il flusso è $\\Phi=B\\,L\\,x$ e cambia perché $x$ cambia.",
   "Per la legge di Faraday nasce una forza elettromotrice $\\mathcal E=-\\frac{\\dd\\Phi}{\\dd t}=-B\\,L\\,v$ e circola la corrente (frecce arancioni).",
   "Legge di Lenz: la corrente gira in modo da opporsi alla variazione del flusso, e la forza magnetica sulla barretta (freccia rossa) è sempre contraria alla velocità (freccia verde).",
   "In basso: il flusso (blu) e la f.e.m. (arancione) negli ultimi secondi. La f.e.m. è massima quando il flusso cambia più in fretta, cioè a metà corsa."
  ],
  "prova": [
   "Porta B a zero: niente flusso, niente corrente.",
   "Cambia il segno di B: la corrente si inverte, ma la forza rossa frena ancora.",
   "Aumenta la velocità: la f.e.m. cresce in proporzione."
  ]
 },
 "lorentz": {
  "cosa": [
   "Il campo $\\vec B$ esce dallo schermo (puntini). La carica si muove con velocità $\\vec v$ (freccia verde) e sente la forza $q\\,\\vec v\\times\\vec B$ (freccia arancione).",
   "La forza è sempre perpendicolare alla velocità: non cambia la rapidità, solo la direzione. Il moto è una circonferenza di raggio $r=\\frac{mv}{\\abs q B}$.",
   "Una carica negativa gira nel verso opposto. Il periodo $T=\\frac{2\\pi m}{\\abs q B}$ non dipende dalla velocità.",
   "Se aggiungi un campo elettrico $\\vec E$ (frecce verde acqua) la traiettoria diventa una cicloide che deriva con velocità $\\frac{E}{B}$ nella direzione $\\vec E\\times\\vec B$, per cariche di entrambi i segni."
  ],
  "prova": [
   "Raddoppia B: il raggio si dimezza.",
   "Accendi E e confronta la deriva della carica positiva con quella negativa: vanno dalla stessa parte."
  ]
 },
 "keplero": {
  "cosa": [
   "Il pianeta percorre un'ellisse con il Sole (giallo) in un fuoco.",
   "L'orbita è divisa in 12 spicchi percorsi in tempi uguali. Gli spicchi hanno forme diverse ma **la stessa area**: è la seconda legge di Keplero.",
   "La legge delle aree equivale alla conservazione del momento angolare: $\\frac{\\dd A}{\\dd t}=\\frac{\\abs{\\vec L}}{2m}$.",
   "Vicino al Sole (perielio) gli spicchi sono corti e larghi e il pianeta corre; lontano (afelio) sono lunghi e stretti e il pianeta rallenta. La freccia verde è la velocità."
  ],
  "prova": [
   "Metti $e=0$: l'orbita è un cerchio e il moto è uniforme.",
   "Porta $e$ a $0{,}85$ e guarda quanto varia la velocità."
  ]
 },
 "urti": {
  "cosa": [
   "Due carrelli su una rotaia: quello blu ha massa $m_1=1$ e parte con $v_1=1{,}5$; quello arancione ha massa $m_2$ e velocità $v_2$.",
   "Il coefficiente di restituzione $e$ misura quanto rimbalzano: $v_2'-v_1'=e\\,(v_1-v_2)$. Con $e=1$ l'urto è elastico, con $e=0$ restano attaccati.",
   "Le barre a sinistra mostrano la quantità di moto: la barra viola del totale non cambia mai, perché sul sistema non agiscono forze esterne orizzontali.",
   "Le barre a destra mostrano l'energia cinetica: il totale resta sul tratteggio solo se l'urto è elastico; altrimenti una parte si perde in calore e deformazione.",
   "Il triangolo viola è il centro di massa: si muove a velocità costante, prima e dopo l'urto."
  ],
  "prova": [
   "Con masse uguali, $e=1$ e $v_2=0$ i carrelli si scambiano le velocità.",
   "Metti $e=0$: la perdita di energia è massima.",
   "Con $m_2/m_1=5$ il carrello leggero rimbalza indietro."
  ]
 },
 "normale2d": {
  "cosa": [
   "I puntini sono estrazioni del vettore normale $(X,Y)$ con $X\\sim N(0,1)$, $Y\\sim N(0,\\sigma_Y^2)$ e correlazione $\\rho$.",
   "Le ellissi viola sono curve di livello della densità: quella interna contiene in media il $39{,}3\\%$ dei punti, quella tratteggiata l'$86{,}5\\%$.",
   "I tratteggi verdi sono gli assi principali: le direzioni degli autovettori della matrice di covarianza $\\Sigma$, lunghi due deviazioni standard.",
   "La retta arancione è la retta di regressione $\\mathbb E[Y\\mid X=x]=\\rho\\frac{\\sigma_Y}{\\sigma_X}x$: per un vettore normale la media condizionata è proprio lineare."
  ],
  "prova": [
   "Porta $\\rho$ a $0$: le ellissi diventano allineate con gli assi e la retta orizzontale ($X$ e $Y$ indipendenti).",
   "Porta $\\rho$ vicino a $\\pm 1$: i punti si schiacciano su una retta."
  ]
 },
 "permutazioni": {
  "cosa": [
   "Otto posizioni sul cerchio. Ogni freccia va da $i$ a $\\sigma(i)$; le frecce dello stesso colore formano un ciclo, un pallino vuoto è un punto fisso.",
   "I gettoni numerati si spostano lungo le frecce: a ogni passo si applica $\\sigma$ una volta, e dopo $k$ passi vedi $\\sigma^k$.",
   "Ogni ciclo di lunghezza $\\ell$ torna a posto dopo $\\ell$ passi, quindi tutti i gettoni tornano a casa dopo $\\operatorname{mcm}$ delle lunghezze: è l'ordine di $\\sigma$.",
   "Il segno è $(-1)^{n-\\#\\text{cicli}}$: un ciclo di lunghezza $\\ell$ è prodotto di $\\ell-1$ trasposizioni."
  ],
  "prova": [
   "Scegli (1 2 3 4)(5 6 7): l'ordine è 12, non 7.",
   "Premi Casuale più volte e prevedi l'ordine prima di guardarlo."
  ]
 },
 "omotopia": {
  "cosa": [
   "Lo spazio è il piano senza l'origine, $\\R^2\\setminus\\{0\\}$: il buco è il cerchietto con la croce.",
   "Il laccio blu $\\gamma_0$ si deforma nel laccio arancione $\\gamma_1$ con l'omotopia lineare $H(s,t)=(1-t)\\gamma_0(s)+t\\gamma_1(s)$. Il laccio viola è quello al tempo $t$, le curve grigie alcuni passi intermedi.",
   "Un'omotopia è valida solo se nessun laccio intermedio tocca il buco.",
   "L'indice di avvolgimento attorno all'origine non cambia lungo un'omotopia valida: lacci con indici diversi non possono essere deformati l'uno nell'altro."
  ],
  "prova": [
   "Il primo caso si restringe a un punto: il laccio è contraibile.",
   "Nel terzo caso guarda il momento in cui il laccio diventa rosso: è lì che dovrebbe attraversare il buco."
  ]
 },
 "monotona": {
  "cosa": [
   "La curva arancione è $f\\ge 0$. L'area azzurra è la funzione semplice $s_n=\\min\\left(n,\\frac{\\lfloor 2^n f\\rfloor}{2^n}\\right)$: si arrotonda $f$ per difetto ai multipli di $2^{-n}$.",
   "Passando da $n$ a $n+1$ i gradini si dimezzano e $s_{n+1}\\ge s_n$ (il tratteggio è $s_{n-1}$): la successione è **crescente** e tende a $f$.",
   "Per il teorema della convergenza monotona $\\int s_n\\nearrow\\int f$: lo leggi nella riga sotto.",
   "Con $1/\\sqrt x$ il taglio a quota $n$ (linea rossa) serve perché $f$ è illimitata, ma l'integrale converge comunque a $2$."
  ],
  "prova": [
   "Ferma l'animazione e muovi n a mano: confronta l'integrale con quello di f.",
   "Scegli $1/\\sqrt x$ e guarda il taglio salire."
  ]
 },
 "quadratura": {
  "cosa": [
   "La curva arancione è la funzione da integrare; l'area azzurra è quella che la formula calcola davvero.",
   "Punto medio: rettangoli alti come $f$ al centro di ogni intervallo. Trapezi: si uniscono i valori agli estremi con segmenti.",
   "Simpson: su ogni coppia di intervalli si passa una parabola per tre punti. Serve $n$ pari.",
   "L'ultima riga confronta l'errore con $n$ e con $2n$: dimezzando il passo l'errore si divide per circa $4$ (punto medio e trapezi, errore $\\propto h^2$) o per $16$ (Simpson, errore $\\propto h^4$)."
  ],
  "prova": [
   "Con sin x e n = 2 confronta i tre metodi: Simpson è già vicinissimo a 2.",
   "Con la funzione di Runge servono più intervalli: il picco centrale è difficile da seguire."
  ]
 }
};
  Object.keys(EX).forEach(function (k) { if (SC[k]) SC[k].explain = EX[k]; });


  /* Legende */
  var LEG = {"limite-direzioni": [["blue", "grad", "valore di $f$: blu $<0$, arancione $>0$"], ["fg", "dash", "cammino $\\gamma$"], ["fg", "line", "tratto già percorso"], ["purple", "dot", "punto $\\gamma(s)$"], ["fg", "ring", "origine"]], "gradiente": [["purple", "line", "curve di livello (scura: quella per $P$)"], ["blue", "arrow", "$\\nabla f(P)$"], ["orange", "arrow", "direzione $v$"], ["green", "line", "$D_vf(P)$ = proiezione su $v$"], ["muted", "dash", "tangente alla curva di livello"]], "lagrange": [["fg", "line", "vincolo $g=0$"], ["purple", "line", "livelli di $f$ (scuro: per $P$)"], ["blue", "arrow", "direzione di $\\nabla f$"], ["green", "arrow", "direzione di $\\nabla g$"], ["gold", "dot", "punti critici vincolati"], ["purple", "line", "in basso: $f$ lungo il vincolo"]], "lavoro": [["purple", "arrow", "campo $F$"], ["muted", "dash", "curva $\\gamma$"], ["blue", "line", "tratto percorso"], ["orange", "arrow", "$F$ nel punto"], ["green", "arrow", "tangente $T$"]], "polari": [["blue", "line", "$\\rho=$ costante"], ["green", "line", "$\\theta=$ costante"], ["orange", "area", "cella esempio"], ["red", "line", "lato $\\rho=0$"]], "ritratto-fase": [["blue", "line", "soluzioni che scorrono"], ["muted", "arrow", "direzione del campo"], ["orange", "line", "orbita scelta (tocca)"], ["green", "dash", "autospazio con $\\lambda<0$"], ["red", "dash", "autospazio con $\\lambda>0$"], ["fg", "ring", "equilibrio"]], "picard": [["blue", "line", "iterata $y_k$"], ["blue", "dash", "iterate precedenti (sbiadite)"], ["red", "dash", "asintoto $t=1$ (solo per $y'=y^2$)"], ["orange", "dash", "soluzione esatta $y$"], ["fg", "dot", "dato iniziale $(0,1)$"]], "tlc": [["blue", "area", "istogramma di $Z_n$"], ["orange", "line", "densità $N(0,1)$"]], "lgn": [["blue", "line", "$\\bar X_n$ di un esperimento (8 colori)"], ["green", "dash", "media $\\mu$"], ["green", "area", "fascia $\\mu\\pm\\varepsilon$"]], "autovettori": [["blue", "arrow", "$v$ (trascinabile)"], ["orange", "arrow", "$Av$"], ["green", "arrow", "$Av=\\lambda v$: autovettore"], ["green", "dash", "autospazi"], ["orange", "dash", "immagine del cerchio"], ["teal", "line", "griglia trasformata"]], "oscillatore": [["blue", "line", "posizione $x(t)$"], ["purple", "dash", "inviluppo $\\pm e^{-\\gamma t}$"], ["blue", "area", "massa"]], "campo-cariche": [["red", "dot", "carica positiva"], ["blue", "dot", "carica negativa"], ["blue", "line", "linee di campo"], ["purple", "dash", "equipotenziali"], ["orange", "dot", "verso del campo"]], "dalembert": [["fg", "line", "corda $u(x,t)$"], ["blue", "dash", "$\\tfrac12\\varphi(x-ct)$ verso destra"], ["orange", "dash", "$\\tfrac12\\varphi(x+ct)$ verso sinistra"], ["muted", "dash", "profilo iniziale"]], "lebesgue": [["orange", "line", "$f$"], ["blue", "area", "rettangoli di Riemann"], ["teal", "area", "strati di Lebesgue"], ["orange", "area", "strato esempio e sua misura"]], "newton": [["blue", "line", "$f$"], ["orange", "line", "tangente in $x_k$"], ["muted", "dash", "da $x_k$ a $f(x_k)$"], ["blue", "dot", "$x_0$ (trascinabile)"]], "esaustione": [["fg", "line", "cerchio di raggio 1"], ["blue", "area", "poligono inscritto"], ["orange", "line", "poligono circoscritto"]], "laterali": [["blue", "line", "somme $0, a, 2a, \\dots$"], ["blue", "dot", "$H$"], ["orange", "dot", "$1+H$"], ["green", "dot", "$2+H$"], ["muted", "dot", "non ancora colorato"]], "rivestimento": [["orange", "line", "laccio $\\gamma$ su $S^1$"], ["blue", "line", "sollevamento $\\tilde\\gamma$"], ["muted", "line", "elica $\\R$"], ["fg", "dot", "fibra $p^{-1}(1)=\\Z$"]], "fourier": [["orange", "dash", "funzione $f$"], ["blue", "line", "somma parziale $S_Nf$"]], "convergenza": [["blue", "line", "$f_n$"], ["blue", "dash", "termini precedenti (sbiaditi)"], ["orange", "dot", "valore $f_n(x_0)$"]], "convoluzione": [["orange", "line", "$f(\\tau)$"], ["blue", "line", "$g(x-\\tau)$"], ["purple", "area", "prodotto: area $=(f*g)(x)$"], ["purple", "line", "grafico di $f*g$"]], "indice": [["fg", "line", "curva $\\gamma$"], ["purple", "line", "tratto percorso"], ["orange", "line", "da $z_0$ a $\\gamma(t)$, angolo"], ["orange", "area", "regione con indice 1 (più scuro: 2)"], ["blue", "area", "regione con indice $-1$"]], "hessiana": [["blue", "grad", "segno di $q$: blu $<0$, arancione $>0$"], ["fg", "line", "curve di livello"], ["fg", "dash", "$q=0$"], ["orange", "dash", "autovettore con $\\lambda>0$"], ["blue", "dash", "autovettore con $\\lambda<0$"]], "coniche": [["blue", "line", "conica"], ["red", "dot", "fuoco $F$"], ["purple", "dash", "direttrice"], ["orange", "line", "$\\abs{PF}$"], ["green", "line", "distanza dalla direttrice"]], "galton": [["orange", "dot", "pallina"], ["muted", "dot", "chiodo"], ["blue", "area", "palline per casella"], ["purple", "line", "curva normale"]], "montecarlo": [["orange", "dot", "punto nel quarto di cerchio"], ["blue", "dot", "punto fuori"], ["purple", "line", "stima di $\\pi$"], ["green", "dash", "valore vero $\\pi$"]], "proiettile": [["blue", "line", "traiettoria"], ["green", "arrow", "$v_x$"], ["orange", "arrow", "$v_y$"], ["fg", "arrow", "velocità $v$"], ["muted", "dash", "lancio a 45°"]], "interferenza": [["blue", "grad", "onda: creste arancioni, ventri blu"], ["fg", "line", "schermo"], ["gold", "area", "intensità sullo schermo"]], "eulero": [["blue", "line", "metodo di Eulero"], ["green", "line", "metodo di Heun"], ["orange", "dash", "soluzione esatta"]], "calore": [["red", "line", "temperatura $u(x,t)$"], ["muted", "dash", "dato iniziale"], ["blue", "area", "peso dei modi $\\abs{b_n}e^{-n^2t}$"]], "bisezione": [["blue", "line", "$f$"], ["green", "area", "intervallo $[a_k,b_k]$"], ["red", "dot", "$f<0$"], ["orange", "dot", "$f>0$"], ["purple", "dash", "punto medio"]], "implicita": [["blue", "line", "curva $F=0$"], ["muted", "line", "altri livelli di $F$"], ["purple", "arrow", "direzione di $\\nabla F(P)$"], ["muted", "dash", "tangente in $P$"], ["green", "area", "rettangolo di Dini"], ["orange", "line", "grafico locale $y=g(x)$"]], "fubini": [["blue", "area", "dominio $D$"], ["orange", "line", "fetta corrente"], ["purple", "area", "fette già sommate / area sotto la funzione fetta"], ["purple", "line", "funzione fetta $A$ (o $B$)"]], "gauss-green": [["grad", "grad", "$\\operatorname{rot}F$: arancione $>0$, blu $<0$"], ["orange", "arrow", "vortice antiorario"], ["blue", "arrow", "vortice orario"], ["muted", "dash", "lati interni (si cancellano)"], ["fg", "arrow", "bordo $\\partial R$ antiorario"], ["green", "line", "tratto percorso"], ["purple", "arrow", "campo $F$"]], "gram-schmidt": [["blue", "arrow", "$v_1$"], ["orange", "arrow", "$v_2$"], ["green", "arrow", "$e_1$, $e_2$"], ["purple", "arrow", "proiezione $\\langle v_2,e_1\\rangle e_1$"], ["teal", "arrow", "$w_2$"], ["muted", "dash", "cerchio unitario"]], "induzione": [["muted", "dot", "campo $B$ (puntini: uscente)"], ["blue", "area", "superficie: flusso $\\Phi$"], ["gold", "area", "barretta"], ["green", "arrow", "velocità $v$"], ["orange", "arrow", "corrente indotta / $\\mathcal E(t)$"], ["red", "arrow", "forza frenante"], ["blue", "line", "$\\Phi(t)$"]], "lorentz": [["muted", "dot", "$\\vec B$ uscente"], ["teal", "arrow", "$\\vec E$"], ["blue", "line", "traiettoria"], ["green", "arrow", "velocità $\\vec v$"], ["orange", "arrow", "forza $\\vec F$"], ["red", "dot", "carica $+$ (blu: $-$)"]], "keplero": [["gold", "dot", "Sole (fuoco)"], ["fg", "line", "orbita"], ["blue", "area", "spicchi percorsi in tempi uguali"], ["green", "arrow", "velocità"], ["muted", "dot", "secondo fuoco"]], "urti": [["blue", "area", "carrello 1 ($m_1=1$)"], ["orange", "area", "carrello 2"], ["purple", "area", "totale / centro di massa"], ["fg", "dash", "energia iniziale"]], "normale2d": [["blue", "dot", "campioni di $(X,Y)$"], ["purple", "line", "ellisse al $39\\%$"], ["purple", "dash", "ellisse all'$86\\%$"], ["green", "dash", "assi principali"], ["orange", "line", "$\\mathbb E[Y\\mid X=x]$"]], "permutazioni": [["blue", "arrow", "$i\\to\\sigma(i)$, un colore per ciclo"], ["blue", "dot", "gettone (colore del suo ciclo)"], ["blue", "ring", "punto fisso"]], "omotopia": [["blue", "line", "$\\gamma_0$"], ["orange", "line", "$\\gamma_1$"], ["purple", "line", "laccio al tempo $t$"], ["muted", "line", "passi intermedi"], ["red", "ring", "passaggio dal buco"], ["fg", "ring", "buco (origine)"]], "monotona": [["orange", "line", "$f$"], ["blue", "area", "$s_n$"], ["muted", "dash", "$s_{n-1}$"], ["red", "dash", "taglio a quota $n$"]], "quadratura": [["orange", "line", "$f$"], ["blue", "area", "area calcolata dalla formula"], ["blue", "dot", "nodi"]]};
  Object.keys(LEG).forEach(function (k) { if (SC[k]) SC[k].legend = LEG[k]; });
})();
