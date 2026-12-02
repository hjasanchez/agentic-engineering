# W39: bring the site's stack page up to the paper

Tier: opus · effort: high · mode: directed · helpers: none · budget: one pass, about 2 hours, no web fetches.
Size of change: `docs/stack.html` grows by at most 45% in visible words; at most 150 new lines of CSS and 60 of JS.

## Task
Update `docs/stack.html` so that it presents the framework as the published paper and the current long document do: with the
lexical substrate, the three kinds of component, and layer attribution in the diagnostic loop.

## Goal
The site (modefluency.com, static, served from `docs/`) is the public first impression of Henrique Jr. Sanchez's (he/him)
project. On 2026-11-30 he published the paper (https://doi.org/10.5281/zenodo.24692534), and on 2026-12-02 the long document in
the repo root was replaced by an edition that agrees with it. The stack page still presents the March 2026 text: five layers and
two meta-functions, no substrate, a diagnostic loop without the attribution order. A visitor who arrives from the paper finds a
page that says less than what it links to. Henrique will look at your result on a preview branch before anything is merged.

## Inputs (relative to the repo root `repo-agentic-engineering/`)
- `docs/stack.html`: the page. Read all of it, and `docs/assets/field.css` and the stack parts of `docs/assets/field.js`
  (search for `stackdiag` and `data-l`).
- `The-AI-Human-Engineering-Stack.md` (repo root): the long document. **The source of the page's wording.** The page's text is
  drawn from this document; take sentences from it, shortened where needed, and do not write new claims.
- `strategy/drafts/paper/paper.md`: the paper. **The authority** on terms, definitions, tests and the strength of claims, if the
  two ever differ. Sections 4, 5 and 6 and Tables 1 and 2 matter most.
- `figures/aies-stack-v2.svg` and `figures/aies-layer-attribution.svg` (repo root): the two figures, for structure and labels.
- `strategy/qa/README.md`: what the site QA gate checks. Your page must pass it.
- `strategy/research/R7_stack_page_vs_document.md`: how the page was matched to the document before; follow the same discipline.

## What the page must gain (and nothing else)
1. **The substrate in the system diagram (§1).** A band under the prompt layer, inside the harness, as in Figure 1 of the
   document: "Lexical engineering · How to say it". It must behave correctly with the diagram's existing interactions (or be
   deliberately static) and read correctly with JavaScript off. The section heading and intro count the components as the paper
   does (five layers, two meta-functions, one substrate).
2. **Three kinds of component.** A short passage (at most 120 words) on what makes something a layer, a meta-function or the
   substrate, from the paper's Section 4 and the document's Boundaries section. Place it where it fits (§2 is the candidate).
3. **Layer attribution in the diagnostic loop (§3).** The five questions from the bottom layer up, re-enter at the lowest yes;
   if all five are no, the paraphrase-sensitivity test; then the harness or the limits of the model. Show it as a figure built
   in the page's own design language (HTML/CSS or inline SVG using the site's colour variables), not as an embedded image, and
   keep the existing loop diagram unless it now contradicts the text.
4. **A component entry for the substrate (§4),** in the same form as the other seven (definition sentence, facts list, aside
   line): governs, scope, characteristic artifacts, failure signature ("misfiled failure"), with the boundary test in one or two
   sentences and a compact list of the nine instruments by name (names and order of the paper's Table 2, one line each at most).
5. **The fractal section (§5):** one or two sentences on the substrate at individual, team and organisation scale, from the
   document.
6. **Documents section and source note (§6):** the note says the page's text is drawn from *The AI-Human Engineering Stack*
   and the *Component Reference Map* (Henrique Jr. Sanchez, 2026) without the sentence about two renamed signatures, which is
   no longer needed. The sentence about the paper no longer says the paper "adds" the substrate; it says the paper is the short,
   citable statement and has eight hypotheses, each with the result that would count against it. Links stay as they are.
7. Any sentence already on the page that now contradicts the document or the paper is corrected to the document's wording.
   List each one.

## Rules that bind all public copy on this site
- Voice: plain, direct, dry humour allowed, no hype. Never use: revolutionary, unlock, supercharge, game-changing, seamless,
  empower (in any form).
- Nothing about how the site or the documents were made: no build mechanics, no agents, no internal file names, no document
  version numbers ("v2", "second edition"), no open decisions. No prices.
- Every statistic carries its date and source. Add no statistic that is not already on the page.
- Claims at the paper's strength: the paper is a proposal and "is not validated here". No "every", "always", "proven".
- Henrique is the sole author. No other name is credited as author anywhere. Lineage credits (Jones and others) stay as the page
  has them or as the document words them.
- No statement about AI assistance.

## Output
- Edited `docs/stack.html`, and `docs/assets/field.css` / `docs/assets/field.js` only as far as the new elements need.
- `strategy/site-review/stack-page-paper-2026-12-02.md`: a table with one row per change: where on the page, what changed, the
  document section (and paper section or table) it is drawn from, and for new sentences the source sentence. Then a list
  "noticed, not changed" (for example other pages that still say "five layers and two meta-functions").
- `strategy/site-review/STATUS-W39.md`: started within 15 minutes, kept current.
- Return to the orchestrator: at most 15 lines: number of changes, word count before and after, QA gate result line, open points.

## Acceptance criteria
- [ ] `python strategy/qa/site_qa.py docs --out strategy/site-review/qa-W39.md` prints PASS for every check except, at most, the
      footer build log (the orchestrator refreshes it). Run with plain `python`, not `-I`. It takes about 4 minutes.
- [ ] The page contains: "Lexical engineering", "How to say it", "misfiled failure", "lowest yes", "paraphrase", the nine
      instrument names of Table 2, "misdirected capability", "collective drift".
- [ ] With JavaScript off, all new text is readable and the attribution figure's content is present as text.
- [ ] At 390 px width nothing overflows horizontally; in light and dark themes every new text element has contrast of at least
      4.5:1 (the gate measures both).
- [ ] Every new or changed sentence has a row in the change table with its source.
- [ ] No hit for the banned words; no "v2", "edition", "draft" in the visible text.

## Non-goals
- Do NOT edit any other page in `docs/`, the diagnostic (`diagnose.html`, `diagnose.js`), the README, the documents, the paper,
  the figures, the skill, or anything in `docs/_qa/`.
- Do NOT add the paper's hypotheses, its limitations section, Table 3 or its background section to the page. The page is a
  short reference, not the paper.
- Do NOT redesign the page, rename existing sections, change the navigation, the footer or the hero field.
- Do NOT add images, fonts, libraries or external requests.
- Do NOT use git at all (no commit, branch, stash or checkout). The orchestrator handles git.

## Failure and danger
- Useless if: the substrate is bolted on as one paragraph at the end; the attribution order is described but the page's own
  loop text still says something else.
- Harmful if: a sentence appears on the public page that neither the document nor the paper supports; the diagnostic or
  another page breaks; the gate is made to pass by hiding text.

## Tradeoffs
- Fidelity to the document's wording over fresh prose. Short over complete. The existing design over a better one.

## If uncertain
- Where the document and the paper differ: follow the paper and list it.
- Where the design system has no pattern for something you need: use the closest existing pattern and list it.
- If a required addition cannot fit the size limit: stop adding, and report what was left out.

## Verification you run yourself
- The gate, as above. The greps in the acceptance criteria on the page's visible text.
- Open the page with Playwright at 390 and 1280 px, light and dark, and save four screenshots of the changed areas to
  `strategy/site-review/shots-W39/` for the orchestrator.
