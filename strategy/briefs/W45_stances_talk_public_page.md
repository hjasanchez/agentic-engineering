# W45: public page for the Fourteen Stances presentation

Tier: Opus, high effort. No helpers. Budget: about 2 hours, at most four full runs of your check script.
Return at most 15 lines. Keep `strategy/drafts/stances-video/public/STATUS.md` current from the first 15 minutes.

## Task

Turn the presentation Henrique recorded his video from (the build in `strategy/drafts/stances-video/f-the-field/`) into
a public page of the site at `docs/talk/stances/`, and link it from the stances page, the learn page and the README.

## Goal

A visitor to modefluency.com who has seen the video, or has not, can step through the same presentation on their own
device: desktop with keys or mouse, tablet or phone in landscape by touch. It has to work for a stranger on an unknown
device, where the draft only had to work for Henrique on one laptop in Firefox. The page is a professional first
impression: nothing in it or in its source may show how it was made.

## Inputs (paths relative to the repo root; you have no other context)

- `strategy/drafts/stances-video/f-the-field/`: the build. `index.html`, `field.css`, `engine.js`, `main.js`, `shapes.js`,
  `type.js`, `scenes.js`, `scenes-a.js`, `scenes-a2.js`, `scenes-b.js`, `scenes-c.js`. `NOTES.md` says how it behaves.
  Read-only: copy from it, never edit it.
- `strategy/drafts/stances-video/shared/beats.js` (the script: 79 beats; each has `id`, `part`, `stance`, `kind`, `head`,
  `line`, some have `sub`, `prompt`, `items`, `fail`, and a `notes` field with speaker notes) and `shared/deck.js` (the
  player: keys, beat list on G, notes window on N, full screen on F, `window.__deck` test hook). Read-only.
- `strategy/drafts/stances-video/shared/verify.py`, `perf.py`: the draft's checkers. Reuse their techniques (text leaving
  the stage, text size, frame times, hidden-window guard) in your check script.
- `docs/stances.html`, `docs/learn.html`, `docs/assets/field.css`: the site. Note the `<head>` (fonts are loaded from
  Google Fonts: JetBrains Mono and Newsreader, with system fallbacks in `--mono` and `--serif`), the colour tokens, the
  header and footer markers, and on the learn page the markup of a level card with a YouTube thumbnail.
- `docs/distilled/index.html`: the one existing page in a subfolder.
- `strategy/qa/site_qa.py` and `strategy/qa/README.md`: the site QA gate. It checks the nine top-level pages only.
- `README.md` (root): the series table near line 20.
- The video: https://www.youtube.com/watch?v=-8YbK8ec7P0, title "Mode Fluency and the 14 Different Stances of Using AI".

## Output

1. `docs/talk/stances/index.html` and every file it needs, all inside `docs/talk/stances/` (its own CSS and scripts; it
   may use `../../assets/favicon.svg`). Public address: `https://modefluency.com/talk/stances/`.
2. `strategy/qa/talk_qa.py`: the check script for this page (usage and what PASS means in its docstring). It prints one
   line per check and a final `PASS` or `FAIL`, and writes `strategy/qa/talk-qa-report.md`.
3. Edits to `docs/stances.html` (one band), `docs/learn.html` (one card), `README.md` (one line), `docs/README.md` (the
   file list and the page count, if it lists them).
4. `strategy/drafts/stances-video/public/STATUS.md`: what is done, what is not, what you could not check.

Do not commit. The orchestrator commits on the branch you are already on (`preview/stances-talk`).

## What the public page must do

**Same presentation.** All 79 beats, same order, same pictures, same words. On Windows at 1920x1080 it should be
recognisably what is in the video.

