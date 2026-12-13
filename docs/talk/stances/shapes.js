(function () {
  "use strict";
  var TAU = Math.PI * 2, PI = Math.PI;
  var G = {}, E = {}, Pth = {}, cache = {};
  function fr(v) { return v - Math.floor(v); }
  function hash(a, b) { return fr(Math.sin(a * 12.9898 + b * 78.233) * 43758.5453); }
  G.hash = hash;

  G.seg = function (x1, y1, x2, y2, j) {
    j = j || 0;
    return function (o, u, r) { o.x = x1 + (x2 - x1) * u + (r() - 0.5) * j; o.y = y1 + (y2 - y1) * u + (r() - 0.5) * j; };
  };
  G.arc = function (cx, cy, rx, ry, a0, a1, j) {
    j = j || 0;
    return function (o, u, r) {
      var a = a0 + (a1 - a0) * u;
      o.x = cx + Math.cos(a) * rx + (r() - 0.5) * j; o.y = cy + Math.sin(a) * ry + (r() - 0.5) * j;
    };
  };
  G.ring = function (cx, cy, rad, j) { return G.arc(cx, cy, rad, rad, 0, TAU, j); };
  G.disc = function (cx, cy, rx, ry) {
    if (ry === undefined) ry = rx;
    return function (o, u, r) { var a = r() * TAU, q = Math.sqrt(r()); o.x = cx + Math.cos(a) * rx * q; o.y = cy + Math.sin(a) * ry * q; };
  };
  G.ann = function (cx, cy, r0, r1) {
    return function (o, u, r) { var a = u * TAU + r() * 0.05, q = Math.sqrt(r0 * r0 + (r1 * r1 - r0 * r0) * r()); o.x = cx + Math.cos(a) * q; o.y = cy + Math.sin(a) * q; };
  };
  G.box = function (x0, y0, x1, y1) {
    return function (o, u, r) { o.x = x0 + (x1 - x0) * r(); o.y = y0 + (y1 - y0) * r(); };
  };
  G.frame = function (x0, y0, x1, y1, j) {
    var w = x1 - x0, h = y1 - y0, per = 2 * (w + h);
    j = j || 0;
    return function (o, u, r) {
      var d = u * per;
      if (d < w) { o.x = x0 + d; o.y = y0; } else if (d < w + h) { o.x = x1; o.y = y0 + d - w; }
      else if (d < 2 * w + h) { o.x = x1 - (d - w - h); o.y = y1; } else { o.x = x0; o.y = y1 - (d - 2 * w - h); }
      o.x += (r() - 0.5) * j; o.y += (r() - 0.5) * j;
    };
  };

  G.poly = function (pts, j, closed) {
    var p = pts.slice(), cum = [0], tot = 0, k;
    if (closed) p.push(pts[0], pts[1]);
    for (k = 2; k < p.length; k += 2) { tot += Math.sqrt(Math.pow(p[k] - p[k - 2], 2) + Math.pow(p[k + 1] - p[k - 1], 2)); cum.push(tot); }
    j = j || 0;
    return function (o, u, r) {
      var d = u * tot, s = 1;
      while (s < cum.length - 1 && cum[s] < d) s++;
      var t = (d - cum[s - 1]) / ((cum[s] - cum[s - 1]) || 1), a = (s - 1) * 2;
      o.x = p[a] + (p[a + 2] - p[a]) * t + (r() - 0.5) * j; o.y = p[a + 1] + (p[a + 3] - p[a + 1]) * t + (r() - 0.5) * j;
    };
  };

  G.rows = function (x0, y0, x1, y1, n, j, lens, words) {
    var rows = [], tot = 0, k;
    for (k = 0; k < n; k++) {
      var L = lens ? lens[k % lens.length] : 1, runs = [], ink = 0;
      if (words) {
        var p = 0, w = 0;
        while (p < L - 0.02) {
          var wl = 0.05 + 0.12 * hash(k + 1.3, w + 0.7), e = Math.min(L, p + wl);
          runs.push(p, e, ink); ink += e - p; p = e + 0.03; w++;
        }
      } else { runs.push(0, L, 0); ink = L; }
      tot += ink; rows.push({ runs: runs, ink: ink, cum: tot });
    }
    j = j || 0;
    return function (o, u, r) {
      var d = u * tot, q = 0;
      while (q < n - 1 && rows[q].cum < d) q++;
      var row = rows[q], t = d - (row.cum - row.ink), rr = row.runs, a = 0;
      while (a < rr.length - 3 && rr[a + 2] + (rr[a + 1] - rr[a]) < t) a += 3;
      var pos = rr[a] + (t - rr[a + 2]);
      o.x = x0 + (x1 - x0) * pos + (r() - 0.5) * j;
      o.y = (n > 1 ? y0 + (y1 - y0) * q / (n - 1) : y0) + (r() - 0.5) * j;
      o.q = q; o.k = a / 3;
    };
  };

  G.mix = function (parts) {
    var ws = [], gs = [], tot = 0, k;
    for (k = 0; k < parts.length; k += 2) { tot += parts[k]; ws.push(tot); gs.push(parts[k + 1]); }
    return function (o, u, r) {
      var v = u * tot, q = 0;
      while (q < ws.length - 1 && v >= ws[q]) q++;
      var lo = q ? ws[q - 1] : 0;
      gs[q](o, (v - lo) / (ws[q] - lo), r);
    };
  };

  G.at = function (g, cx, cy, sx, sy, rot) {
    if (sy === undefined || sy === null) sy = Math.abs(sx);
    var c = rot ? Math.cos(rot) : 1, s = rot ? Math.sin(rot) : 0;
    return function (o, u, r) {
      g(o, u, r);
      var X = o.x * sx, Y = o.y * sy;
      o.x = cx + X * c - Y * s; o.y = cy + X * s + Y * c;
    };
  };

  G.pick = function (g, pred) {
    return function (o, u, r) { for (var t = 0; t < 40; t++) { g(o, r(), r); if (pred(o)) return; } };
  };

  G.tint = function (g, c, a, s) {
    return function (o, u, r) { g(o, u, r); if (c !== undefined && c !== null) o.c = c; if (a !== undefined && a !== null) o.a = a; if (s) o.s = s; };
  };

  G.raster = function (key, w, h, draw) {
    if (cache[key]) return cache[key];
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var x = c.getContext("2d");
    draw(x, w, h);
    var d = x.getImageData(0, 0, w, h).data, pts = [], xx, yy;
    for (yy = 0; yy < h; yy++) for (xx = 0; xx < w; xx++) {
      var a = d[(yy * w + xx) * 4 + 3];
      if (a > 40) { var k = a > 200 ? 3 : 1; while (k--) pts.push(xx, yy); }
    }
    var n = pts.length / 2, hh = h / 2, arr = new Float32Array(pts);
    var g = function (o, u, r) {
      var k = Math.min(n - 1, (r() * n) | 0) * 2;
      o.x = (arr[k] + r() - w / 2) / hh; o.y = (arr[k + 1] + r() - hh) / hh;
    };
    cache[key] = g;
    return g;
  };
  G.glyph = function (text, font) {
    return G.raster("glyph:" + text + font, 400, 400, function (c) {
      c.fillStyle = "rgba(255,255,255,0.3)"; c.strokeStyle = "#fff"; c.lineWidth = 3;
      c.font = font; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(text, 200, 215); c.strokeText(text, 200, 215);
    });
  };

  Pth.line = function (x1, y1, x2, y2) { return function (u, o) { o.x = x1 + (x2 - x1) * u; o.y = y1 + (y2 - y1) * u; }; };
  Pth.bez = function (x0, y0, x1, y1, x2, y2, x3, y3) {
    return function (u, o) {
      var v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
      o.x = a * x0 + b * x1 + c * x2 + d * x3; o.y = a * y0 + b * y1 + c * y2 + d * y3;
    };
  };
  Pth.circ = function (cx, cy, rx, ry, a0, dir) {
    if (ry === undefined) ry = rx;
    a0 = a0 || 0; dir = dir || 1;
    return function (u, o) { var a = a0 + dir * u * TAU; o.x = cx + Math.cos(a) * rx; o.y = cy + Math.sin(a) * ry; };
  };

  Pth.cat = function (pts) {
    var n = pts.length / 2;
    function P(k, a) { k = k < 0 ? 0 : (k > n - 1 ? n - 1 : k); return pts[k * 2 + a]; }
    return function (u, o) {
      var f = u * (n - 1), k = Math.min(n - 2, f | 0), t = f - k, t2 = t * t, t3 = t2 * t;
      for (var a = 0; a < 2; a++) {
        var p0 = P(k - 1, a), p1 = P(k, a), p2 = P(k + 1, a), p3 = P(k + 2, a);
        var v = 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
        if (a) o.y = v; else o.x = v;
      }
    };
  };

  G.along = function (pf, j) {
    j = j || 0;
    return function (o, u, r) { pf(u, o); o.x += (r() - 0.5) * j; o.y += (r() - 0.5) * j; };
  };

  E.lidUp = function (o, u, r) { var t = u * 2 - 1; o.x = t; o.y = -0.5 * (1 - t * t) + (r() - 0.5) * 0.022; };
  E.lidLo = function (o, u, r) { var t = u * 2 - 1; o.x = t; o.y = 0.36 * (1 - t * t) + (r() - 0.5) * 0.022; };
  E.iris = G.arc(0, -0.06, 0.33, 0.33, 0, TAU, 0.018);
  E.striae = function (o, u, r) {
    var a = (Math.floor(r() * 46) + (r() - 0.5) * 0.22) / 46 * TAU, q = 0.165 + 0.135 * r();
    o.x = Math.cos(a) * q; o.y = -0.06 + Math.sin(a) * q;
  };
  E.pupil = G.disc(0, -0.06, 0.115);
  E.eye = G.mix([3, E.lidUp, 2.6, E.lidLo, 2.2, E.iris, 2.2, E.striae, 1.7, E.pupil]);

  function lampDraw(c) {
    c.scale(2, 2);
    c.fillStyle = "rgba(255,255,255,0.28)"; c.strokeStyle = "#fff"; c.lineWidth = 2.6; c.lineJoin = "round";
    c.beginPath(); c.moveTo(78, 108); c.bezierCurveTo(78, 162, 222, 162, 222, 108); c.bezierCurveTo(190, 96, 110, 96, 78, 108); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(86, 110); c.bezierCurveTo(60, 106, 42, 90, 24, 64); c.lineTo(13, 73); c.bezierCurveTo(34, 112, 60, 138, 98, 146); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(112, 99); c.bezierCurveTo(120, 74, 180, 74, 188, 99); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(150, 70, 7, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.lineWidth = 6; c.arc(238, 116, 22, -1.95, 1.8); c.stroke();
    c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(132, 148); c.lineTo(126, 168); c.lineTo(102, 177); c.lineTo(198, 177); c.lineTo(174, 168); c.lineTo(168, 148); c.closePath(); c.fill(); c.stroke();
  }
  E.lamp = function (o, u, r) { G.raster("lamp", 600, 400, lampDraw)(o, u, r); };
  E.lampTip = [-1.32, -0.31];

  function faceDraw(c) {
    c.scale(2, 2);
    c.fillStyle = "rgba(255,255,255,0.2)"; c.strokeStyle = "#fff"; c.lineWidth = 3; c.lineJoin = "round";
    c.beginPath(); c.moveTo(62, 22); c.bezierCurveTo(112, 6, 160, 30, 163, 82); c.lineTo(168, 96); c.lineTo(188, 126);
    c.lineTo(171, 133); c.lineTo(175, 146); c.lineTo(167, 152); c.lineTo(172, 163); c.lineTo(165, 180);
    c.bezierCurveTo(150, 194, 122, 190, 108, 182); c.lineTo(104, 199); c.lineTo(42, 199); c.lineTo(48, 168);
    c.bezierCurveTo(16, 140, 16, 50, 62, 22); c.closePath(); c.fill(); c.stroke();
  }
  E.face = function (o, u, r) { G.raster("face", 400, 400, faceDraw)(o, u, r); };
  E.blank = G.mix([5, G.arc(0, -0.12, 0.62, 0.8, 0, TAU, 0.03), 1, G.seg(-0.3, 0.66, -0.34, 0.98, 0.03), 1, G.seg(0.3, 0.66, 0.34, 0.98, 0.03)]);

  E.stoneAt = [[-0.8, 0.62], [-0.42, 0.34], [-0.02, 0.1], [0.4, -0.2], [0.8, -0.52]];
  E.stones = function (o, u, r) {
    var k = Math.min(4, (u * 5) | 0), a = r() * TAU, q = Math.sqrt(r());
    o.x = E.stoneAt[k][0] + Math.cos(a) * 0.17 * q; o.y = E.stoneAt[k][1] + Math.sin(a) * 0.065 * q;
  };

  E.blobs = function (o, u, r) {
    var k = Math.min(2, (u * 3) | 0), a = r() * TAU, q = Math.sqrt(r()) * (0.2 + 0.07 * Math.sin(a * 3 + k * 2));
    o.x = [-0.5, -0.4, -0.56][k] + Math.cos(a) * q; o.y = [-0.56, 0.02, 0.58][k] + Math.sin(a) * q;
  };

  (function () {
    var N = [[0.55, -0.62], [0.3, -0.14], [0.8, -0.24], [0.19, 0.4], [0.43, 0.62], [0.72, 0.28], [0.93, 0.56]],
      L = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], parts = [], i;
    for (i = 0; i < L.length; i++) parts.push(0.75, G.seg(N[L[i][0]][0], N[L[i][0]][1], N[L[i][1]][0], N[L[i][1]][1], 0.018));
    for (i = 0; i < N.length; i++) parts.push(i ? 0.5 : 0.7, G.disc(N[i][0], N[i][1], i ? 0.045 : 0.06));
    E.tree = G.mix(parts);
  })();
  E.axis = function (o, u, r) { o.x = (r() - 0.5) * 0.012; o.y = -0.95 + 1.9 * u; };
  E.mirror = G.mix([1.1, E.axis, 3.2, E.blobs, 3, E.tree]);

  function chev(x0, dir) {
    return function (o, u, r) {
      var t = u < 0.5 ? u * 2 : (u - 0.5) * 2, sg = u < 0.5 ? -1 : 1;
      o.x = x0 - dir * 0.36 * t + (r() - 0.5) * 0.03; o.y = sg * 0.64 * t + (r() - 0.5) * 0.03;
    };
  }
  E.fronts = G.mix([1.2, chev(-0.1, 1), 0.9, chev(-0.38, 1), 0.6, chev(-0.66, 1), 1.2, chev(0.1, -1), 0.9, chev(0.38, -1), 0.6, chev(0.66, -1)]);

  E.shelfY = [-0.3, 0.22, 0.74];
  E.spineH = function (k, s) { return 0.26 + 0.17 * hash(k * 3.1 + 0.5, s * 1.7 + 0.2); };
  E.spines = function (o, u, r) {
    var k = Math.min(2, (r() * 3) | 0), s = (r() * 9) | 0, h = E.spineH(k, s);
    o.x = -0.8 + s * 0.2 + (r() - 0.5) * 0.11; o.y = E.shelfY[k] - 0.02 - r() * h; o.q = k * 9 + s;
  };
  E.boards = function (o, u, r) { var k = Math.min(2, (u * 3) | 0); o.x = -0.95 + 1.9 * r(); o.y = E.shelfY[k] + (r() - 0.5) * 0.02; };
  E.shelves = G.mix([1, E.boards, 3, E.spines]);

  E.lensRing = G.ring(0.14, -0.12, 0.5, 0.03);
  E.lensHandle = G.seg(0.5, 0.26, 0.9, 0.7, 0.07);
  E.lens = G.mix([1.5, G.rows(-0.95, -0.5, 0.2, 0.62, 6, 0.02, [1, 0.9, 1, 0.7, 0.95, 0.5], true), 3, E.lensRing, 1.4, E.lensHandle,
    1.2, G.rows(-0.14, -0.3, 0.42, 0.06, 3, 0.03, [1, 0.8, 0.6])]);

  E.bridge = G.mix([
    2, G.seg(-0.74, -0.1, 0.74, -0.1, 0.025),
    2.4, G.arc(0, 0.42, 0.56, 0.52, PI, TAU, 0.025),
    1, function (o, u, r) { var x = -0.4 + 0.2 * ((r() * 5) | 0), top = 0.42 - 0.52 * Math.sqrt(1 - (x / 0.56) * (x / 0.56)); o.x = x + (r() - 0.5) * 0.015; o.y = -0.1 + (top + 0.1) * r(); },
    1.7, function (o, u, r) { var x = -1 + 0.4 * r(), y = -0.1 + 0.8 * r(); if (r() < 0.5) x = Math.round(x / 0.1) * 0.1; else y = Math.round(y / 0.1) * 0.1; o.x = x; o.y = y; },
    1.7, function (o, u, r) { var x = 0.6 + 0.4 * r(), k = (r() * 6) | 0; o.x = x; o.y = -0.04 + k * 0.14 + 0.035 * Math.sin(x * 38 + k); }
  ]);

  E.scatter = function (o, u, r) {
    var k = (r() * 5) | 0, a = r() * TAU, q = Math.pow(r(), 0.7) * (0.12 + 0.1 * hash(k, 3));
    o.x = [-0.78, -0.4, -0.66, -0.3, -0.82][k] + Math.cos(a) * q * 1.3; o.y = [-0.5, -0.3, 0.1, 0.46, 0.6][k] + Math.sin(a) * q;
  };
  E.lines = G.mix([2.2, E.scatter, 3, G.rows(0.08, -0.6, 1, 0.6, 5, 0.025, [1, 1, 0.92, 1, 0.55])]);

  E.comet = function (o, u, r) {
    if (u < 0.22) { var a = r() * TAU, q = Math.sqrt(r()) * 0.075; o.x = 0.72 + Math.cos(a) * q; o.y = -0.62 + Math.sin(a) * q; o.c = 1; return; }
    var t = Math.pow(r(), 1.6), wv = (r() - 0.5) * (0.03 + t * 0.36);
    o.x = 0.72 - 1.62 * t + 0.646 * wv; o.y = -0.62 + 1.37 * t + 0.764 * wv; o.a = 1 - t * 0.8;
  };

  E.strata = function (o, u, r) {
    if (u > 0.94) { var k2 = (r() * 3) | 0, a = r() * TAU, q = Math.sqrt(r()) * 0.05; o.x = [-0.5, 0.3, 0.62][k2] + Math.cos(a) * q; o.y = [-0.33, 0.04, 0.4][k2] + Math.sin(a) * q; o.c = 2; return; }
    var k = Math.min(4, (u / 0.94 * 5) | 0), x = r() * 2 - 1;
    o.x = x; o.y = -0.7 + k * 0.36 + 0.07 * Math.sin(x * 3.2 + k * 1.7) + (r() - 0.5) * 0.05;
  };

  E.lanes = function (o, u, r) {
    var k = Math.min(3, (u * 4) | 0), d = (r() * 6) | 0;
    o.x = -1 + (d + 0.12 * k + r() * 0.64) / 6.5 * 2; o.y = -0.6 + k * 0.4 + (r() - 0.5) * 0.035;
  };

  E.ring = G.ann(0, 0, 0.66, 0.86);
  E.collab = G.mix([1, G.ring(-0.3, 0, 0.56, 0.03), 1, G.ring(0.3, 0, 0.56, 0.03)]);
  E.sheet = G.mix([2.2, G.frame(-0.66, -0.92, 0.66, 0.92, 0.015), 3.2, G.rows(-0.46, -0.66, 0.46, 0.36, 8, 0.015, [1, 0.94, 1, 0.82, 1, 0.97, 0.9, 0.5], true),
    0.7, function (o, u, r) { o.x = -0.44 + 0.5 * u; o.y = 0.66 + 0.05 * Math.sin(u * 21) * (1 - u * 0.5) + (r() - 0.5) * 0.012; }]);
  E.lattice = function (o, u, r) {
    var x = r() * 2 - 1, y = r() * 2 - 1;
    if (r() < 0.5) x = Math.round(x * 4) / 4; else y = Math.round(y * 4) / 4;
    o.x = x; o.y = y;
  };

  E.by = { oracle: E.eye, genie: E.lamp, tutor: E.stones, mirror: E.mirror, adversary: E.fronts, librarian: E.shelves, interpreter: E.lens,
    translator: E.bridge, scribe: E.lines, simulator: E.face, muse: E.comet, miner: E.strata, executor: E.lanes, therapist: E.ring, collaborator: E.collab };

  E.aspect = { genie: 1.35 };

  window.G = G; window.E = E; window.Pth = Pth;
})();
