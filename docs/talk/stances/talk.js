/* The player: fits the 1920x1080 stage to the window, steps through the beats, and picks how much of the field
   this device can animate. Tiers: full (every grain), lite (half the grains), still (settled pictures only).
   A tier can go down during a visit, never up. */
(function () {
  "use strict";
  var W = 1920, H = 1080, GUT = 60, IDLE_MS = 2500;
  var SLOW_MS = 38, WINDOW = 60, REPEAT_MS = 250, RANK = { still: 0, lite: 1, full: 2 };

  function rng(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  window.Deck = { W: W, H: H, rng: rng, scale: 1 };

  var root = document.documentElement, $ = function (id) { return document.getElementById(id); };
  var app = $("app"), stage = $("stage"), typeRoot = $("type"), hit = $("hit"), controls = $("controls"), pos = $("pos");
  var startP = $("start"), endP = $("end"), listP = $("list"), listBody = $("list-body");
  var bList = $("b-list"), bFull = $("b-full"), bStill = $("b-still");
  var beats = window.BEATS || [], idx = -1, mode = "start", rendered = false, listOpen = false, lastFocus = null;
  var mqReduce = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var mqPortrait = window.matchMedia ? matchMedia("(max-width: 599px) and (orientation: portrait)") : { matches: false };
  var tier = "full", auto = true, toastShown = false, log = [];
  var t = 0, last = 0, frames = [], skip = 0, idleTimer = 0, fontTimer = 0, lostTimer = 0;

  function shortSide() {
    var s = window.screen || {}, a = s.width || innerWidth, b = s.height || innerHeight;
    return Math.min(a, b, Math.max(innerWidth, innerHeight));
  }
  function grains(tr) { return tr === "full" ? Field.full : Math.round(Field.full / 2); }
  function moving() { return tier !== "still" && !mqReduce.matches; }
  function paused() { return mode === "start" || mqPortrait.matches || document.hidden; }

  /* ---------- layout ---------- */
  function fit() {
    var w = innerWidth, h = innerHeight;
    var sb = Math.min(w / W, (h - GUT) / H), ss = Math.min((w - 2 * GUT) / W, h / H);
    var side = ss > sb, s = Math.max(0.05, side ? ss : sb), sw = W * s, sh = H * s, x, y;
    x = (w - sw) / 2;
    y = side ? (h - sh) / 2 : Math.max(0, Math.min((h - sh) / 2, h - GUT - sh));
    Deck.scale = s;
    stage.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px) scale(" + s.toFixed(5) + ")";
    root.classList.toggle("side", side);
    var c = controls.style;
    if (side) { c.width = Math.max(GUT, w - x - sw) + "px"; c.top = ""; c.height = ""; }
    else { c.width = ""; c.top = Math.min(h - GUT, y + sh) + "px"; c.height = GUT + "px"; }
  }

  /* ---------- beats ---------- */
  function indexOf(v) {
    if (typeof v === "number") return v;
    for (var i = 0; i < beats.length; i++) if (beats[i].id === v) return i;
    return -1;
  }
  function render(b, i, info) {
    var still = !moving() || paused();
    info.still = still;
    if (still) info.instant = true;
    S.show(b, i, info);
    if (still) Field.settle(t);
  }
  function go(v, instant) {
    var i = indexOf(v);
    if (i < 0 || isNaN(i)) return;
    i = Math.max(0, Math.min(beats.length - 1, i));
    if (i === idx && rendered) return;
    var from = idx;
    idx = i;
    if (mqPortrait.matches) { rendered = false; mark(); return; }
    var info = { from: from, dir: from < 0 ? 0 : (i > from ? 1 : -1), instant: !!instant || from < 0 || Math.abs(i - from) !== 1 || !rendered };
    rendered = true;
    render(beats[i], i, info);
    skip = 3;
    mark();
  }
  function mark() {
    stage.setAttribute("data-beat", beats[idx].id);
    pos.textContent = (idx + 1) + " / " + beats.length;
    var h = location.hash.slice(1);
    if (mode === "start") return;
    try {
      if (idx > 0) { if (h !== beats[idx].id) history.replaceState(null, "", "#" + beats[idx].id); }
      else if (h && indexOf(h) >= 0) history.replaceState(null, "", location.pathname + location.search);
    } catch (e) { /* some file:// pages refuse */ }
  }
  function rerender() {
    if (idx < 0 || mqPortrait.matches) return;
    typeRoot.setAttribute("aria-live", "off");
    rendered = true;
    render(beats[idx], idx, { from: idx, dir: 0, instant: true });
    setTimeout(function () { typeRoot.setAttribute("aria-live", "polite"); }, 0);
  }
  function next() {
    if (listOpen) return;
    if (mode === "start") { begin(); return; }
    if (mode === "end") return;
    if (idx >= beats.length - 1) { showEnd(); return; }
    go(idx + 1);
  }
  function prev() {
    if (listOpen || mode === "start") return;
    if (mode === "end") { hideEnd(); return; }
    go(idx - 1);
  }

  /* ---------- start, end ---------- */
  function setInert(on) {
    [stage, hit, controls].forEach(function (el) {
      el.inert = on;
      if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert");
    });
    stage.setAttribute("aria-hidden", on ? "true" : "false");
  }
  function focusNext() { $("b-next").focus({ preventScroll: true }); }
  function panelTrap(e) {
    var p = mode === "start" ? startP : mode === "end" ? endP : null;
    if (!p || e.key !== "Tab") return false;
    var f = p.querySelectorAll("a[href], button:not([disabled])");
    if (!f.length) return false;
    var a = f[0], z = f[f.length - 1], cur = document.activeElement, inside = p.contains(cur);
    if (e.shiftKey && (cur === a || !inside)) { z.focus(); e.preventDefault(); }
    else if (!e.shiftKey && (cur === z || !inside)) { a.focus(); e.preventDefault(); }
    return true;
  }
  function begin() {
    mode = "play";
    startP.hidden = true;
    setInert(false);
    rendered = false;
    idx = -1;
    go(0, true);
    wake();
    focusNext();
  }
  function showEnd() {
    mode = "end";
    endP.hidden = false;
    setInert(true);
    $("b-again").focus({ preventScroll: true });
  }
  function hideEnd() {
    if (mode !== "end") return;
    mode = "play";
    endP.hidden = true;
    setInert(false);
    focusNext();
  }

  /* ---------- contents ---------- */
  function buildList() {
    var parts = window.PARTS || [], ST = window.STANCES || {}, lastPart = -1, ol = null;
    beats.forEach(function (b, i) {
      if (b.part !== lastPart) {
        lastPart = b.part;
        var sec = document.createElement("section");
        sec.className = "list-part";
        var h = document.createElement("h2");
        h.textContent = parts[b.part] ? parts[b.part].title : "";
        ol = document.createElement("ol");
        sec.appendChild(h); sec.appendChild(ol); listBody.appendChild(sec);
      }
      var li = document.createElement("li"), bt = document.createElement("button");
      bt.type = "button"; bt.className = "jump"; bt.setAttribute("data-i", String(i));
      var n = document.createElement("span"); n.className = "n"; n.textContent = String(i + 1); bt.appendChild(n);
      var st = b.stance && b.part >= 2 && b.part <= 3 ? ST[b.stance] : null;
      if (st) { var s = document.createElement("span"); s.className = "s"; s.textContent = st.name; bt.appendChild(s); }
      var tx = document.createElement("span"); tx.className = "t"; tx.textContent = b.line; bt.appendChild(tx);
      bt.addEventListener("click", function () { closeList(); if (mode !== "play") { startP.hidden = true; endP.hidden = true; mode = "play"; setInert(false); } go(i, true); });
      li.appendChild(bt); ol.appendChild(li);
    });
  }
  function openList() {
    if (listOpen) { closeList(); return; }
    listOpen = true;
    lastFocus = document.activeElement;
    listP.hidden = false;
    bList.setAttribute("aria-expanded", "true");
    var cur = null;
    Array.prototype.forEach.call(listBody.querySelectorAll(".jump"), function (b) {
      var on = +b.getAttribute("data-i") === idx;
      if (on) { b.setAttribute("aria-current", "true"); cur = b; } else b.removeAttribute("aria-current");
    });
    syncStill();
    listP.scrollTop = 0;
    if (cur) {
      var head = cur.closest(".list-part").querySelector("h2"), top = $("b-close").getBoundingClientRect().bottom + 8;
      listP.scrollTop += head.getBoundingClientRect().top - top;
      var r = cur.getBoundingClientRect();
      if (r.bottom > innerHeight) listP.scrollTop += r.bottom - innerHeight + 12;
      cur.focus({ preventScroll: true });
    } else $("b-close").focus();
  }
  function closeList() {
    if (!listOpen) return;
    listOpen = false;
    listP.hidden = true;
    bList.setAttribute("aria-expanded", "false");
    var f = lastFocus && controls.contains(lastFocus) ? lastFocus : $("b-next");
    if (mode === "play") f.focus({ preventScroll: true });
  }
  function trap(e) {
    if (!listOpen || e.key !== "Tab") return;
    var f = listP.querySelectorAll("button:not([disabled])");
    if (!f.length) return;
    var a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
  }
  function syncStill() {
    var on = tier === "still";
    bStill.setAttribute("aria-pressed", on ? "true" : "false");
    bStill.disabled = on;
  }

  /* ---------- full screen ---------- */
  var fsOK = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  function toggleFull() {
    if (!fsOK) return;
    var d = document;
    if (d.fullscreenElement || d.webkitFullscreenElement) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    var r = root.requestFullscreen || root.webkitRequestFullscreen;
    try { var p = r.call(root); if (p && p.catch) p.catch(function () {}); } catch (e) { /* refused */ }
  }
  if (!fsOK) bFull.hidden = true;

  /* ---------- tiers ---------- */
  function toast(msg) {
    var el = document.createElement("div");
    el.className = "toast"; el.setAttribute("role", "status"); el.textContent = msg;
    app.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4000);
  }
  function applyTier(tr, why) {
    tier = tr;
    log.push({ tier: tr, why: why, at: Math.round(performance.now()) });
    root.classList.toggle("still", tr === "still");
    Field.resize(grains(tr));
    frames = []; skip = 30;
    rerender();
    syncStill();
    if (tr === "still" && !toastShown) { toastShown = true; toast("Showing still pictures on this device."); }
  }
  function drop(why) {
    if (tier === "full") applyTier("lite", why);
    else if (tier === "lite") applyTier("still", why);
  }
  function measure(ms) {
    if (!auto || tier === "still" || listOpen) return;
    if (skip > 0) { skip--; return; }
    if (ms > 400) { frames = []; return; }
    frames.push(ms);
    if (frames.length < WINDOW) return;
    var s = frames.slice().sort(function (a, b) { return a - b; }), med = s[s.length >> 1];
    frames = [];
    if (med > SLOW_MS) drop("median frame " + Math.round(med) + " ms");
  }

  /* ---------- the loop ---------- */
  function loop(now) {
    requestAnimationFrame(loop);
    if (paused() || !moving() || !rendered) { last = 0; return; }
    var dt = last ? (now - last) / 1000 : 0.016;
    last = now;
    if (dt > 1) dt = 1;
    t += dt;
    Field.frame(dt, t);
    Type.tick(now / 1000);
    if (dt < 1) measure(dt * 1000);
  }

  /* ---------- controls fade ---------- */
  function wake() {
    root.classList.remove("idle");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () { root.classList.add("idle"); }, IDLE_MS);
  }
  function keepAwake() { if (!root.classList.contains("idle")) wake(); }

  /* ---------- input ---------- */
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key, tg = e.target, onCtl = tg && tg.closest ? !!tg.closest("button, a") : false;
    if (listOpen) {
      if (k === "Escape" || k === "g" || k === "G") { closeList(); e.preventDefault(); }
      else trap(e);
      return;
    }
    if (k === "Tab") { if (!panelTrap(e)) wake(); return; }
    keepAwake();
    if (mqPortrait.matches) return;
    var step = k === "ArrowRight" || k === "PageDown" || (k === " " && !onCtl), back = k === "ArrowLeft" || k === "PageUp";
    if ((step || back) && e.repeat) {
      var now = Date.now();
      if (now - lastStep < REPEAT_MS) { e.preventDefault(); return; }
    }
    if (step || back) lastStep = Date.now();
    if (step) { next(); e.preventDefault(); }
    else if (back) { prev(); e.preventDefault(); }
    else if (k === "Home") { if (mode !== "start") { hideEnd(); go(0, true); } e.preventDefault(); }
    else if (k === "End") { if (mode !== "start") { hideEnd(); go(beats.length - 1, true); } e.preventDefault(); }
    else if (k === "g" || k === "G") { openList(); e.preventDefault(); }
    else if (k === "f" || k === "F") { toggleFull(); e.preventDefault(); }
    else if (k === "Escape" && mode === "end") { hideEnd(); e.preventDefault(); }
  }
  var down = null, lastStep = 0, wakeTimer = 0;
  function onDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    down = { x: e.clientX, y: e.clientY, id: e.pointerId };
    try { hit.setPointerCapture(e.pointerId); } catch (x) { /* not capturable */ }
    if (root.classList.contains("idle")) { root.classList.add("waking"); clearTimeout(wakeTimer); }
    wake();
  }
  function settleWake() {
    clearTimeout(wakeTimer);
    wakeTimer = setTimeout(function () { root.classList.remove("waking"); }, 450);
  }
  function onUp(e) {
    if (root.classList.contains("waking")) settleWake();
    if (!down || e.pointerId !== down.id) return;
    var dx = e.clientX - down.x, dy = e.clientY - down.y;
    down = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) { if (dx < 0) next(); else prev(); return; }
    if (Math.abs(dx) > 14 || Math.abs(dy) > 14) return;
    var r = stage.getBoundingClientRect();
    if (e.clientX < r.left + r.width / 3) prev(); else next();
  }

  function init() {
    Field.init($("fc"));
    var cv = $("fc"); if (cv) cv.setAttribute("aria-hidden", "true");
    Field.onRestore = function () { clearTimeout(lostTimer); rerender(); };
    Field.onLost = function () {
      clearTimeout(lostTimer);
      lostTimer = setTimeout(function () {
        if (Field.isLost() && Field.to2D()) { log.push({ tier: tier, why: "graphics context lost: 2D drawing", at: Math.round(performance.now()) }); Field.resize(grains(tier)); rerender(); }
      }, 1500);
    };
    if (shortSide() < 500) { tier = "lite"; Field.resize(grains("lite")); log.push({ tier: "lite", why: "small screen", at: 0 }); }
    else log.push({ tier: "full", why: "default", at: 0 });
    Type.init(typeRoot);
    buildList();
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse" || !e.pointerType) wake(); });
    controls.addEventListener("focusin", wake);
    hit.addEventListener("pointerdown", onDown);
    hit.addEventListener("pointerup", onUp);
    hit.addEventListener("pointercancel", function () { down = null; settleWake(); });
    $("b-prev").addEventListener("click", function () { prev(); wake(); });
    $("b-next").addEventListener("click", function () { next(); wake(); });
    bList.addEventListener("click", openList);
    bFull.addEventListener("click", toggleFull);
    $("b-close").addEventListener("click", closeList);
    $("b-start").addEventListener("click", begin);
    $("b-again").addEventListener("click", function () { hideEnd(); idx = -1; rendered = false; go(0, true); wake(); });
    bStill.addEventListener("click", function () { auto = false; if (tier !== "still") applyTier("still", "chosen"); });
    listP.addEventListener("click", function (e) { if (e.target === listP) closeList(); });
    window.addEventListener("hashchange", function () {
      var h = location.hash.slice(1), i = indexOf(h);
      if (h && i >= 0 && i !== idx) { if (mode !== "play") { startP.hidden = true; endP.hidden = true; mode = "play"; setInert(false); } go(h, true); }
    });
    var onPortrait = function () { if (!mqPortrait.matches && idx >= 0 && !rendered) rerender(); };
    if (mqPortrait.addEventListener) mqPortrait.addEventListener("change", onPortrait); else if (mqPortrait.addListener) mqPortrait.addListener(onPortrait);
    var onReduce = function () { rerender(); };
    if (mqReduce.addEventListener) mqReduce.addEventListener("change", onReduce); else if (mqReduce.addListener) mqReduce.addListener(onReduce);
    document.addEventListener("visibilitychange", function () { frames = []; last = 0; });
    var relayout = function () { clearTimeout(fontTimer); fontTimer = setTimeout(rerender, 120); };
    try {
      var f = document.fonts;
      if (f && f.addEventListener) f.addEventListener("loadingdone", function (e) { if (!e.fontfaces || e.fontfaces.length) relayout(); });
      if (f && f.load) [f.load("400 100px Newsreader"), f.load("italic 400 46px Newsreader"), f.load("400 28px \"JetBrains Mono\"")]
        .forEach(function (pr) { pr.then(function (l) { if (l && l.length) relayout(); }, function () {}); });
    } catch (e) { /* no font loading API */ }

    var h = location.hash.slice(1), hi = h ? indexOf(h) : -1;
    if (hi >= 0) { mode = "play"; startP.hidden = true; go(hi, true); wake(); }
    else { setInert(true); go(0, true); mark(); $("b-start").focus({ preventScroll: true }); }

    window.__talk = {
      get count() { return beats.length; }, get index() { return idx; }, get id() { return idx < 0 ? null : beats[idx].id; },
      get tier() { return tier; }, get moving() { return moving(); }, get mode() { return mode; }, get grains() { return Field.N; },
      log: log, go: function (v) { if (mode !== "play") { startP.hidden = true; endP.hidden = true; mode = "play"; setInert(false); } go(v, true); },
      next: next, prev: prev,
      setTier: function (tr) {
        if (RANK[tr] === undefined || RANK[tr] > RANK[tier]) return false;
        auto = false; applyTier(tr, "set"); return true;
      }
    };
    requestAnimationFrame(loop);
  }

  init();
})();