**Fonts.** Use the site's own: the same Google Fonts `<link>` lines as `docs/stances.html` and the site's `--serif` and
`--mono` stacks (Newsreader and JetBrains Mono first, then the site's fallbacks). The draft's Sitka and Consolas are
Microsoft fonts and may not be served from a website. Line breaks will move: every beat must still fit with Newsreader
loaded, and with the fonts blocked (system fallbacks), and with plain `Georgia` and `"Courier New"` forced.

**Input.**
- Keys as now: right/left arrow, Home, End, F for full screen. Space and Page Down also go forward, Page Up back.
- Touch: tap the right two thirds of the stage to go forward, the left third to go back; swipe left forward, right back.
- Visible controls, usable by mouse, touch and keyboard (real `<button>` elements with accessible names, focus visible,
  tap targets at least 44x44 CSS px): previous, next, a position readout ("12 / 79"), contents, full screen. They fade
  out after about 2.5 s without pointer movement or key press and return on movement, tap or focus. They never cover
  the text of a beat while visible at 1280x720 or 844x390.
- Contents: the draft's beat list, kept, opened by its button or G, closed by Escape; lists the beats grouped by part so
  a visitor can jump to a stance. Each beat keeps its own address (`#oracle-1`), as the draft does.
- The N key and the notes window are removed, code included.

**Start and end.**
- First visit shows a start screen over the still first picture, with exactly this copy:
  kicker "Mode Fluency"; title "The Fourteen Stances"; line "The presentation from the video. Step through it at your
  own pace."; hint "Arrow keys, or tap the right and left sides of the screen."; buttons "Start", "Watch the video"
  (the YouTube URL above), "Read the stances" (`../../stances.html`). Arriving on a beat address (`#tutor-1`) skips it.
- After the last beat, going forward shows an end panel: "Start again", "Watch the video", "Read the stances".

**Phones.** Landscape plays. Portrait (width under 600 CSS px and taller than wide) shows, in place of the stage, exactly:
"Turn your phone sideways to step through the presentation." and the links "Watch the video" and "Read the stances".
No horizontal scroll at 390 px wide.

**No script.** A `<noscript>` block shows the title, the sentence "This presentation needs JavaScript. The same material
is in the video and on the stances page.", and the two links. Readable at 390 and 1280 px, no horizontal scroll.

**Reduced motion.** With `prefers-reduced-motion: reduce`, every beat appears in its settled picture at once (the draft
already has an `instant` path for jumps) and idle motion stops or is reduced to something that does not travel.

**Slower devices.** Three tiers, chosen automatically and logged on `window.__talk`:
- full: as recorded (20,000 grains).
- lite: fewer grains (you choose the number; aim for the same picture, thinner), used when the screen is small
  (shorter side under 500 CSS px) or the first seconds of measured frame times are poor.
- still: settled pictures only, no continuous animation, used when lite is still poor. Shows once, small, for 4 s:
  "Showing still pictures on this device."
Give thresholds in STATUS.md. Dropping a tier must not reload the page or lose the visitor's place. Provide
`window.__talk.setTier('full'|'lite'|'still')` for tests. A tier may go down during a visit, never up.

**Page basics.** `<title>The Fourteen Stances, presented · Mode Fluency</title>`, a meta description in the site's
voice, `lang="en"`, the site favicon, a visible "Mode Fluency" link back to `../../index.html` on the start screen and
end panel, and on the start screen the licence line "Code MIT · documents CC BY-SA 4.0" as the site footer has it. The
stage text is real DOM text (it is in the draft): keep it so, and announce the current beat's text to screen readers
(`aria-live="polite"` on one container, not on every element). The canvas is `aria-hidden`.

## Site links (exact copy)

- `docs/stances.html`: one band directly under the lede, in the page's existing style: "The fourteen stances,
  presented: " followed by the links "watch the video" and "step through the presentation yourself" (`talk/stances/`).
- `docs/learn.html`: one card after the 601 card, using the existing card markup and thumbnail pattern
  (`https://i.ytimg.com/vi/-8YbK8ec7P0/hqdefault.jpg`), labelled "after the series" where the others say "alt 601",
  no level number, title "The Fourteen Stances", text "The fourteen stances one at a time: what each expects, how it
  fails, and its cardinal rule.", links "Video" and "Step through the presentation". Do not add a loop band.
- `README.md`: one line under the series table: "**The Fourteen Stances:** [video](URL) · [presentation you can step
  through](https://modefluency.com/talk/stances/)".

## Acceptance criteria (each is pass or fail)

- [ ] `python strategy/qa/talk_qa.py` prints PASS. It must check, from `file://`, in Chromium and in Firefox, with
      http(s) requests answered locally as `site_qa.py` does (an empty stylesheet for fonts):
  - 0 console errors, 0 page errors, 0 failed requests, and no request for any path outside `docs/`;
  - at 1920x1080, 1280x720 and 844x390: all 79 beats reached by ArrowRight; at each settled beat no text outside the
    stage, no two text blocks overlapping, no text node under 4.5:1 contrast against the stage background, and at
    1920x1080 no text that carries the point under 28 px (the draft's rule);
  - the same fit checks at 1280x720 with the serif and mono stacks forced to `Georgia` and `"Courier New"`;
  - touch context 844x390: tap right advances, tap left goes back, swipe both ways works, every control is at least
    44x44 CSS px;
  - 390x844: the portrait notice and both links are visible, `scrollWidth <= innerWidth`, the stage is not shown;
  - JavaScript off at 390 and 1280: the fallback sentence and both links are visible, no horizontal scroll;
  - reduced motion at 1280x720: on five beats, the picture 150 ms after ArrowRight and the picture at 3 s differ in
    under 1% of pixels;
  - each tier set by `__talk.setTier` renders all 79 beats with 0 errors; in `still` two screenshots 2 s apart are equal;
  - start screen and end panel show the exact copy above; `#tutor-1` opens on that beat without the start screen;
  - pressing N opens nothing.
- [ ] `python strategy/qa/talk_qa.py --network` (fonts really loaded) passes the fit checks at 1280x720 in one browser.
- [ ] `python strategy/qa/site_qa.py docs --write-buildlog --out docs/_qa/qa-report.md` passes every check, and the
      deployable size it reports stays under its 900,000-byte budget. Report the before and after size.
- [ ] `docs/talk/stances/` is under 260 KB in total and holds only `.html`, `.css` and `.js` files.
- [ ] No speaker notes ship: `grep -c "notes" docs/talk/stances/*` is 0 for the field name, and three sentences picked
      from three different `notes` fields in the draft's `beats.js` are found nowhere under `docs/`.
- [ ] Nothing internal ships: under `docs/talk/`, 0 hits (case-insensitive) for `orchestrator`, `subagent`, `builder`,
      `FIXLIST`, `STATUS.md`, `blind review`, `strategy/`, `W4[0-9]`, `brief`, `Sitka`, `Consolas`, `__deck`; and 0 hits
      in `docs/` for the words revolutionary, unlock, supercharge, game-changing, seamless, empower.
- [ ] The `head`, `line`, `sub`, `prompt`, `items` and `fail` of all 79 beats are byte-identical to the draft's
      (your check script compares them).
- [ ] On Windows at 1920x1080, tier full, controls faded: for the ten beats `title, oracle-1, genie-1, interpreter-1,
      muse-1, miner-1, executor-1, executor-4, therapist-1, pattern-3`, you looked at the public page beside the
      draft's `f-the-field/_shots/NN-<id>.jpg` and the layout is the same apart from the typeface.
- [ ] All new links resolve: relative targets exist on disk; the YouTube URL is exactly the one above.

## Non-goals

- Do not change a word of the script, add a beat, or add any sentence of your own to the stage. Copy that is not in
  this brief and is not a control's accessible name: do not write it; if the page needs it, stop and list it in STATUS.md.
- No font files, no downloads of any kind, no images, no analytics, no embedded YouTube player or iframe, no service
  worker, no build step, no framework.
- Do not edit `strategy/qa/site_qa.py`, anything under `strategy/drafts/stances-video/` except `public/`, the skill, or
  any site page other than `stances.html` and `learn.html`. Do not change the site's navigation.
- No refactor of the draft's engine beyond what the requirements need. No visual redesign.
- No prices, no dates, no duration claims, no "new" labels, no mention of how the page was made.
- Do not commit, push, or switch branch.

## Failure and danger

- Useless if: it stutters or stays blank on a phone; text is cut off in fallback fonts; a visitor cannot find how to
  move; it only works in Firefox.
- Harmful if: speaker notes or internal remarks are readable in the page source; the site QA gate breaks; a site page
  other than the two named changes; the draft build is modified (Henrique may re-record from it).

## Tradeoffs

- Faithful to the recorded picture over new polish.
- Robust on unknown devices over richness: when in doubt, drop a tier.
- Small, local changes over a clean rewrite.
- Refusing and flagging over guessing, for copy and for anything that changes what the presentation says.

## If uncertain

- Layout and behaviour of the controls where this brief is silent: choose the least obtrusive option and log it.
- Wording: never guess; list the gap in STATUS.md and leave the element out.
- A criterion that conflicts with keeping the recorded picture: keep the picture, say which criterion and why.
- If automatic tier detection cannot be made reliable: ship it conservative (drop early), add a "Still pictures" switch
  in the contents panel, and say so.
- If the task as written looks wrong: finish what does not depend on it and say so in the return.

## Verification you run yourself

`talk_qa.py` (both modes), `site_qa.py`, the greps above, `node --check` on every script, and a look at full-size
screenshots of the start screen, the end panel, the portrait notice, the no-script fallback, the contents panel and
the ten beats, at 1280x720 and 844x390. Frame times cannot be trusted while other work runs on this machine: report
them as relative only. Say plainly what you did not check (real phones, Safari).
