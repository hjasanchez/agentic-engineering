# Blind review: docs/talk/stances/ (the Fourteen Stances, presented), 2026-12-13

Reviewer: fresh agent, brief W46. Standard: W45 "What the public page must do", "Site links", "Acceptance criteria",
"Non-goals". Screenshots and scripts: `C:\Users\henri\AppData\Local\Temp\claude\s\391097768264\scratchpad\review\`.
Driven with Playwright (Chromium and Firefox, headless, file://), fonts answered empty unless stated.

## 1. Verdict

Not ready to ship. On desktop the page is faithful, clean and reads well, but on a phone the path the page itself asks for
(open upright, "Turn your phone sideways") leaves the control column broken (Previous off screen, buttons 44x22). Fix that,
the invisible-but-live controls in the tap zone, and the input dropped before start-up, then it can go out.

## 2. Requirements tested

| Requirement (W45) | Result | Evidence |
|---|---|---|
| 79 beats, same order and words | pass | node compare of head/line/sub/prompt/items/fail vs draft: 0 diffs, 79/79 |
| Recognisably the video at 1920x1080 | pass | `sheet1920.png`, `cmp-draft.png` (pattern-3, interpreter-1, use-4, lineage vs `_shots/`) |
| Site fonts; fit with Newsreader loaded | pass | network run Chromium + Firefox 1920x1080, 12 beats, 0 text outside stage |
| Keys: arrows, Home, End, F, Space, PgDn/PgUp | pass | s7/s9; F and the button toggle full screen in both browsers |
| Touch: tap thirds, swipes | pass | 844x390 touch, 10 taps forward reached beat 11 |
| Controls: real buttons, names, focus visible, 44x44 | **fail** | 44x22 after rotation (F1) |
| Controls fade after 2.5 s, return on move/tap/focus | pass, but | faded controls still take taps (F2) |
| Controls never cover text at 1280x720 / 844x390 | pass | bar under the stage / column in the letterbox |
| Contents: G / button, Escape, grouped, beat addresses | pass | 6 parts, 79 entries; Escape returns focus to Contents |
| N key and notes window removed | pass | no `say`/notes text: all 79 draft `say` strings absent from docs/talk |
| Start screen exact copy; `#tutor-1` skips it | pass | `d1280-start.png`; but every visit gets `#open-1` (F5) |
| End panel after last beat | pass | `d1280-end.png`; `#close` + ArrowRight shows it, Escape closes |
| Portrait notice exact, no stage, no h-scroll | pass | `m390-portrait.png`, scrollWidth 390 |
| No script: title, sentence, links, 390 and 1280 | pass | `nojs-390.png`, `nojs-1280.png` |
| Reduced motion: settled at once | pass | step 150 ms vs 3 s: 0.0 % (interpreter-2, open-1 via Home); idle 3 s: 0.86 % changed, under the 1 % bar |
| Tiers full/lite/still via setTier, no reload | pass | 20,000 / 10,000 / 10,000 grains; toast shown 4 s; `tier-still-executor-4.png` |
| Tier never goes up | partial | automatic path never raises; `setTier('full')` after still raises it (F9) |
| WebGL off | pass | Chromium `--disable-webgl` and Firefox `webgl.disabled`: 2D field, 6,000 grains, `nogl-*.png` |
| WebGL context lost mid-visit | partial | picture gone until restore; restore redraws (F6) |
| Page basics: title, lang, favicon, Mode Fluency link, licence line, aria-live, canvas aria-hidden | pass | index.html 2-10, 30, 41, 46 |
| Nothing internal ships / banned words | pass | greps clean under docs/talk; banned words only in `docs/_qa/qa-report.md` (its definition) |
| Site links: stances band, learn card, README line | pass | exact copy matches; `site-stances-1280.png`, `site-learn-1280.png` |
| Size < 260 KB, only html/css/js; node --check | pass | 12 files, 165,166 bytes; 10 scripts OK |
| talk_qa.py tests what the brief asks | partial | see F4, F10 |

## 3. Findings (most severe first)

