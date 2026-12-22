/* Un disegno per ogni materia, calcolato dalla matematica della materia stessa.
   Motivi("algebra-1") → stringa SVG 300×300. Le linee usano currentColor, i pieni var(--s). */
(function (root) {
  'use strict';
  var PI = Math.PI, cos = Math.cos, sin = Math.sin, sqrt = Math.sqrt;
  function r(x) { return Math.round(x * 10) / 10; }
  function pts(a) { return a.map(function (p) { return r(p[0]) + ' ' + r(p[1]); }).join('L'); }
  function line(a, w, o, extra) { return '<path d="M' + pts(a) + '" stroke-width="' + (w || 1.5) + '" opacity="' + (o || 1) + '"' + (extra || '') + '/>'; }
  function fill(a, o) { return '<path d="M' + pts(a) + 'Z" fill="currentColor" stroke="none" opacity="' + o + '"/>'; }
  function dot(x, y, d, o) { return '<circle cx="' + r(x) + '" cy="' + r(y) + '" r="' + d + '" fill="currentColor" stroke="none" opacity="' + (o || 1) + '"/>'; }
  function range(a, b, n, f) { var out = []; for (var i = 0; i <= n; i++) out.push(f(a + (b - a) * i / n, i)); return out; }

  // Curve di livello di f sul quadrato [-1,1]² (marching squares, un solo path per livello)
  function level(f, c, n) {
    var d = '', h = 300 / n;
    function v(i, j) { return f(-1 + 2 * i / n, 1 - 2 * j / n) - c; }
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], w = q.map(function (p) { return v(p[0], p[1]); }), x = [];
      for (var k = 0; k < 4; k++) {
        var a = w[k], b = w[(k + 1) % 4];
        if ((a < 0) !== (b < 0)) { var t = a / (a - b), P = q[k], Q = q[(k + 1) % 4]; x.push([(P[0] + t * (Q[0] - P[0])) * h, (P[1] + t * (Q[1] - P[1])) * h]); }
      }
      for (k = 0; k + 1 < x.length; k += 2) d += 'M' + pts([x[k], x[k + 1]]);
    }
    return d;
  }

  var M = {
    // Z/12 e i quattro laterali di ⟨4⟩: ogni laterale è un triangolo
    'algebra-1': function () {
      function p(k) { var a = -PI / 2 + k * PI / 6; return [150 + 118 * cos(a), 150 + 118 * sin(a)]; }
      var s = '<circle cx="150" cy="150" r="118" opacity=".35"/>';
      for (var c = 0; c < 4; c++) { var t = [p(c), p(c + 4), p(c + 8)]; s += fill(t, c ? .07 : .34) + line(t.concat([t[0]]), c ? 1.5 : 3, c ? .65 : 1); }
      for (var k = 0; k < 12; k++) s += dot(p(k)[0], p(k)[1], k % 4 ? 5 : 9, 1);
      return s;
    },
    // Curve di livello di due colline e salita lungo il gradiente
    'analisi-2': function () {
      function f(x, y) { return 1.15 * Math.exp(-3.2 * ((x - .38) * (x - .38) + (y - .3) * (y - .3))) + .85 * Math.exp(-4 * ((x + .45) * (x + .45) + (y + .35) * (y + .35))); }
      var s = '';
      for (var i = 1; i <= 13; i++) s += '<path d="' + level(f, i * .083, 60) + '" stroke-width="' + (i % 4 ? 1.4 : 2.6) + '" opacity="' + (.35 + i * .045).toFixed(2) + '"/>';
      var x = .1, y = -.86, path = [[150 + 150 * x, 150 - 150 * y]];
      for (i = 0; i < 400; i++) {
        var e = 1e-4, gx = (f(x + e, y) - f(x - e, y)) / 2e-4, gy = (f(x, y + e) - f(x, y - e)) / 2e-4, g = sqrt(gx * gx + gy * gy);
        if (g < .03) break;
        x += .01 * gx / g; y += .01 * gy / g; path.push([150 + 150 * x, 150 - 150 * y]);
      }
      return s + line(path, 4.5) + dot(path[0][0], path[0][1], 7) + dot(path[path.length - 1][0], path[path.length - 1][1], 7);
    },
    // Insieme di Cantor: i primi passi della costruzione
    'analisi-reale': function () {
      var s = '', seg = [[14, 286]];
      for (var k = 0; k < 6; k++) {
        seg.forEach(function (q) { s += '<rect x="' + r(q[0]) + '" y="' + (26 + k * 43) + '" width="' + Math.max(.9, q[1] - q[0]).toFixed(2) + '" height="28" fill="currentColor" stroke="none" opacity="' + (.34 + k * .13).toFixed(2) + '"/>'; });
        seg = [].concat.apply([], seg.map(function (q) { var t = (q[1] - q[0]) / 3; return [[q[0], q[0] + t], [q[1] - t, q[1]]]; }));
      }
      return s;
    },
    // Ritratto di fase: fuoco stabile
    'equazioni-differenziali': function () {
      var s = '<path d="M150 6V294M6 150H294" stroke-width="1" opacity=".4"/>';
      for (var k = 0; k < 9; k++) {
        var a = k * 2 * PI / 9;
        s += line(range(-3, 13, 170, function (t) { var q = 200 * Math.exp(-.24 * t); return [150 + q * cos(a - t), 150 + .8 * q * sin(a - t)]; }), k ? 1.6 : 4.5, k ? .75 : 1);
      }
      return s + dot(150, 150, 7);
    },
    // Pendolo fotografato a intervalli di tempo uguali
    'fisica-1': function () {
      var s = line(range(-.6, .6, 40, function (a) { return [150 + 225 * sin(a), 30 + 225 * cos(a)]; }), 1.2, .4, ' stroke-dasharray="3 6"');
      for (var k = 0; k <= 12; k++) {
        var a = -.6 * cos(PI * k / 12), x = 150 + 225 * sin(a), y = 30 + 225 * cos(a), last = k === 12;
        s += line([[150, 30], [x, y]], last ? 3.5 : 1.2, last ? 1 : .3 + k * .03) + dot(x, y, last ? 18 : 11, last ? 1 : .16 + k * .035);
      }
      return s + '<path d="M96 28H204" stroke-width="5"/>' + dot(150, 30, 5);
    },
    // Linee di campo di un dipolo: archi di cerchio per le due cariche
    'fisica-2': function () {
      var s = '', d = 62;
      for (var k = 1; k <= 13; k++) {
        var a = k * PI / 14; // angolo di uscita: gli archi passano per (±d, 0)
        [1, -1].forEach(function (u) {
          var R = d / sin(a), cy = u * d / Math.tan(a);
          s += line(range(-a, a, 60, function (t) { return [150 + R * sin(t), 150 - u * R * cos(t) + cy]; }), 1.6, .8);
        });
      }
      return s + line([[88, 150], [212, 150]], 1.6, .8) +
        '<g fill="currentColor" stroke="none"><circle cx="88" cy="150" r="19"/><circle cx="212" cy="150" r="19"/></g><path d="M79 150H97M88 141V159M203 150H221" stroke="var(--s)" stroke-width="4"/>';
    },
    // Corda vibrante: i primi quattro modi normali
    'fisica-matematica': function () {
      var s = '';
      for (var n = 1; n <= 4; n++) {
        var y0 = 48 + (n - 1) * 68;
        for (var j = -4; j <= 4; j++) (function (A) {
          s += line(range(0, PI, 70, function (x) { return [14 + 272 * x / PI, y0 - 27 * A * sin(n * x)]; }), j === 4 ? 3.6 : 1.1, j === 4 ? 1 : .5);
        })(j / 4);
        s += dot(14, y0, 4.5) + dot(286, y0, 4.5);
      }
      return s;
    },
    // Iperboloide a una falda, generato da due famiglie di rette
    'geometria-1': function () {
      var s = '', N = 30;
      function p(a, z) { return [150 + 118 * cos(a), 150 + z * 116 + 30 * sin(a)]; }
      for (var k = 0; k < N; k++) {
        var a = 2 * PI * k / N, b = 2 * PI / 3;
        s += line([p(a, -1), p(a + b, 1)], k ? 1.3 : 4.5, k ? .62 : 1) + line([p(a, -1), p(a - b, 1)], 1.3, .34);
      }
      [-1, 1].forEach(function (z) { s += line(range(0, 2 * PI, 60, function (t) { return p(t, z); }), 3); });
      return s;
    },
    // Toro con i due generatori del gruppo fondamentale
    'geometria-2': function () {
      var c = cos(.95), q = sin(.95), s = '';
      function p(u, v) { var R = 92 + 44 * cos(v); return [150 + R * cos(u), 150 - R * sin(u) * c - 44 * sin(v) * q]; }
      for (var k = 0; k < 36; k++) s += line(range(0, 2 * PI, 40, function (v) { return p(2 * PI * k / 36, v); }), 1, .5);
      for (k = 0; k < 14; k++) s += line(range(0, 2 * PI, 80, function (u) { return p(u, 2 * PI * k / 14); }), 1, .5);
      return s + line(range(0, 2 * PI, 90, function (u) { return p(u, 1.1); }), 4.5) + line(range(-.35, 3.6, 50, function (v) { return p(-1.1, v); }), 4.5);
    },
    // Albero di verità con un ramo aperto
    'logica-matematica': function () {
      var s = '', path = [0, 1, 2, 5, 10, 21];
      function p(d, i) { var n = 1 << d; return [150 + 278 * ((i + .5) / n - .5), 24 + d * 51]; }
      for (var d = 0; d < 5; d++) for (var i = 0; i < 1 << d; i++) [0, 1].forEach(function (b) {
        var on = path[d] === i && path[d + 1] === 2 * i + b;
        s += line([p(d, i), p(d + 1, 2 * i + b)], on ? 5 : 1.5, on ? 1 : .55);
      });
      for (d = 0; d < 6; d++) for (i = 0; i < 1 << d; i++) s += dot(p(d, i)[0], p(d, i)[1], path[d] === i ? 8 : d > 3 ? 2.4 : 4, path[d] === i ? 1 : .8);
      return s;
    },
    // Superficie z = sin(r)/r come la disegna mesh()
    'matlab': function () {
      var N = 30, s = '';
      function p(i, j) {
        var x = -1 + 2 * i / N, y = -1 + 2 * j / N, R = 8.2 * sqrt(x * x + y * y) + 1e-6;
        return [150 + (x - y) * 73, 176 + (x + y) * 44 - 140 * sin(R) / R];
      }
      for (var i = 0; i < N; i++) for (var j = 0; j < N; j++)
        s += '<path d="M' + pts([p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)]) + 'Z"/>';
      return '<g fill="var(--s)" stroke-width="1.1">' + s + '</g>';
    },
    // Binomiale (n = 14) e densità normale
    'probabilita-2': function () {
      var s = '', n = 14, C = 1, w = 286 / 15;
      for (var k = 0; k <= n; k++) {
        var h = C / 16384 * 1130;
        s += '<rect x="' + r(7 + k * w + 1.5) + '" y="' + r(276 - h) + '" width="' + r(w - 3) + '" height="' + r(h) + '" fill="currentColor" stroke="none" opacity=".42"/>';
        C = C * (n - k) / (k + 1);
      }
      return s + line(range(-4, 4, 90, function (z) { return [150 + z * sqrt(3.5) * w, 276 - 1130 / sqrt(2 * PI * 3.5) * Math.exp(-z * z / 2)]; }), 4.5) + '<path d="M4 277H296" stroke-width="2"/>';
    },
    // Euclide, Elementi I.47: il teorema di Pitagora
    'storia-della-matematica': function () {
      var A = [92, 164], B = [208, 164], t = Math.acos(.8), C = [92 + 92.8 * cos(t), 164 - 92.8 * sin(t)];
      function sq(P, Q) { var n = [Q[1] - P[1], P[0] - Q[0]]; return [P, Q, [Q[0] + n[0], Q[1] + n[1]], [P[0] + n[0], P[1] + n[1]]]; }
      var a = sq(A, C), b = sq(C, B), c = sq(B, A), H = [C[0], 164], K = [C[0], 280];
      function poly(q, w) { return line(q.concat([q[0]]), w, 1); }
      return fill(a, .4) + fill([A, H, K, c[2]], .4) + fill(b, .14) + fill([H, B, c[3], K], .14) + poly(a, 2.5) + poly(b, 2.5) + poly(c, 2.5) + poly([A, B, C], 4.5) +
        line([C, K], 1.6, .9, ' stroke-dasharray="5 5"') + line([b[3], A], 1.3, .7) + line([a[3], B], 1.3, .7) + line([C, c[2]], 1.3, .7) + line([C, c[3]], 1.3, .7);
    }
  };
  var cache = {};
  root.Motivi = function (slug) {
    if (!M[slug]) return '';
    if (!cache[slug]) cache[slug] = '<svg class="motivo" viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + M[slug]() + '</svg>';
    return cache[slug];
  };
})(this);
