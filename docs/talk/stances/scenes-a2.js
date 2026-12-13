(function () {
  "use strict";
  var TAU = Math.PI * 2, ST = window.STANCES, GR = window.GROUPS, at = SK.at, prompt = SK.prompt, KEYS = SK.KEYS;

  SC["why-1"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 900, max: 100, lines: 3 });
    var qm = SK.QM();
    S.g("w1:qm", 9000, function (o, u, r) {
      qm(o, u, r);
      if (o.y > 0.4) { o.c = 2; o.s = 2.6; }
      o.x = 1420 + o.x * 500; o.y = 520 + o.y * 500;
    }, { s: 2.4, w: 2.2, du: 0.8 });
    S.free({ a: 0.3 });
  };

  SC["why-2"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 860, max: 78, lines: 3, itemCls: "quote" });
    var y = 600;
    S.g("w2:you", 700, G.disc(1090, y, 30), { c: 2, s: 2.5, w: 3 });
    S.g("w2:sheet", 4200, at(E.sheet, 1340, y, 190), { s: 2.2, w: 1 });
    S.flow("w2:a", 420, Pth.bez(1118, y - 14, 1160, y - 60, 1180, y - 70, 1212, y - 60), { c: 2, v: 40, off: 3, s: 2.2 });
    S.flow("w2:b", 420, Pth.bez(1118, y + 14, 1160, y + 60, 1180, y + 70, 1212, y + 60), { c: 2, v: 40, off: 3, s: 2.2 });
    S.g("w2:gap", 420, function (o, u, r) { o.x = 1474 + 150 * u; o.y = y + (r() - 0.5) * 3; o.a = ((u * 14) | 0) % 2 ? 0 : 0.75 * (1 - u); }, { c: 4, s: 2.1, w: 0.6 });
    S.g("w2:sys", 2400, at(E.lattice, 1740, y, 105), { s: 2, w: 0.7, a: 0.8 });
    T.put("lab amber", "you", { x: 990, y: y + 62, w: 200, align: "center", delay: 0.8 });
    T.put("lab", "the system", { x: 1600, y: y + 132, w: 280, align: "center", delay: 1 });
    S.free({ a: 0.28 });
  };

  SC["why-3"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 1600, max: 128, lines: 1, items: false });
    S.g("w3:eye", 5200, at(E.eye, 560, 690, 270), { s: 2.4, d: 0.2 });
    S.g("w3:lamp", 5200, at(E.lamp, 1390, 660, 170), { s: 2.3, d: 0.6 });
    if (b.items) {
      T.put("item", b.items[0], { x: 260, y: 900, w: 600, align: "center", delay: 0.9 });
      T.put("item", b.items[1], { x: 1090, y: 900, w: 600, align: "center", delay: 1.3 });
    }
    S.free({ a: 0.28 });
  };

  var ROST = [];
  (function () {
    for (var k = 0; k < 14; k++) {
      var row = k < 7 ? 0 : 1, c = k % 7;
      ROST.push([190 + c * 257, (row ? 790 : 450) + (G.hash(k, 4) - 0.5) * 70]);
    }
  })();
  SC["why-4"] = function (S, T, b) {
    T.col({ x: 110, y: 80, w: 1700, max: 70, lines: 2 });
    for (var k = 0; k < 14; k++) {
      var key = KEYS[k], bright = k < 2, p = ROST[k];
      S.mini("w4:m" + k, key, p[0], p[1], key === "genie" ? 52 : 64, { n: 430, a: bright ? 1 : 0.62, c: bright ? 1 : 0, d: bright ? 0.2 : 0.7 + k * 0.08, s: bright ? 2.4 : 2.1 });
      T.put("lab" + (bright ? " ink" : ""), ST[key].name, { x: p[0] - 160, y: p[1] + 88, w: 320, nowrap: true, align: "center", delay: bright ? 0.4 : 0.9 + k * 0.08, clear: false });
    }
    var q = 0;
    for (var g in GR) {
      var m = GR[g].stances;
      for (var j = 0; j < m.length - 1; j++) {
        var a = ROST[KEYS.indexOf(m[j])], c = ROST[KEYS.indexOf(m[j + 1])];
        if (Math.abs(a[1] - c[1]) > 150) continue;
        S.g("w4:l" + (q++), 70, G.seg(a[0] + 82, a[1], c[0] - 82, c[1], 1.5), { c: 4, a: 0.5, s: 1.8, w: 0.5, d: 1.6 });
      }
    }
    S.free({ a: 0.22 });
  };

  SC["why-5"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 800, max: 84, lines: 3 });
    var cx = 1400, cy = 560;
    S.g("w5:sheet", 5600, at(E.sheet, cx, cy, 250), { s: 2.3, w: 1 });
    for (var k = 0; k < 14; k++) {
      var a = -Math.PI / 2 + (k + 0.5) * TAU / 14, x = cx + 440 * Math.cos(a), y = cy + 440 * Math.sin(a);
      var ex = cx + 185 * Math.cos(a) * 0.95, ey = cy + 250 * Math.sin(a) * 0.95;
      S.g("w5:n" + k, 90, G.disc(x, y, 9), { c: 2, s: 2.4, w: 1.5, d: 0.5 + k * 0.07 });
      S.flow("w5:f" + k, 150, Pth.bez(x, y, x + (cx - x) * 0.3 - Math.sin(a) * 50, y + (cy - y) * 0.3 + Math.cos(a) * 50, ex + (x - ex) * 0.3, ey + (y - ey) * 0.3, ex, ey),
        { v: 34, off: 2.5, a: 0.7, s: 1.9, d: 0.7 + k * 0.07 });
    }
    S.free({ a: 0.26 });
  };

  var LP = { x: 1530, y: 868, s: 150 }, BX = { x0: 1180, y0: 240, x1: 1620, y1: 540 }, MT = { x: 1545, y: 432, r: 205 };
  var tip = [LP.x + E.lampTip[0] * LP.s, LP.y + E.lampTip[1] * LP.s];
  function lamp(S) {
    S.g("ge:lamp", 3400, at(E.lamp, LP.x, LP.y, LP.s), { s: 2.3 });
    S.flow("ge:q", 280, SK.qpath("genie", 110, 908, 800, 1150, 966, 1335, 905), { c: 2, v: 120, off: 5, s: 2.4, a: 0.95, d: 1.2 });
  }
  var fillRows = G.rows(BX.x0 + 34, BX.y0 + 40, BX.x1 - 34, BX.y1 - 40, 7, 4, [1, 0.95, 1, 0.9, 1, 0.97, 0.6], true);
  function inMeant(o, m) { var dx = o.x - MT.x, dy = o.y - MT.y, rr = MT.r - (m || 0); return dx * dx + dy * dy < rr * rr; }
  function crack(g, tint) {
    return function (o, u, r) {
      g(o, u, r);
      if (tint && !inMeant(o)) o.c = 3;
      var z = ((o.y - BX.y0) / 46) % 2, cxk = 1372 + 30 * (Math.abs(z - 1) * 2 - 1), sd = o.x < cxk ? -1 : 1;
      o.x += sd * 11; o.y -= sd * 8;
    };
  }
  SC["genie-1"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 850, max: 100, prompt: false });
    prompt(T, b, 110, 908, 800);
    lamp(S);
    S.flow("ge:smoke", 1100, Pth.bez(tip[0] - 6, tip[1] - 8, 1200, 700, 1520, 700, 1400, BX.y1 + 8), { v: 55, off: 15, a: 0.7, s: 2, taper: function (u) { return 0.25 + 1.3 * u; }, d: 0.4 });
    S.g("ge:box", 1800, G.frame(BX.x0, BX.y0, BX.x1, BX.y1, 2.5), { s: 2.4, w: 0.4, d: 0.9, du: 0.8, c: 1 });
    S.g("ge:fill", 3400, fillRows, { s: 2.1, w: 0.6, d: 1.2, du: 1, a: 0.85 });
    S.free({ a: 0.28 });
  };
  SC["genie-2"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 850, max: 78 });
    lamp(S);
    S.flow("ge:smoke", 1100, Pth.bez(tip[0] - 6, tip[1] - 8, 1200, 700, 1520, 700, 1400, BX.y1 + 8), { v: 55, off: 15, a: 0.7, s: 2, taper: function (u) { return 0.25 + 1.3 * u; } });
    S.g("ge:box", 1800, crack(G.frame(BX.x0, BX.y0, BX.x1, BX.y1, 2.5)), { s: 2.4, w: 0.3, c: 1, dj: 0.25 });
    S.g("ge:fill", 3400, crack(fillRows, true), { s: 2.1, w: 0.4, a: 0.9, dj: 0.25 });
    S.g("ge:meant", 1300, function (o, u, r) { var a = u * TAU; o.x = MT.x + Math.cos(a) * MT.r + (r() - 0.5) * 2; o.y = MT.y + Math.sin(a) * MT.r + (r() - 0.5) * 2; if (((u * 46) | 0) % 2) o.a = 0; },
      { c: 2, a: 0.85, s: 2.2, w: 0.8, d: 0.9, du: 0.8 });
    T.put("lab", "asked", { x: BX.x0 - 12, y: BX.y0 - 62, delay: 0.6, clear: false });
    T.put("lab amber", "meant", { x: MT.x + MT.r * 0.74 + 14, y: MT.y + MT.r * 0.74, delay: 1.5, clear: false });
    S.free({ a: 0.28 });
  };
  SC["genie-3"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 850, max: 78 });
    lamp(S);
    S.flow("ge:smoke3", 1100, Pth.bez(tip[0] - 6, tip[1] - 8, 1200, 720, 1560, 760, MT.x, MT.y + MT.r + 8), { v: 55, off: 15, a: 0.7, s: 2, taper: function (u) { return 0.25 + 1.3 * u; } });
    S.g("ge:box", 1800, G.ring(MT.x, MT.y, MT.r, 3), { s: 2.5, w: 0.4, c: 2, du: 0.6 });
    S.g("ge:fill", 3400, G.pick(G.rows(MT.x - MT.r + 14, MT.y - MT.r + 46, MT.x + MT.r - 14, MT.y + MT.r - 46, 8, 4, null, true), function (o) { return inMeant(o, 24); }),
      { s: 2.1, w: 0.6, a: 0.88, d: 0.5, dj: 0.7 });
    var ck = [];
    for (var k = 0; k < 3; k++) { var y = 322 + k * 110, x = 1832; ck.push(1, G.poly([x - 20, y, x - 6, y + 16, x + 22, y - 20], 3)); }
    S.g("ge:meant", 900, G.mix(ck), { c: 2, a: 0.95, s: 2.4, w: 0.5, d: 1.2, du: 0.9 });
    S.free({ a: 0.28 });
  };

  SC["defaults-1"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 900, max: 84 });
    var bx = { x0: 1250, y0: 420, x1: 1630, y1: 800 }, my = 610;
    S.g("d1:box", 4200, G.mix([3, G.frame(bx.x0, bx.y0, bx.x1, bx.y1, 4), 1.2, G.frame(bx.x0 - 14, bx.y0 - 14, bx.x1 + 14, bx.y1 + 14, 2)]), { s: 2.5, w: 0.3, c: 1, du: 0.8 });
    T.clearRect(bx.x0 - 4, bx.y0 - 4, bx.x1 + 4, bx.y1 + 4);
    S.flow("d1:in", 800, Pth.line(1010, my, bx.x0 - 8, my), { c: 2, v: 90, off: 5, s: 2.3 });
    S.flow("d1:out", 900, Pth.line(bx.x1 + 8, my, 1915, my), { v: 90, off: 5, s: 2.2, c: 1 });
    S.mini("d1:eye", "oracle", 1320, 262, 84, { n: 1300, a: 0.7 });
    S.mini("d1:lamp", "genie", 1560, 276, 58, { n: 1300, a: 0.7 });
    S.free({ a: 0.26 });
  };

  SC["defaults-2"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 820, max: 78 });
    for (var k = 2; k < 14; k++) {
      var c = (k - 2) % 4, r = ((k - 2) / 4) | 0, key = KEYS[k];
      S.mini("d2:m" + k, key, 1090 + c * 235, 262 + r * 275, 68, { n: 640, a: 0.86, d: 0.3 + (k - 2) * 0.14, dj: 0.5 });
    }
    S.mini("d2:eye", "oracle", 230, 900, 60, { n: 500, a: 0.34, c: 4 });
    S.mini("d2:lamp", "genie", 430, 906, 44, { n: 500, a: 0.34, c: 4 });
    S.free({ a: 0.24 });
  };
})();
