"""QA gate for the presentation page docs/talk/stances/ (the Fourteen Stances, presented).

Usage (from the repository root):
    python strategy/qa/talk_qa.py                 # full gate: Chromium and Firefox, fonts answered locally
    python strategy/qa/talk_qa.py --network       # fit checks at 1280x720 in Chromium with the real Google Fonts
    options: --browsers chromium,firefox   --shots <dir> (save review screenshots there)   --out <report.md>

Prints one line per check and a final PASS or FAIL; writes strategy/qa/talk-qa-report.md (or --out).
Exit code 0 = PASS, 1 = FAIL, 2 = the harness itself broke.

PASS means every check below passed.
  files     docs/talk/stances/ holds only .html/.css/.js, under 260,000 bytes; every script passes `node --check`
            (skipped with a note if node is missing).
  notes     no speaker-note key (say or notes, quoted or not) in the shipped files, and three sentences from three different
            speaker notes of the draft's beats.js appear nowhere under docs/.
  internal  0 case-insensitive hits under docs/talk/ for words that describe how the page was made; 0 hits for the
            banned words in every text file under docs/ except _qa/, whose report quotes them as the
            definition of the site gate's own check.
  links     every relative href/src in the page and in the new links on stances.html and learn.html exists on disk;
            every YouTube link is exactly the video's URL; the README carries the series line.
  script    head, line, sub, prompt, items and fail of all 79 beats are identical to the draft's beats.js.
  per browser (Chromium, Firefox), from file://, http(s) answered locally (empty stylesheet for fonts):
  walk-WxH  at 1920x1080, 1280x720 and 844x390: start screen, then ArrowRight reaches all 79 beats in order; at each
            settled beat (finite CSS transitions finished): no text outside the stage, no two text blocks overlapping,
            every visible text node at least 4.5:1 against the stage background (#0f1613, opacity included), at
            1920x1080 no visible stage text under 28 px (computed font size, stage pixels), and at 1280x720 and
            844x390 no visible control over any stage text. After the last beat ArrowRight shows the end panel.
  fallback  the same fit checks at 1280x720 with the serif and mono stacks forced to Georgia and "Courier New".
  copy      start screen and end panel carry the exact copy and links; index.html#tutor-1 opens on that beat with no
            start screen; pressing N opens nothing (no new page, no panel).
  touch     844x390 touch context: tap Start; tap the right of the stage advances, the left goes back; swipe left
            advances, swipe right goes back; every visible control is at least 44x44 CSS px.
  phone     390x844 turned to 844x390, then Start: every control on screen, at least 44x44, readout whole; turned
            back: the portrait notice; 1280x720 narrowed to 844x390 mid-presentation: controls whole; at 844x390 touch,
            3.5 s after the last input, a tap on the faded Contents button advances one beat and opens nothing;
            568x320: the start card fits without scrolling and every target is 44x44.
  startup   font stylesheet answered at once, font files held: Start clicked at 1 s starts, ArrowRight steps.
  address   no hash on the start screen or the first beat; a later beat survives reload; an unknown hash shows the
            start screen and is left as it is.
  portrait  390x844: the notice (kicker, title, sentence) and both links are visible, the stage is not,
            scrollWidth <= innerWidth.
  nojs      JavaScript off at 390 and 1280: the fallback sentence and both links are visible, no horizontal scroll.
  reduced   reduced motion at 1280x720: on five beats the stage 150 ms after ArrowRight and at 3 s differ in < 1 % of
            pixels.
  tiers     __talk.setTier('full'|'lite'|'still') each renders all 79 beats with 0 errors, with a painted frame
            captured on every sixth beat (14); in still two screenshots 2 s apart are identical; setTier never raises.
  errors    0 console errors, 0 page errors, 0 failed requests, 0 requests outside docs/ in every load above.
With --network only the fit checks at 1280x720 run, in Chromium, with the fonts let through (and checked as loaded).
Frame times are not measured here: they mean little on a shared machine.
"""
import argparse
import io
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
from pathlib import Path

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
TALK = DOCS / "talk" / "stances"
INDEX = TALK / "index.html"
DRAFT_BEATS = ROOT / "strategy" / "drafts" / "stances-video" / "shared" / "beats.js"
YT = "https://www.youtube.com/watch?v=-8YbK8ec7P0"
BANNED = ["revolutionary", "unlock", "supercharge", "game-changing", "seamless", "empower"]
INTERNAL = ["orchestrator", "subagent", "builder", "FIXLIST", "STATUS.md", "blind review", "strategy/", r"W4[0-9]",
            "brief", "Sitka", "Consolas", "__deck"]
NOTE_SENTENCES = ["Start cold, no title.", "Credit the lineage by name.", "Thank the viewer and stop."]
FIELDS = ["head", "line", "sub", "prompt", "items", "fail"]
FONT_HOSTS = ("fonts.googleapis.com", "fonts.gstatic.com")
FORCE_CSS = ':root{--serif:Georgia !important;--mono:"Courier New" !important}#stage{--serif-t:Georgia !important}'
START_COPY = {"kicker": "Mode Fluency", "title": "The Fourteen Stances",
              "lead": "The presentation from the video. Step through it at your own pace.",
              "hint": "Arrow keys, or tap the right and left sides of the screen.",
              "buttons": ["Start", "Watch the video", "Read the stances"], "lic": "Code MIT · documents CC BY-SA 4.0"}
END_BUTTONS = ["Start again", "Watch the video", "Read the stances"]
PORTRAIT_TEXT = "Turn your phone sideways to step through the presentation."
NOJS_TEXT = "This presentation needs JavaScript. The same material is in the video and on the stances page."

SETTLE_JS = r"""async () => {
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  for (const a of document.getAnimations()) {
    const t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
    if (t && isFinite(t.endTime)) { try { a.finish(); } catch (e) {} }
  }
  await new Promise(r => requestAnimationFrame(r));
  return true;
}"""

