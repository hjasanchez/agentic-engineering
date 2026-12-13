(function () {
  "use strict";
  var W = 1920, H = 1080;
  var S = {}, SC = {}, N = 0, Q = null, P = null, cursor = 0, delays = null, zones = null, inst = false, back = false;
  var o = { x: 0, y: 0, c: 0, a: 0, s: 0, d: 0, w: -1, q: 0, k: 0 };

  function seedOf(name) {
    var h = 2166136261, i;
    for (i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  S.cnt = function (n) { return Math.max(1, Math.round(n * N / 20000)); };

  S.g = function (name, count, gen, opt) {
    opt = opt || {};
    var n = Math.min(S.cnt(count), N - cursor), r = Deck.rng(seedOf(name)), k, i;
    var c = opt.c || 0, a = opt.a === undefined ? 0.92 : opt.a, s = opt.s || 2.3, w = opt.w === undefined ? 1.5 : opt.w,
      d = opt.d || 0, dj = opt.dj === undefined ? 0.45 : opt.dj, du = opt.du || 0, st = opt.st || 0.3;
    var wxs = opt.wx === undefined ? w : opt.wx, wys = opt.wy === undefined ? w : opt.wy, sc = back ? 0.35 : 1;
    for (k = 0; k < n; k++) {
      i = cursor + k;
      o.c = c; o.a = a; o.s = s; o.d = 0; o.w = -1; o.q = 0; o.k = 0;
      gen(o, (k + 0.5) / n, r);
      Q.mode[i] = 1; Q.tx[i] = o.x; Q.ty[i] = o.y; Q.col[i] = o.c; Q.ta[i] = o.a; Q.sz[i] = o.s;
      Q.wx[i] = o.w >= 0 ? o.w : wxs; Q.wy[i] = o.w >= 0 ? o.w : wys;
      Q.wf[i] = opt.coh ? opt.coh : 0.35 + 0.4 * r(); Q.ph[i] = opt.coh ? (opt.cph || 0) : r() * 6.283;
      Q.st[i] = st * (0.75 + 0.6 * r()); Q.env[i] = 0; Q.zn[i] = 0;
      delays[i] = (d + o.d + du * (k / n) + dj * r()) * sc;
    }
    cursor += n;
    return n;
  };

  S.flow = function (name, count, pfn, opt) {
    opt = opt || {};
    var id = Field.path(name, pfn), len = Field.pathLen(id);
    var n = Math.min(S.cnt(count), N - cursor), r = Deck.rng(seedOf(name)), k, i;
    var v = (opt.v === undefined ? 60 : opt.v) / len, off = opt.off === undefined ? 4 : opt.off, u0 = opt.u0 || 0,
      u1 = opt.u1 === undefined ? 1 : opt.u1, a = opt.a === undefined ? 0.9 : opt.a, s = opt.s || 2.2, w = opt.w === undefined ? 0.8 : opt.w,
      sc = back ? 0.35 : 1, vj = opt.vj || 0;
    for (k = 0; k < n; k++) {
      i = cursor + k;
      var u = (k + r()) / n;
      Q.mode[i] = 2; Q.pid[i] = id; Q.pu[i] = u0 + (u1 - u0) * u; Q.pv[i] = v * (1 + vj * (r() - 0.5));
      Q.po[i] = (r() + r() - 1) * off * (opt.taper ? opt.taper(u) : 1);
      Q.col[i] = opt.c || 0; Q.ta[i] = a * (opt.aFn ? opt.aFn(u) : 1) * (0.7 + 0.3 * r()); Q.sz[i] = s;
      Q.wx[i] = w; Q.wy[i] = w; Q.wf[i] = 0.35 + 0.4 * r(); Q.ph[i] = r() * 6.283;
      Q.st[i] = (opt.st || 0.24) * (0.8 + 0.5 * r()); Q.env[i] = opt.loop ? 0 : 1; Q.zn[i] = 0; Q.tx[i] = 0; Q.ty[i] = 0;
      delays[i] = ((opt.d || 0) + (opt.du || 0) * u + (opt.dj === undefined ? 0.4 : opt.dj) * r()) * sc;
    }
    cursor += n;
    return n;
  };

  S.freeN = function (name, count, opt) {
    opt = opt || {};
    var n = Math.min(S.cnt(count), N - cursor), r = Deck.rng(seedOf(name)), k, i, zi = 0;
    var z = { x0: opt.x0 || 0, y0: opt.y0 || 0, x1: opt.x1 === undefined ? W : opt.x1, y1: opt.y1 === undefined ? H : opt.y1,
      sp: opt.sp === undefined ? 22 : opt.sp, bx: opt.bx || 0, by: opt.by || 0, soft: opt.soft || 0 };
    if (z.x0 !== 0 || z.y0 !== 0 || z.x1 !== W || z.y1 !== H || z.sp !== 22 || z.bx || z.by) { zi = zones.length; zones.push(z); }
    var a = opt.a === undefined ? 0.3 : opt.a, hi = opt.hi === undefined ? 0.05 : opt.hi;
    a *= 1.25;
    for (k = 0; k < n; k++) {
      i = cursor + k;
      var X = z.x0 + r() * (z.x1 - z.x0), Y = z.y0 + r() * (z.y1 - z.y0), spark = r() < hi;
      Q.tx[i] = X; Q.ty[i] = Y;

      var oz = Field.zones[P.zn[i]];
      var stay = !inst && P.mode[i] === 0 && oz && oz.x0 === z.x0 && oz.y0 === z.y0 && oz.x1 === z.x1 && oz.y1 === z.y1;
      Q.mode[i] = stay ? 0 : 3;
      Q.col[i] = spark ? 1 : (opt.c || 0); Q.ta[i] = spark ? Math.min(1, a * 2.6) : a * (0.45 + r());
      Q.sz[i] = opt.s || (1.4 + r() * 1.2); Q.wx[i] = 0; Q.wy[i] = 0; Q.wf[i] = 0.5; Q.ph[i] = 0;
      Q.st[i] = 0.75 * (0.7 + 0.6 * r()); Q.env[i] = 0; Q.zn[i] = zi;
      delays[i] = stay ? 0 : (opt.d || 0) + 0.35 * r();
    }
    cursor += n;
    return n;
  };
  S.free = function (opt) { return S.freeN("amb", (N - cursor) * 20000 / N + 1, opt); };
  S.left = function () { return (N - cursor) * 20000 / N; };

  S.mini = function (name, key, cx, cy, size, opt) {
    opt = opt || {};
    var g = E.by[key], sx = size * (opt.flip ? -1 : 1);
    return S.g(name, opt.n || 300, G.at(g, cx, cy, sx, size), { a: opt.a === undefined ? 0.9 : opt.a, c: opt.c || 0, s: opt.s || 2.1, w: opt.w === undefined ? 1 : opt.w,
      d: opt.d || 0, dj: opt.dj, st: opt.st });
  };

  S.show = function (b, idx, info) {
    N = Field.N; Q = Field.Q; P = Field.P;
    if (!delays || delays.length !== N) delays = new Float32Array(N);

    var play = idx === 0 && !!info.instant && !info.still;
    cursor = 0; inst = !!info.instant && !play; back = info.dir < 0 && !play;
    zones = [{ x0: 0, y0: 0, x1: W, y1: H, sp: 22, bx: 0, by: 0, soft: 0 }];
    S.inst = inst; S.back = back; S.idx = idx;
    Type.begin(b, inst, play ? 1 : info.dir);
    (SC[b.id] || SC["*"])(S, Type, b);
    if (cursor < N) S.free();
    Type.end();

    var i, mx = 0, cap = b.fail ? 1.3 : 1.05;
    for (i = 0; i < N; i++) if (delays[i] > mx) mx = delays[i];
    if (mx > cap) { mx = cap / mx; for (i = 0; i < N; i++) delays[i] *= mx; }
    for (i = 0; i < N; i++) if (P.mode[i] === 0 && Q.mode[i] !== 0) P.zn[i] = 0;
    Field.zones = zones;
    Field.commit(delays, inst);
  };

  SC["*"] = function (S, T, b) {
    T.col({ x: 110, y: 92, w: 1100, max: 92 });
    S.free({ a: 0.34 });
  };

  window.S = S; window.SC = SC;
})();
