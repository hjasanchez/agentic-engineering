# W41 — Blind review: AI 501 and AI 601 added to the site and the repo (2026-12-09)

Tier: opus · effort: high · helpers: none · skills: none · budget: 25 minutes, read-only, no web fetches.

## Task
Find what is wrong in the uncommitted change that announces AI 501 and AI 601 as published, by checking it against the two
slide decks and the project's rules for public copy.

## Goal
Henrique Jr. Sanchez (he/him) finished the last two modules of his AI @ Workplace series. The site (modefluency.com, served
from `docs/`) and the README now say so. He will not read the diff before it goes live, and the site is his professional
first impression. Your findings decide what the builder fixes before the commit.

## Inputs (all paths relative to `C:\Users\henri\Desktop\CCode\modefluency\repo-agentic-engineering`)
- `git diff` and `git status` in that folder: the change under review. Ignore `docs/_qa/` and the footer build-log lines
  (`<ol class="sys ticker-lines">`) on every page: they are machine-written measurements.
- `AI 501 @ Workplace.pdf` (60 slides) and `AI 601 @ Workplace.pdf` (54 slides): the source of truth for every claim about
  what the modules contain. Extract text with `python -c "import fitz; ..."` (PyMuPDF is installed).
- The existing cards for 101–401 in `docs/learn.html`: the pattern the two new cards must follow.
- Facts measured from YouTube on 2026-12-09, take as given: 501 is video `t5IAq8ljyhQ`, 1:34:59, titled "AI 501 @ Workplace:
  Going hands-free, Loop engineering, tokenomics, local inference, and diagnostics"; 601 is video `OTdUoiUhgwA`, 1:19:24,
  titled "AI 601 @ Workplace: Multi-agents, Dark Factories, Orchestration patterns, Jaggedness, and Coherence". Both
  descriptions say "for agent users".

## Rules the copy must meet
- Voice: plain, direct, dry humour allowed. Never: revolutionary, unlock, supercharge, game-changing, seamless, empower.
- Public copy (everything under `docs/` except `docs/README.md` and `docs/_qa/`, plus the root `README.md`) never shows
  prices, build mechanics, internal file names, document versions or open decisions.
- Real numbers only; nothing about the modules that the decks do not support.
- Both new slide links must point to `AI%20501%20%40%20Workplace.pdf` and `AI%20601%20%40%20Workplace.pdf` on `main`
  (the files have no "2026" in the name, unlike 201–401).

## What to check
1. Every sentence about 501 or 601 in `docs/learn.html`, `docs/index.html`, `docs/work.html`, `docs/calculator-problem.html`,
   `docs/assets/diagnose.js` and `README.md`: is it supported by the decks? Are the two quoted lines verbatim from the decks?
2. The new diagnostic branch in `docs/assets/diagnose.js` (`computeResult`): for which answers does it now recommend 501,
   is that sensible given what 501 teaches, and can any answer path reach a level missing from `DATA.levels`?
3. Leftovers: any place in `docs/`, `README.md`, `skills/`, `kits/`, `MODE_FLUENCY_MATRIX.md` or `THE_FOURTEEN_STANCES.md`
   that still says the series stops at 401, or that 501/601 are coming or planned.
4. HTML of the two new cards: same structure, classes and attributes as the 401 card; ids unique; links well formed.
5. Anything in the changed lines that reads wrong, overclaims or breaks a rule above.

## Output
Write `strategy/site-review/review-2026-12-09-501-601.md`: a table of findings (id, severity high/medium/low, file:line,
what is wrong, evidence such as the slide number, suggested fix), then one line "No finding" for each of the five checks
that came up clean. Return to the orchestrator at most 15 lines: counts by severity and the high and medium findings.

## Acceptance criteria
- [ ] The output file exists at that path and every finding cites a file and line and, for content claims, a slide number.
- [ ] Each of the five checks has either findings or an explicit "No finding".
- [ ] No file other than the output file is created or changed (`git status` shows only it as new from you).

## Non-goals
- Do NOT edit, fix, stage or commit anything. Do NOT run the site QA script or the skill tests (already run: 97/97, 4/4).
- Do NOT review the decks themselves, the videos, the strategy folder, or copy that this change did not touch.
- Do NOT propose redesigns, new sections or new cross-links; only defects in what was changed and leftovers under check 3.
- Do NOT write Henrique's former co-author pen name anywhere, even if you meet it in an old file.

## Failure and danger
Useless if findings are style preferences without a rule or a slide behind them. Harmful if a finding asserts something
about a deck that the deck does not say: quote the slide text when you rely on it.

## Tradeoffs and uncertainty
Prefer precision over coverage: ten checked findings beat thirty guesses. If you cannot verify a claim from the decks, report
it as "unverified" with what you looked for; do not guess. If the change as a whole looks like the wrong approach, finish
the review and say so in the last line of the summary.
