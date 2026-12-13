(function () {
  "use strict";
  var TAU = Math.PI * 2, B = window.BEATS, ST = window.STANCES;
  var KEYS = Object.keys(ST);
  function at(g, x, y, s, sy) { return G.at(g, x, y, s, sy); }
  function prompt(T, b, x, y, w) {
    return T.put("prompt", b.prompt, { x: x, y: y, w: w, typed: Math.min(1.5, b.prompt.length * 0.028), marker: "›", delay: 0.5 });
  }
  var QM = function () { return G.glyph("?", "400 330px Georgia, serif"); };

  var ends = {};
  function qpath(key, x, y, w, c2x, c2y, tx, ty) {
    var pe = ends[key] || (ends[key] = Type.promptEnd(ST[key].prompt, x, y, w));
    var x0 = pe.x + 46, y0 = pe.y + 4, xr = Math.max(x0 + 30, pe.xr + 40), L1 = xr - x0;
    var bz = Pth.bez(xr, y0, xr + Math.max(40, Math.min(150, (tx - xr) * 0.5)), y0, c2x, c2y, tx, ty);
    var o = { x: 0, y: 0 }, L2 = 0, lx = xr, ly = y0, i;
    for (i = 1; i <= 24; i++) { bz(i / 24, o); L2 += Math.sqrt((o.x - lx) * (o.x - lx) + (o.y - ly) * (o.y - ly)); lx = o.x; ly = o.y; }
    var f = L1 / (L1 + L2);
    return function (u, q) { if (u < f) { q.x = x0 + L1 * u / f; q.y = y0; } else bz((u - f) / (1 - f), q); };
  }
  window.SK = { at: at, prompt: prompt, QM: QM, KEYS: KEYS, qpath: qpath };

  var COLS = [330, 960, 1590];
  function three(S, y, s, a, w) {
    S.g("o:eye", 1700, at(E.eye, COLS[0], y, s * 1.12), { a: a, w: w, s: 2.2 });
    S.g("o:sheet", 1700, at(E.sheet, COLS[1], y, s * 0.92), { a: a, w: w, s: 2.2 });
    S.g("o:qm", 1700, at(QM(), COLS[2], y, s * 1.08), { a: a, w: w, s: 2.2 });
  }

  SC["open-1"] = function (S, T, b) {
    T.put("bigtype", b.line, { x: 247, y: 446, w: 1500, nowrap: true, typed: 1.9, delay: 0.5 });
    S.flow("o1:cur", 3000, function (u, o) { o.x = 40 + 1840 * u; o.y = 606 + 12 * Math.sin(u * 8.5); },
      { v: 44, off: 9, a: 0.9, s: 2.1, taper: function (u) { return 0.35 + 1.5 * u; }, d: 0.9, du: 1.4 });
    S.free({ a: 0.2, sp: 15 });
  };

  SC["open-2"] = function (S, T, b) {
    T.put("head", b.head, { x: 110, y: 92 });
    T.put("prompt", B[0].line, { x: 460, y: 150, w: 1000, align: "center" });
    three(S, 520, 138, 0.92, 1.5);
    for (var k = 0; k < 3; k++) {
      S.flow("o2:fan" + k, 520, Pth.bez(960, 222, 960, 320, COLS[k], 250, COLS[k], 372), { v: 70, off: 5, c: 2, a: 0.85, s: 2.1, d: 0.2 + k * 0.25 });
      if (b.items && b.items.join(" ") === b.line) T.put("line", b.items[k], { x: COLS[k] - 270, y: 716, w: 540, align: "center", size: 56, words: true, delay: 0.5 + k * 0.45 });
    }
    if (!(b.items && b.items.join(" ") === b.line)) T.col({ x: 260, w: 1400, y: 716, align: "center", head: false, max: 62 });
    S.free({ a: 0.24 });
  };

  SC["open-3"] = function (S, T, b) {
    for (var k = 0; k < 3; k++) {
      T.put("lab amber tight", B[0].line, { x: COLS[k] - 320, y: 128, w: 640, align: "center", delay: k * 0.12, nowrap: true });
      S.flow("o3:down" + k, 420, Pth.line(COLS[k], 184, COLS[k], 318), { v: 46, off: 4, c: 2, a: 0.85, s: 2.1 });
    }
    three(S, 462, 132, 0.92, 1.5);
    T.col({ x: 310, w: 1300, yb: 968, align: "center", max: 90, lines: 2, delay: 0.3 });
    S.free({ a: 0.24 });
  };

  SC["open-4"] = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1700, max: 90, lines: 1 });
    var cx = 450, cy = 716;
    S.g("o:eye", 1700, at(E.eye, cx, cy, 150), { a: 0.5, w: 13, s: 2.1, c: 4 });
    S.g("o:sheet", 1700, at(E.sheet, cx, cy, 128), { a: 0.5, w: 13, s: 2.1, c: 4 });
    S.g("o:qm", 1700, at(QM(), cx, cy, 150), { a: 0.5, w: 13, s: 2.1, c: 4 });
    S.flow("o4:words", 800, Pth.line(cx + 150, cy, 1340, cy), { v: 80, off: 3, c: 2, a: 0.95, s: 2.3 });
    S.g("o4:thr", 520, function (o, u, r) { o.x = 930 + (r() - 0.5) * 3; o.y = 470 + 500 * u; if (((u * 24) | 0) % 2) o.a = 0; }, { c: 0, a: 0.8, s: 2.2, w: 0.5 });
    S.g("o4:model", 2600, at(E.lattice, 1530, cy, 190), { a: 0.85, s: 2.1, w: 0.8 });
    T.put("lab", "what you meant", { x: cx - 250, y: 950, w: 500, align: "center", delay: 0.9 });
    T.put("lab", "what arrives", { x: 1280, y: 950, w: 500, align: "center", delay: 1.2 });
    S.free({ a: 0.22 });
  };

  SC.title = function (S, T, b) {
    T.col({ x: 210, w: 1500, yc: 536, align: "center", max: 150, lines: 1, subSize: 44 });
    S.flow("t:orbit", 2600, Pth.circ(960, 540, 812, 408, 0, 1), { loop: true, v: 16, off: 7, a: 0.5, s: 1.9, c: 4 });
    for (var k = 0; k < 14; k++) {
      var a = -Math.PI / 2 + (k + 0.5) * TAU / 14, key = KEYS[k];
      S.mini("t:m" + k, key, 960 + 812 * Math.cos(a), 540 + 408 * Math.sin(a), key === "genie" ? 44 : 52, { n: 520, a: 0.95, d: 0.3 + k * 0.09, s: 2 });
    }
    S.free({ a: 0.24 });
  };

  var EY = { x: 1385, y: 430, s: 400 };
  function eye(S, a) {
    S.g("or:lidU", 2000, at(E.lidUp, EY.x, EY.y, EY.s), { a: a, s: 2.4 });
    S.g("or:lidL", 1700, at(E.lidLo, EY.x, EY.y, EY.s), { a: a, s: 2.4 });
    S.flow("or:iris", 1500, Pth.circ(EY.x, EY.y - 0.06 * EY.s, 0.33 * EY.s), { loop: true, v: 9, off: 3.5, a: a, s: 2.3 });
    S.g("or:stri", 2300, at(E.striae, EY.x, EY.y, EY.s), { a: a * 0.75, s: 2 });
    S.g("or:pupil", 1300, at(E.pupil, EY.x, EY.y, EY.s), { a: a, s: 2.6, c: 1 });
    S.flow("or:q", 330, qpath("oracle", 110, 908, 800, 1120, 640, EY.x, EY.y - 24), { c: 2, v: 130, off: 5, s: 2.4, a: 0.95, d: 1.3 });
  }
  var PR = { x0: 1075, x1: 1695, y0: 742, y1: 950 };
  var proseRows = G.rows(PR.x0, PR.y0, PR.x1, PR.y1, 6, 5, [1, 0.96, 1, 0.9, 1, 0.62], true);
  function isConf(o) { return G.hash(o.q * 3.3 + 1.1, o.k * 1.9 + 2.3) < 0.3; }
  var proseTrue = G.pick(proseRows, function (o) { return !isConf(o); });
  var proseConf = G.pick(proseRows, isConf);

  SC["oracle-1"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 840, max: 112, prompt: false });
    prompt(T, b, 110, 908, 800);
    eye(S, 0.95);
    S.free({ a: 0.3 });
  };
  SC["oracle-2"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 840, max: 84 });
    eye(S, 0.95);
    S.g("or:true", 2000, proseTrue, { a: 0.9, s: 2.2, w: 0.8, d: 0.5, du: 0.9 });
    S.g("or:conf", 900, proseConf, { a: 0.9, s: 2.2, w: 0.8, d: 0.5, du: 0.9 });
    S.flow("or:beam", 460, Pth.line(EY.x, EY.y + 60, EY.x, PR.y0 - 14), { v: 120, off: 5, a: 0.8, s: 2 });
    S.free({ a: 0.24, sp: 6, by: 7 });
  };
  SC["oracle-3"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 840, max: 84 });
    eye(S, 0.95);
    S.g("or:true", 2000, proseTrue, { a: 0.9, s: 2.2, w: 0.8 });
    S.freeN("or:gone", 900, { a: 0.3 });
    S.flow("or:beam", 460, Pth.line(EY.x, EY.y + 60, EY.x, PR.y0 - 14), { v: 45, off: 2, a: 0.26, s: 1.8 });
    S.g("or:conf2", 900, proseConf, { a: 0.95, s: 2.2, w: 0.8, c: 3, d: 0.25, dj: 0.7, st: 0.5 });
    S.flow("or:in1", 330, Pth.bez(1905, 640, 1830, 760, 1790, 800, PR.x1 + 6, 826), { c: 3, v: 70, off: 9, a: 0.9, s: 2.2, d: 0.2 });
    S.flow("or:in2", 330, Pth.bez(1640, 1075, 1600, 1030, 1560, 1000, 1500, PR.y1 + 8), { c: 3, v: 60, off: 9, a: 0.9, s: 2.2, d: 0.2 });
    S.flow("or:in3", 330, Pth.bez(985, 1060, 1000, 980, 1030, 930, PR.x0 - 4, 880), { c: 3, v: 60, off: 9, a: 0.9, s: 2.2, d: 0.2 });
    S.free({ a: 0.3 });
  };
  SC["oracle-4"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 850, max: 68, lines: 4 });
    eye(S, 0.42);
    S.g("or:true", 2000, proseTrue, { a: 0.9, s: 2.2, w: 0.8 });
    S.freeN("or:gone", 900, { a: 0.3 });
    S.freeN("or:beamgone", 460, { a: 0.3 });
    S.g("or:conf2", 900, function (o, u, r) { proseConf(o, u, r); o.y += 15; }, { a: 0.7, s: 2.1, w: 6, c: 3 });
    S.g("or:gtrack", 420, G.seg(PR.x0, 690, PR.x1, 690, 2), { c: 4, a: 0.7, s: 2 });
    S.g("or:gfill", 900, G.box(PR.x0, 681, PR.x0 + (PR.x1 - PR.x0) * 0.64, 699), { c: 2, a: 0.95, s: 2.3, w: 0.6, d: 0.5, du: 1 });
    S.g("or:gtick", 260, G.mix([1, G.seg(PR.x0, 668, PR.x0, 712, 2), 1, G.seg(PR.x1, 668, PR.x1, 712, 2)]), { c: 2, a: 0.9, s: 2.2, w: 0.4 });
    S.g("or:brk", 700, G.mix([1, G.poly([PR.x0 - 16, 728, PR.x0 - 34, 728, PR.x0 - 34, 972, PR.x0 - 16, 972], 2),
      1, G.poly([PR.x1 + 16, 728, PR.x1 + 34, 728, PR.x1 + 34, 972, PR.x1 + 16, 972], 2)]), { c: 2, a: 0.95, s: 2.3, w: 0.4, d: 0.9 });
    S.free({ a: 0.28 });
  };
})();
