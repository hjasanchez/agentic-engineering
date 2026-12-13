(function () {
  "use strict";
  var W = 1920, H = 1080, M = 160;
  var BG = [15, 22, 19];

  var PAL = [[214, 222, 210], [248, 244, 234], [242, 180, 94], [240, 98, 78], [126, 142, 132], [154, 211, 177]];
  var F = { N: 0, gl: false, zones: [], clear: [], t: 0 };
  var P = null, Q = null, N = 0, canvas = null, gl = null, ctx = null, lost = false;
  var prog = null, fprog = null, vbuf = null, qbuf = null, data = null, uF = null, uFa = null, lp = 0, ld = 1, lq = 0;
  var SIN = new Float32Array(1024), i;
  for (i = 0; i < 1024; i++) SIN[i] = Math.sin(i / 1024 * Math.PI * 2);
  var pathIds = {}, PT = [], PL = [];
  var ATTR_F = ["tx", "ty", "ta", "sz", "wx", "wy", "wf", "ph", "st", "pu", "pv", "po"];
  var ATTR_B = ["mode", "col", "env", "zn"];
  var img = null, px32 = null, TAB = null, BG32 = 0;

  function make(n) {
    var o = {}, k;
    for (k = 0; k < ATTR_F.length; k++) o[ATTR_F[k]] = new Float32Array(n);
    for (k = 0; k < ATTR_B.length; k++) o[ATTR_B[k]] = new Uint8Array(n);
    o.pid = new Uint16Array(n);
    return o;
  }

  function initGL() {
    try {
      gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true });
    } catch (e) { gl = null; }
    if (!gl) return false;
    return setupGL();
  }
  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }
  function program(vs, fs) {
    var a = shader(gl.VERTEX_SHADER, vs), b = shader(gl.FRAGMENT_SHADER, fs);
    if (!a || !b) return null;
    var p = gl.createProgram();
    gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }
  function setupGL() {
    prog = program(
      "attribute vec2 p; attribute vec3 d; uniform float f; uniform vec3 pal[6]; varying vec4 c; varying float s;" +
      "void main(){ gl_Position=vec4(p.x/960.0-1.0,1.0-p.y/540.0,0.0,1.0); s=d.x; gl_PointSize=d.x+2.0;" +
      "float A=d.y; c=vec4(pal[int(d.z+0.5)], A*f/(1.0-A+A*f)); }",
      "precision mediump float; varying vec4 c; varying float s;" +
      "void main(){ float r=length(gl_PointCoord-0.5)*(s+2.0); gl_FragColor=vec4(c.rgb, c.a*clamp(s*0.5+0.5-r,0.0,1.0)); }");
    fprog = program("attribute vec2 p; void main(){ gl_Position=vec4(p,0.0,1.0); }",
      "precision mediump float; uniform float a; void main(){ gl_FragColor=vec4(" + (BG[0] / 255).toFixed(4) + "," +
      (BG[1] / 255).toFixed(4) + "," + (BG[2] / 255).toFixed(4) + ",a); }");
    if (!prog || !fprog) return false;
    vbuf = gl.createBuffer(); qbuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, qbuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbuf);
    gl.bufferData(gl.ARRAY_BUFFER, 20000 * 5 * 4, gl.DYNAMIC_DRAW);
    gl.useProgram(prog);
    var flat = [], k;
    for (k = 0; k < 6; k++) flat.push(PAL[k][0] / 255, PAL[k][1] / 255, PAL[k][2] / 255);
    gl.uniform3fv(gl.getUniformLocation(prog, "pal"), new Float32Array(flat));
    uF = gl.getUniformLocation(prog, "f");
    uFa = gl.getUniformLocation(fprog, "a");
    lp = gl.getAttribLocation(prog, "p"); ld = gl.getAttribLocation(prog, "d"); lq = gl.getAttribLocation(fprog, "p");
    gl.viewport(0, 0, W, H);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(BG[0] / 255, BG[1] / 255, BG[2] / 255, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return true;
  }

  function swapCanvas() {
    var c2 = document.createElement("canvas");
    c2.width = W; c2.height = H; c2.id = canvas.id; c2.setAttribute("aria-hidden", "true");
    canvas.parentNode.replaceChild(c2, canvas); canvas = c2;
  }
  function setup2D() {
    gl = null; F.gl = false; lost = false; N = 6000;
    ctx = canvas.getContext("2d", { alpha: false });
    ctx.fillStyle = "rgb(" + BG.join(",") + ")"; ctx.fillRect(0, 0, W, H);
    img = ctx.createImageData(W, H); px32 = new Uint32Array(img.data.buffer);
    BG32 = (0xff000000 | (BG[2] << 16) | (BG[1] << 8) | BG[0]) >>> 0;
    TAB = new Uint32Array(96);
    for (var c = 0; c < 6; c++) for (var l = 0; l < 16; l++) {
      var m = (l + 1) / 16;
      TAB[c * 16 + l] = (0xff000000 | (Math.round(BG[2] + (PAL[c][2] - BG[2]) * m) << 16) |
        (Math.round(BG[1] + (PAL[c][1] - BG[1]) * m) << 8) | Math.round(BG[0] + (PAL[c][0] - BG[0]) * m)) >>> 0;
    }
  }
  F.init = function (cv, n) {
    canvas = cv;
    var want2d = /[?&]r=2d/.test(location.search || "");
    if (!want2d && initGL()) {
      F.gl = true; N = 20000;
      canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); lost = true; if (F.onLost) F.onLost(); });
      canvas.addEventListener("webglcontextrestored", function () { if (!gl) return; lost = !setupGL(); if (!lost && F.onRestore) F.onRestore(); });
    } else {
      if (gl || want2d === false) swapCanvas();
      setup2D();
    }
    F.full = N;
    alloc(n > 0 && n < N ? n : N);
  };
  function alloc(n) {
    N = n;
    F.N = N;
    data = new Float32Array(N * 5);
    P = make(N); Q = make(N);
    P.x = new Float32Array(N); P.y = new Float32Array(N); P.vx = new Float32Array(N); P.vy = new Float32Array(N);
    P.al = new Float32Array(N); P.sd = new Float32Array(N); P.dl = new Float32Array(N);
    var r = Deck.rng(1414);
    for (var k = 0; k < N; k++) {
      P.x[k] = r() * W; P.y[k] = r() * H; P.sd[k] = r(); P.dl[k] = -1;
      P.tx[k] = P.x[k]; P.ty[k] = P.y[k]; P.st[k] = 0.4; P.sz[k] = 1.6; P.ta[k] = 0.3;
    }
    F.P = P; F.Q = Q;
    F.zones = [{ x0: 0, y0: 0, x1: W, y1: H, sp: 22, bx: 0, by: 0, soft: 0 }];
    F.clear = [];
  }
  F.resize = function (n) { if (n !== N) alloc(n); };
  F.isLost = function () { return !!gl && lost; };
  F.to2D = function () {
    if (!gl) return false;
    swapCanvas(); setup2D();
    F.full = N; alloc(N);
    return true;
  };

  F.path = function (key, fn) {
    var id = pathIds[key];
    if (id !== undefined) return id;
    var tb = new Float32Array((M + 1) * 4), len = 0, o = { x: 0, y: 0 }, lx = 0, ly = 0, k;
    for (k = 0; k <= M; k++) {
      fn(k / M, o); tb[k * 4] = o.x; tb[k * 4 + 1] = o.y;
      if (k) len += Math.sqrt((o.x - lx) * (o.x - lx) + (o.y - ly) * (o.y - ly));
      lx = o.x; ly = o.y;
    }
    for (k = 0; k <= M; k++) {
      var a = k ? k - 1 : 0, b = k < M ? k + 1 : M;
      var dx = tb[b * 4] - tb[a * 4], dy = tb[b * 4 + 1] - tb[a * 4 + 1], l = Math.sqrt(dx * dx + dy * dy) || 1;
      tb[k * 4 + 2] = -dy / l; tb[k * 4 + 3] = dx / l;
    }
    id = PT.length; PT.push(tb); PL.push(len || 1); pathIds[key] = id;
    return id;
  };
  F.pathLen = function (id) { return PL[id]; };

  function adopt(k) {
    P.tx[k] = Q.tx[k]; P.ty[k] = Q.ty[k]; P.ta[k] = Q.ta[k]; P.sz[k] = Q.sz[k]; P.wx[k] = Q.wx[k]; P.wy[k] = Q.wy[k];
    P.wf[k] = Q.wf[k]; P.ph[k] = Q.ph[k]; P.st[k] = Q.st[k]; P.pu[k] = Q.pu[k]; P.pv[k] = Q.pv[k]; P.po[k] = Q.po[k];
    P.mode[k] = Q.mode[k]; P.col[k] = Q.col[k]; P.env[k] = Q.env[k]; P.zn[k] = Q.zn[k]; P.pid[k] = Q.pid[k];
  }
  function pathPoint(k, out) {
    var tb = PT[P.pid[k]], f = P.pu[k] * M, j = f | 0, fr = f - j, j4 = j * 4;
    if (j >= M) { j4 = (M - 1) * 4; fr = 1; }
    out[0] = tb[j4] + (tb[j4 + 4] - tb[j4]) * fr + tb[j4 + 2] * P.po[k];
    out[1] = tb[j4 + 1] + (tb[j4 + 5] - tb[j4 + 1]) * fr + tb[j4 + 3] * P.po[k];
  }

  F.commit = function (delays, instant) {
    var k, pt = [0, 0];
    if (instant) {
      for (k = 0; k < N; k++) {
        adopt(k); P.dl[k] = -1; P.vx[k] = 0; P.vy[k] = 0;
        if (P.mode[k] === 2) { pathPoint(k, pt); P.x[k] = pt[0]; P.y[k] = pt[1]; }
        else { P.x[k] = P.tx[k]; P.y[k] = P.ty[k]; if (P.mode[k] === 3) P.mode[k] = 0; }
        P.al[k] = P.ta[k];
      }
      if (gl && !lost) gl.clear(gl.COLOR_BUFFER_BIT);
      else if (ctx) { ctx.globalAlpha = 1; ctx.fillStyle = "rgb(" + BG.join(",") + ")"; ctx.fillRect(0, 0, W, H); }
    } else {
      for (k = 0; k < N; k++) P.dl[k] = delays[k] > 0 ? delays[k] : 0;
    }
  };

  function step(dt, t) {
    var x = P.x, y = P.y, vx = P.vx, vy = P.vy, al = P.al, sd = P.sd, dl = P.dl, tx = P.tx, ty = P.ty, ta = P.ta,
      wx = P.wx, wy = P.wy, wf = P.wf, ph = P.ph, st = P.st, pu = P.pu, pv = P.pv, po = P.po, mode = P.mode,
      env = P.env, zn = P.zn, pid = P.pid, zones = F.zones, clear = F.clear, nc = clear.length, nz = zones.length;
    var ka = 1 - Math.exp(-dt * 5.5), kf = 1 - Math.exp(-dt * 18);
    for (var zq = 0; zq < nz; zq++) {
      var zz = zones[zq];
      if (zz.ax !== undefined) continue;

      var lx = zz.x1 - zz.x0 + 22, ly = zz.y1 - zz.y0 + 22, q = lx / ly, A = Math.min(0.9, 1.6 / q), B = Math.min(1, 1.6 * q);
      zz.ax = 1024 / lx; zz.ay = 1024 / ly; zz.am = A * 162.97; zz.f1 = A * q; zz.fb = B; zz.fc = 0.5 * B; zz.gb = B / q; zz.gc = 0.5 * B / q;
    }
    for (var k = 0; k < N; k++) {
      var d = dl[k];
      if (d >= 0) { d -= dt; dl[k] = d; if (d < 0) adopt(k); }
      var m = mode[k], e = 1, gx, gy, px = x[k], py = y[k];
      if (m === 0) {
        var zi = zn[k], z = zones[zi < nz ? zi : 0];

        var X = (px - z.x0) * z.ax, Y = (py - z.y0) * z.ay, th = Y - t * 6.03,
          c1 = SIN[(X + t * 8.15 + SIN[(th + 256) & 1023] * z.am + 256) & 1023],
          s2 = SIN[(X + Y + t * 5.05) & 1023],
          c3 = SIN[(2 * X - 2 * Y + (t * 0.07 + sd[k] * 1.5) * 162.97 + 256) & 1023];
        var sp = z.sp * (0.32 + 0.56 * sd[k]);
        vx[k] += ((-z.f1 * c1 * SIN[th & 1023] - z.fb * s2 - z.fc * c3) * sp + z.bx - vx[k]) * kf;
        vy[k] += ((z.gb * s2 - c1 - z.gc * c3) * sp + z.by - vy[k]) * kf;
        for (var c = 0; c < nc; c++) {
          var r = clear[c];
          if (px > r[0] && px < r[2] && py > r[1] && py < r[3]) {
            var cq = Math.min(px - r[0], r[2] - px, py - r[1], r[3] - py) * 0.018;
            e = cq > 1 ? 0.07 : 1 - 0.93 * cq;
          }
        }
        px += vx[k] * dt; py += vy[k] * dt;
        if (px < z.x0 - 12) px = z.x1 + 10; else if (px > z.x1 + 12) px = z.x0 - 10;
        if (py < z.y0 - 12) py = z.y1 + 10; else if (py > z.y1 + 12) py = z.y0 - 10;
        if (z.soft) {
          var s = z.soft, q = Math.min(px - z.x0, z.x1 - px, py - z.y0, z.y1 - py) / s;
          if (q < 1) e *= q < 0 ? 0 : q;
        }
        x[k] = px; y[k] = py;
      } else {
        if (m === 2) {
          var u = pu[k] + pv[k] * dt, wrap = false;
          if (u >= 1) { u -= Math.floor(u); wrap = true; } else if (u < 0) { u += 1; wrap = true; }
          pu[k] = u;
          var tb = PT[pid[k]], f = u * M, j = f | 0, fr = f - j, j4 = j * 4, off = po[k];
          gx = tb[j4] + (tb[j4 + 4] - tb[j4]) * fr + tb[j4 + 2] * off;
          gy = tb[j4 + 1] + (tb[j4 + 5] - tb[j4 + 1]) * fr + tb[j4 + 3] * off;
          if (env[k]) {
            e = u < 0.08 ? u * 12.5 : (u > 0.92 ? (1 - u) * 12.5 : 1);
            if (wrap) { px = gx; py = gy; vx[k] = 0; vy[k] = 0; }
          }
        } else { gx = tx[k]; gy = ty[k]; }
        var w = wx[k], wv = wy[k];
        if (w !== 0 || wv !== 0) {
          var an = t * wf[k] + ph[k];
          gx += w * SIN[(an * 162.97) & 1023];
          gy += wv * SIN[((an * 0.77 + ph[k] * 1.31 + 1.57) * 162.97) & 1023];
        }
        var cx = px - gx, cy = py - gy, d2 = cx * cx + cy * cy;

        if (m === 1 && d2 < 0.3 && vx[k] * vx[k] + vy[k] * vy[k] < 9) {
          x[k] = gx; y[k] = gy; vx[k] = 0; vy[k] = 0;
          al[k] += (ta[k] - al[k]) * ka;
          continue;
        }
        var om = 2 / st[k], xx = om * dt, ex = 1 / (1 + xx + 0.48 * xx * xx + 0.235 * xx * xx * xx);
        var tmp = (vx[k] + om * cx) * dt; vx[k] = (vx[k] - om * tmp) * ex; var nx = gx + (cx + tmp) * ex;
        tmp = (vy[k] + om * cy) * dt; vy[k] = (vy[k] - om * tmp) * ex; var ny = gy + (cy + tmp) * ex;
        if (d2 > 1600) {
          var dd = Math.sqrt(d2), sw = (dd > 320 ? 320 : dd) * 1.25 * (dt > 0.05 ? 0.05 : dt) * (sd[k] > 0.5 ? 1 : -1) / dd;
          nx += -cy * sw; ny += cx * sw;
        } else if (m === 3) { mode[k] = 0; vx[k] *= 0.3; vy[k] *= 0.3; }
        if (vx[k] < 1e-9 && vx[k] > -1e-9) vx[k] = 0;
        if (vy[k] < 1e-9 && vy[k] > -1e-9) vy[k] = 0;
        x[k] = nx; y[k] = ny;
      }
      al[k] += (ta[k] * e - al[k]) * ka;
    }
  }

  function drawGL(fade) {
    var x = P.x, y = P.y, al = P.al, sz = P.sz, col = P.col, k, j = 0;
    for (k = 0; k < N; k++) { data[j++] = x[k]; data[j++] = y[k]; data[j++] = sz[k]; data[j++] = al[k]; data[j++] = col[k]; }
    gl.useProgram(fprog);
    gl.bindBuffer(gl.ARRAY_BUFFER, qbuf);
    gl.enableVertexAttribArray(lq);
    gl.vertexAttribPointer(lq, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(uFa, fade);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
    gl.enableVertexAttribArray(lp); gl.enableVertexAttribArray(ld);
    gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 20, 0);
    gl.vertexAttribPointer(ld, 3, gl.FLOAT, false, 20, 8);
    gl.uniform1f(uF, fade);
    gl.drawArrays(gl.POINTS, 0, N);
  }

  function draw2D() {
    var x = P.x, y = P.y, al = P.al, sz = P.sz, col = P.col, k, a, c, s, xi, yi, p, i, j;
    px32.fill(BG32);
    for (k = 0; k < N; k++) {
      a = al[k];
      if (a < 0.03) continue;
      c = TAB[col[k] * 16 + (a >= 1 ? 15 : (a * 16) | 0)];
      s = sz[k] < 1.9 ? 2 : (sz[k] < 2.45 ? 3 : 4);
      xi = (x[k] - s * 0.5 + 0.5) | 0; yi = (y[k] - s * 0.5 + 0.5) | 0;
      if (xi < 0 || yi < 0 || xi + s > W || yi + s > H) continue;
      p = yi * W + xi;
      for (j = 0; j < s; j++, p += W) for (i = 0; i < s; i++) px32[p + i] = c;
    }
    ctx.putImageData(img, 0, 0);
  }

  F.frame = function (dt, t) {
    if (dt > 1) dt = 1;
    F.t = t;
    step(dt, t);
    var fade = 1 - Math.exp(-dt * 15);
    if (gl) { if (!lost) drawGL(fade); } else draw2D();
  };

  F.settle = function (t) {
    for (var k = 0; k < 8; k++) step(0.2, t + k * 0.2);
    F.t = t;
    if (gl) { if (!lost) { gl.clear(gl.COLOR_BUFFER_BIT); drawGL(1); } } else draw2D();
  };
  F.redraw = function () {
    if (gl) { if (!lost) { gl.clear(gl.COLOR_BUFFER_BIT); drawGL(1); } } else if (ctx) draw2D();
  };
  F.onRestore = null;

  window.Field = F;
})();
