(function () {
  "use strict";
  var TAU = Math.PI * 2, PI = Math.PI, ST = window.STANCES, GR = window.GROUPS, at = SK.at, prompt = SK.prompt;
  function L(T, o) { o = o || {}; return T.col({ x: 110, y: 92, w: o.w || 850, max: o.max || 84, lines: o.lines || 3, prompt: false, subSize: o.subSize }); }
  function you(S, x, y, a) { S.g("you", 420, G.disc(x, y, 15), { c: 2, s: 2.6, w: 2.5, a: a === undefined ? 1 : a }); }

  function card(S, T, b) {
    T.col({ x: 110, y: 92, w: 1700, max: 128, lines: 1, subSize: 40 });
    var m = GR[b.group].stances, n = m.length, sz = n === 4 ? 128 : n === 3 ? 150 : 170, gap = 1920 / (n + 1) * (n === 2 ? 0.8 : 1), x0 = 960 - gap * (n - 1) / 2;
    for (var k = 0; k < n; k++) {
      var x = x0 + k * gap, key = m[k];
      S.mini("card:" + k, key, x, 700, key === "genie" ? sz * 0.75 : sz, { n: Math.round(11000 / n), a: 0.95, d: 0.3 + k * 0.35, s: 2.3, w: 1.6 });
      T.put("lab ink", ST[key].name, { x: x - 150, y: 902, w: 300, align: "center", delay: 0.6 + k * 0.35, clear: false });
    }
    S.free({ a: 0.26 });
  }
  SC["group-partners"] = card; SC["group-material"] = card; SC["group-rehearsal"] = card; SC["group-delegation"] = card;

  var TS = [[1040, 940], [1180, 838], [1335, 752], [1470, 640], [1590, 520], [1690, 392], [1770, 262]], GOAL = [1812, 160];
  var WRONG = [[1590, 716], [1712, 790], [1806, 880], [1868, 978]];
  function stone(p, k) { var rx = 66 - k * 4.5, ry = 23 - k * 1.6; return G.disc(p[0], p[1], rx, ry); }
  function flag(x, y) { return G.mix([2, G.seg(x, y + 78, x, y - 20, 2.5), 2, G.poly([x, y - 20, x + 46, y - 4, x, y + 12], 2.5), 1.5, G.box(x + 2, y - 15, x + 30, y + 7)]); }
  function stones(S, upto, hazeFrom, opt) {
    for (var k = 0; k < 7; k++) {
      var haze = k >= hazeFrom;
      S.g("tu:s" + k, 640, stone(TS[k], k), { a: haze ? 0.2 : 0.92, w: haze ? 9 : 1.2, s: haze ? 1.9 : 2.3, d: (opt && opt.d || 0) + (haze ? 0 : k * 0.28), dj: 0.3, c: haze ? 4 : 0 });
    }
  }
  SC["tutor-1"] = function (S, T, b) {
    L(T, { max: 84 });
    prompt(T, b, 110, 880, 820);
    stones(S, 7, 7);
    S.g("you", 420, G.disc(TS[0][0], TS[0][1] - 40, 15), { c: 2, s: 2.6, w: 2.5 });
    S.g("tu:goal", 520, G.ring(GOAL[0], GOAL[1], 26, 4), { a: 0.55, c: 0, s: 2.1, d: 2 });
    for (var k = 1; k < 7; k++) T.put("lab", "?", { x: TS[k][0] - 100, y: TS[k][1] - 78 + k * 2, w: 200, align: "center", delay: 0.5 + k * 0.28, clear: false });
    S.free({ a: 0.28 });
  };
  SC["tutor-2"] = function (S, T, b) {
    L(T, { max: 104 });
    stones(S, 7, 3);
    S.g("you", 420, G.disc(TS[2][0], TS[2][1] - 40, 15), { c: 2, s: 2.6, w: 2.5 });
    S.g("tu:goal", 520, G.ring(GOAL[0], GOAL[1], 26, 4), { a: 0.55, s: 2.1 });
    S.g("tu:short", 520, function (o, u, r) { o.x = TS[0][0] + (GOAL[0] - TS[0][0]) * u + (r() - 0.5) * 2; o.y = TS[0][1] - 40 + (GOAL[1] - TS[0][1] + 40) * u + (r() - 0.5) * 2; if (((u * 40) | 0) % 2) o.a = 0; }, { c: 4, a: 0.6, s: 1.9, w: 0.6, d: 0.6 });
    for (var k = 1; k < 4; k++) T.put("lab", "?", { x: TS[k][0] - 100, y: TS[k][1] - 78 + k * 2, w: 200, align: "center", delay: 0.2, clear: false });
    S.free({ a: 0.28 });
  };
  SC["tutor-3"] = function (S, T, b) {
    L(T, { max: 62, lines: 4 });
    for (var k = 0; k < 7; k++) S.g("tu:s" + k, 640, stone(TS[k], k), { a: 0.92, w: 1.2, s: 2.3, d: k > 2 ? 1.5 + (k - 3) * 0.2 : 0, dj: 0.3 });
    S.g("you", 420, G.disc(TS[0][0], TS[0][1] - 40, 15), { c: 2, s: 2.6, w: 2.5 });
    S.g("tu:goal", 520, flag(GOAL[0], GOAL[1]), { c: 2, s: 2.4, w: 0.6, d: 1.3 });
    S.g("tu:short", 520, function (o, u, r) { o.x = TS[0][0] + 20 + (GOAL[0] - TS[0][0] - 20) * u + (r() - 0.5) * 2; o.y = TS[0][1] - 46 + (GOAL[1] + 70 - TS[0][1] + 46) * u + (r() - 0.5) * 2; if (((u * 40) | 0) % 2) o.a = 0; }, { c: 2, a: 0.7, s: 1.9, w: 0.6, d: 1.3, du: 0.7 });
    for (k = 0; k < 4; k++) S.g("tu:w" + k, 380, stone(WRONG[k], k + 2), { c: 3, a: 0.6, s: 2.1, w: 2.5, d: 0.15 + k * 0.18, dj: 0.2 });
    S.g("tu:wq", 300, at(SK.QM(), 1790, 1010, 60), { c: 3, a: 0.6, s: 2, d: 0.9 });
    S.free({ a: 0.28 });
  };

  var MX = 1425, MB = [[1205, 318], [1250, 556], [1180, 792]];
  function blobs(scale, flip, dx) {
    return function (o, u, r) {
      var k = Math.min(2, (u * 3) | 0), a = r() * TAU, q = Math.sqrt(r()) * (92 + 34 * Math.sin(a * 3 + k * 2)) * scale;
      var x = MB[k][0] + Math.cos(a) * q * 1.1, y = MB[k][1] + Math.sin(a) * q;
      o.x = flip ? 2 * MX - x + (dx || 0) : x; o.y = y;
      if (!flip && r() < 0.14) o.c = 2;
    };
  }

  var structure = at(E.tree, MX - 10, 556, 430, 380);
  function axis(o, u, r) { o.x = MX + (r() - 0.5) * 3; o.y = 150 + 800 * u; if (((u * 50) | 0) % 3 === 2) o.a = 0; }
  SC["mirror-1"] = function (S, T, b) {
    L(T, { max: 78 });
    prompt(T, b, 110, 880, 820);
    S.g("mi:axis", 900, axis, { c: 1, s: 2.2, w: 0.4 });
    S.g("mi:L", 4200, blobs(1, false), { s: 2.1, w: 6, a: 0.8 });
    S.g("mi:R", 4200, structure, { s: 2.3, w: 0.6, d: 0.7, du: 0.8 });
    S.free({ a: 0.28 });
  };
  SC["mirror-2"] = function (S, T, b) {
    L(T, { max: 90 });
    var pos = [[1420, 540, 130, 0.9]], r = Deck.rng(404), k;
    for (k = 0; k < 11; k++) pos.push([1040 + (k % 4) * 255 + r() * 70, 190 + ((k / 4) | 0) * 330 + r() * 120 + ((k % 4) % 2) * 60, 44 + r() * 22, 0.34 + r() * 0.2]);
    for (k = 0; k < pos.length; k++) {
      var p = pos[k];
      if (k && Math.abs(p[0] - 1420) < 190 && Math.abs(p[1] - 540) < 190) continue;
      S.mini("mi:t" + k, "mirror", p[0], p[1], p[2], { n: k ? 640 : 2300, a: p[3], d: k ? 0.5 + k * 0.12 : 0, c: k ? 0 : 0, s: k ? 1.9 : 2.2 });
    }
    S.free({ a: 0.26 });
  };
  SC["mirror-3"] = function (S, T, b) {
    L(T, { max: 62, lines: 4 });
    S.g("mi:axis", 900, axis, { c: 1, s: 2.2, w: 0.4 });
    S.g("mi:L", 4200, blobs(1, false), { s: 2.1, w: 6, a: 0.8 });
    S.g("mi:R", 4200, structure, { s: 2.4, w: 0.6, c: 2, d: 1.4, du: 0.7 });
    S.g("mi:flat", 3400, blobs(1.36, true, 96), { c: 3, s: 2.2, w: 7, a: 0.62, d: 0.1, dj: 0.5 });
    S.free({ a: 0.28 });
  };

  var AY0 = 210, AY1 = 870;
  function front(y, dents) {
    var f = 1392 + 26 * Math.sin(y * 0.021 + 1);
    if (dents) for (var k = 0; k < dents.length; k += 2) { var d = (y - dents[k]) / 30; f -= dents[k + 1] * Math.exp(-d * d); }
    return f;
  }
  function plan(dents) { return function (o, u, r) { var y = AY0 + (AY1 - AY0) * r(), f = front(y, dents); o.x = f - (f - 1040) * Math.pow(r(), 1.8); o.y = y; }; }
  function pile(dents, gap) { return function (o, u, r) { var y = AY0 + (AY1 - AY0) * r(), f = front(y, dents); o.x = f + gap + 50 * r() * r(); o.y = y; }; }
  var DENTS = [330, 70, 560, 96, 760, 60];
  function lanes(S, name, n, yf, xf, opt) {
    for (var k = 0; k < n; k++) {
      var y0 = AY0 + 30 + k * (AY1 - AY0 - 60) / (n - 1), tgt = yf(k, y0);
      S.flow(name + k, opt.n || 330, Pth.bez(1910, y0, 1760, y0, 1640, tgt[1], tgt[0], tgt[1]), { v: opt.v || 80, off: 7, a: opt.a || 0.8, s: 2.1, c: opt.c || 0, d: opt.d || 0 });
    }
  }
  SC["adversary-1"] = function (S, T, b) {
    L(T, { max: 70, lines: 4 });
    prompt(T, b, 110, 908, 820);
    S.g("ad:plan", 5200, plan(DENTS), { s: 2.2, wx: 9, wy: 0.8, coh: 0.5, a: 0.85 });
    S.g("ad:core", 700, G.disc(1180, 500, 44), { c: 2, s: 2.4, wx: 9, wy: 1, coh: 0.5, a: 0.5 });
    S.g("ad:pile", 2600, pile(DENTS, 12), { s: 2.2, wx: 9, wy: 1.5, coh: 0.5, c: 1, d: 0.6 });
    lanes(S, "ad:l", 9, function (k, y) { return [front(y, DENTS) + 30, y]; }, null, { d: 0.5 });
    S.free({ a: 0.26 });
  };
  SC["adversary-2"] = function (S, T, b) {
    L(T, { max: 84 });
    S.g("ad:plan", 5200, plan(null), { s: 2.2, w: 1, a: 0.85 });
    S.g("ad:core", 700, G.disc(1180, 500, 44), { c: 2, s: 2.4, w: 1, a: 0.5 });
    S.g("ad:pile", 2600, G.arc(1215, 540, 330, 400, -1.25, 1.25, 16), { s: 2.4, w: 1, c: 1 });
    for (var k = 0; k < 9; k++) {
      var y0 = AY0 + 30 + k * (AY1 - AY0 - 60) / 8, up = k < 4.5 ? -1 : 1;
      S.flow("ad:d" + k, 330, Pth.bez(1910, y0, 1740, y0, 1640, y0 + up * 40, 1560 - Math.abs(k - 4) * 30, 540 + up * (480 + Math.abs(k - 4) * 14)), { v: 80, off: 7, a: 0.7, s: 2.1 });
    }
    S.free({ a: 0.26 });
  };
  SC["adversary-3"] = function (S, T, b) {
    L(T, { max: 62, lines: 4 });
    var D3 = [500, 150], lobe = G.disc(1330, 905, 62, 40);
    S.g("ad:plan", 5200, function (o, u, r) { if (u < 0.1) { lobe(o, u, r); return; } plan(D3)(o, u, r); }, { s: 2.2, w: 1.2, a: 0.85 });
    S.g("ad:core", 700, G.ring(1160, 500, 62, 6), { c: 2, s: 2.5, w: 0.6, a: 1, d: 1.3 });
    S.g("ad:pile", 2600, G.pick(pile(D3, 10), function (o) { return Math.abs(o.y - 500) < 150; }), { s: 2.2, w: 1.5, c: 1, d: 1.5 });
    for (var k = 0; k < 9; k++) {
      var y0 = AY0 + 30 + k * (AY1 - AY0 - 60) / 8, wrong = k > 5;
      if (wrong) S.flow("ad:x" + k, 330, Pth.bez(1910, y0, 1760, y0, 1560, 930, 1400, 912), { v: 80, off: 7, a: 0.62, s: 2.1, c: 3, d: 0.1 });
      else S.flow("ad:r" + k, 330, Pth.bez(1910, y0, 1760, y0, 1560, 500 + (k - 2.5) * 26, front(500 + (k - 2.5) * 26, D3) + 26, 500 + (k - 2.5) * 26), { v: 80, off: 7, a: 0.85, s: 2.1, d: 1.5 });
    }
    S.g("ad:thr", 420, function (o, u, r) { o.x = 1118 + 240 * u; o.y = 590 + (r() - 0.5) * 3; if (((u * 20) | 0) % 2) o.a = 0; }, { c: 2, s: 2.2, w: 0.5, d: 1.8 });
    S.free({ a: 0.26 });
  };

  var LB = { x: 1420, y: 500, s: 380 }, SY = [], PULL = [2, 15, 21], HOLLOW = 10, SEG = [[1100, 1236], [1268, 1404], [1436, 1572], [1604, 1740]], SYN = 946;
  (function () { for (var k = 0; k < 3; k++) SY.push(LB.y + E.shelfY[k] * LB.s); })();
  function spineX(q) { return LB.x + (-0.8 + (q % 9) * 0.2) * LB.s; }
  function spineBox(q) { var k = (q / 9) | 0, h = E.spineH(k, q % 9) * LB.s, x = spineX(q); return [x - 21, SY[k] - 8 - h, x + 21, SY[k] - 8]; }
  function spines(mode) {
    return function (o, u, r) {
      for (var t = 0; t < 30; t++) { E.spines(o, u, r); if (mode !== 3 || o.q !== HOLLOW) break; }
      var q = o.q, pulled = mode && PULL.indexOf(q) >= 0;
      o.x = LB.x + o.x * LB.s; o.y = LB.y + o.y * LB.s;
      if (pulled) { o.y -= 24; o.c = mode === 3 ? 2 : 1; o.s = 2.5; }
    };
  }
  function thread(q, seg) { var bx = spineBox(q), k = (q / 9) | 0, sx = (SEG[seg][0] + SEG[seg][1]) / 2; return Pth.bez(spineX(q), bx[3] - 20, spineX(q) + 20, SY[k] + 90, sx, SYN - 150, sx, SYN - 14); }
  function boards(S) { S.g("li:boards", 1500, at(E.boards, LB.x, LB.y, LB.s), { s: 2.3, w: 0.5, c: 1 }); }
  SC["librarian-1"] = function (S, T, b) {
    L(T, { max: 84 });
    prompt(T, b, 110, 880, 820);
    boards(S);
    S.g("li:spines", 7000, spines(1), { s: 2.1, w: 0.8, a: 0.85 });
    for (var k = 0; k < 3; k++) {
      S.flow("li:f" + k, 260, thread(PULL[k], k), { v: 60, off: 3, a: 0.8, s: 2, d: 0.9 + k * 0.3 });
      S.g("li:syn" + k, 420, G.seg(SEG[k][0], SYN, SEG[k][1], SYN, 7), { s: 2.3, c: 1, w: 0.6, d: 1.5 + k * 0.3 });
    }
    S.free({ a: 0.27 });
  };
  SC["librarian-2"] = function (S, T, b) {
    L(T, { max: 96 });
    boards(S);
    var sp = spines(0), ey = at(E.eye, LB.x, LB.y + 30, 350);
    S.g("li:spines", 7000, function (o, u, r) { if (((u * 7000) | 0) % 2) { ey(o, u, r); o.a = 0.6; o.w = 2.5; } else { sp(o, u, r); o.a = 0.5; o.w = 3.5; } }, { s: 2.1, dj: 0.9 });
    S.free({ a: 0.27 });
  };
  SC["librarian-3"] = function (S, T, b) {
    L(T, { max: 68, lines: 3 });
    boards(S);
    S.g("li:spines", 7000, spines(3), { s: 2.1, w: 0.8, a: 0.85 });
    var hb = spineBox(HOLLOW);
    for (var k = 0; k < 3; k++) {
      S.flow("li:f" + k, 260, thread(PULL[k], k), { v: 60, off: 3, a: 0.9, s: 2.1, c: 2, d: 1.4 });
      S.g("li:syn" + k, 420, G.seg(SEG[k][0], SYN, SEG[k][1], SYN, 7), { s: 2.3, c: 1, w: 0.6 });
    }
    S.g("li:hollow", 620, G.frame(hb[0] + 4, hb[1] - 44, hb[2] + 22, hb[3] - 44, 3), { c: 3, s: 2.3, w: 0.8, d: 0.1 });
    S.flow("li:fx", 260, thread(HOLLOW, 3), { v: 60, off: 3, a: 0.8, s: 2, c: 3, d: 0.3 });
    S.g("li:synx", 420, G.seg(SEG[3][0], SYN, SEG[3][1], SYN, 7), { s: 2.3, c: 3, w: 0.6, d: 0.5 });
    S.free({ a: 0.27 });
  };

  var LN = { x: 1335, y: 500, r: 165 }, DOC = { x0: 1010, x1: 1420, y0: 190, y1: 870, n: 15 }, CY = [330, 470, 610], CX = 1610;
  var docRows = G.rows(DOC.x0, DOC.y0, DOC.x1, DOC.y1, DOC.n, 4, [1, 0.94, 1, 0.88, 1, 0.97, 0.7, 1, 0.92, 1, 0.85, 1, 0.96, 1, 0.5], true);
  function inLens(o, m) { var dx = o.x - LN.x, dy = o.y - LN.y, rr = LN.r + (m || 0); return dx * dx + dy * dy < rr * rr; }
  function doc(mark) {
    var g = G.pick(docRows, function (o) { return !inLens(o, 12); });
    return function (o, u, r) { g(o, u, r); if (mark && (o.q === 1 || o.q === 12) && o.x > 1150) { o.c = 2; o.s = 2.5; } };
  }
  function lens(S, a) {
    S.g("in:ring", 2300, G.ring(LN.x, LN.y, LN.r, 7), { s: 2.5, c: 1, w: 0.7, a: a });
    S.g("in:handle", 900, G.seg(LN.x + 122, LN.y + 122, LN.x + 232, LN.y + 232, 15), { s: 2.5, c: 1, w: 0.7, a: a });
  }
  var magRows = G.pick(G.rows(LN.x - 150, LN.y - 96, LN.x + 150, LN.y + 96, 4, 7, [1, 0.9, 1, 0.7], true), function (o) { return inLens(o, -22); });
  function concl(S, k, c, a, d) {
    S.g("in:c" + k, 760, G.mix([1, G.disc(CX + 12, CY[k], 11), 5, G.box(CX + 40, CY[k] - 9, CX + 40 + [200, 150, 180][k], CY[k] + 9)]), { s: 2.4, c: c, w: 0.6, a: a, d: d });
  }
  SC["interpreter-1"] = function (S, T, b) {
    L(T, { max: 84 });
    prompt(T, b, 110, 908, 820);
    S.g("in:doc", 5200, doc(false), { s: 2, w: 0.7, a: 0.8, du: 1 });
    lens(S, 1);
    S.g("in:mag", 1500, magRows, { s: 2.6, c: 1, w: 0.8, d: 0.7 });
    for (var k = 0; k < 3; k++) {
      concl(S, k, 1, 1, 1.4 + k * 0.25);
      S.flow("in:o" + k, 200, Pth.bez(LN.x + LN.r + 6, LN.y, 1540, LN.y, 1540, CY[k], CX - 6, CY[k]), { v: 60, off: 3, a: 0.7, s: 2, d: 1.2 + k * 0.25 });
    }
    S.flow("in:q", 240, SK.qpath("interpreter", 110, 908, 820, 1004, 950, 1004, 880), { c: 2, v: 90, off: 4, s: 2.3, a: 0.9, d: 1.2 });
    S.free({ a: 0.27 });
  };
  SC["interpreter-2"] = function (S, T, b) {
    L(T, { max: 84 });
    S.mini("in:mid", "interpreter", 1425, 540, 150, { n: 3600, a: 0.5, w: 5, c: 4 });
    S.mini("in:nbL", "librarian", 1160, 330, 125, { n: 3400, a: 0.92, d: 0.4 });
    S.mini("in:nbR", "tutor", 1690, 760, 135, { n: 3000, a: 0.92, d: 0.7 });
    S.flow("in:lk1", 420, Pth.bez(1360, 470, 1300, 420, 1290, 380, 1250, 350), { v: 26, off: 12, a: 0.5, s: 1.9, c: 4 });
    S.flow("in:lk2", 420, Pth.bez(1500, 610, 1560, 660, 1570, 700, 1620, 730), { v: 26, off: 12, a: 0.5, s: 1.9, c: 4 });
    T.put("lab ink", ST.librarian.name, { x: 1010, y: 476, w: 300, align: "center", delay: 0.6, clear: false });
    T.put("lab ink", ST.tutor.name, { x: 1540, y: 876, w: 300, align: "center", delay: 0.9, clear: false });
    S.free({ a: 0.27 });
  };
  SC["interpreter-3"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 1700, max: 90, lines: 1, items: false });

    var keys = ["librarian", "tutor", "interpreter"], ys = [430, 640, 850], LX = 330, LY = 662, RX = LX + 0.64 * 190 + 12, RY = LY - 0.12 * 190;
    S.mini("in:b2", "interpreter", LX, LY, 190, { n: 5200, a: 1, s: 2.3, w: 0.8 });
    for (var k = 0; k < 3; k++) {
      var on = k === 2;
      S.flow("in:br" + k, 360, Pth.bez(RX, RY, RX + 110, RY, 560, ys[k], 668, ys[k]), { c: on ? 2 : 4, v: 40, off: 3, a: on ? 0.95 : 0.7, s: on ? 2.3 : 2, d: 0.5 + k * 0.35 });
      if (on) S.g("in:b2dot", 420, G.disc(712, ys[k], 15), { c: 2, s: 2.6, w: 2, d: 1.3 });
      else S.mini("in:b" + k, keys[k], 716, ys[k], 44, { n: 800, a: 0.62, d: 0.6 + k * 0.35 });
      if (b.items && b.items[k]) T.put("item", b.items[k], { x: 800, yc: ys[k], y: 0, w: 1070, size: 44, delay: 0.6 + k * 0.35, o: on ? 1 : 0.78 });
    }
    S.free({ a: 0.26 });
  };
  SC["interpreter-4"] = function (S, T, b) {
    L(T, { max: 112, subSize: 34 });
    S.g("in:doc", 700, doc(false), { s: 1.8, w: 5, a: 0.2, c: 4, dj: 1.2 });
    S.freeN("in:gone", 4500, { a: 0.3, d: 0.5 });
    lens(S, 1);
    S.freeN("in:maggone", 1500, { a: 0.3, d: 0.9 });
    for (var k = 0; k < 3; k++) {
      concl(S, k, 1, 1, 0);
      S.flow("in:o" + k, 200, Pth.bez(LN.x + LN.r + 6, LN.y, 1540, LN.y, 1540, CY[k], CX - 6, CY[k]), { v: 60, off: 3, a: 0.7, s: 2 });
    }
    S.free({ a: 0.3 });
  };
  SC["interpreter-5"] = function (S, T, b) {
    L(T, { max: 66, lines: 4, subSize: 34 });
    S.g("in:doc", 5200, doc(true), { s: 2, w: 0.7, a: 0.8, dj: 0.9 });
    lens(S, 1);
    S.g("in:mag", 1500, magRows, { s: 2.6, c: 1, w: 0.8, d: 0.5 });
    for (var k = 0; k < 3; k++) {
      concl(S, k, k === 1 ? 3 : 1, k === 1 ? 0.5 : 1, 0);
      S.flow("in:o" + k, 200, Pth.bez(LN.x + LN.r + 6, LN.y, 1540, LN.y, 1540, CY[k], CX - 6, CY[k]), { v: 60, off: 3, a: 0.5, s: 2, c: 4 });
    }
    var rowY = function (q) { return DOC.y0 + (DOC.y1 - DOC.y0) * q / (DOC.n - 1); };
    S.flow("in:t0", 520, Pth.bez(CX + 20, CY[0] - 16, 1640, 200, 1520, rowY(1) - 30, DOC.x1 + 10, rowY(1)), { c: 2, v: 55, off: 2.5, s: 2.3, a: 0.95, d: 1 });
    S.flow("in:t2", 520, Pth.bez(CX + 20, CY[2] + 16, 1640, 800, 1520, rowY(12) + 40, DOC.x1 + 10, rowY(12)), { c: 2, v: 55, off: 2.5, s: 2.3, a: 0.95, d: 1.3 });
    S.g("in:t1", 300, function (o, u, r) { o.x = CX - 14 - 70 * u; o.y = CY[1] + 28 + 46 * u + (r() - 0.5) * 3; if (((u * 9) | 0) % 2) o.a = 0; o.a *= 1 - u * 0.8; }, { c: 3, s: 2.1, w: 1.5, a: 0.8, d: 1.6 });
    S.free({ a: 0.27 });
  };

  var BK = { ly0: 60, lx1: 640, rx0: 1280, rx1: 1860, top: 770, bot: 1050 }, DECK = 748;
  function bankL(holes) {
    return function (o, u, r) {
      for (var t = 0; t < 30; t++) {
        var x = BK.ly0 + (BK.lx1 - BK.ly0) * r(), y = BK.top + (BK.bot - BK.top) * r();
        if (r() < 0.5) x = Math.round(x / 36) * 36 + 4; else y = Math.round((y - BK.top) / 36) * 36 + BK.top;
        if (y < BK.top + 3 * Math.sin(x * 0.02)) continue;
        o.x = x; o.y = y;
        if (!holes || (Math.pow(x - 250, 2) + Math.pow(y - 900, 2) > 8000 && Math.pow(x - 520, 2) + Math.pow(y - 840, 2) > 5000)) return;
      }
    };
  }
  function bankR(holes) {
    return function (o, u, r) {
      for (var t = 0; t < 30; t++) {
        var x = BK.rx0 + (BK.rx1 - BK.rx0) * r(), k = (r() * 9) | 0, y = BK.top + 8 + k * 32 + 12 * Math.sin(x * 0.024 + k * 1.1);
        o.x = x; o.y = y;
        if (!holes || (Math.pow(x - 1450, 2) + Math.pow(y - 880, 2) > 7000 && Math.pow(x - 1720, 2) + Math.pow(y - 950, 2) > 6000)) return;
      }
    };
  }
  var bridge = G.mix([3, G.seg(560, DECK, 1360, DECK, 5), 3.4, G.arc(960, 1010, 330, 256, PI + 0.12, TAU - 0.12, 5),
    1.6, function (o, u, r) { var x = 700 + 65 * ((r() * 9) | 0), d = (x - 960) / 330; o.x = x + (r() - 0.5) * 3; o.y = DECK + (1010 - 256 * Math.sqrt(Math.max(0, 1 - d * d)) - DECK) * r(); }]);
  function cross(u, o) { o.x = 180 + 1560 * u; o.y = DECK - 16 - 26 * Math.sin(u * PI); }
  function TW(T) { return T.col({ x: 110, y: 84, w: 1700, max: 90, lines: 2, prompt: true }); }
  SC["translator-1"] = function (S, T, b) {
    TW(T);
    S.g("tr:L", 3600, bankL(false), { s: 2, w: 0.5, a: 0.8 });
    S.g("tr:R", 3600, bankR(false), { s: 2, w: 2, a: 0.8 });
    S.g("tr:bridge", 3800, bridge, { s: 2.3, c: 1, w: 0.5, d: 0.5, du: 1 });
    S.flow("tr:x", 900, cross, { v: 70, off: 7, a: 0.9, s: 2.3, c: 2, d: 1.4 });
    S.freeN("tr:river", 1500, { x0: 650, x1: 1270, y0: 900, y1: 1070, sp: 30, bx: 26, a: 0.3, soft: 30 });
    S.free({ a: 0.24 });
  };
  SC["translator-2"] = function (S, T, b) {
    TW(T);
    S.g("tr:L", 3600, bankL(true), { s: 2, w: 0.5, a: 0.8 });
    S.g("tr:R", 3600, bankR(true), { s: 2, w: 2, a: 0.8 });
    S.g("tr:bridge", 700, function (o, u, r) { o.x = 640 + 640 * u; o.y = DECK - 30 * Math.sin(u * PI) + (r() - 0.5) * 3; if (((u * 30) | 0) % 2) o.a = 0; }, { s: 2, c: 4, a: 0.6, w: 1.5 });
    S.freeN("tr:bgone", 3100, { a: 0.3 });
    S.freeN("tr:xgone", 900, { a: 0.3 });
    S.freeN("tr:river", 1500, { x0: 650, x1: 1270, y0: 900, y1: 1070, sp: 30, bx: 26, a: 0.3, soft: 30 });
    S.free({ a: 0.24 });
  };
  SC["translator-3"] = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1700, max: 68, lines: 2 });
    S.g("tr:L", 3600, bankL(false), { s: 2, w: 0.5, a: 0.8 });
    S.g("tr:R", 3600, bankR(false), { s: 2, w: 2, a: 0.8 });
    S.g("tr:bridge", 3800, bridge, { s: 2.3, c: 1, w: 0.5, d: 1.3, du: 0.6 });
    S.flow("tr:x", 900, cross, { v: 70, off: 7, a: 0.9, s: 2.3, c: 0, d: 1.8 });
    S.freeN("tr:river", 1500, { x0: 650, x1: 1270, y0: 900, y1: 1070, sp: 30, bx: 26, a: 0.3, soft: 30 });

    S.g("tr:cari", 1500, function (o, u, r) { var x = 1420 + 330 * r(), k = (r() * 3) | 0; o.x = x; o.y = 560 + k * 44 + 22 * (Math.abs(((x - 1420) / 55) % 2 - 1) * 2 - 1) * 0.6; }, { c: 3, a: 0.55, s: 2.2, w: 2.5, d: 0.1 });
    S.flow("tr:xx", 700, Pth.bez(700, DECK - 20, 960, 690, 1200, 560, 1420, 590), { v: 60, off: 6, a: 0.6, s: 2.1, c: 3, d: 0.2 });
    S.g("tr:maps", 2000, G.mix([1, G.frame(BK.ly0 + 20, BK.top - 34, BK.lx1 + 10, BK.bot - 20, 3), 1, G.frame(BK.rx0 - 10, BK.top - 34, BK.rx1 - 20, BK.bot - 20, 3),
      0.25, G.disc(566, DECK, 12), 0.25, G.disc(1354, DECK, 12)]), { c: 2, s: 2.4, w: 0.5, d: 1.5, du: 0.8 });
    S.free({ a: 0.24 });
  };

  var SL = { x0: 1080, x1: 1790, y0: 560, y1: 920, n: 7 };
  var sRows = G.rows(SL.x0, SL.y0, SL.x1, SL.y1, SL.n, 4, [1, 0.96, 1, 0.9, 1, 0.97, 0.55], true);
  function isInv(o) { return G.hash(o.q * 2.1 + 0.3, o.k * 3.7 + 1.1) < 0.34; }
  function scat(o, u, r) {
    var k = (r() * 7) | 0, a = r() * TAU, q = Math.pow(r(), 0.7) * (34 + 44 * G.hash(k, 3));
    o.x = 1140 + k * 98 + 30 * G.hash(k, 9) + Math.cos(a) * q * 1.5; o.y = 230 + 110 * G.hash(k, 5) + Math.sin(a) * q;
  }
  function funnel(S, d) {
    for (var k = 0; k < 3; k++) S.flow("sc:f" + k, 300, Pth.bez(1230 + k * 200, 380, 1250 + k * 180, 450, 1300 + k * 130, 480, 1330 + k * 110, SL.y0 - 16), { v: 50, off: 9, a: 0.6, s: 1.9, d: d });
  }
  SC["scribe-1"] = function (S, T, b) {
    L(T, { max: 84 });
    prompt(T, b, 110, 908, 820);
    S.g("sc:scatter", 3600, scat, { s: 2.1, w: 5, a: 0.85, c: 0 });
    S.g("sc:lines", 4400, G.pick(sRows, function (o) { return !isInv(o); }), { s: 2.2, w: 0.5, d: 0.8, du: 1 });
    S.g("sc:inv", 1700, G.pick(sRows, isInv), { s: 2.2, w: 0.5, d: 0.8, du: 1 });
    funnel(S, 0.5);
    S.free({ a: 0.27 });
  };
  SC["scribe-2"] = function (S, T, b) {
    L(T, { max: 112 });
    var big = G.rows(1010, 120, 1880, 990, 22, 3, [1, 0.97, 0.93, 1, 0.6, 1, 0.95, 1, 0.9, 0.4], true);
    S.g("sc:scatter", 3600, big, { s: 2, w: 0.8, a: 0.5, c: 4, dj: 1 });
    S.g("sc:lines", 4400, big, { s: 2, w: 0.8, a: 0.5, c: 4, dj: 1 });
    S.g("sc:inv", 1700, big, { s: 2, w: 0.8, a: 0.5, c: 4, dj: 1 });
    S.free({ a: 0.24 });
  };
  SC["scribe-3"] = function (S, T, b) {
    L(T, { max: 62, lines: 4 });
    S.g("sc:scatter", 1300, scat, { s: 2.1, w: 5, a: 0.8 });
    S.freeN("sc:hollow", 2300, { a: 0.3 });
    S.g("sc:lines", 4400, G.pick(sRows, function (o) { return !isInv(o); }), { s: 2.2, w: 0.5 });
    S.g("sc:inv", 1700, function (o, u, r) { G.pick(sRows, isInv)(o, u, r); o.y -= 5; }, { s: 2.2, w: 1.6, c: 3, d: 0.2 });
    funnel(S, 0);
    S.g("sc:mark", 1100, function (o, u, r) { G.pick(sRows, isInv)(o, u, r); o.y += 13; }, { s: 2.1, w: 0.4, c: 2, d: 1.5, du: 0.8 });
    S.g("sc:fmt", 1300, G.frame(SL.x0 - 34, SL.y0 - 36, SL.x1 + 34, SL.y1 + 40, 3), { s: 2.3, w: 0.4, c: 2, d: 1.3, du: 0.8 });
    S.free({ a: 0.27 });
  };

  var FY = { x: 1160, y: 590, s: 185 }, FT = { x: 1640, y: 540, s: 255 };
  function mouth(f, flip) { return [f.x + (flip ? -0.66 : 0.66) * f.s, f.y + 0.52 * f.s]; }
  function talk(S, d) {
    var a = mouth(FY, false), c = mouth(FT, true);
    S.flow("si:say", 300, Pth.bez(a[0] + 8, a[1], a[0] + 70, a[1] - 90, c[0] - 70, c[1] - 90, c[0] - 8, c[1]), { c: 2, v: 46, off: 4, s: 2.2, d: d });
    S.flow("si:reply", 300, Pth.bez(c[0] - 8, c[1] + 14, c[0] - 70, c[1] + 110, a[0] + 70, a[1] + 110, a[0] + 8, a[1] + 14), { v: 46, off: 4, s: 2.2, d: d + 0.4 });
  }
  SC["simulator-1"] = function (S, T, b) {
    L(T, { max: 84 });
    prompt(T, b, 110, 880, 820);
    S.g("si:you", 2400, at(E.face, FY.x, FY.y, FY.s), { s: 2.2, c: 2, a: 0.8, w: 1 });
    S.g("si:them", 6200, at(E.face, FT.x, FT.y, -FT.s, FT.s), { s: 2.3, w: 1.2, d: 0.5, dj: 1.1, st: 0.55 });
    talk(S, 1.6);
    S.free({ a: 0.27 });
  };
  SC["simulator-2"] = function (S, T, b) {
    L(T, { max: 84 });
    S.g("si:you", 2400, at(E.face, 1420, 560, 120), { s: 2.2, c: 2, a: 0.8, w: 1 });
    for (var k = 0; k < 5; k++) {
      var a = -PI / 2 + k * TAU / 5, x = 1420 + 330 * Math.cos(a), y = 560 + 330 * Math.sin(a);
      S.g("si:mask" + k, 1240, at(E.face, x, y, (x > 1420 ? -1 : 1) * (86 + 12 * (k % 2)), 86 + 12 * (k % 2), (k - 2) * 0.16), { s: 2.1, wx: 2, wy: 13, coh: 0.42 + k * 0.045, cph: k * 1.3, a: 0.85, d: 0.2 + k * 0.2 });
    }
    S.free({ a: 0.27 });
  };
  SC["simulator-3"] = function (S, T, b) {
    L(T, { max: 62, lines: 4 });
    S.g("si:you", 2400, at(E.face, FY.x, FY.y, FY.s), { s: 2.2, c: 2, a: 0.8, w: 1 });
    S.g("si:them", 6200, at(E.face, FT.x, FT.y, -FT.s, FT.s), { s: 2.3, w: 1.2, d: 1.5, dj: 0.8 });
    talk(S, 2);
    S.g("si:blank", 2000, at(E.blank, FT.x + 60, FT.y - 10, 250), { c: 3, a: 0.5, s: 2.2, w: 4, d: 0.1 });
    for (var k = 0; k < 3; k++) {
      var lx = FT.x - 70 + k * 78;
      S.flow("si:load" + k, 420, Pth.line(lx, 40, lx, FT.y - 228 + Math.abs(k - 1) * 14), { c: 2, v: 60, off: 3.5, s: 2.3, d: 1.3 + k * 0.15 });
    }
    S.free({ a: 0.27 });
  };

  function cometPath(u, o) { o.x = -500 + 2900 * u; o.y = 1250 - 1500 * u + 260 * Math.sin(u * PI) * 0.6; }
  function comet(S, tailN, a) {

    S.flow("mu:tail", tailN, cometPath, { v: 0, u0: 0.26, u1: 0.72, off: 78, a: a, s: 2.1, w: 5,
      taper: function (u) { return 0.05 + Math.pow(1 - u, 1.3); }, aFn: function (u) { return 0.12 + 0.88 * Math.pow(u, 2.2); }, dj: 0.9 });
    S.flow("mu:head", 900, cometPath, { v: 0, u0: 0.716, u1: 0.728, off: 9, a: 1, s: 3, c: 1, w: 1.6 });
  }
  SC["muse-1"] = function (S, T, b) {
    L(T, { max: 90, w: 800 });
    prompt(T, b, 110, 908, 820);
    comet(S, 7000, 0.95);
    S.free({ a: 0.3, hi: 0.09 });
  };
  SC["muse-2"] = function (S, T, b) {
    L(T, { max: 90, w: 800 });
    comet(S, 7000, 0.95);
    var o2 = { x: 0, y: 0 };
    S.g("mu:grid", 4200, function (o, u, r) {
      if (u < 0.3) { var t = u / 0.3; if (t < 0.5) { o.x = 1010 + 860 * t * 2; o.y = 960; } else { o.x = 1010; o.y = 960 - 800 * (t - 0.5) * 2; } o.c = 0; o.a = 0.9; return; }
      for (var q = 0; q < 20; q++) {
        var gx = 1010 + 78 * (1 + ((r() * 11) | 0)), gy = 960 - 78 * (1 + ((r() * 10) | 0)), l = (r() - 0.5) * 22;
        if (r() < 0.5) { o.x = gx + l; o.y = gy; } else { o.x = gx; o.y = gy + l; }
        cometPath((gx + 500) / 2900, o2);
        if (Math.abs(gy - o2.y) > 110) return;
      }
    }, { c: 4, a: 0.75, s: 2, w: 0.5, d: 0.3, du: 0.8 });
    S.free({ a: 0.28, hi: 0.07 });
  };
  SC["muse-3"] = function (S, T, b) {
    L(T, { max: 70, w: 820 });
    comet(S, 1500, 0.5);
    S.freeN("mu:noise", 5500, { a: 0.5, hi: 0.2, sp: 34 });
    for (var k = 0; k < 4; k++) {
      (function (k) {
        S.flow("mu:st" + k, 1300, function (u, o) { o.x = -40 + 2000 * u; o.y = 850 + k * 56 + 18 * Math.sin(u * 8 + k * 1.3); }, { v: k % 2 ? 9 : -9, off: 8, a: 0.34, s: 2, c: 0, d: 1.2, dj: 1 });
      })(k);
    }
    S.free({ a: 0.3, hi: 0.1 });
  };

  var NB = 7, BY0 = 610, BDY = 66;
  function band(k) { return function (u, o) { var x = -50 + 2020 * u; o.x = x; o.y = BY0 + k * BDY + 20 * Math.sin(x * 0.0042 + k * 1.3) + 9 * Math.sin(x * 0.011 + k * 2.1); }; }
  var NUG = [];
  (function () { var o = { x: 0, y: 0 }; for (var k = 0; k < NB; k++) { var u = [0.2, 0.62, 0.38, 0.84, 0.13, 0.52, 0.74][k]; band(k)(u, o); NUG.push([o.x, o.y - 2]); } })();
  function strata(S, speed, a) {
    for (var k = 0; k < NB; k++) S.flow("mn:b" + k, 1500, band(k), { v: (k % 2 ? -1 : 1) * speed * (0.8 + 0.1 * k), off: 11, a: Math.min(1, a * (0.8 + 0.4 * G.hash(k, 2))), s: 2.3, w: 1.5, dj: 0.9 });
  }
  function MT_(T, o) { o = o || {}; return T.col({ x: 110, y: 84, w: o.w || 1240, max: o.max || 90, lines: o.lines || 2, prompt: !!o.prompt, subSize: 34, subW: o.subW }); }
  SC["miner-1"] = function (S, T, b) {
    MT_(T, { prompt: true, max: 100, subW: 1200 });
    strata(S, 9, 0.9);
    for (var k = 0; k < NB; k++) S.g("mn:n" + k, 130, G.disc(NUG[k][0], NUG[k][1], 9), { c: 1, s: 3, w: 1.5, d: 1 + k * 0.15 });
    S.free({ a: 0.26, y1: 590 });
  };
  SC["miner-2"] = function (S, T, b) {
    MT_(T, { lines: 2, max: 78, w: 1500 });
    strata(S, 9, 0.6);
    for (var k = 0; k < NB; k++) {
      var x = 330 + k * 210, keep = k === 4;
      S.g("mn:n" + k, 130, G.disc(x, 505, keep ? 15 : 13), { c: keep ? 2 : 4, a: keep ? 1 : 0.5, s: keep ? 3 : 2.3, w: keep ? 1 : 3, d: 0.3 + k * 0.12 });
      S.g("mn:lift" + k, 110, function (o, u, r) { o.x = x + (r() - 0.5) * 2; o.y = 530 + (BY0 + k * 20 - 540) * u; if (((u * 12) | 0) % 2) o.a = 0; }, { c: keep ? 2 : 4, a: keep ? 0.8 : 0.4, s: 1.9, w: 0.5, d: 0.6 + k * 0.12 });
    }
    S.free({ a: 0.26, y1: 590 });
  };
  function contour(k) {
    return function (u, o) {
      var a = u * TAU, ry = 34 + k * 31, q = 1 + 0.16 * Math.sin(2 * a + k * 0.5) + 0.07 * Math.sin(3 * a + 1);
      o.x = 1190 + Math.cos(a) * ry * 2.05 * q + k * 9; o.y = 800 + Math.sin(a) * ry * q;
    };
  }
  SC["miner-3"] = function (S, T, b) {
    MT_(T, { lines: 2, max: 78, w: 1600 });
    for (var k = 0; k < NB; k++) S.flow("mn:c" + k, 1500, contour(k), { loop: true, v: (k % 2 ? -1 : 1) * 7, off: 5, a: 0.5 + 0.45 * G.hash(k, 2), s: 2.1, w: 1.2, dj: 1 });
    S.g("mn:one", 500, G.disc(380, 800, 15), { c: 2, s: 3, w: 1.5 });
    S.g("mn:onering", 420, G.ring(380, 800, 48, 3), { c: 4, a: 0.6, s: 2, w: 1 });
    T.put("lab", "browsing", { x: 230, y: 880, w: 300, align: "center", delay: 0.8, clear: false });
    T.put("lab amber", "mining", { x: 1040, y: 1020, w: 300, align: "center", delay: 1.2, clear: false });
    S.free({ a: 0.24 });
  };
  SC["miner-4"] = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1500, max: 96, lines: 1, itemSize: 34 });
    strata(S, 34, 0.85);
    for (var k = 0; k < NB; k++) {
      if (k === 3) S.g("mn:n" + k, 130, G.disc(NUG[k][0], NUG[k][1], 12), { c: 3, s: 3, w: 2, a: 1 });
      else S.g("mn:n" + k, 130, G.ring(NUG[k][0], NUG[k][1], 17, 2.5), { c: 3, s: 2, w: 1, a: 0.75 });
    }
    S.g("mn:halo", 900, G.mix([1, G.ring(NUG[3][0], NUG[3][1], 34, 4), 1, G.ring(NUG[3][0], NUG[3][1], 54, 5)]), { c: 3, s: 2.2, w: 2.5, a: 0.7, d: 0.4 });
    S.free({ a: 0.26, y1: 590 });
  };
  SC["miner-5"] = function (S, T, b) {
    MT_(T, { lines: 2, max: 78, w: 1180 });
    strata(S, 16, 0.75);
    var jx = 1420, jy = 150;
    for (var k = 0; k < NB; k++) {
      S.g("mn:n" + k, 130, G.disc(NUG[k][0], NUG[k][1], 10), { c: 2, s: 3, w: 0, a: 1, dj: 0.2 });
      S.g("mn:pin" + k, 170, G.mix([2, G.seg(NUG[k][0], NUG[k][1] - 12, NUG[k][0], NUG[k][1] - 58, 2), 2, G.ring(NUG[k][0], NUG[k][1] - 68, 10, 2.5)]), { c: 2, s: 2.3, w: 0, d: 0.5 + k * 0.12, dj: 0.2 });
      S.g("mn:e" + k, 190, G.mix([1, G.disc(jx + 44, jy + 62 + k * 40, 6), 5, G.seg(jx + 70, jy + 62 + k * 40, jx + 190 + 170 * G.hash(k, 7), jy + 62 + k * 40, 5)]), { c: 2, s: 2.2, w: 0.3, d: 1 + k * 0.12 });
    }
    S.g("mn:journal", 1200, G.frame(jx, jy, jx + 420, jy + 350, 3), { c: 2, s: 2.3, w: 0.3, d: 0.8, du: 0.6 });
    S.free({ a: 0.26, y1: 590 });
  };

  var NL = 6, LY0 = 650, LDY = 54, LX0 = 200, LX1 = 1730, GO = [1800, 785];
  function lane(k, dev, x0, x1) {
    return function (u, o) {
      var x = x0 + (x1 - x0) * u, g = (x - LX0) / (LX1 - LX0), y = LY0 + k * LDY;
      var s = g < 0.82 ? 0 : (g - 0.82) / 0.18; s = s * s * (3 - 2 * s);
      o.x = x; o.y = y + (GO[1] - y) * s * 0.78 * (dev ? 0 : 1) + (dev ? dev * Math.pow(g, 2.1) + 5 * Math.sin(g * 30 + k) : 0);
    };
  }
  function march(S, name, k, pf, n, opt) {
    S.flow(name + k, n, pf, { v: opt.v || 52, off: 2.5, a: opt.a === undefined ? 0.9 : opt.a, s: 2.2, c: opt.c || 0, d: opt.d || 0, dj: opt.dj === undefined ? 0.6 : opt.dj });
  }
  function ET(T, o) { o = o || {}; return T.col({ x: 110, y: 84, w: o.w || 1500, max: o.max || 84, lines: o.lines || 2, prompt: !!o.prompt, subSize: 34, subW: o.subW || 1300, items: false }); }
  function goal(S, c, a) { S.g("ex:goal", 700, G.mix([3, G.ring(GO[0], GO[1], 44, 5), 1, G.ring(GO[0], GO[1], 22, 3)]), { c: c, s: 2.4, w: 0.6, a: a }); }
  SC["executor-1"] = function (S, T, b) {
    ET(T, { prompt: true, max: 96 });
    S.g("you", 420, G.disc(150, GO[1], 16), { c: 2, s: 2.6, w: 2.5 });
    goal(S, 1, 1);
    for (var k = 0; k < NL; k++) {
      march(S, "ex:a", k, lane(k, 0, LX0, 640), 520, { d: 0.3 });
      march(S, "ex:m", k, lane(k, 0, 640, 1320), 760, { a: 0.26, d: 0.7 });
      march(S, "ex:z", k, lane(k, 0, 1320, LX1), 520, { d: 1.1 });
    }
    T.put("lab", "unwatched", { x: 780, y: 570, w: 400, align: "center", delay: 1.4, clear: false });
    S.free({ a: 0.24, y1: 620 });
  };
  SC["executor-2"] = function (S, T, b) {
    ET(T, { max: 78 });
    S.g("you", 420, G.disc(150, GO[1], 16), { c: 2, s: 2.6, w: 2.5 });
    var bx = { x0: 1420, y0: 640, x1: 1800, y1: 930 };
    S.g("ex:goal", 700, G.frame(bx.x0, bx.y0, bx.x1, bx.y1, 3), { c: 1, s: 2.5, w: 0.4 });
    for (var k = 0; k < NL; k++) {
      march(S, "ex:a", k, lane(k, 0, LX0, 640), 520, { a: 0.22 });
      march(S, "ex:m", k, lane(k, 0, 640, 1320), 760, { a: 0.22 });
      S.g("ex:z" + k, 520, G.rows(bx.x0 + 40, bx.y0 + 46 + k * 40, bx.x1 - 40, bx.y0 + 46 + k * 40, 1, 4, [k === 5 ? 0.55 : 1], true), { s: 2.2, w: 0.5, d: 0.5 });
    }
    S.g("ex:box2", 1300, G.frame(bx.x0 - 12, bx.y0 - 12, bx.x1 + 12, bx.y1 + 12, 2), { c: 1, s: 2.2, w: 0.4, d: 0.4, du: 0.6 });
    S.free({ a: 0.24, y1: 620 });
  };
  SC["executor-3"] = function (S, T, b) {
    ET(T, { max: 68, lines: 2, w: 1700 });
    var bw = 210, bh = 150, bx = 1560, ys = [600, 880];
    for (var q = 0; q < 2; q++) {
      var y = ys[q];
      S.g("ex:bx" + q, 1500, G.frame(bx, y - bh / 2, bx + bw, y + bh / 2, 3), { c: 1, s: 2.4, w: 0.4, d: q * 0.6 });
      S.g("ex:br" + q, 1700, G.rows(bx + 26, y - bh / 2 + 30, bx + bw - 26, y + bh / 2 - 30, 4, 3, [1, 0.9, 1, 0.5], true), { s: 2.1, w: 0.5, d: 0.2 + q * 0.6 });
      T.put("lab ink", ST[q ? "executor" : "genie"].name, { x: 110, y: y - 20, delay: 0.4 + q * 0.6, clear: false });
    }
    for (var k = 0; k < 9; k++) {
      var x = 480 + k * 118;
      S.g("ex:nd" + k, 330, G.frame(x - 17, ys[1] - 17, x + 17, ys[1] + 17, 3), { c: 0, a: 0.34 + 0.05 * k, s: 2.1, w: 1, d: 0.9 + k * 0.1, dj: 0.2 });
      S.g("ex:lk" + k, 160, function (o, u, r) { o.x = x + 24 + 70 * u; o.y = ys[1] + (r() - 0.5) * 3; if (((u * 8) | 0) % 2) o.a = 0; }, { c: 4, a: 0.5, s: 1.9, w: 0.5, d: 1 + k * 0.1 });
    }
    S.free({ a: 0.24 });
  };
  SC["executor-4"] = function (S, T, b) {
    ET(T, { max: 62, lines: 2, w: 1700, subW: 1500 });
    S.g("you", 420, G.disc(150, GO[1], 16), { c: 2, s: 2.4, w: 5, a: 0.3 });
    goal(S, 1, 0.9);
    for (var k = 0; k < NL; k++) {
      march(S, "ex:fa", k, lane(k, 150, LX0, 640), 520, {});
      march(S, "ex:fm", k, lane(k, 150, 640, 1320), 760, { a: 0.5 });
      march(S, "ex:fz", k, lane(k, 150, 1320, LX1 + 60), 520, { c: 3, a: 0.95, d: 0.8 });
    }
    S.free({ a: 0.24, y1: 600 });
  };
  var GX = [200, 710, 1220, 1730];
  SC["executor-5"] = function (S, T, b) {
    ET(T, { max: 74, lines: 1, w: 1700 });
    S.g("you", 420, G.disc(150, GO[1], 16), { c: 2, s: 2.6, w: 2.5 });
    goal(S, 2, 1);
    for (var k = 0; k < NL; k++) {
      for (var q = 0; q < 3; q++) {
        (function (k, q) {
          march(S, "ex:r" + q + "_", k, function (u, o) { o.x = GX[q] + 10 + (GX[q + 1] - GX[q] - 20) * u; o.y = LY0 + k * LDY + 46 * Math.pow(u, 1.8) * (q === 1 ? -1 : 1); }, 600, { d: 0.5 + q * 0.35 });
        })(k, q);
      }
    }
    for (var g = 0; g < 4; g++) {
      S.g("ex:gate" + g, 520, G.seg(GX[g], LY0 - 62, GX[g], LY0 + (NL - 1) * LDY + 62, 3.5), { c: 2, s: 2.5, w: 0.3, d: 0.3 + g * 0.35, du: 0.4 });
      if (b.items && b.items[g]) T.put("lab amber", b.items[g], { x: g === 0 ? 110 : g === 3 ? 1420 : GX[g] - 230, y: 0, yb: LY0 - 84, w: 460, align: g === 0 ? "left" : g === 3 ? "right" : "center", delay: 0.5 + g * 0.35, clear: false });
    }
    S.free({ a: 0.24, y1: 560 });
  };

  var TH = { x: 1425, y: 540 };
  function ring(S, r, off, a) { S.flow("th:ring", 7000, Pth.circ(TH.x, TH.y, r), { loop: true, v: 7, off: off, a: a, s: 2.2, w: 2, dj: 0.9 }); }
  function motes(S, half, n) { S.freeN("th:motes", n || 460, { x0: TH.x - half, x1: TH.x + half, y0: TH.y - half, y1: TH.y + half, sp: 9, soft: 50, c: 2, a: 0.8, hi: 0, s: 2.9 }); }
  SC["therapist-1"] = function (S, T, b) {
    L(T, { max: 78 });
    prompt(T, b, 110, 908, 820);
    ring(S, 310, 34, 0.9);
    motes(S, 150);
    S.flow("th:q", 240, SK.qpath("therapist", 110, 908, 820, 1150, 760, TH.x - 60, TH.y + 40), { c: 2, v: 70, off: 4, s: 2.3, a: 0.85, d: 1.2 });
    S.free({ a: 0.26 });
  };
  SC["therapist-2"] = function (S, T, b) {
    L(T, { max: 84 });
    ring(S, 235, 26, 0.6);
    motes(S, 110);
    S.g("th:veil", 3200, function (o, u, r) {
      var k = Math.min(2, (u * 3) | 0), t = u * 3 - k, a = k * TAU / 3 + 0.3 + t * 1.5, q = 372 + (r() - 0.5) * 22;
      o.x = TH.x + Math.cos(a) * q; o.y = TH.y + Math.sin(a) * q;
    }, { c: 4, a: 0.7, s: 2.2, w: 1.2, d: 0.4, du: 0.8 });
    S.free({ a: 0.26 });
  };
  SC["therapist-3"] = function (S, T, b) {
    L(T, { max: 68, lines: 3 });
    ring(S, 300, 40, 0.75);
    motes(S, 78, 300);
    for (var k = 0; k < 4; k++) {
      (function (k) {
        S.flow("th:sp" + k, 520, function (u, o) { var a = k * TAU / 4 + u * 2.6, q = 262 - 124 * u; o.x = TH.x + Math.cos(a) * q; o.y = TH.y + Math.sin(a) * q; }, { c: 3, v: 26, off: 9, a: 0.8, s: 2.2, d: 0.1 });
      })(k);
    }
    S.g("th:keep", 1700, G.ring(TH.x, TH.y, 124, 5), { c: 2, s: 2.6, w: 0.4, d: 1.4, du: 0.7 });
    S.free({ a: 0.26 });
  };
})();