FIT_JS = r"""(opts) => {
  const stage = document.getElementById('stage'), sr = stage.getBoundingClientRect(), k = sr.width / 1920;
  const BG = [15, 22, 19];
  const cur = document.querySelector('#type > .ty:last-child');
  const out = {outside: [], overlap: [], contrast: [], small: [], covered: [], minRatio: 99, minSize: 999, nodes: 0};
  if (!cur) { out.outside.push('no text layer'); return out; }
  function rgba(s) {
    const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  }
  function lum(c) { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
  const blocks = [];
  for (const blk of cur.children) {
    const rects = [], w = document.createTreeWalker(blk, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, txt = n.nodeValue.replace(/\s+/g, ' ').trim();
      if (!txt) continue;
      const el = n.parentElement;
      if (el.closest('.sr')) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      const rs = Array.from(rg.getClientRects()).filter(r => r.width >= 1 && r.height >= 1);
      if (!rs.length) continue;
      let op = 1, vis = true;
      for (let e = el; e && e !== stage; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.display === 'none') { vis = false; break; }
        op *= parseFloat(cs.opacity);
      }
      const cs = getComputedStyle(el);
      const hidden = cs.visibility === 'hidden';
      const label = txt.slice(0, 50);
      for (const r of rs) rects.push({x0: r.left, y0: r.top, x1: r.right, y1: r.bottom, label});
      const b = rg.getBoundingClientRect();
      if (b.left < sr.left - 2 || b.right > sr.right + 2 || b.top < sr.top - 2 || b.bottom > sr.bottom + 2) out.outside.push(label);
      if (!vis || hidden || op < 0.08) continue;
      out.nodes++;
      const c = rgba(cs.color); if (!c) { out.contrast.push('unparsed colour: ' + label); continue; }
      const a = c[3] * op, mix = [0, 1, 2].map(i => c[i] * a + BG[i] * (1 - a));
      const L1 = lum(mix), L2 = lum(BG), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      out.minRatio = Math.min(out.minRatio, ratio);
      if (ratio < 4.5) out.contrast.push(ratio.toFixed(2) + ': ' + label);
      const fs = parseFloat(cs.fontSize);
      out.minSize = Math.min(out.minSize, fs);
      if (opts.minSize && fs < opts.minSize) out.small.push(fs + 'px: ' + label);
    }
    if (rects.length) blocks.push(rects);
  }
  // overlap between different blocks; each line box is trimmed by 12 % top and bottom (font content areas overhang the ink)
  const trim = r => { const h = (r.y1 - r.y0) * 0.12; return {x0: r.x0, x1: r.x1, y0: r.y0 + h, y1: r.y1 - h, label: r.label}; };
  for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < blocks.length; j++) {
    let hit = null;
    for (const a0 of blocks[i]) { const a = trim(a0); for (const b0 of blocks[j]) { const b = trim(b0);
      const ix = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), iy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (ix > 1 && iy > 1) { hit = a.label + ' / ' + b.label + ' (' + Math.round(ix / k) + 'x' + Math.round(iy / k) + ' stage px)'; break; } }
      if (hit) break; }
    if (hit) out.overlap.push(hit);
  }
  if (opts.controls) {
    const ctl = document.getElementById('controls');
    const shown = !document.documentElement.classList.contains('idle') || ctl.matches(':focus-within');
    if (shown) for (const b of ctl.querySelectorAll('button, .pos')) {
      if (b.hidden || b.offsetParent === null) continue;
      const r = b.getBoundingClientRect();
      for (const bl of blocks) for (const t of bl) {
        if (Math.min(r.right, t.x1) - Math.max(r.left, t.x0) > 0 && Math.min(r.bottom, t.y1) - Math.max(r.top, t.y0) > 0) {
          out.covered.push((b.getAttribute('aria-label') || 'readout') + ' over ' + t.label); break; }
      }
    }
  }
  return out;
}"""

DATA_JS = r"""(src) => {
  const w = {}; (new Function('window', src))(w);
  const fields = %s, bad = [];
  const A = window.BEATS, B = w.BEATS;
  if (A.length !== B.length) bad.push('count ' + A.length + ' vs ' + B.length);
  for (let i = 0; i < Math.min(A.length, B.length); i++) {
    if (A[i].id !== B[i].id) bad.push(i + ': id ' + A[i].id + ' vs ' + B[i].id);
    for (const f of fields) if (JSON.stringify(A[i][f]) !== JSON.stringify(B[i][f])) bad.push(B[i].id + '.' + f);
  }
  const keys = new Set(); A.forEach(b => Object.keys(b).forEach(k => keys.add(k)));
  return {bad, n: A.length, keys: Array.from(keys)};
}""" % repr(FIELDS).replace("'", '"')

COPY_JS = r"""() => {
  const q = s => document.querySelector(s), vis = e => !!e && e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden';
  const st = q('#start');
  const r = {startVisible: vis(st.querySelector('.card')), kicker: st.querySelector('.kicker').textContent.trim(),
    kickerHref: st.querySelector('.kicker a').getAttribute('href'), title: st.querySelector('h1').textContent.trim(),
    lead: st.querySelector('.lead').textContent.trim(), hint: st.querySelector('.hint').textContent.trim(),
    buttons: Array.from(st.querySelectorAll('.actions .btn')).map(b => b.textContent.trim()),
    hrefs: Array.from(st.querySelectorAll('.actions a')).map(a => a.getAttribute('href')),
    lic: st.querySelector('.lic').textContent.trim()};
  return r;
}"""


class Run:
    def __init__(self):
        self.lines, self.fails, self.details = [], 0, []

    def check(self, name, ok, info=""):
        line = f"{'ok  ' if ok else 'FAIL'}  {name}" + (f"  {info}" if info else "")
        print(line, flush=True)
        self.lines.append(line)
        if not ok:
            self.fails += 1

    def detail(self, title, items):
        if items:
            self.details.append((title, list(items)))


NOTE_KEY = re.compile(r"""(?:["'`]|\b)(?:say|notes)(?:["'`])?\s*:""")


def note_fields(shipped: dict) -> list:
    """Names of shipped files with a speaker-note key, quoted or not ("say":, say:, 'notes':, notes:)."""
    return [n for n, s in shipped.items() if NOTE_KEY.search(s)]


