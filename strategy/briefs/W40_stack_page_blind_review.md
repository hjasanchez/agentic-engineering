# W40: blind review of the updated stack page

Tier: opus · effort: high · mode: directed · helpers: none · budget: one pass, about 45 minutes, no web fetches, no edits.

## Task
Review the site's stack page as a visitor and as a checker: find every statement that the paper or the long document does not
support, every place the page contradicts itself or them, and everything that breaks the site's rules for public copy.

## Goal
`docs/stack.html` is a public page of Henrique Jr. Sanchez's (he/him) site, modefluency.com. It was just updated to present the
framework as his published paper does. He will look at it before it goes live. You did not build it and have not seen the
builder's reasoning. Find what is wrong.

## Inputs (relative to the repo root `repo-agentic-engineering/`)
- `docs/stack.html` (with `docs/assets/field.css`, `docs/assets/field.js`): the page under review. Read the HTML fully. Also
  render it with Python Playwright (headless Chromium, `file://`) at 390 and 1280 px wide, light and dark colour scheme, and
  with JavaScript disabled, and look at screenshots of the whole page.
- `strategy/drafts/paper/paper.md`: the published paper. The authority on terms, definitions, tests and strength of claims.
- `The-AI-Human-Engineering-Stack.md` (repo root): the long document the page's wording is drawn from.
Do not read anything under `strategy/site-review/` or `strategy/briefs/` other than this brief.

## What to check
1. Accuracy: each statement on the page about the substrate, the three kinds of component, layer attribution, the nine
   instruments and the failure signatures, against the paper (Sections 3 to 6, Tables 1 and 2). Quote and locate mismatches.
2. Strength: any claim stated more strongly than the paper states it (the paper is a proposal, "not validated here").
3. Internal consistency: counts of components, the order of the diagnostic steps, names used in the diagram against names used
   in the text, anything the older parts of the page still say that the new parts contradict.
4. Public-copy rules: no banned words (revolutionary, unlock, supercharge, game-changing, seamless, empower); nothing about how
   the site or documents were made, no internal file names, no version labels ("v2", "edition", "draft"), no prices; every
   statistic dated and sourced; no author credited other than Henrique Jr. Sanchez; no statement about AI assistance.
5. Rendering: at each width and theme, text that overflows, overlaps, is clipped or unreadable; the substrate band and the
   attribution figure legible on a phone; with JavaScript off, nothing essential missing. Check that the diagram's interactive
   behaviour still works (click or focus a layer) and does not break on the new elements.
6. Reading experience: is the page still a short reference, or has it become a wall of text? Name the heaviest passage if so.
7. Links: every link in the documents section resolves to an existing file in the repo or a well-formed external URL.

## Output
- Write `strategy/site-review/REVIEW-stack-page-2026-12-02.md`: a table of findings, one row each: id, severity (high = wrong,
  unsupported or rule-breaking on a public page; medium = contradiction, overclaim or rendering fault; low = wording), location
  (section and a quoted phrase of at most 12 words, or viewport and theme), the evidence (paper or document section, or what the
  screenshot shows), the smallest fix. Then a verdict in one line: ready for the author / fix first.
- Save your screenshots to `strategy/site-review/shots-W40/`.
- Return to the orchestrator: at most 12 lines: counts by severity and the three most important findings.

## Non-goals
- Do NOT edit any file except your review file and your screenshots. Do NOT use git.
- Do NOT review other pages, the paper or the document themselves.
- Do NOT propose adding more of the paper to the page; it is meant to be short.

## If uncertain
- Report it as low with the two readings. Flag, do not guess.
