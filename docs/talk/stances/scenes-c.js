(function () {
  "use strict";
  var TAU = Math.PI * 2, PI = Math.PI, ST = window.STANCES, at = SK.at, KEYS = SK.KEYS;

  function worked(x0, x1, y0, y1) {
    return function (o, u, r) {
      for (var t = 0; t < 40; t++) {
        var x = x0 + (x1 - x0) * r(), y = y0 + (y1 - y0) * r();
        if (r() < 0.5) x = x0 + Math.round((x - x0) / 62) * 62; else y = y1 - Math.round((y1 - y) / 62) * 62;
        var col = Math.floor((x - x0 + 31) / 124), sky = y0 + (y1 - y0) * 0.42 * G.hash(col, 5.5);
        if (y >= sky - 1) { o.x = x; o.y = y; return; }
      }
    };
  }
  function divide(S, o) {
    var bx = o.bx === undefined ? 960 : o.bx, y0 = o.y0, y1 = o.y1 || 1060;
    S.g("pt:bound", 800, function (q, u, r) { q.x = bx + (r() - 0.5) * 3; q.y = y0 + (y1 - y0) * u; if (((u * 60) | 0) % 3 === 2) q.a = 0; }, { c: 1, s: 2.3, w: 0.4, a: o.ba === undefined ? 0.9 : o.ba });
    S.g("pt:work", o.wn || 5200, worked(bx + 40, o.x1 || 1880, y0 + 20, y1 - 20), { s: 2, w: 0.5, a: o.wa === undefined ? 0.6 : o.wa, dj: 1 });
    if (o.crew !== false) {
      for (var k = 0; k < 4; k++) {
        var yy = y1 - 20 - 62 * (2 + k * 2);
        S.flow("pt:bld" + k + "_" + bx + "_" + y0, 150, Pth.line(bx + 40, yy, o.x1 || 1880, yy), { c: 2, v: 22 + k * 4, off: 2, s: 2.3, a: o.wa === undefined ? 0.85 : Math.min(0.85, o.wa * 1.5) });
      }
    }
    S.freeN("pt:drift", o.dn || 7000, { x0: o.x0 || 40, x1: bx - 30, y0: y0, y1: y1, sp: 16, by: 12, a: o.da === undefined ? 0.72 : o.da, soft: 130, hi: 0.03, s: 2.2 });
  }

  SC["pattern-1"] = function (S, T, b) {
    T.col({ x: 210, y: 84, w: 1500, align: "center", max: 112, lines: 1, subSize: 36 });
    divide(S, { y0: 440 });
    T.put("lab", "passive", { x: 110, y: 996, delay: 0.9, clear: false });
    T.put("lab amber", "active", { x: 1510, y: 996, w: 300, align: "right", delay: 1.1, clear: false });
    S.free({ a: 0.2, y1: 420 });
  };

  SC["pattern-2"] = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1700, max: 78, lines: 1, sub: false });
    var p = b.pairs || [], k;
    S.g("pt:bound", 800, function (q, u, r) { q.x = 960 + (r() - 0.5) * 3; q.y = 250 + 600 * u; if (((u * 60) | 0) % 3 === 2) q.a = 0; }, { c: 1, s: 2.3, w: 0.4, a: 0.7 });
    for (k = 0; k < p.length; k++) {
      var y = 306 + k * 116, lk = p[k][0].toLowerCase(), rk = p[k][1].toLowerCase(), ghost = !ST[rk];
      T.put("item", p[k][0], { x: 260, y: 0, yc: y, w: 400, align: "right", delay: 0.3 + k * 0.22, o: 0.8 });
      T.put("item", p[k][1], { x: 1260, y: 0, yc: y, w: 500, delay: 0.5 + k * 0.22 });
      if (E.by[lk]) S.mini("p2:l" + k, lk, 760, y, lk === "genie" ? 34 : 42, { n: 620, a: 0.5, c: 4, d: 0.3 + k * 0.22, s: 2 });
      if (E.by[rk]) S.mini("p2:r" + k, rk, 1160, y, 42, { n: 760, a: ghost ? 0.9 : 1, c: ghost ? 2 : 1, d: 0.6 + k * 0.22, s: 2.2 });
      (function (y) { S.flow("p2:x" + k, 260, Pth.bez(830, y, 900, y - 26, 1020, y - 26, 1090, y), { c: 2, v: 30, off: 2.5, s: 2.1, a: 0.85, d: 0.7 + k * 0.22 }); })(y);
    }
    if (b.sub) T.put("small-serif", b.sub, { x: 210, y: 0, yb: 1010, w: 1500, align: "center", delay: 1.6 });
    S.freeN("pt:drift", 2600, { x0: 40, x1: 930, y0: 230, y1: 870, sp: 13, by: 9, a: 0.3, soft: 40, hi: 0.02 });
    S.g("pt:work", 2600, worked(1420, 1880, 250, 850), { s: 1.9, w: 0.5, a: 0.24, c: 4, dj: 1 });
    S.free({ a: 0.16 });
  };

  SC["pattern-3"] = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1700, max: 66, lines: 2, subSize: 36 });
    divide(S, { y0: 460, wn: 3400, dn: 4200, wa: 0.4, da: 0.4, crew: false });
    var lens = at(E.lens, 960, 760, 230);
    S.g("p3:lens", 6000, function (o, u, r) { lens(o, u, r); if (o.x < 960) { o.w = 9; o.a = 0.42; o.c = 4; } else { o.c = 1; o.w = 0.5; } }, { s: 2.4 });
    for (var k = 0; k < 3; k++) S.flow("p3:t" + k, 330, Pth.bez(1090, 720 + k * 20, 1240, 640 + k * 70, 1380, 620 + k * 110, 1560, 600 + k * 124), { c: 2, v: 40, off: 2.5, s: 2.3, d: 1 + k * 0.2 });
    S.free({ a: 0.2, y1: 440 });
  };

  SC["pattern-4"] = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1700, max: 78, lines: 2, items: false });
    divide(S, { y0: 400, y1: 820, wn: 1800, dn: 2400, wa: 0.26, da: 0.3, x0: 560, x1: 1360, crew: false });
    S.g("p4:ex", 4200, at(E.lanes, 290, 610, 210, 130), { s: 2.3, w: 1, c: 1 });
    S.g("p4:mn", 4200, at(E.strata, 1630, 610, 210, 150), { s: 2.3, w: 1.5, c: 1 });
    S.g("p4:axis", 700, function (o, u, r) { o.x = 540 + 840 * u; o.y = 610 + (r() - 0.5) * 3; if (((u * 42) | 0) % 2 || Math.abs(o.x - 960) < 30) o.a = 0; }, { c: 4, a: 0.7, s: 2, w: 0.5 });
    if (b.items) {
      T.put("small-serif", b.items[0], { x: 110, y: 850, w: 780, delay: 0.9 });
      T.put("small-serif", b.items[1], { x: 1030, y: 850, w: 780, delay: 1.3 });
    }
    S.free({ a: 0.18 });
  };

  SC["pattern-5"] = function (S, T, b) {
    T.col({ x: 210, y: 84, w: 1500, align: "center", max: 90, lines: 2 });
    S.g("pt:bound", 800, function (q, u, r) { q.x = 960 + (r() - 0.5) * 3; q.y = 380 + 670 * u; if (((u * 60) | 0) % 3 === 2) q.a = 0; }, { c: 1, s: 2.3, w: 0.4, a: 0.9 });
    for (var k = 0; k < 14; k++) {
      var y = 410 + k * 46, off = 110 + 330 * G.hash(k, 8.3), xl = 960 - off, xr = 960 + off;
      S.g("p5:l" + k, 200, G.ring(xl, y, 13, 3), { c: 4, a: 0.75, s: 2, w: 2.5, d: 0.2 + k * 0.06 });
      S.g("p5:r" + k, 300, G.disc(xr, y, 13), { c: 1, s: 2.4, w: 0.8, d: 1 + k * 0.09 });
      S.flow("p5:h" + k, 170, Pth.bez(xl + 16, y - 6, xl + off * 0.5, y - 34 - off * 0.12, xr - off * 0.5, y - 34 - off * 0.12, xr - 16, y - 6), { c: 2, v: 44, off: 2.5, s: 2.2, d: 0.6 + k * 0.09 });
    }
    S.freeN("pt:drift", 4200, { x0: 40, x1: 930, y0: 370, y1: 1060, sp: 13, by: 9, a: 0.34, soft: 40, hi: 0.02 });
    S.g("pt:work", 3400, worked(1500, 1880, 390, 1040), { s: 1.9, w: 0.5, a: 0.26, c: 4, dj: 1 });
    S.free({ a: 0.18, y1: 350 });
  };

  SC["pattern-6"] = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1700, max: 84, lines: 1, items: false });
    var keys = ["tutor", "collaborator", "simulator", "miner"], n = b.items ? b.items.length : 0;
    for (var k = 0; k < n; k++) {
      var y = 396 + k * 164;
      if (keys[k]) S.mini("p6:m" + k, keys[k], 230, y, 66, { n: 1700, a: 1, c: 1, d: 0.3 + k * 0.3, s: 2.3 });
      T.put("item", b.items[k], { x: 370, y: 0, yc: y, w: 900, size: 46, delay: 0.5 + k * 0.3 });
    }
    divide(S, { bx: 1330, y0: 300, wn: 3600, dn: 1, wa: 0.5, x0: 1320 });
    S.free({ a: 0.2 });
  };

  SC["pattern-7"] = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1700, max: 74, lines: 2, items: false, sub: false });
    var lx = 510, rx = 1410, y = 590;
    S.g("p7:lens", 4600, at(E.lens, lx, y, 170), { s: 2.3, w: 0.8 });
    for (var k = 0; k < 3; k++) S.flow("p7:t" + k, 300, Pth.bez(lx + 30 + k * 30, y - 60 + k * 40, lx - 40, y - 170 + k * 150, lx - 150, y - 150 + k * 140, lx - 140, y - 70 + k * 80), { c: 2, v: 30, off: 2.5, s: 2.3, d: 0.9 + k * 0.2 });
    S.g("p7:lanes", 4200, at(E.lanes, rx, y, 250, 130), { s: 2.3, w: 0.8 });
    S.g("p7:harness", 2400, G.mix([3, G.frame(rx - 280, y - 118, rx + 280, y + 118, 3), 1, G.seg(rx - 95, y - 118, rx - 95, y + 118, 3), 1, G.seg(rx + 95, y - 118, rx + 95, y + 118, 3)]), { c: 2, s: 2.4, w: 0.4, d: 1.1, du: 0.8 });
    if (b.items) {
      T.put("item", b.items[0], { x: lx - 420, y: 778, w: 840, align: "center", delay: 0.8 });
      T.put("item", b.items[1], { x: rx - 420, y: 778, w: 840, align: "center", delay: 1.2 });
    }
    if (b.sub) T.put("small-serif", b.sub, { x: 160, y: 0, yb: 1010, w: 1600, align: "center", delay: 1.7 });
    S.free({ a: 0.24 });
  };

  SC["use-1"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 1700, max: 128, lines: 1 });
    var pick = 6, px = 0, py = 0, pk = "tutor";
    for (var k = 0; k < 14; k++) {
      var key = KEYS[(k - 4 + 14) % 14], a = -PI + 0.26 + k * (PI - 0.52) / 13, x = 960 + 790 * Math.cos(a), y = 930 + 520 * Math.sin(a), on = k === pick;
      S.mini("u1:m" + k, key, x, y, on ? 70 : (key === "genie" ? 34 : 42), { n: on ? 1700 : 480, a: on ? 1 : 0.42, c: on ? 2 : 0, d: 0.2 + k * 0.07, s: on ? 2.4 : 2 });
      if (on) { px = x; py = y; pk = key; }
    }
    S.g("u1:link", 420, function (o, u, r) { o.x = px + (r() - 0.5) * 2; o.y = py + 150 + (870 - py - 150) * u; if (((u * 24) | 0) % 2) o.a = 0; }, { c: 2, s: 2.1, w: 0.6, d: 1.3, du: 0.7 });
    T.put("prompt", "", { x: px - 22, y: 884, w: 300, typed: 0.2, marker: "›", clear: false });
    T.put("lab amber", ST[pk].name, { x: px - 150, y: py + 92, w: 300, align: "center", delay: 1, clear: false });
    S.free({ a: 0.24 });
  };

  SC["use-2"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 860, max: 84, lines: 4 });
    var cx = 1420, cy = 590, s = 330;
    S.g("u2:st", 5600, at(E.stones, cx, cy, s), { s: 2.3, w: 1.2, du: 1.2 });
    S.g("you", 420, G.disc(cx - 0.8 * s, cy + 0.62 * s - 40, 15), { c: 2, s: 2.6, w: 2.5 });
    var gx = cx + 0.86 * s, gy = cy - 0.86 * s;
    S.g("u2:flag", 620, G.mix([2, G.seg(gx, gy + 78, gx, gy - 20, 2.5), 2, G.poly([gx, gy - 20, gx + 46, gy - 4, gx, gy + 12], 2.5), 1.5, G.box(gx + 2, gy - 15, gx + 30, gy + 7)]), { c: 2, s: 2.4, w: 0.6, d: 1.5 });
    S.g("u2:aim", 520, function (o, u, r) { o.x = cx - 0.8 * s + 20 + (gx - cx + 0.8 * s - 20) * u; o.y = cy + 0.62 * s - 46 + (gy + 70 - cy - 0.62 * s + 46) * u + (r() - 0.5) * 2; if (((u * 40) | 0) % 2) o.a = 0; }, { c: 2, a: 0.7, s: 1.9, w: 0.6, d: 1.6, du: 0.7 });
    T.put("prompt", ST.tutor.name, { x: cx - 0.8 * s - 60, y: cy + 0.62 * s + 60, w: 500, typed: 0.5, marker: "›", delay: 0.4 });
    S.free({ a: 0.26 });
  };

  SC["use-3"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 1500, max: 104, lines: 1 });
    var y = 700, xs = [380, 960, 1540];
    S.mini("u3:st", "tutor", xs[0], y, 70, { n: 1700, c: 2, s: 2.3 });
    S.g("u3:pr", 1500, G.mix([3, G.frame(xs[1] - 120, y - 34, xs[1] + 120, y + 34, 3), 2, G.rows(xs[1] - 96, y, xs[1] + 40, y, 1, 4, [1], true)]), { s: 2.2, w: 0.5 });
    S.g("u3:out", 2400, function (o, u, r) { var a = r() * TAU, q = Math.pow(r(), 0.6) * 120; o.x = xs[2] + Math.cos(a) * q * 1.2; o.y = y + Math.sin(a) * q * 0.75; if (r() < 0.4) o.c = 3; }, { s: 2.1, w: 7, a: 0.8 });
    S.flow("u3:f1", 260, Pth.line(xs[0] + 96, y, xs[1] - 132, y), { v: 50, off: 3, s: 2, a: 0.7 });
    S.flow("u3:f2", 260, Pth.line(xs[1] + 132, y, xs[2] - 150, y), { v: 50, off: 3, s: 2, a: 0.7 });
    S.g("u3:reflex", 420, function (o, u, r) { var a = PI * u; o.x = (xs[1] + xs[2]) / 2 + Math.cos(a) * 290; o.y = y + 96 + Math.sin(a) * 96 + (r() - 0.5) * 2; if (((u * 30) | 0) % 2) o.a = 0; }, { c: 4, a: 0.7, s: 2, w: 0.8, d: 0.8 });
    S.flow("u3:back", 900, function (u, o) { var a = -u * PI; o.x = (xs[0] + xs[2]) / 2 + Math.cos(a) * 580; o.y = y - 96 + Math.sin(a) * 210; }, { c: 2, v: 90, off: 4, s: 2.4, d: 1.3 });
    T.put("lab amber", "stance", { x: xs[0] - 150, y: y + 204, w: 300, align: "center", delay: 0.6, clear: false });
    T.put("lab", "prompt", { x: xs[1] - 150, y: y + 204, w: 300, align: "center", delay: 0.8, clear: false });
    T.put("lab red", "result", { x: xs[2] - 150, y: y + 204, w: 300, align: "center", delay: 1, clear: false });
    S.free({ a: 0.24 });
  };

  var ORDER = ["Prompt", "Context", "Intent", "Judgment", "Coherence", "Evaluation", "Harness"];
  SC["use-4"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 620, max: 62, lines: 5, subSize: 34 });
    var rows = {}, loose = [], k, key, lay;
    for (k = 0; k < 14; k++) {
      key = KEYS[k]; lay = ST[key].layer.split(" + ")[0].replace(/ \(.*\)/, "");
      if (ORDER.indexOf(lay) < 0) loose.push(key); else (rows[lay] = rows[lay] || []).push(key);
    }
    var q = 0;
    for (k = 0; k < ORDER.length; k++) {
      if (!rows[ORDER[k]]) continue;
      var y = 150 + q * 112;
      T.put("lab amber", ORDER[k], { x: 800, y: y - 18, w: 220, delay: 0.3 + q * 0.12, clear: false });
      (function (y, q) {
        S.flow("u4:row" + q, 900, function (u, o) { o.x = 1030 + 880 * u; o.y = y + 30 + 5 * Math.sin(u * 9 + q); }, { v: q % 2 ? -8 : 8, off: 5, a: 0.4, s: 1.9, c: 0 });
      })(y, q);
      for (var j = 0; j < rows[ORDER[k]].length; j++) {
        key = rows[ORDER[k]][j];
        var x = 1085 + j * 268;
        S.mini("u4:m" + key, key, x, y - 4, key === "genie" ? 22 : 28, { n: 300, a: 1, c: 1, d: 0.5 + q * 0.12, s: 2 });
        T.put("lab ink", ST[key].name.replace(/^The /, ""), { x: x + 44, y: y - 18, delay: 0.5 + q * 0.12, clear: false });
      }
      q++;
    }
    for (k = 0; k < loose.length; k++) {
      S.mini("u4:m" + loose[k], loose[k], 1085 + k * 268, 150 + q * 112 + 6, 28, { n: 300, a: 0.6, c: 4, d: 1.4, s: 2, w: 4 });
      T.put("lab", ST[loose[k]].name.replace(/^The /, ""), { x: 1085 + k * 268 + 44, y: 150 + q * 112 - 12, delay: 1.4, clear: false });
    }
    S.free({ a: 0.22 });
  };

  SC["use-5"] = function (S, T, b) {
    T.col({ x: 110, y: 70, w: 1700, max: 84, lines: 1 });
    var ys = [236, 236], k;
    for (k = 0; k < 14; k++) {
      var c = k < 7 ? 0 : 1, x = c ? 1040 : 170, key = KEYS[k];
      var r = T.put("lab ink", ST[key].prompt, { x: x, y: ys[c], w: 770, delay: 0.25 + k * 0.1, clear: false });
      S.mini("u5:m" + k, key, x - 54, ys[c] + 18, key === "genie" ? 17 : 22, { n: 200, a: 0.95, c: 2, d: 0.2 + k * 0.1, s: 1.9, w: 0.6 });
      ys[c] += r.h + 24;
    }
    S.g("u5:sheet", 2200, at(E.sheet, 960, 965, 78), { s: 2, w: 0.8, a: 0.9, d: 1 });
    S.free({ a: 0.14, sp: 14 });
  };

  SC.lineage = function (S, T, b) {
    T.col({ x: 110, y: 84, w: 1500, max: 84, lines: 1, items: false });
    var n = b.items ? b.items.length : 0, cx = 1640, cy = 640;
    for (var k = 0; k < n; k++) {
      var y = 300 + k * 112;
      var r = T.put("item", b.items[k], { x: 110, y: 0, yc: y, w: 1330, size: 34, nowrap: true, delay: 0.3 + k * 0.2 });
      (function (y, x0) {
        S.flow("ln:t" + k, 760, Pth.bez(x0, y, x0 + 110, y, cx - 150, cy + (y - cy) * 0.15, cx, cy), { v: 46, off: 5, a: 0.8, s: 2.1, d: 0.5 + k * 0.2 });
      })(y, Math.min(1450, r.x + r.w + 40));
    }
    S.flow("ln:trunk", 2400, Pth.bez(cx, cy, cx + 90, cy, 1780, cy + 20, 1930, cy + 60), { v: 60, off: 15, c: 2, s: 2.4, a: 0.95, d: 1.4 });
    S.free({ a: 0.24 });
  };

  SC.close = function (S, T, b) {
    T.col({ x: 210, y: 0, yc: 470, w: 1500, align: "center", max: 128, lines: 1, sub: false, items: false });
    if (b.sub) T.put("addr", b.sub, { x: 360, y: 600, w: 1200, align: "center", delay: 0.6 });
    if (b.items) for (var k = 0; k < b.items.length; k++) T.put("small-serif", b.items[k], { x: 260, y: 870 + k * 54, w: 1400, align: "center", delay: 1 + k * 0.25 });
    S.flow("cl:cur", 3000, function (u, o) { o.x = 40 + 1840 * u; o.y = 760 + 12 * Math.sin(u * 8.5); }, { v: 30, off: 9, a: 0.85, s: 2.1, taper: function (u) { return 0.35 + 1.5 * u; }, d: 0.6, du: 1 });
    S.g("you", 420, G.disc(960, 760, 14), { c: 2, s: 2.6, w: 2.5, d: 1.2 });
    S.free({ a: 0.24, sp: 14 });
  };
})();
