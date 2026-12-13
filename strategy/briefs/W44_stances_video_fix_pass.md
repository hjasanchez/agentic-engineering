# W44 — The Fourteen Stances video: fix pass after blind review

*2026-12-12. One fix pass per build, done by the builder of that build. The contract is still
`strategy/briefs/W42_stances_video_shared.md`; everything in it (criteria, constraints, non-goals) still applies.*

## Task

Apply the triaged findings in `strategy/drafts/stances-video/<slug>/FIXLIST.md` to your build, and nothing else.

## Goal

A fresh reviewer went through your build blind. The orchestrator checked the findings and sorted them into **Fix**,
**Fix if cheap** and **Leave**. After this pass Henrique Jr. Sanchez (he/him) opens the build and compares it with five
others. He should not meet any of the Fix items.

## Inputs

| Path | What it is |
|---|---|
| `strategy/drafts/stances-video/<slug>/FIXLIST.md` | The rulings: what to fix, what to leave, answers to your open questions. This is the work order. |
| `strategy/drafts/stances-video/<slug>/REVIEW.md` | The reviewer's full report, for the evidence behind each finding (screenshot names, file:line). |
| `strategy/briefs/W42_stances_video_shared.md` and your direction brief | The contract. |

## Output

- Changes inside `strategy/drafts/stances-video/<slug>/` only.
- `FIXLOG.md` in that folder: one line per FIXLIST item: `fixed` (what changed, which file), `not fixed` (why), or
  `disagree` (the evidence that the finding is wrong). At most 40 lines.
- `NOTES.md` and `STATUS.md` brought up to date.
- Return to the orchestrator at most 12 lines: checker verdict, items fixed / not fixed / disagreed, anything that
  changed outside the list, what you could not check.

## Acceptance criteria

- [ ] `python shared/verify.py <slug>` (plain `python`, from `strategy/drafts/stances-video/`) prints PASS with 79 beats
      on a full run made after your last edit.
- [ ] `python shared/verify.py <slug> --laptop` prints PASS with 79 beats, and the eight most different beats listed by
      `python shared/compare.py <slug>` show the same layout at both sizes (see the laptop ruling below).
- [ ] `node shared/audit.js <slug>` prints PASS.
- [ ] Every **Fix** item is `fixed` in `FIXLOG.md`, or `disagree` with evidence. You looked at the screenshot of every
      beat you touched after the change, at full size.
- [ ] No beat outside the FIXLIST looks different from before, except where a listed fix necessarily touches it
      (say which in `FIXLOG.md`).
- [ ] All eleven criteria of W42 still hold.

## Rulings that apply to all six builds

- **The first beat plays.** `deck.js` reports the first load as an instant jump, so an opening animation that only
  runs on a forward arrow is never seen. `open-1` plays its entrance (once, at most 3 s) on first load, and again when
  it is reached by the Home key or the beat list. The settled picture stays the same. Henrique will start a take by
  pressing Home.
- **The failure stays on stage.** On the nine beats that carry both the failure and the rule (tutor-3, mirror-3,
  adversary-3, librarian-3, translator-3, scribe-3, simulator-3, muse-3, therapist-3), the presenter talks about the
  failure for longer than the transition. The settled picture shows both: what broke, still visible, and the fix beside
  or over it. A failure that is drawn for two seconds and then replaced does not pass.
- **The laptop shows the stage at 0.8.** Henrique's Windows display scaling is 125 %, so Firefox's window is
  1536×864 CSS pixels at device pixel ratio 1.25 and `Deck.scale` is 0.8. The first builds were only checked at
  1920×1080, where `Deck.scale` is 1. Anything that measures the page (`getBoundingClientRect`, `getClientRects`,
  `offsetWidth` mixed with transformed sizes, canvas text fitting against DOM sizes) must give the same picture at both
  scales: divide measured sizes by `Deck.scale` (and by any camera scale of your own). The checker now has a second
  mode, `python shared/verify.py <slug> --laptop`, which walks the build at that size and writes to `_shots_laptop/`.
  It must print PASS, and `python shared/compare.py <slug>` (run after a normal run and a `--laptop` run with the same
  `--dwell`) lists the beats whose two pictures differ most and writes side-by-side images
  `_shots_laptop/diff-NN-<id>.jpg`. Look at the top eight: they must show the same layout, with no text clipped or
  moved. The `--laptop` run and `compare.py` do not count against your checker-run budget.
- **His case is his.** Do not change the letter case of `line`, `sub`, `fail`, `prompt` or `items` text with CSS or
  code (`text-transform`, small caps that alter the letters). The `head` kickers, stance names and short labels of
  your own may be in capitals.
- **Only his sentences.** Sentences, jokes or claims of your own do not go on stage, whether or not they are marked
  `data-deco`: a viewer reads them as his. Labels of your own are at most three words and name what a thing is.
  A prop that is plainly a document inside the scenario (the supplier contract's clauses, an agent's list of steps) is
  not his voice and may stay, as long as it names no real party, states no price or figure, and makes no claim about AI.
- **Text that carries the point is not decoration.** `data-deco` is for texture nobody needs to read. If a viewer has
  to read it to understand the beat, it is at least 28 px.
- **Phone test.** The `line` should stay readable when the 1920-wide stage is shown 360 px wide. Where a finding says a
  line is too small for that, make it larger; do not shrink it elsewhere to make room for decoration.

## Non-goals

- No redesign, no new scenes, no restyling of beats that are not in the FIXLIST. A fix that needs more than about
  60 changed lines is too big: say so in `FIXLOG.md` and do the smallest version that removes the defect.
- Do not edit `REVIEW.md`, `FIXLIST.md`, anything in `shared/` or `_smoke/`, or another build's folder.
- Wording, order and number of beats stay as they are. No `say` on stage. No audio, images, installs, git, network.
- No helper agents.

## Failure and danger

- **Useless if:** a Fix item is quietly skipped, or marked fixed without a look at the screenshot.
- **Harmful if:** a fix breaks a beat that worked (run the whole checker at the end, not only the touched beats), or
  the build ends on a failing run.

## Tradeoffs

- A small, certain fix beats an ambitious one. Legibility of the `line` beats the picture. Leaving a **Fix if cheap**
  item undone beats breaking something for it.

## If uncertain

- You believe a finding is wrong: do not change the build for it; write `disagree` with the evidence.
- A fix conflicts with another criterion: keep the criterion, write `not fixed` and why.
- Out of budget: stop on a passing run and list what is left in `FIXLOG.md`.

## Budget

About 60 minutes. At most three full checker runs; use `--only` with the touched beats while working, including one
run at `--dwell 0.6` on the beats whose transitions you changed. Tier: Fable, high effort. No helpers.
