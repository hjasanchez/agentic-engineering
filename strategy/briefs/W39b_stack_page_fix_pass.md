# W39b: fix pass on the stack page after the blind review

Tier: opus (the W39 builder, continued) · effort: high · helpers: none · budget: one pass, about 40 minutes. The only fix round.

## Inputs
- `strategy/site-review/REVIEW-stack-page-2026-12-02.md`: findings F1 to F22.
- Everything from `strategy/briefs/W39_stack_page_paper.md`: the same rules, non-goals and tradeoffs apply. No git.

## Rulings by the orchestrator
Apply, with the smallest edit, following the review's fix unless the paper's wording gives a better one:
- F1 (state the dependency rule at the paper's strength: "is taken to depend", "we expect"; keep the section's heading and shape).
- F2, F3.
- F4: the judgment signature takes the paper's name and gloss ("Confident wrongness at scale: steady, efficient operation on
  assumptions that no longer hold"), in the diagram and the card.
- F5: the paper's coherence gloss; the aside speaks of a single decision.
- F8, F9, F12 ("Drawn from the Component Reference Map and the paper."), F13 (say the map covers the five layers and the two
  meta-functions), F15, F16, F17 (link the DOI at first mention of the paper), F18, F19.
- F7, length. The page must get shorter than it is now, by at least 180 visible words, without losing a required element:
  - Keep the loop diagram and the attribution figure. Cut the numbered steps down so they do not retell what the figure shows:
    the step on diagnosis points to the figure in one sentence instead of listing the five questions again, and the step on the
    paraphrase test keeps one sentence.
  - Trim the Lexical card: its definition must not repeat what §2 already says; instruments stay as nine names, one short line
    each or names only if that is what it takes.
  - Report the visible word count of `<main>` before and after this pass.
Do not apply:
- F6 (the orchestrator refreshes the build log). F10, F11 (the map's lists and scopes stay). F14 (already confirmed). F20 (existing
  heading stays). F21 (the diagram has no click behaviour by design). F22 (the footer colophon is the site's one deliberate
  exception).

## Output
- Edited `docs/stack.html` (and `field.css` only if a removed element leaves dead rules).
- Append to `strategy/site-review/stack-page-paper-2026-12-02.md` a section "Fix pass (W39b)": one row per finding, what changed or
  "not applied" with the reason given above.
- Re-run `python strategy/qa/site_qa.py docs --out strategy/site-review/qa-W39.md`; everything but the footer check must pass.
- Save four viewport-sized screenshots (1280x900, light) to `strategy/site-review/shots-W39b/`: the system diagram, the dependency
  section, the attribution figure, the Lexical card. And the same four at 390x844 dark.
- Return at most 10 lines: applied / not applied, word counts, the gate's result line.
