# W38: blind review of the Stack v2 document against the published paper

Tier: opus · effort: high · mode: directed · helpers: none · budget: one pass, about 60 minutes, no web fetches, no edits.

## Task
Read the long document and the published paper side by side and report every place where the document contradicts the paper,
claims more than the paper does, or is wrong on its own terms.

## Goal
The author, Henrique Jr. Sanchez (he/him), published the paper on 2026-11-30. The document is the longer practitioner edition of
the same framework and is about to be put in his public repo. He will read your findings and decide. You did not write either
text and you have not seen the reasoning of whoever revised the document. Find what is wrong.

## Inputs (relative to the repo root `repo-agentic-engineering/`)
- `strategy/drafts/The-AI-Human-Engineering-Stack-v2.md`: the document under review. Read all of it.
- `strategy/drafts/The-AI-Human-Engineering-Stack-v2.pdf`: its built form; check with `pdftotext -layout` that the figures,
  captions and section order are what the .md says.
- `strategy/drafts/paper/paper.md`: the published paper. The authority on terms, definitions, tests, claims and sources.
Do not read `CHANGELOG-v2.md`, any `STATUS` file, any `REVIEW` file or any brief other than this one.

## What to check
1. Terms: every named component, failure signature, test and procedure has the same name and the same meaning in both.
2. Definitions and tests: the substrate's boundary test, the membership tests, the order of layer attribution, the instruments
   of lexical engineering (the paper's Table 2).
3. Strength of claims: any sentence in the document that states as fact what the paper states as a proposal, an expectation or
   a hypothesis; any universal ("every", "always", "never", "all") the paper would not support.
4. Lineage: who is credited with which term and when, against Section 2 of the paper.
5. Sources: for every work cited in both, the same number, date, venue and wording of the finding. For works cited only in the
   document, list them; you cannot verify them, say so.
6. Internal consistency: a passage in one section of the document that contradicts another section (for example a layer
   description that still carries a meaning the document later assigns to the substrate).
7. Text hygiene: banned words (revolutionary, unlock, supercharge, game-changing, seamless, empower); any mention of a
   co-author or of AI assistance; leftover markers; broken figure references; typos that change meaning.

## Output
- Write `strategy/drafts/REVIEW-v2-vs-paper-2026-11-30.md`: a table of findings, one row each: id, severity (high = contradicts
  the paper or is factually wrong; medium = overclaims or is internally inconsistent; low = wording), location (section heading and
  a quoted phrase of at most 12 words), what the paper says (section or table), and the smallest fix. Then a short list
  "cited only in the document". Then a verdict in one line: ready for the author / fix first.
- Return to the orchestrator: at most 12 lines: counts by severity and the three most important findings.

## Acceptance criteria
- [ ] Every finding quotes the document and points to a paper section or table, or says "internal".
- [ ] No finding is about style preference alone.
- [ ] The file exists and the verdict line is present.

## Non-goals
- Do NOT edit the document, the paper or any other file except your review file.
- Do NOT review the paper itself, and do NOT propose adding the paper's material to the document: the document is allowed to
  say less than the paper, and to say more where it does not conflict.
- Do NOT check sources on the web.

## If uncertain
- If you cannot tell whether two wordings mean the same thing, report it as low with both versions. Flag, do not guess.
