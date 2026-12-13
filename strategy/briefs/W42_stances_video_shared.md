# W42 — The Fourteen Stances, video presentation: shared build contract

*2026-12-12. Six builders work in parallel, one art direction each (W42a to W42f). This file is the contract all six
share. Read this file, then your own direction brief. Together they are everything you get: you have no other context.*

## What and why

Henrique Jr. Sanchez (he/him) will record a YouTube video, about 30 minutes, that introduces the Fourteen Stances: the
fourteen expectations people bring to an AI before they type. He records his screen in **Firefox on his own laptop**,
talks over it, and presses the right arrow to move on. He does not want slides. He wants a presentation that is, in his
words, awe-inspiring and beyond the boldest AI-generated presentation demos so far: animated, staged, drawn in code.

He could not choose between six art directions from sketches, so all six are being built in full. **Your output is one
of the six.** He will open each one, press through all 79 beats, and choose. A build that is half finished, generic, or
looks like a template with different text per slide loses.

The viewers are non-technical knowledge workers. They watch on laptops and phones, so text must be large.

## Inputs (paths relative to the repo root `C:\Users\henri\Desktop\CCode\modefluency\repo-agentic-engineering\`)

| Path | What it is |
|---|---|
| `strategy/drafts/stances-video/shared/beats.js` | The script: `window.BEATS` (79 beats, one per arrow press), `window.STANCES`, `window.GROUPS`, `window.PARTS`. Read every beat, including `say`, which tells you what the presenter means at that moment. |
| `strategy/drafts/stances-video/shared/deck.js` | The player. You call `Deck.start({stage, onBeat, letterbox})`. It handles scaling, keys, deep links, the beat list (G), the speaker notes window (N), full screen (F) and the test hook. Read its header comment. |
| `strategy/drafts/stances-video/shared/verify.py` | The checker. Walks all beats in Firefox, fails on errors, saves a screenshot per beat and contact sheets. |
| `strategy/drafts/stances-video/_smoke/index.html` | A 12-line working example of the wiring. Start from it. |
| `THE_FOURTEEN_STANCES.md` | The source document, for meaning. On-screen wording comes from `beats.js`, not from here. |

## Output

Everything goes in **`strategy/drafts/stances-video/<your slug>/`** and nowhere else:

- `index.html`: opens by double-click from `file://`. Loads `../shared/beats.js` and `../shared/deck.js`, then your code.
- Your own `.js` and `.css` files beside it, as many as you like, loaded with classic `<script src>` tags. No ES
  modules (they fail from `file://`), no build step, no libraries, no CDN, no network at all.
- `STATUS.md`: what is done, what is next. Update it at every milestone. First working file on disk within 15 minutes.
- `NOTES.md`, at most 40 lines: the concept in three lines, how each beat kind is staged, the five beats you consider
  weakest and why, anything Henrique should know before recording.
- `_shots/` is written by the checker. Leave it there.

Return to the orchestrator at most 15 lines: verify verdict, number of beats at full finish, weakest beats, open
questions. Nothing else.

## Acceptance criteria (each is pass or fail)

1. `python shared/verify.py <your slug>` run from `strategy/drafts/stances-video/` prints PASS with 79 beats.
2. Every beat shows its `line` word for word as readable text. Beats with `fail` show the failure text as well; beats
   with `prompt` show the prompt as something being typed. `sub` and `items` are shown too; you may leave `sub` off at
   most ten beats where it crowds the picture, and you list those beats in `NOTES.md`.
3. All beat text is read from `window.BEATS` at run time. None of the `line`, `sub`, `fail`, `prompt` or `items`
   strings is retyped in your files. (The orchestrator greps for this.) Stance names and short labels of your own are fine.
4. State is a function of the beat index. Arriving at a beat by arrow, by deep link (`index.html#miner-3`) or by the
   beat list gives the same settled picture. Use `Deck.rng(seed)` for anything random so every take looks identical.
