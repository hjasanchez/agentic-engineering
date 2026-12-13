# W43 — The Fourteen Stances video: blind review of one build

*2026-12-12. Six reviewers, one build each. You did not build this and you get no account from the builder. Your job is
to find what is wrong with it before Henrique Jr. Sanchez (he/him) sees it.*

## Task

Review one finished build of the Fourteen Stances presentation against its contract and report every defect you can
show, ranked, to one file.

## Goal

Henrique will open six builds, press through 79 beats in each, and pick one to record as a YouTube video (Firefox,
screen recorder, about 30 minutes, viewers on laptops and phones). Your report decides what the builder fixes before he
looks. A defect you miss is one he finds on camera.

## Inputs (paths relative to the repo root `C:\Users\henri\Desktop\CCode\modefluency\repo-agentic-engineering\`)

| Path | What it is |
|---|---|
| `strategy/briefs/W42_stances_video_shared.md` | The contract every build had to meet: 11 acceptance criteria, technical constraints, non-goals. This is the requirement. |
| `strategy/briefs/W42<letter>_*.md` | The art direction for your build (named in your prompt). |
| `strategy/drafts/stances-video/shared/beats.js` | The script: 79 beats. `line`, `sub`, `fail`, `prompt`, `items` are what must be on stage; `say` is what the presenter means at that moment and must not be on stage. |
| `strategy/drafts/stances-video/<slug>/` | The build under review: `index.html` and its `.js` / `.css` files. |
| `strategy/drafts/stances-video/shared/verify.py`, `shared/audit.js` | The checkers. |

**Do not read** `<slug>/STATUS.md`. Read `<slug>/NOTES.md` only at the end, and only to check criterion 2 (the list of
beats where `sub` was left off) and to see whether the builder's own list of weak beats matches yours.

## What to do

1. Read the contract, the direction brief and `beats.js`.
2. From `strategy/drafts/stances-video/`, run the checker with plain `python` (not `python -I`), writing your
   screenshots where they do not overwrite the builder's:
   `python shared/verify.py <slug> --dwell 3.0` saves to `<slug>/_shots/`. That folder is yours to overwrite; the
   builder is finished. Then run `node shared/audit.js <slug>`.
3. Run it once more with `--dwell 0.6` on a sample of at least 20 beats (`--only id,id,...`) to see transitions in
   mid-flight. Include every failure and rule beat of the five deep stances (Oracle, Genie, Interpreter, Miner, Executor).
4. **Look at every one of the 79 settled screenshots** with the Read tool (`<slug>/_shots/NN-<id>.jpg`), not only the
   contact sheets. For each beat, compare the picture with the beat's text in `beats.js`.
5. Read the build's code for the things a screenshot cannot show: state as a function of the beat index, seeded
   randomness, the number of canvases, filters, the animation loop, what happens on a back arrow and on rapid presses.
6. Write the report.

## What to look for

- **Contract:** each of the 11 acceptance criteria, pass or fail, with the evidence.
- **Words:** any `line` not shown word for word; missing `fail`, `prompt`, `sub`, `items`; `say` text on stage; text
  cut off, overlapping, running off the stage, or sitting on a busy background; text under 28 px or a `line` under 56 px.
- **Legibility on a phone:** would a viewer watching at 360 px wide read the `line`? Say which beats fail that.
- **The fourteen scenes:** for each stance, does the picture show the expectation, change visibly on the failure beat,
  and change again on the rule beat? Name any two stances whose scenes are interchangeable.
- **Meaning:** a picture that contradicts or muddles what the beat says (use `say` to know what is meant). Passive and
  active the wrong way round. The Interpreter not reading as the hinge. The Executor and the Miner not reading as the
  two extremes.
- **Craft:** beats that look like a slide with motion on it; beats that look unfinished, empty or generic; anything a
  viewer would take for a template; chrome (numbers, progress bars, tool marks); anything that looks copied from an
  existing work, product or brand.
- **Motion and performance, from the code:** transitions longer than 3 s; a settled state that is frozen, or loops
  visibly in under 6 s, or pulls the eye; per-frame work that will stutter on Intel UHD 620 with a recorder running
  (full-stage filters, more than two full-stage canvases, `devicePixelRatio` scaling, layout-triggering animation,
  particle counts over the budget, more than one animation loop).
- **Robustness:** back arrow, rapid presses, deep links and the beat list giving a different picture from arrow presses.

## Output

Write **`strategy/drafts/stances-video/<slug>/REVIEW.md`**, at most 150 lines:

```
# Blind review: <slug>
Checker: PASS|FAIL (n beats) · Audit: PASS|FAIL
## Acceptance criteria
1. PASS|FAIL — evidence in one line
... (all 11)
## Findings
| # | Severity | Beat(s) | What is wrong | Evidence (screenshot file, or file:line) | Suggested fix |
## The fourteen scenes
| Stance | Expectation shown? | Failure visibly different? | Rule visibly different? | Note |
## Five weakest beats
## Three strongest beats
## Verdict
One paragraph: would you show this to him as it is, and what must change first.
```

Severity: **A** breaks an acceptance criterion or changes his words; **B** a viewer or Henrique would notice it on a
first watch; **C** polish.

Return to the orchestrator at most 12 lines: checker and audit verdicts, counts of A / B / C findings, the three most
serious findings, the verdict in one sentence. Nothing else.

## Acceptance criteria for the review

- [ ] `REVIEW.md` exists at the path above and follows the layout.
- [ ] All 11 contract criteria carry PASS or FAIL with evidence.
- [ ] Every finding names the beat id(s) and a screenshot file or a `file:line`.
- [ ] All fourteen stances appear in the scenes table.
- [ ] Nothing in the build, in `shared/` or anywhere else was changed, apart from `_shots/` and `REVIEW.md`.

## Non-goals

- Do **not** fix anything. Do not edit any file except `REVIEW.md` (the checker writes `_shots/`).
- Do **not** review the script's wording or order: that is Henrique's. If a line in `beats.js` looks wrong, one line
  under the verdict is enough.
- Do **not** compare this build with the other five or look into their folders.
- Do **not** score taste you cannot tie to something visible: "I would have used another colour" is not a finding.
- No installs, no git, no network, no helper agents.

## Failure and danger

- **Useless if:** it praises; it lists findings without beat ids or evidence; it judges from the contact sheets alone;
  it reports the builder's notes back.
- **Harmful if:** it reports a defect that is not there (the builder will "fix" working scenes), or it edits the build.

## Tradeoffs

- Precision over volume: ten findings you can show beat thirty you suspect.
- When unsure whether something is a defect, report it as severity C with the word "unsure" and say what you saw.
- Frame times in the checker report are not evidence of a performance problem (headless, shared machine). Performance
  findings come from the code.

## If uncertain

- The checker fails for a reason that looks like the harness, not the build: say so at the top of the report and carry on
  with the screenshots that exist.
- A screenshot is ambiguous: re-run that beat with `--only <id> --dwell 4` before reporting.

## Budget

About 45 minutes. At most two full checker runs and three partial ones. Tier: Opus, high effort. No helpers.