def static_checks(R: Run):
    files = [p for p in TALK.rglob("*") if p.is_file()]
    other = [p.name for p in files if p.suffix.lower() not in (".html", ".css", ".js")]
    size = sum(p.stat().st_size for p in files)
    R.check("files: only .html/.css/.js, under 260,000 bytes", not other and size < 260000, f"{len(files)} files, {size:,} bytes" + (f"; other: {other}" if other else ""))
    node = shutil.which("node")
    if node:
        bad = []
        for p in sorted(TALK.glob("*.js")):
            r = subprocess.run([node, "--check", str(p)], capture_output=True, text=True)
            if r.returncode:
                bad.append(p.name)
        R.check("files: node --check on every script", not bad, f"{len(list(TALK.glob('*.js')))} scripts" + (f"; failing {bad}" if bad else ""))
    else:
        R.lines.append("note  node not found: node --check skipped")
    shipped = {p.name: p.read_text(encoding="utf-8") for p in files}
    field = note_fields(shipped)
    notes_word = {n: len(re.findall(r"notes", s)) for n, s in shipped.items() if "notes" in s}
    R.check("notes: no speaker-note field in the shipped files", not field, "word 'notes' elsewhere: " + (", ".join(f"{n} x{c}" for n, c in notes_word.items()) or "none"))
    texts = []
    for p in DOCS.rglob("*"):
        if p.is_file() and p.suffix.lower() in (".html", ".css", ".js", ".md", ".json", ".svg", ".txt"):
            texts.append((p, p.read_text(encoding="utf-8", errors="replace")))
    found = [f"{s} in {p.relative_to(DOCS).as_posix()}" for s in NOTE_SENTENCES for p, t in texts if s in t]
    draft = DRAFT_BEATS.read_text(encoding="utf-8")
    missing_in_draft = [s for s in NOTE_SENTENCES if s not in draft]
    R.check("notes: three speaker-note sentences absent from docs/", not found and not missing_in_draft, "; ".join(found + [f"not in draft: {m}" for m in missing_in_draft]))
    hits = []
    for p, t in texts:
        if TALK in p.parents or p.parent == TALK:
            for w in INTERNAL:
                for m in re.finditer(w, t, re.I):
                    hits.append(f"{w} in {p.name} @{m.start()}")
    R.check("internal: 0 internal words under docs/talk/", not hits, "; ".join(hits[:8]))
    # docs/_qa/ is left out: the site gate's own report lists the banned words as its check definition.
    bh = [f"{w} in {p.relative_to(DOCS).as_posix()}" for p, t in texts for w in BANNED
          if w in t.lower() and not p.relative_to(DOCS).as_posix().startswith("_qa/")]
    R.check("internal: 0 banned words under docs/ (outside _qa/)", not bh, "; ".join(bh[:8]))
    # links
    bad, yt_bad, n = [], [], 0
    sources = [(INDEX, None), (DOCS / "stances.html", "talk/stances/"), (DOCS / "learn.html", "talk/stances/")]
    for page, must in sources:
        html = page.read_text(encoding="utf-8")
        if must and must not in html:
            bad.append(f"{page.name}: no link to {must}")
        for m in re.finditer(r'(?:href|src)="([^"]+)"', html):
            u = m.group(1)
            if "-8YbK8ec7P0" in u and "i.ytimg.com" not in u:
                n += 1
                if u != YT:
                    yt_bad.append(f"{page.name}: {u}")
                continue
            if page is not INDEX and "talk/stances" not in u:
                continue
            if re.match(r"^(https?:|mailto:|#|data:)", u):
                continue
            target = (page.parent / urllib.parse.unquote(u.split("#")[0])).resolve()
            if target.is_dir():
                target = target / "index.html"
            n += 1
            if not target.exists():
                bad.append(f"{page.name}: {u}")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    want = f"**The Fourteen Stances:** [video]({YT}) · [presentation you can step through](https://modefluency.com/talk/stances/)"
    if want not in readme:
        bad.append("README.md: the series line is missing or differs")
    R.check("links: relative targets exist, YouTube URL exact, README line present", not bad and not yt_bad, f"{n} links checked" + ("; " + "; ".join(bad + yt_bad) if bad or yt_bad else ""))


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--network", action="store_true")
    ap.add_argument("--browsers", default="chromium,firefox")
    ap.add_argument("--shots", default="")
    ap.add_argument("--only", default="", help="debugging: comma list of static,script,walk1920,walk1280,walk844,fallback,copy,touch,phone,startup,address,portrait,nojs,reduced,tiers,shots")
    ap.add_argument("--out", default=str(ROOT / "strategy" / "qa" / "talk-qa-report.md"))
    a = ap.parse_args()
    R = Run()
    only = set(x for x in a.only.split(',') if x)
    want = lambda k: not only or k in only
    t0 = time.time()
    shots = Path(a.shots) if a.shots else None
    if shots:
        shots.mkdir(parents=True, exist_ok=True)
    draft_src = DRAFT_BEATS.read_text(encoding="utf-8")
    url = INDEX.as_uri()
    docs_prefix = DOCS.resolve().as_posix().lower()

    if not a.network and want('static'):
        static_checks(R)

    with sync_playwright() as pw:
        browsers = ["chromium"] if a.network else [b for b in a.browsers.split(",") if b]
        for bname in browsers:
            browser = getattr(pw, bname).launch(headless=True)
            B = bname

            def ctx_for(w, h, js=True, motion="no-preference", touch=False, force=False, stats=None):
                opts = dict(viewport={"width": w, "height": h}, device_scale_factor=1, java_script_enabled=js,
                            reduced_motion=motion, has_touch=touch)
                ctx = browser.new_context(**opts)
                st = stats if stats is not None else {"errors": [], "failed": [], "outside": []}

                def handle(route):
                    u = route.request.url
                    host = urllib.parse.urlparse(u).hostname or ""
                    if host not in FONT_HOSTS:
                        st["outside"].append(u)
                        route.fulfill(status=204, body="")
                    elif a.network:
                        route.continue_()
                    elif route.request.resource_type == "stylesheet":
                        route.fulfill(status=200, content_type="text/css", body="")
                    else:
                        route.fulfill(status=204, body="")
                ctx.route(re.compile(r"^(https?|wss?)://"), handle)
                if force:
                    ctx.add_init_script("document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = %r; document.head.appendChild(s); });" % FORCE_CSS)
                return ctx, st

            def page_in(ctx, st, target=url):
                p = ctx.new_page()
                p.on("console", lambda m: st["errors"].append(f"console: {m.text}") if m.type == "error" else None)
                p.on("pageerror", lambda e: st["errors"].append(f"pageerror: {e}"))
                p.on("requestfailed", lambda r: st["failed"].append(f"{r.url} {r.failure}"))

                def on_req(r):
                    u = r.url
                    if u.startswith("file:"):
                        path = urllib.parse.unquote(urllib.parse.urlparse(u).path).lstrip("/").lower()
                        if not path.startswith(docs_prefix.lstrip("/")):
                            st["outside"].append(u)
                    elif not u.startswith(("http:", "https:", "data:", "blob:", "about:")):
                        st["outside"].append(u)
                p.on("request", on_req)
                p.goto(target)
                return p

            def wait_talk(p):
                p.wait_for_function("window.__talk && window.__talk.index >= 0", timeout=20000)

            def err_check(name, st):
                n = len(st["errors"]) + len(st["failed"]) + len(st["outside"])
                R.check(f"{B} errors: {name}", n == 0, f"console/page {len(st['errors'])}, failed {len(st['failed'])}, outside docs {len(st['outside'])}")
                R.detail(f"{B} {name}: errors", st["errors"] + st["failed"] + st["outside"])

            def walk(w, h, force=False, label=None, controls=False, min_size=None, end_panel=True):
                label = label or f"walk-{w}x{h}"
                ctx, st = ctx_for(w, h, force=force)
                p = page_in(ctx, st)
                wait_talk(p)
                if a.network:
                    p.wait_for_timeout(500)
                    loaded = p.evaluate("document.fonts.check('400 40px Newsreader') && document.fonts.check('400 28px \"JetBrains Mono\"')")
                    R.check(f"{B} {label}: Newsreader and JetBrains Mono loaded", bool(loaded))
                count = p.evaluate("__talk.count")
                p.keyboard.press("ArrowRight")
                nav, outside, overlap, contrast, small, covered = [], [], [], [], [], []
                min_ratio, min_size_seen = 99, 999
                for i in range(count):
                    if i > 0:
                        p.keyboard.press("ArrowRight")
                    got = p.evaluate("[__talk.index, __talk.mode]")
                    if got[0] != i or got[1] != "play":
                        nav.append(f"after {i} presses: {got}")
                    p.evaluate(SETTLE_JS)
                    if controls:
                        p.mouse.move(5 + i % 7, 5)
                    r = p.evaluate(FIT_JS, {"minSize": min_size, "controls": controls})
                    bid = p.evaluate("__talk.id")
                    outside += [f"{bid}: {x}" for x in r["outside"]]
                    overlap += [f"{bid}: {x}" for x in r["overlap"]]
                    contrast += [f"{bid}: {x}" for x in r["contrast"]]
                    small += [f"{bid}: {x}" for x in r["small"]]
                    covered += [f"{bid}: {x}" for x in r["covered"]]
                    min_ratio = min(min_ratio, r["minRatio"])
                    min_size_seen = min(min_size_seen, r["minSize"])
                R.check(f"{B} {label}: ArrowRight reaches all {count} beats in order", not nav and count == 79, "; ".join(nav[:4]))
                R.check(f"{B} {label}: no text outside the stage", not outside, "; ".join(outside[:4]))
                R.check(f"{B} {label}: no overlapping text blocks", not overlap, "; ".join(overlap[:4]))
                R.check(f"{B} {label}: contrast >= 4.5:1", not contrast, f"lowest {min_ratio:.2f}:1" + ("; " + "; ".join(contrast[:4]) if contrast else ""))
                if min_size:
                    R.check(f"{B} {label}: no stage text under {min_size} px", not small, f"smallest {min_size_seen:g} px" + ("; " + "; ".join(small[:4]) if small else ""))
                if controls:
                    R.check(f"{B} {label}: visible controls cover no text", not covered, "; ".join(covered[:4]))
                R.detail(f"{B} {label}", nav + outside + overlap + contrast + small + covered)
                if end_panel:
                    p.keyboard.press("ArrowRight")
                    p.wait_for_timeout(150)
                    e = p.evaluate("""() => { const e = document.getElementById('end'); return {vis: !e.hidden && e.offsetParent !== null,
                        buttons: Array.from(e.querySelectorAll('.actions .btn')).map(b => b.textContent.trim()),
                        hrefs: Array.from(e.querySelectorAll('.actions a')).map(a => a.getAttribute('href')),
                        brand: (e.querySelector('.kicker a') || {}).textContent, brandHref: e.querySelector('.kicker a') ? e.querySelector('.kicker a').getAttribute('href') : null}; }""")
                    ok = e["vis"] and e["buttons"] == END_BUTTONS and e["hrefs"] == [YT, "../../stances.html"] and e["brand"] == "Mode Fluency" and e["brandHref"] == "../../index.html"
                    R.check(f"{B} {label}: end panel after the last beat, exact copy", ok, "" if ok else str(e))
                err_check(label, st)
                ctx.close()

            if a.network:
                walk(1280, 720, label="network-1280x720", controls=True, end_panel=False)
                browser.close()
                continue

            # script identical to the draft (once)
            if bname == browsers[0] and want('script'):
                ctx, st = ctx_for(1280, 720)
                p = page_in(ctx, st)
                wait_talk(p)
                d = p.evaluate(DATA_JS, draft_src)
                R.check("script: head/line/sub/prompt/items/fail of every beat identical to the draft", not d["bad"] and d["n"] == 79,
                        f"{d['n']} beats; fields present: {', '.join(sorted(d['keys']))}" + ("; differ: " + ", ".join(d["bad"][:6]) if d["bad"] else ""))
                ctx.close()

            if want('walk1920'): walk(1920, 1080, min_size=28)
            if want('walk1280'): walk(1280, 720, controls=True)
            if want('walk844'): walk(844, 390, controls=True)
            if want('fallback'): walk(1280, 720, force=True, label="fallback-1280x720 (Georgia, Courier New)", controls=True, end_panel=False)

            # copy, deep link, N
            if want('copy'):
                ctx, st = ctx_for(1280, 720)
                p = page_in(ctx, st)
                wait_talk(p)
                c = p.evaluate(COPY_JS)
                ok = (c["startVisible"] and c["kicker"] == START_COPY["kicker"] and c["kickerHref"] == "../../index.html" and c["title"] == START_COPY["title"]
                      and c["lead"] == START_COPY["lead"] and c["hint"] == START_COPY["hint"] and c["buttons"] == START_COPY["buttons"]
                      and c["hrefs"] == [YT, "../../stances.html"] and c["lic"] == START_COPY["lic"])
                R.check(f"{B} copy: start screen exact", ok, "" if ok else str(c))
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "start-1280.png"))
                pages_before = len(ctx.pages)
                p.keyboard.press("ArrowRight")
                p.wait_for_timeout(300)
                p.keyboard.press("n")
                p.keyboard.press("N")
                p.wait_for_timeout(500)
                n_state = p.evaluate("() => ({list: !document.getElementById('list').hidden, end: !document.getElementById('end').hidden, i: __talk.index})")
                R.check(f"{B} copy: pressing N opens nothing", len(ctx.pages) == pages_before and not n_state["list"] and not n_state["end"] and n_state["i"] == 0, str(n_state))
                p.keyboard.press("g")
                p.wait_for_timeout(200)
                lst = p.evaluate("() => ({open: !document.getElementById('list').hidden, parts: document.querySelectorAll('.list-part').length, jumps: document.querySelectorAll('.jump').length})")
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "contents-1280.png"))
                p.keyboard.press("Escape")
                p.wait_for_timeout(100)
                closed = p.evaluate("document.getElementById('list').hidden")
                R.check(f"{B} copy: G opens the contents (79 beats in 6 parts), Escape closes", lst["open"] and lst["jumps"] == 79 and lst["parts"] == 6 and closed, str(lst))
                p.goto(url + "#tutor-1")
                p.reload()
                wait_talk(p)
                dl = p.evaluate("() => ({id: __talk.id, start: !document.getElementById('start').hidden, beat: document.getElementById('stage').getAttribute('data-beat')})")
                R.check(f"{B} copy: #tutor-1 opens on that beat without the start screen", dl == {"id": "tutor-1", "start": False, "beat": "tutor-1"}, str(dl))
                err_check("copy", st)
                ctx.close()

            # touch
            if want('touch'):
                ctx, st = ctx_for(844, 390, touch=True)
                p = page_in(ctx, st)
                wait_talk(p)
                small_ctl = []

                def sizes(scope):
                    return p.evaluate("""(sel) => Array.from(document.querySelectorAll(sel)).filter(e => e.offsetParent !== null && !e.closest('[hidden]'))
                        .map(e => { const r = e.getBoundingClientRect(); return [e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30), Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10]; })""", scope)
                ctl_seen = 0
                for nm, w_, h_ in sizes("#start a, #start button"):
                    ctl_seen += 1
                    if w_ < 44 or h_ < 44:
                        small_ctl.append(f"{nm} {w_}x{h_}")
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "start-844.png"))
                bx = p.evaluate("(() => { const r = document.getElementById('b-start').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
                p.touchscreen.tap(bx[0], bx[1])
                p.wait_for_timeout(400)
                seq = [p.evaluate("[__talk.index, __talk.mode]")]
                sr = p.evaluate("(() => { const r = document.getElementById('stage').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; })()")
                y = sr[1] + sr[3] * 0.45
                p.touchscreen.tap(sr[0] + sr[2] * 0.8, y); p.wait_for_timeout(400); seq.append(p.evaluate("__talk.index"))
                p.touchscreen.tap(sr[0] + sr[2] * 0.15, y); p.wait_for_timeout(400); seq.append(p.evaluate("__talk.index"))
                swipe = """([x0, x1, y]) => { const el = document.getElementById('hit');
                    const ev = (t, x) => el.dispatchEvent(new PointerEvent(t, {pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y, button: 0, bubbles: true}));
                    ev('pointerdown', x0); ev('pointermove', (x0 + x1) / 2); ev('pointerup', x1); }"""
                p.evaluate(swipe, [sr[0] + sr[2] * 0.7, sr[0] + sr[2] * 0.3, y]); p.wait_for_timeout(400); seq.append(p.evaluate("__talk.index"))
                p.evaluate(swipe, [sr[0] + sr[2] * 0.3, sr[0] + sr[2] * 0.7, y]); p.wait_for_timeout(400); seq.append(p.evaluate("__talk.index"))
                ok = seq == [[0, "play"], 1, 0, 1, 0]
                R.check(f"{B} touch: tap right advances, tap left goes back, swipe left/right", ok, f"sequence {seq}")
                p.touchscreen.tap(sr[0] + sr[2] * 0.8, y)
                p.wait_for_timeout(200)
                for nm, w_, h_ in sizes("#controls button"):
                    ctl_seen += 1
                    if w_ < 44 or h_ < 44:
                        small_ctl.append(f"{nm} {w_}x{h_}")
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "beat-844.png"))
                p.click("#b-list")
                p.wait_for_timeout(200)
                for nm, w_, h_ in sizes("#list button"):
                    ctl_seen += 1
                    if w_ < 44 or h_ < 44:
                        small_ctl.append(f"{nm} {w_}x{h_}")
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "contents-844.png"))
                p.keyboard.press("Escape")
                p.keyboard.press("End")
                p.keyboard.press("ArrowRight")
                p.wait_for_timeout(300)
                for nm, w_, h_ in sizes("#end a, #end button"):
                    ctl_seen += 1
                    if w_ < 44 or h_ < 44:
                        small_ctl.append(f"{nm} {w_}x{h_}")
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "end-844.png"))
                R.check(f"{B} touch: every control at least 44x44 CSS px", not small_ctl and ctl_seen >= 10, f"{ctl_seen} controls" + ("; " + "; ".join(small_ctl) if small_ctl else ""))
                err_check("touch", st)
                ctx.close()

            # phones: rotation, faded controls, small landscape
            if want('phone'):
                CTL_JS = """() => { const v = {w: innerWidth, h: innerHeight}, out = [];
                    for (const e of document.querySelectorAll('#controls button, #pos')) {
                      if (e.hidden) continue;
                      const r = e.getBoundingClientRect(), name = e.getAttribute('aria-label') || 'readout';
                      if (r.left < 0 || r.top < 0 || r.right > v.w + 0.5 || r.bottom > v.h + 0.5) out.push(name + ' off screen ' + [r.left, r.top, r.width, r.height].map(Math.round));
                      if (e.tagName === 'BUTTON' && (r.width < 44 || r.height < 44)) out.push(name + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
                      if (e.id === 'pos' && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1 || r.height < 12)) out.push('readout cut ' + e.scrollWidth + '/' + e.clientWidth + ' ' + e.scrollHeight + '/' + e.clientHeight);
                    }
                    return out; }"""
                # portrait first, then sideways
                ctx, st = ctx_for(390, 844, touch=True)
                p = page_in(ctx, st)
                wait_talk(p)
                p.set_viewport_size({"width": 844, "height": 390})
                p.wait_for_timeout(400)
                bx = p.evaluate("(() => { const r = document.getElementById('b-start').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
                p.touchscreen.tap(bx[0], bx[1])
                p.wait_for_timeout(400)
                bad = p.evaluate(CTL_JS)
                started = p.evaluate("[__talk.mode, __talk.index]")
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "rotate-390-to-844.png"))
                R.check(f"{B} phone: 390x844 turned to 844x390, Start, controls on screen, 44x44, readout whole", not bad and started == ["play", 0], "; ".join(bad) + f" {started}")
                p.set_viewport_size({"width": 390, "height": 844})
                p.wait_for_timeout(400)
                back = p.evaluate("() => ({notice: getComputedStyle(document.querySelector('.portrait')).display !== 'none', stage: document.getElementById('stage').getBoundingClientRect().width > 0, sw: document.documentElement.scrollWidth})")
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "rotate-844-to-390.png"))
                R.check(f"{B} phone: turned back to 390x844 shows the portrait notice", back["notice"] and not back["stage"] and back["sw"] <= 390, str(back))
                err_check("phone rotation", st)
                ctx.close()
                # desktop window narrowed mid-presentation
                ctx, st = ctx_for(1280, 720)
                p = page_in(ctx, st)
                wait_talk(p)
                for _ in range(6):
                    p.keyboard.press("ArrowRight")
                p.set_viewport_size({"width": 844, "height": 390})
                p.mouse.move(400, 200)
                p.wait_for_timeout(300)
                bad = p.evaluate(CTL_JS)
                R.check(f"{B} phone: 1280x720 resized to 844x390 mid-presentation, controls whole", not bad and p.evaluate("__talk.index") == 5, "; ".join(bad))
                err_check("resize", st)
                ctx.close()
                # faded controls take no taps
                ctx, st = ctx_for(844, 390, touch=True)
                p = page_in(ctx, st)
                wait_talk(p)
                p.click("#b-start")
                p.wait_for_timeout(3500)
                rl = p.evaluate("(() => { const r = document.getElementById('b-list').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
                i0 = p.evaluate("__talk.index")
                p.touchscreen.tap(rl[0], rl[1])
                p.wait_for_timeout(400)
                after = p.evaluate("() => ({i: __talk.index, list: !document.getElementById('list').hidden, full: !!document.fullscreenElement, idle: document.documentElement.classList.contains('idle')})")
                R.check(f"{B} phone: a tap on faded controls advances one beat and opens nothing", after["i"] == i0 + 1 and not after["list"] and not after["full"] and not after["idle"], f"{i0} -> {after}")
                err_check("faded tap", st)
                ctx.close()
                # small landscape phone
                ctx, st = ctx_for(568, 320, touch=True)
                p = page_in(ctx, st)
                wait_talk(p)
                fitc = p.evaluate("""() => { const s = document.getElementById('start'), c = s.querySelector('.card').getBoundingClientRect(), l = s.querySelector('.lic').getBoundingClientRect();
                    return {top: Math.round(c.top), bottom: Math.round(c.bottom), lic: Math.round(l.bottom), sh: s.scrollHeight, ch: s.clientHeight, h: innerHeight}; }""")
                small = [f"{n} {w_}x{h_}" for n, w_, h_ in p.evaluate("""() => Array.from(document.querySelectorAll('#start a, #start button')).map(e => { const r = e.getBoundingClientRect(); return [e.textContent.trim(), Math.round(r.width), Math.round(r.height)]; })""") if w_ < 44 or h_ < 44]
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "start-568.png"))
                R.check(f"{B} phone: 568x320 start card fits without scrolling, targets 44x44", fitc["top"] >= 0 and fitc["bottom"] <= fitc["h"] and fitc["sh"] <= fitc["ch"] and not small, f"{fitc}" + ("; " + "; ".join(small) if small else ""))
                p.click("#b-start")
                p.mouse.move(100, 100)
                p.wait_for_timeout(300)
                bad = p.evaluate(CTL_JS)
                R.check(f"{B} phone: 568x320 controls on screen and 44x44", not bad, "; ".join(bad))
                err_check("568x320", st)
                ctx.close()

            # start-up: slow font files must not hold the Start button
            if want('startup'):
                ctx = browser.new_context(viewport={"width": 1280, "height": 720})
                held = []
                FACE = ("@font-face{font-family:'Newsreader';src:url(https://fonts.gstatic.com/s/newsreader/held1.woff2) format('woff2')}"
                        "@font-face{font-family:'Newsreader';font-style:italic;src:url(https://fonts.gstatic.com/s/newsreader/held2.woff2) format('woff2')}"
                        "@font-face{font-family:'JetBrains Mono';src:url(https://fonts.gstatic.com/s/jetbrainsmono/held3.woff2) format('woff2')}")

                def slow(route):
                    host = urllib.parse.urlparse(route.request.url).hostname or ""
                    if host == "fonts.googleapis.com":
                        route.fulfill(status=200, content_type="text/css", body=FACE)
                    else:
                        held.append(route)
                ctx.route(re.compile(r"^https?://"), slow)
                p = ctx.new_page()
                errs = []
                p.on("pageerror", lambda e: errs.append(str(e)))
                p.goto(url, wait_until="commit")
                p.wait_for_timeout(1000)
                try:
                    p.click("#b-start", timeout=1500)
                except Exception as exc:
                    errs.append(f"click: {exc}")
                p.wait_for_timeout(300)
                res = p.evaluate("() => window.__talk ? [__talk.mode, __talk.index] : null")
                p.keyboard.press("ArrowRight")
                p.wait_for_timeout(200)
                res2 = p.evaluate("() => window.__talk ? __talk.index : null")
                n_held = len(held)
                p.wait_for_timeout(max(0, 3000 - 1500))
                for r in held:
                    try:
                        r.fulfill(status=404, body="")
                    except Exception:
                        pass
                p.wait_for_timeout(300)
                R.check(f"{B} startup: font files held 3 s, Start clicked at 1 s starts, ArrowRight steps", res == ["play", 0] and res2 == 1 and not errs, f"{res}, then {res2}; {n_held} font requests held" + ("; " + "; ".join(errs) if errs else ""))
                ctx.close()

            # address: no hash on the start screen or the first beat
            if want('address'):
                ctx, st = ctx_for(1280, 720)
                p = page_in(ctx, st)
                wait_talk(p)
                seen = [p.evaluate("location.hash")]
                p.keyboard.press("ArrowRight"); p.wait_for_timeout(100); seen.append(p.evaluate("location.hash"))
                p.keyboard.press("ArrowRight"); p.wait_for_timeout(100); seen.append(p.evaluate("location.hash"))
                p.reload(); wait_talk(p)
                seen.append(p.evaluate("[location.hash, __talk.id, __talk.mode]"))
                p.keyboard.press("ArrowLeft"); p.wait_for_timeout(100); seen.append(p.evaluate("location.hash"))
                p.goto(url + "#nope"); p.reload(); wait_talk(p)
                seen.append(p.evaluate("[location.hash, __talk.mode]"))
                want_seq = ["", "", "#open-2", ["#open-2", "open-2", "play"], "", ["#nope", "start"]]
                R.check(f"{B} address: no hash on the start screen or beat 1, later beats survive reload, unknown hash ignored", seen == want_seq, str(seen))
                err_check("address", st)
                ctx.close()

            # portrait
            if want('portrait'):
                ctx, st = ctx_for(390, 844, touch=True)
                p = page_in(ctx, st)
                p.wait_for_timeout(800)
                pr = p.evaluate("""() => { const n = document.querySelector('.portrait'), vis = e => !!e && e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility !== 'hidden' && e.offsetParent !== null || (e && getComputedStyle(e).position === 'fixed' && getComputedStyle(e).display !== 'none');
                    const st = document.getElementById('stage');
                    return {text: n.querySelector('.lead').textContent.trim(), shown: getComputedStyle(n).display !== 'none',
                      kicker: n.querySelector('.kicker').textContent.trim(), title: n.querySelector('h1').textContent.trim(),
                      links: Array.from(n.querySelectorAll('.actions a')).filter(a => a.getBoundingClientRect().width > 0).map(a => [a.textContent.trim(), a.getAttribute('href')]),
                      stage: st.getBoundingClientRect().width > 0, sw: document.documentElement.scrollWidth, iw: innerWidth}; }""")
                ok = pr["shown"] and pr["text"] == PORTRAIT_TEXT and pr["kicker"] == "Mode Fluency" and pr["title"] == "The Fourteen Stances" and pr["links"] == [["Watch the video", YT], ["Read the stances", "../../stances.html"]] and not pr["stage"] and pr["sw"] <= pr["iw"]
                R.check(f"{B} portrait 390x844: notice and links shown, stage hidden, no horizontal scroll", ok, str(pr) if not ok else f"scrollWidth {pr['sw']} <= {pr['iw']}")
                if shots and B == "chromium":
                    p.screenshot(path=str(shots / "portrait-390.png"))
                err_check("portrait", st)
                ctx.close()

            # no script
            if want('nojs'):
                for w, h in ((390, 844), (1280, 720)):
                    ctx, st = ctx_for(w, h, js=False)
                    p = page_in(ctx, st)
                    p.wait_for_timeout(500)
                    nj = p.evaluate("""() => { const n = document.querySelector('.nojs'); if (!n) return {found: false};
                        const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
                        return {found: true, h1: n.querySelector('h1').textContent.trim(), h1vis: vis(n.querySelector('h1')),
                          text: n.querySelector('.lead').textContent.trim(), textvis: vis(n.querySelector('.lead')),
                          links: Array.from(n.querySelectorAll('a')).filter(vis).map(a => [a.textContent.trim(), a.getAttribute('href')]),
                          sw: document.documentElement.scrollWidth, iw: innerWidth}; }""")
                    ok = nj.get("found") and nj["h1vis"] and nj["h1"] == "The Fourteen Stances" and nj["textvis"] and nj["text"] == NOJS_TEXT and nj["links"] == [["Watch the video", YT], ["Read the stances", "../../stances.html"]] and nj["sw"] <= nj["iw"]
                    R.check(f"{B} nojs {w}: title, sentence and links visible, no horizontal scroll", ok, str(nj) if not ok else f"scrollWidth {nj['sw']} <= {nj['iw']}")
                    if shots and B == "chromium":
                        p.screenshot(path=str(shots / f"nojs-{w}.png"))
                    err_check(f"nojs {w}", st)
                    ctx.close()

            # reduced motion
            if want('reduced'):
                ctx, st = ctx_for(1280, 720, motion="reduce")
                p = page_in(ctx, st)
                wait_talk(p)
                p.keyboard.press("ArrowRight")
                p.wait_for_timeout(300)
                diffs = []
                for target in ("oracle-1", "tutor-1", "interpreter-2", "miner-3", "pattern-1"):
                    i = p.evaluate(f"__talk.count && BEATS.findIndex(b => b.id === '{target}')")
                    p.evaluate(f"__talk.go({i - 1})")
                    p.wait_for_timeout(300)
                    clip = p.evaluate("(() => { const r = document.getElementById('stage').getBoundingClientRect(); return {x: r.left, y: r.top, width: r.width, height: r.height}; })()")
                    p.keyboard.press("ArrowRight")
                    p.wait_for_timeout(150)
                    a1 = Image.open(io.BytesIO(p.screenshot(clip=clip))).convert("RGB")
                    p.wait_for_timeout(2850)
                    a2 = Image.open(io.BytesIO(p.screenshot(clip=clip))).convert("RGB")
                    d = ImageChops.difference(a1, a2).convert("L").point(lambda v: 255 if v > 8 else 0)
                    frac = (a1.width * a1.height - d.histogram()[0]) / (a1.width * a1.height)
                    diffs.append((target, frac))
                ok = all(f < 0.01 for _, f in diffs)
                R.check(f"{B} reduced motion: 150 ms vs 3 s differ < 1 % on five beats", ok, ", ".join(f"{t} {f * 100:.3f}%" for t, f in diffs))
                err_check("reduced motion", st)
                ctx.close()

            # tiers
            if want('tiers'):
                for tr in ("full", "lite", "still"):
                    ctx, st = ctx_for(1280, 720)
                    p = page_in(ctx, st)
                    wait_talk(p)
                    p.evaluate(f"__talk.setTier('{tr}')")
                    ok_n, painted = 0, 0
                    for i in range(79):
                        p.evaluate(f"__talk.go({i})")
                        if p.evaluate("__talk.index") == i:
                            ok_n += 1
                        if i % 6 == 0:
                            p.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
                            p.screenshot(type="jpeg", quality=40)
                            painted += 1
                    done = [ok_n, p.evaluate("__talk.tier"), p.evaluate("__talk.grains")]
                    extra = ""
                    same = True
                    if tr == "still":
                        p.wait_for_timeout(4500)
                        s1 = p.screenshot()
                        p.wait_for_timeout(2000)
                        s2 = p.screenshot()
                        same = s1 == s2
                        if not same:
                            a1 = Image.open(io.BytesIO(s1)).convert("RGB"); a2 = Image.open(io.BytesIO(s2)).convert("RGB")
                            bb = ImageChops.difference(a1, a2).getbbox()
                            extra = f"; screenshots differ in {bb}"
                        else:
                            extra = "; two screenshots 2 s apart identical"
                    else:
                        p.wait_for_timeout(1500)
                        logged = p.evaluate("JSON.stringify(__talk.log)")
                        extra = f"; log {logged}"
                    ok = done[0] == 79 and done[1] == tr and same and not st["errors"]
                    if tr == "still":
                        up = p.evaluate("[__talk.setTier('full'), __talk.setTier('lite'), __talk.tier]")
                        R.check(f"{B} tiers: setTier never raises a tier", up == [False, False, "still"], str(up))
                    ok = ok and painted >= 12
                    R.check(f"{B} tiers: {tr} renders all 79 beats with 0 errors", ok, f"{done[0]} beats ({painted} painted and captured), tier {done[1]}, {done[2]} grains{extra}")
                    err_check(f"tier {tr}", st)
                    ctx.close()

            # review screenshots at 1920x1080, tier full, controls faded
            if want('shots'):
                if shots and B == "chromium":
                    ctx, st = ctx_for(1920, 1080)
                    p = page_in(ctx, st, url + "#title")
                    wait_talk(p)
                    p.evaluate("__talk.setTier('full')")
                    for bid in ("title", "oracle-1", "genie-1", "interpreter-1", "muse-1", "miner-1", "executor-1", "executor-4", "therapist-1", "pattern-3"):
                        i = p.evaluate(f"BEATS.findIndex(b => b.id === '{bid}')")
                        p.evaluate(f"__talk.go({max(0, i - 1)})")
                        p.wait_for_timeout(200)
                        if i == 0:
                            p.keyboard.press("Home")
                        else:
                            p.keyboard.press("ArrowRight")
                        p.mouse.move(100, 100)
                        p.wait_for_timeout(3600)
                        p.screenshot(path=str(shots / f"{i + 1:02d}-{bid}-1920.jpg"), type="jpeg", quality=80)
                    p.set_viewport_size({"width": 1280, "height": 720})
                    for bid in ("oracle-1", "miner-3", "pattern-1"):
                        p.evaluate(f"__talk.go('{bid}')")
                        p.mouse.move(200, 200)
                        p.wait_for_timeout(500)
                        p.screenshot(path=str(shots / f"{bid}-1280-controls.png"))
                    ctx.close()
                    ctx, st = ctx_for(1280, 720, force=True)
                    p = page_in(ctx, st, url + "#use-5")
                    wait_talk(p)
                    p.wait_for_timeout(2500)
                    p.screenshot(path=str(shots / "use-5-1280-georgia.png"))
                    ctx.close()
            browser.close()

    ok = R.fails == 0
    R.lines.append(f"{'PASS' if ok else 'FAIL'}  ({R.fails} failing checks, {time.time() - t0:.0f} s{', --network' if a.network else ''})")
    print(R.lines[-1])
    out = Path(a.out)
    if a.network and out.name == "talk-qa-report.md":
        out = out.with_name("talk-qa-report-network.md")
    md = [f"# talk_qa: docs/talk/stances/{' (--network)' if a.network else ''}", "", f"**{'PASS' if ok else 'FAIL'}**, "
          f"{time.strftime('%Y-%m-%d')}", "", "```"] + R.lines + ["```", ""]
    for title, items in R.details:
        md += [f"## {title}", ""] + [f"- {x}" for x in items[:60]] + [""]
    out.write_text("\n".join(md), encoding="utf-8")
    return 0 if ok else 1


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    try:
        sys.exit(main())
    except Exception as exc:  # harness error
        import traceback
        traceback.print_exc()
        print(f"HARNESS ERROR: {exc!r}")
        sys.exit(2)