5. A forward arrow plays a transition of at most 3 seconds and then settles. The settled state keeps a small amount
   of continuous motion (it must never look frozen, and nothing may visibly loop in under 6 seconds or pull the eye
   from the presenter's point). The presenter may stay on a beat for a minute.
6. The back arrow works on every beat. Pressing arrows quickly, in either direction, never leaves a broken picture.
7. Readable text is at least 28 px on the 1920×1080 stage; the `line` is at least 56 px. Contrast of readable text
   against what is behind it is at least 4.5:1 at the settled state. Mark texture text that nobody needs to read with
   the attribute `data-deco`.
8. Each of the fourteen stances has its own scene: a distinct picture or mechanism that shows the expectation, changes
   visibly on the failure beat, and changes again on the rule beat. Same layout with swapped text does not pass.
9. The stage carries no presentation chrome: no slide numbers, no progress bar, no tool logos, no hint of how the piece
   was made. A stance locator that belongs to the art direction is allowed.
10. Zero hits, in any file you write, for: revolutionary, unlock, supercharge, game-changing, seamless, empower.
11. No drawing, character, logo or layout copied from an existing work, product or brand. No likeness of a real person.
    No downloaded or photographic assets: everything is drawn in code.

## Technical constraints

- **Machine:** Intel Core i7-8550U, Intel UHD 620 integrated graphics, 1920×1080 at 60 Hz, Windows 10, Firefox. A
  screen recorder runs at the same time. Build for that, by construction:
  - at most two full-stage canvases, at device pixel ratio 1 (do not multiply by `devicePixelRatio`);
  - no CSS `filter`, `backdrop-filter` or SVG filter on anything that animates or is larger than 400×400 px;
    render glows, grain and soft shadows once into an offscreen canvas and reuse them;
  - DOM and SVG animation by `transform` and `opacity` only; at most about 1,500 animated nodes;
  - at most 6,000 particles on a 2D canvas (20,000 as WebGL points, direction F only, with a 2D fallback);
  - one `requestAnimationFrame` loop; stop drawing when `document.hidden`; the settled state should cost under 4 ms
    of script per frame.
- **Fonts:** Windows 10 system fonts only, always with a generic fallback. Verified on the laptop: Bahnschrift (a
  variable font: `font-variation-settings: "wght" 300–700, "wdth" 75–100`), Sitka (Small, Text, Subheading, Heading,
  Display, Banner), Georgia, Cambria, Constantia, Candara, Corbel, Consolas, Segoe UI (Light, Semilight, Regular, Bold),
  Gabriola, Impact.
- **Stage:** a 1920×1080 element. `deck.js` scales it. Design at 1920×1080 CSS pixels.
- **Voice:** plain, direct, dry humour allowed. Nothing mystical, nothing that sells. No prices, no claims with numbers.

## How to work (in this order)

1. Read the inputs. Copy `_smoke/index.html` into your folder and run the checker: it must pass before you draw anything.
2. **Vertical slice first:** the cold open (5 beats) and the Oracle (4 beats) at full finish. Run
   `python shared/verify.py <slug> --only open-1,open-2,open-3,open-4,title,oracle-1,oracle-2,oracle-3,oracle-4 --dwell 2.5`
   and **look at the screenshots** with the Read tool (`<slug>/_shots/NN-<id>.jpg`). You cannot judge this work without
   looking at it. Keep going until the slice is something you would stop scrolling for. Run once with `--dwell 0.5` to
   catch frames in mid-transition.
3. Build the rest part by part: the Genie and the two closing beats of part 2, the four groups of part 3, part 4,
   part 5, part 1. After each part, run the checker on those beats and look.
4. Full run (about five minutes), read every contact sheet (`_shots/sheet-NN.jpg`), fix what you see.
5. Self-critique: name your five weakest beats and improve them. Then a final full run, `NOTES.md`, `STATUS.md`.

Five other builders are running the same checker on the same laptop at the same time, so frame times in the report are
a relative signal only. They are not gated. Meet the performance budget by construction.

## Non-goals

- Do **not** edit anything in `shared/`, in `_smoke/`, or in another builder's folder. If you think `deck.js` or
  `verify.py` has a bug, write it in your `STATUS.md` and work around it inside your own folder.
- Do **not** change the wording, the order or the number of beats, and do not add beats or sub-steps that need a key press.
- Do **not** put the speaker notes (`say`) on the stage.
- No audio. No video files. No images from disk or the network. No installs (`pip`, `npm`, browser downloads).
- No git commands. Nothing in `docs/` or anywhere else in the repo changes.
- No helper agents: you do this yourself.
- No explanation of the Stack: the layer names appear only where a beat's text or your direction brief asks for them.

## Failure and danger

- **Useless if:** it is a slide deck with motion on it; the stance scenes are interchangeable; the text is small or
  low-contrast; it stutters on integrated graphics; it stops half way through the 79 beats.
- **Harmful if:** it changes Henrique's wording (he would record words he did not write); it touches shared files (five
  other builds break); it needs the network (the recording fails offline).

## Tradeoffs

- Art: boldness over caution. A strong idea carried through beats a safe one.
- Legibility of the `line` beats spectacle, every time.
- Smooth on integrated graphics beats richness.
- All 79 beats working beats a few perfect ones. Once all 79 pass, spend what is left on the stance scenes, the five
  deep stances (Oracle, Genie, Interpreter, Miner, Executor) first.

## If uncertain

- A design choice your brief leaves open: decide, and say what you chose in `NOTES.md`.
- Wording in `beats.js` that looks wrong: keep it, and flag it in `NOTES.md`.
- The checker reports something you believe is a false alarm: say so in `STATUS.md`; do not edit the checker.
- Out of budget: stop on a passing run and list what is unfinished in `NOTES.md`. Do not leave a failing build.
- If the direction as briefed looks like the wrong approach: build it as briefed and say so in your return.

## Budget

About three hours of work. At most eight full checker runs (use `--only` and a shorter `--dwell` while iterating).
Tier: Fable, high effort (the result can only be judged by eye). No helpers.
