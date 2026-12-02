# W37: bring the Stack v2 document in line with the published paper

Tier: opus · effort: high · mode: directed · helpers: none · budget: one pass, about 90 minutes, no web fetches.

## Task
Revise the long document `strategy/drafts/The-AI-Human-Engineering-Stack-v2.md` so that nothing in it contradicts the
published paper `strategy/drafts/paper/paper.md`, add the paper's layer-attribution figure, and rebuild the PDF.

## Goal
Henrique Jr. Sanchez (he/him), the author, published the paper on 2026-11-30 (https://doi.org/10.5281/zenodo.24692534).
The v2 document is the longer, practitioner-facing edition of the same framework, written a month earlier. It will replace the
March 2026 PDF in his public repo and be linked from his site. He will read your result himself before it is uploaded. A reader
who has read the paper and then opens this document must find the same terms, the same definitions, the same tests and no
claim stated more strongly than the paper states it.

## Inputs (all paths relative to the repo root `repo-agentic-engineering/`)
- `strategy/drafts/The-AI-Human-Engineering-Stack-v2.md`: the document to revise (735 lines). Read all of it.
- `strategy/drafts/paper/paper.md`: the published paper. The authority. Read all of it.
- `strategy/drafts/paper/fig2-attribution.svg`: the paper's Figure 2 (layer attribution flowchart).
- `strategy/drafts/build_pdf.py`: builds the HTML and PDF of the document. Figures are PNG files in `strategy/drafts/figures/`.
- `strategy/drafts/CHANGELOG-v2.md`: the document's change log; you append to it.
- For the reason behind a paper decision, when you need it: `strategy/drafts/paper/REVIEW-gemini-neon-2026-11-28.md`,
  `strategy/drafts/paper/REVIEW-final-2026-11-30.md`, `strategy/drafts/paper/research/R15_paper_prior_art.md`,
  `strategy/drafts/paper/research/R17_full_text_checks.md`. Consult; do not read end to end.

## The rule
Where the document and the paper both speak, the paper wins. Where the document says more than the paper (the "Deeper
Structure" sections, practical detail, the graveyard, the companion-guide section), keep it, unless it contradicts the paper or
states as fact something the paper states as a proposal or a hypothesis; then bring it down to the paper's strength.
Make the smallest edit that achieves this. Keep the document's voice.

## Changes known to be needed (verify each against the paper; the list is not complete)
1. Layer 1 failure signature: "incoherent capability" becomes "misdirected capability", defined as the paper defines it
   (plausible output that is wrong for the use). Remove from Layer 1 the idea that answering the same question differently
   depending on phrasing is a prompt failure: under the paper's boundary test that belongs to the substrate. This settles open
   question 1 in the change log; also bring "role definitions that activate specific knowledge domains" in line with what the
   paper says about role and persona prompts.
2. Layer 5 failure signature: "emergent misalignment" becomes "collective drift" everywhere, including where the document
   uses the phrase for human organisations. Reason: the old name is an established term for a different finding in the
   literature. "Emergent", "emergence" as ordinary words stay.
3. The substrate's boundary test: use the paper's formulation (sameness of the request as judged by a competent human reader).
4. The Diagnostic Loop: match the paper's layer attribution (five questions from the bottom layer up, re-enter at the lowest
   yes, then the paraphrase-sensitivity test, then the harness or the limits of the model). Insert the layer-attribution figure
   here as Figure 3, with the paper's caption.
5. Lineage and priority: wherever the document credits or dates a term (intent engineering, context engineering, harness
   engineering, judgment engineering, the "what to do / know / want" phrasing, the fractal property, layered models), make it
   agree with Section 2 of the paper. In particular the document says Nate B. Jones suggested the intent layer; the paper
   records earlier uses and a four-level pyramid by another author. Layers 4 and 5 are proposed by Henrique.
6. Strength of claims: sentences such as "Every failed AI deployment can be traced to..." claim more than a conceptual paper
   that "is not validated here". Reword to the paper's strength. The lexical section's claims follow the paper's hypotheses.
7. The lexical section: the paper names six classes of wording effect and nine instruments (Table 2); the document has three
   channels and ten instruments. Make the instruments agree with Table 2 in number, names and order. Keep the three channels
   only if they do not contradict the paper; say so in the change log either way.
8. Statistics and sources: every number, date, venue and quotation that also appears in the paper must match the paper. A
   source the paper dropped or reworded after verification must not keep its old wording here: look for the same author in the
   paper; if the paper no longer cites a claim that the document makes with a number, keep the claim only if its source is
   listed in the document's References with a date, and list it in your report under "not covered by the paper".
9. References: entries for works that both cite take the paper's form (authors, year, title, venue, pages).
10. Add one sentence in the Overview pointing to the paper with its DOI, as the short, citable statement of the framework.
11. Title block: keep author "Henrique Jr. Sanchez", licence CC BY-SA 4.0; date stays November 2026.

## Output
- The revised `strategy/drafts/The-AI-Human-Engineering-Stack-v2.md` (edit in place).
- `strategy/drafts/figures/aies-layer-attribution.png`: rendered from `fig2-attribution.svg` with Python Playwright
  (headless Chromium, element screenshot, device scale factor 3, white background). Do not edit the SVG.
- `strategy/drafts/build_pdf.py`: only what is needed for the new figure and its place in the expected order check.
- Rebuilt `.html` and `.pdf` via `python strategy/drafts/build_pdf.py` (plain `python`, not `-I`).
- Appended to `strategy/drafts/CHANGELOG-v2.md`: a section "Alignment with the published paper, 2026-11-30 (W37)" with one row per
  change: section, what changed, the paper passage it follows (section or table number).
- `strategy/drafts/STATUS-W37.md`: started within 15 minutes, updated as you go; at the end it holds your full report: counts,
  the list "not covered by the paper", and every point where you were unsure and what you did.
- Return to the orchestrator: at most 15 lines (number of changes, pages before and after, anything you could not resolve).

## Acceptance criteria
- [ ] `grep -i -c "incoherent capability\|emergent misalignment"` on the .md returns 0.
- [ ] The .md contains "misdirected capability", "collective drift", "lowest yes" and the DOI `10.5281/zenodo.24692534`.
- [ ] The instruments list has nine items with the names and order of the paper's Table 2.
- [ ] Figure 3 (layer attribution) appears in the Diagnostic Loop section of the PDF.
- [ ] `python strategy/drafts/build_pdf.py` exits 0 and its own checks pass.
- [ ] No hit in the .md for: revolutionary, unlock, supercharge, game-changing, seamless, empower; no "TODO", "[to verify".
- [ ] Every change is a row in the change log; no change is missing from it.
- [ ] No number, date, venue or quotation in the document differs from the paper's for the same source.

## Non-goals
- Do NOT edit `paper.md`, anything else under `strategy/drafts/paper/`, the SVG files, or any file outside `strategy/drafts/`.
- Do NOT restructure the document, reorder sections, shorten it for length, or rewrite passages that already agree with the paper.
- Do NOT add material from the paper that the document lacks (hypotheses, the limitations section, Table 3, the membership tests
  as a new section). One exception: item 4 and item 10 above. If you think something from the paper is badly missing, list it in
  your report; do not add it.
- Do NOT add new sources, new statistics or new examples. No web fetches.
- Do NOT add any statement about AI assistance. Do NOT name any co-author: Henrique is the sole author.
- Do NOT commit, push or touch git.

## Failure and danger
- Useless if: terms are swapped by search-and-replace while the surrounding sentences still describe the old meaning.
- Harmful if: a number or quotation is changed without the paper as its warrant; a source is invented; a passage is silently
  deleted (every deletion is a change-log row).

## Tradeoffs
- Consistency with the paper over the document's original wording. Smallest edit over best prose. Flag over guess.

## If uncertain
- A conflict you cannot settle from the paper: leave the document's text, mark nothing in the document, and list the passage in
  your report with both versions.
- If the task as specified looks like the wrong approach for some section: finish the rest and say so in the report.

## Verification you run yourself
- The greps in the acceptance criteria; the build; `pdftotext -layout` on the PDF to confirm the three figure captions and the
  section order; a count of change-log rows against `git diff --no-index` style comparison with a copy you take before editing
  (save it as `strategy/drafts/The-AI-Human-Engineering-Stack-v2.before-W37.md`).