| id | sev | where | what I saw | how to reproduce |
|---|---|---|---|---|
| F1 | A | talk.js:47-48; phone 390x844 then 844x390 | After any portrait-to-landscape change the side column keeps the inline `height:60px` set by the bar layout (the side branch never clears it). Column is 60 px tall: Previous sits at y=-40 (off screen), the readout is cut, Next/Contents/Full screen are 44x22. Same in Chromium and Firefox. Every phone visitor who obeys "Turn your phone sideways" lands here. Also after rotating mid-presentation. | Load at 390x844, `set_viewport_size(844,390)`, Start, tap. `pf-chromium-beat2-controls.png`, `rot-844-after.png`; `s6_portrait_first.py`, `s5_rotate.py` |
| F2 | B | talk.css:91; 844x390 touch | Faded controls are only `opacity:0`; they still receive taps. At 844x390 they fill the right-hand strip (x 769-844), which is where the start-screen hint tells visitors to tap to go forward. A tap there 3.5 s after the last input opened the contents panel instead of advancing (or would toggle full screen). | 844x390 touch, Start, wait 3 s, tap at the Contents button position. `m844-tap-faded-contents.png`, `s4_mobile.py` |
| F3 | B | talk.js:343-353 | `init` waits for fonts up to 2.5 s; until then no listener exists, but the start card with its Start button is already on screen over an empty stage. With slow font files a click on Start at 1.0 s was ignored and the start screen was still up at 3.2 s; an ArrowRight at 1.2 s was ignored too. | Serve the font CSS at once, hold the woff2 requests; click Start at 1 s. `s7_misc.py` (slow-font block) |
| F4 | B | strategy/qa/talk_qa.py:217 | The speaker-note check `\b(say\|notes)\s*:` cannot match the quoted keys the shipped beats.js uses (`"say":`), so it cannot fail for the format that ships. (The data is clean: I checked all 79 `say` strings, none ship.) | Add `"say":"x"` to a beat in a copy of beats.js; the regex does not match. |
| F5 | B | talk.js:81, 331 | A plain visit calls `go(0)` and `replaceState` writes `#open-1` while the start screen is up. Reloading, or copying the address to share, then skips the start screen and lands on beat 1 with no hint how to move. Any unknown hash (`#nope`) is rewritten to `#open-1` the same way. | Open index.html, read `location.hash` (= `#open-1`), reload: no start screen. |
| F6 | C | engine.js:81, talk.js:291 | On `webglcontextlost` the picture vanishes and nothing replaces it (no 2D or still fallback) until the browser restores the context; text stays. Restore redraws correctly. Doubt: real browsers usually restore within a second. | `getExtension('WEBGL_lose_context').loseContext()`, ArrowRight. `lost-2-next-beat.png`, `lost-3-restored.png` |
| F7 | C | start screen, Chromium 1280x720 | Tab from Start goes Watch, Read, one stop with nothing focused (activeElement BODY), then Previous/Next/Contents/Full screen, which sit outside the overlay and carry `aria-hidden="true"` while focusable (talk.js:104-107). After Start, and after Escape on the end panel, focus drops to BODY. | `s1_desktop.py`, `s9_kbd.py` |
| F8 | C | talk.css:124-126; contents at 1280x720 | The 96 % overlay lets the stage text show through: the large "Know which mode you're in." ghosts behind the list rows, and rows show faintly under the sticky top bar. The list opens scrolled to the current beat, so the first column starts mid-part with its heading out of view. | Go to close, press G. `d1280-contents.png` |
| F9 | C | talk.js:333-339; engine.js:78 | Test surface wider than the brief: `__talk` also exposes `go`, `next`, `prev`; `setTier` raises a tier (still to full worked); `?r=2d` in the query still forces the 2D fallback (a draft debug switch whose explaining comment was stripped). | `__talk.setTier('still'); __talk.setTier('full')`; open `index.html?r=2d`. |
| F10 | C | talk_qa.py:481-485, 588, whole script | QA swipes are synthetic PointerEvents on `#hit`, not real touch; the tier check calls `__talk.go` 79 times synchronously with no paint between, so "renders all 79 beats" proves only "no exception"; no check ever rotates or resizes, which is how F1 passed. | Read the lines named. |
| F11 | C | talk.js:253-271 | Held ArrowRight is not throttled: 60 auto-repeats at 33 ms ran from beat 1 to the end panel in 2 s. Doubt: may be intended. | `s7_misc.py` (held block); `held-key-end.png` |
| F12 | C | beats.js PARTS[0]; contents panel | Part title "Cold open" (production term) is shown to visitors. The builder flagged it for the owner. | Press G. |
| F13 | C | docs/README.md (diff) | The served `docs/` README now names `strategy/qa/talk_qa.py`. Doubt: earlier lines already name STATUS.md and the blind review, and I do not know whether README.md is served. | `git diff meta-strategy -- docs/README.md` |
| F14 | C | Chromium first load, 1280x720 | On the very first page load of a fresh browser the start screen showed a grey stage with a small icon top-left while the context was lost; not reproduced in 7 later loads. Doubt: likely headless software GL. | `d1280-start.png`, `zoom-topleft.png` |
| F15 | C | 568x320 phone landscape | Start card is 346 px tall in a 320 px window; the licence line needs a scroll. Outside the brief's listed sizes. | `m568-start.png` |

Counts: A 1, B 4, C 10.

## 4. Could not test

Real phones and tablets, iOS/Safari, real GPU frame times and automatic tier drops on slow hardware (headless renders
WebGL in software), screen-reader output of the live region, real touch swipes (Playwright taps only), the live
YouTube thumbnail on learn.html (my run answered images empty), the Georgia/Courier New forced walk beyond reading the
builder's check (I did not re-walk all 79 beats in fallback fonts).

## 5. Builder STATUS and QA reports (read last)

- They report PASS 94/94 and 44x44 on 93 controls. That holds only because no check rotates or resizes (F1).
- STATUS says key presses do not bring faded controls back. That matches what I saw and is allowed by the brief.
- STATUS does not mention F2, F3 or F5.
- STATUS says headless Chromium loses the WebGL context about 0.5 s after load and restores it. That matches F14.
