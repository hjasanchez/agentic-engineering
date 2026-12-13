(function () {
  "use strict";
  var root = null, cur = null, typing = [], rects = [], inst = false, dscale = 1, beat = null, failHead = "";
  var SIZES = [150, 128, 112, 100, 90, 82, 74, 68, 62, 56];
  var T = {};

  T.init = function (el) {
    root = el;
    var b = window.BEATS, i;
    for (i = 0; i < b.length; i++) if (b[i].kind === "failure") { failHead = b[i].head; break; }
  };
  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function D(e, d) { e.style.setProperty("--d", ((d || 0) * dscale).toFixed(3) + "s"); return e; }
  function words(parent, text, d, step) {
    var w = text.split(" "), i;
    for (i = 0; i < w.length; i++) {
      if (i) parent.appendChild(document.createTextNode(" "));
      parent.appendChild(D(mk("span", "e w", w[i]), d + i * step));
    }
    return d + w.length * step;
  }
  function head(b) {
    var S = window.STANCES, st = (b.stance && b.part >= 2 && b.part <= 3) ? S[b.stance] : null;
    if (!st && !b.head) return null;
    var h = mk("div", "e head");
    if (st) {
      h.appendChild(mk("span", "hn", (st.n < 10 ? "0" : "") + st.n));
      h.appendChild(mk("span", "hs", st.name));
      if (b.kind === "expectation" && st.alt) h.appendChild(mk("span", "ha", st.alt));
      if (b.head && b.head !== st.name && !b.fail) h.appendChild(mk("span", "hk " + (b.kind === "failure" ? "failure" : b.kind === "rule" ? "rule" : ""), b.head));
    } else h.textContent = b.head;
    return h;
  }
  function typedEl(cls, text, delay, dur, marker) {
    var e = mk("div", "e " + cls);
    if (marker) e.appendChild(mk("span", "pm", marker));
    var a = mk("span", "typed-done", inst ? text : ""), r = mk("span", "typed-rest", inst ? "" : text);
    a.setAttribute("aria-hidden", "true"); r.setAttribute("aria-hidden", "true");
    e.appendChild(mk("span", "sr", text));
    e.appendChild(a); e.appendChild(mk("span", "caret")); e.appendChild(r);
    if (!inst) typing.push({ a: a, r: r, text: text, t0: -1, delay: delay * dscale, dur: Math.max(0.2, dur * dscale), n: 0 });
    return e;
  }

  function fit(el, max, lines, lh) {
    for (var i = 0; i < SIZES.length; i++) {
      var s = SIZES[i];
      if (s > max) continue;
      el.style.fontSize = s + "px";
      if (Math.round(el.offsetHeight / (s * lh)) <= lines) return s;
    }
    return 56;
  }
  function tight(el) {
    var sr = root.getBoundingClientRect(), k = sr.width / 1920, rg = document.createRange();
    rg.selectNodeContents(el);
    var r = rg.getBoundingClientRect();
    return { x: (r.left - sr.left) / k, y: (r.top - sr.top) / k, w: r.width / k, h: r.height / k };
  }
  function reg(r, padx, pady) { rects.push([r.x - padx, r.y - pady, r.x + r.w + padx, r.y + r.h + pady]); }

  T.begin = function (b, instant, dir) {
    beat = b; inst = !!instant; dscale = dir < 0 ? 0.3 : 1; typing = []; rects = [];
    for (var i = root.children.length - 1; i >= 0; i--) {
      var o = root.children[i];
      if (o === cur && !inst) {
        o.classList.add("out");
        (function (x) { setTimeout(function () { if (x.parentNode) x.parentNode.removeChild(x); }, 360); })(o);
      } else root.removeChild(o);
    }
    cur = mk("div", "ty" + (inst ? " now" : ""));
    root.appendChild(cur);
  };

  T.col = function (s) {
    var b = beat, blk = mk("div", "blk" + (s.align === "center" ? " c" : s.align === "right" ? " r" : ""));
    blk.style.left = s.x + "px"; blk.style.width = s.w + "px";
    cur.appendChild(blk);
    var d = s.delay || 0, out = {};
    if (s.head !== false) { var h = head(b); if (h) { blk.appendChild(D(h, d)); d += 0.12; } }
    if (b.fail && s.fail !== false) {
      blk.appendChild(D(mk("div", "e head failure", failHead), d)).style.marginTop = "34px";
      blk.appendChild(D(mk("div", "e fail", b.fail), d + 0.1));
      d += 1.1;
      blk.appendChild(D(mk("div", "e head rule", b.head), d)).style.marginTop = "44px";
      d += 0.1;
    }
    if (s.line !== false) {
      var line = mk("div", "line");
      blk.appendChild(line);
      var end = words(line, b.line, d, 0.05);
      out.size = fit(line, s.max || 104, s.lines || 3, 1.1);
      if (b.fail) line.style.marginTop = "14px";
      out.line = line; d = Math.min(end, d + 0.5);
    }
    if (b.sub && s.sub !== false) {
      var sub = mk("div", "e sub", b.sub);
      if (s.subSize) sub.style.fontSize = s.subSize + "px";
      if (s.subW) sub.style.maxWidth = s.subW + "px";
      blk.appendChild(D(sub, d + 0.15)); d += 0.3;
    }
    if (b.items && s.items !== false) {
      var box = mk("div", "items");
      for (var i = 0; i < b.items.length; i++) {
        var it = mk("div", "e " + (s.itemCls || "item"), b.items[i]);
        if (s.itemSize) it.style.fontSize = s.itemSize + "px";
        box.appendChild(D(it, d + 0.2 + i * (s.itemStep || 0.16)));
      }
      blk.appendChild(box); d += 0.3;
    }
    if (b.prompt && s.prompt !== false) {
      var p = typedEl("prompt", b.prompt, d + 0.25, Math.min(1.5, b.prompt.length * 0.028), "›");
      D(p, 0.1); blk.appendChild(p); out.prompt = p;
    }
    var hh = blk.offsetHeight;
    blk.style.top = (s.yb !== undefined ? s.yb - hh : s.yc !== undefined ? s.yc - hh / 2 : s.y) + "px";
    var r = tight(blk);
    reg(r, 34, 22);
    out.x = r.x; out.y = r.y; out.w = r.w; out.h = r.h; out.el = blk;
    if (out.prompt) out.pr = tight(out.prompt);
    if (out.line) out.lr = tight(out.line);
    return out;
  };

  T.put = function (cls, text, s) {
    var e;
    if (s.typed) e = typedEl(cls, text, (s.delay || 0) + 0.2, s.typed, s.marker);
    else if (s.words) { e = mk("div", cls); words(e, text, s.delay || 0, 0.05); }
    else e = mk("div", "e " + cls, text);
    e.style.position = "absolute"; e.style.margin = "0";
    e.style.left = s.x + "px"; e.style.top = s.y + "px";
    if (s.w) e.style.width = s.w + "px";
    if (s.align) e.style.textAlign = s.align;
    if (s.size) e.style.fontSize = s.size + "px";
    if (s.o) e.style.setProperty("--o", s.o);
    if (s.nowrap) e.style.whiteSpace = "nowrap";
    if (!s.words) D(e, s.typed ? 0.05 : (s.delay || 0));
    cur.appendChild(e);
    if (s.yb !== undefined) e.style.top = (s.yb - e.offsetHeight) + "px";
    if (s.yc !== undefined) e.style.top = (s.yc - e.offsetHeight / 2) + "px";
    var r = tight(e);
    if (s.clear !== false) reg(r, 26, 14);
    r.el = e;
    return r;
  };

  T.promptEnd = function (text, x, y, w) {
    var e = mk("div", "prompt"), sp = mk("span", "", text), i;
    e.appendChild(mk("span", "pm", "\u203a")); e.appendChild(sp);
    e.style.cssText = "position:absolute;margin:0;visibility:hidden;left:" + x + "px;top:" + y + "px;width:" + w + "px";
    root.appendChild(e);
    var sr = root.getBoundingClientRect(), k = sr.width / 1920, rg = document.createRange();
    rg.selectNodeContents(sp);
    var rs = rg.getClientRects(), last = rs[rs.length - 1], out = { x: x, y: y, xr: 0 };
    if (last && k > 0) {
      for (i = 0; i < rs.length - 1; i++) if (rs[i].bottom <= last.top + 2 * k) out.xr = Math.max(out.xr, (rs[i].right - sr.left) / k);
      out.x = (last.right - sr.left) / k; out.y = ((last.top + last.bottom) / 2 - sr.top) / k;
    }
    root.removeChild(e);
    return out;
  };
  T.fitEl = function (el, max, lines, lh) { return fit(el, max, lines, lh || 1.1); };
  T.clearRect = function (x0, y0, x1, y1) { rects.push([x0, y0, x1, y1]); };

  T.end = function () {
    if (!inst) { void cur.offsetWidth; }
    cur.classList.add("in");
    window.Field.clear = rects;
  };

  T.tick = function (now) {
    for (var i = typing.length - 1; i >= 0; i--) {
      var t = typing[i];
      if (t.t0 < 0) t.t0 = now;
      var k = Math.floor((now - t.t0 - t.delay) / t.dur * t.text.length);
      k = k < 0 ? 0 : (k > t.text.length ? t.text.length : k);
      if (k !== t.n) { t.n = k; t.a.textContent = t.text.slice(0, k); t.r.textContent = t.text.slice(k); }
      if (k >= t.text.length) typing.splice(i, 1);
    }
  };

  window.Type = T;
})();
