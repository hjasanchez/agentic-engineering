# W37b: fix pass on the Stack v2 document after the blind review

Tier: opus (the W37 builder, continued) · effort: high · helpers: none · budget: one pass, about 40 minutes, no web fetches.
This is the only fix round. Size limit: no fix may add more than three sentences; most are a phrase.

## Inputs
- `strategy/drafts/REVIEW-v2-vs-paper-2026-11-30.md`: the review. Its findings are numbered F01 to F41.
- `strategy/drafts/paper/paper.md`: still the authority. Check each fix against the paper passage the finding names.
- Everything from W37 (`strategy/briefs/W37_stack_v2_align_with_paper.md`): the same rule, non-goals and tradeoffs apply.

## Rulings by the orchestrator (checked against the paper)
Apply, with the smallest edit, following the review's "smallest fix" unless the paper's wording suggests a better one:
- All five high findings: F01, F02, F03, F04, F05. For F05, cite only works in the paper's reference list.
- Medium: F06, F07, F08, F09, F10, F11, F12, F13, F15, F16, F17, F18, F19, F20, F21, F22, F23.
- F14 (context rot "after the 50% mark"): there is no source. Reword the sentence so it reads as the author's working rule of
  thumb, not as a typical measured value. Do not touch the figure image. Keep it on the list for Henrique.
- Low, apply: F24 (pick the reading that fits the boundary test), F25 (replace the example with one that passes the paper's
  boundary test, taken from the paper's Section 5 if it offers one; otherwise leave and report), F26, F27, F28, F29, F30, F31
  (drop the unsupported clause), F32 (drop "proven"; keep the word count only if the ASD reference supports it, else drop),
  F33, F34 (label as secondary manifestations; move nothing), F36, F37, F38 (soften), F39 (mark as a reading), F40, F41.
- Do not apply: F35 (author name form is Henrique's decision; leave "Henrique Jr. Sanchez").

## Additions the fixes require
- References: add, in the paper's form, every work a fix now cites (Gartin & Hagerty 2026; Meincke et al. 2025; Krakovna et al.
  2020; and whichever of Shoham & Tennenholtz 1995, Wooldridge 2009, Vishnyakova 2026, Mizrahi et al. 2024, Chatterjee et al.
  2024 you cite and that are not yet listed). Only works that are in the paper's reference list.
- References: add the paper itself, so the Overview sentence has an entry to point to:
  Sanchez, H. (2026). *The AI-Human Engineering Stack: Five layers, two meta-functions and a lexical substrate for directing
  agentic work*. Zenodo. https://doi.org/10.5281/zenodo.24692534
  The Overview sentence presents the paper as the short, citable statement of the framework, not as evidence for it.

## Output
- Edited `strategy/drafts/The-AI-Human-Engineering-Stack-v2.md`; rebuilt .html and .pdf.
- `CHANGELOG-v2.md`: a section "Fix pass after the blind review, 2026-11-30 (W37b)", one row per finding: id, what changed (or
  "not applied" with the reason).
- `STATUS-W37.md`: append a "W37b" section with the same list and anything you could not do.
- Return at most 12 lines: applied / not applied counts, pages, and open points for Henrique.

## Acceptance criteria
- [ ] Every finding F01 to F41 has a change-log row.
- [ ] The W37 acceptance greps still pass; the build exits 0.
- [ ] The paper is in References; every in-text citation added by this pass has a References entry.
- [ ] No sentence was added that is not required by a finding.

## Non-goals
As in W37. In addition: do not re-open passages the review did not flag; do not answer a finding by deleting a whole paragraph.
