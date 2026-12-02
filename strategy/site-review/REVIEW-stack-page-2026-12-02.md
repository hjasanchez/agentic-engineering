# Blind review: docs/stack.html (W40), 2026-12-02

Inputs read: `docs/stack.html`, the stack-diagram part of `docs/assets/field.js`, the relevant rules in `docs/assets/field.css`,
`strategy/drafts/paper/paper.md` (in full), `The-AI-Human-Engineering-Stack.md` (overview, interaction model, boundaries, substrate),
and the two linked root files (checked for existence and for the substrate only).
Rendering: Python Playwright, headless Chromium, `file://`, 390 and 1280 px, light and dark, reduced motion on and off, JS on and off
(12 loads). Screenshots in `strategy/site-review/shots-W40/`.
Disclosure: one repo-wide grep for page phrases returned matching lines from two files under `strategy/site-review/` and
`strategy/briefs/`. I did not open those files and did not use those lines; every finding below rests on the inputs listed above.

## Measured
- 0 console errors, 0 failed requests, `scrollWidth` = viewport in all 12 loads; 0 text elements under 4.5:1 (scan of every
  visible text node, composited backgrounds); 0 overlaps among diagram and attribution-figure text; 0 banned words in the page
  or `field.js`.
- JS off: all content present; header nav wraps to two lines; theme toggle hidden as intended; wordmark still renders.
- Diagram: `field.js` only toggles `.is-live` (pulse animation); it is set on scroll-in and nothing errors after a click on a
  layer and a Tab. There is no click or focus behaviour on layers (no focusable element in `#stackdiag`).
- Length: about 2,570 words in `main`; 16,925 px tall at 390 px (about 20 phone screens), 11,506 px at 1280.
  §3 interaction model 517 words / 3,199 px at 390; §4 component map 805 words / 6,590 px at 390; the Lexical card alone is
  202 words / 1,373 px at 390, about twice any other card.
- Footer: `docs/` minus `_qa/` measures 340,385 bytes in 16 files (no font files present); the footer says 329,675.

## Findings

| id | sev | location | evidence | smallest fix |
|---|---|---|---|---|
| F1 | medium | §2, "Improving any layer above it ... produces diminishing returns" (with "A system cannot have strong intent engineering", and head prose "Each depends on all layers beneath it") | Paper §3/Table 1: each layer "is taken to depend" on those beneath; ordering is hypothesis H3 (§9); §3: "Simple safeguards ... are useful at any stage" and "we expect each layer to become the binding constraint only when the layers beneath it are at least partly solved". The page states as rule what the paper states as hypothesis. Wording comes from the Component Reference Map (March 2026), not the paper. | Hedge: "We expect that improving a layer above it ... gives less"; "A system is unlikely to have ..."; head: "Each is taken to depend on ...". |
| F2 | medium | §5 "Where the regress stops", "Why five layers and not fifteen? ... Coherence is the top." | Contradicts §2 on the same page ("Five is what these tests yield, not a claim that five is final") and paper §4 (a sixth candidate passing the tests "would extend the stack"; action space named as strongest candidate). Paper's reason for five is the membership tests; the abstraction argument appears only in the long document. | Replace "Coherence is the top" with "We suggest the sequence ends at coherence for a reason"; drop "and not fifteen" or say "rather than more". |
| F3 | medium | §1 diagram key and sr-only list, "each layer is evaluated in a loop, autonomously" | Contradicts §3 step 1 on the same page ("either autonomously ... or through human review") and paper §4 ("Correction is autonomous when ... and human when ..."). | "each layer is evaluated in a loop, autonomously or by a person". |
| F4 | medium | §1 diagram and §4 Judgment card, "Confident wrongness: high metric performance, progressive real-world drift" | Paper Table 1 names it *Confident wrongness at scale*: "steady, efficient operation on assumptions that no longer hold". The page presents the framework as the paper does, but keeps the March 2026 map's name and gloss. | Use the paper's name and gloss in both places. |
| F5 | medium | §4 Coherence card, "Auditing any single agent shows correct behavior" (and signature "each agent correct, collective behavior wrong") | The same card's definition (from paper §3) covers "one agent ... across many sessions"; the aside and signature only fit many agents. Paper Table 1: "every agent passes its own audit and the system moves somewhere nobody chose". | Use the paper's signature; aside: "Auditing any single decision shows correct behavior." |
| F6 | medium | Footer build log, "size: 329,675 bytes deployable" and "qa 2026-11-30" | Measured 340,385 bytes for `docs/` minus `_qa/` (16 files, matches "16 files"). The QA date predates this page's update. Uncertain: the builder may exclude a file I counted (README.md is 4,030 bytes; even then 336,355). | Re-run the QA gate and regenerate the log line. |
| F7 | medium | Whole page; heaviest passage §3 "The diagnostic loop" (loop SVG + four steps + attribution figure + two paragraphs) | The same procedure is told three times in a row (3,199 px on a phone). With the 202-word Lexical card, the page reads as a long article rather than a short reference (about 20 phone screens). | Drop the three-node loop SVG (the attribution figure supersedes it) or the numbered steps' repeated wording; trim the Lexical card's definition sentence, which repeats §2. |
| F8 | low | §3 loop SVG desc, "Three steps in a cycle ... Re-enter at that layer" and sub-label "at the layer that failed" | The list beside it has four steps; when step 4 points at the substrate or harness, neither is "a layer". | If kept: "at the component that failed". |
| F9 | low | §4 Context card and diagram, "good instructions, wrong or missing information" | Paper Table 1: "incomplete, stale or irrelevant information"; the page's own attribution question says "missing, stale or irrelevant". | "good instructions, missing, stale or irrelevant information". |
| F10 | low | §4 Judgment and Coherence "Characteristic artifacts" | Paper Table 1 lists "risk classes, competence limits, escalation paths, assumption checks" and "shared protocols, conflict resolution, system-level intent, consistency across agents and sessions"; the page keeps the map's lists. Not wrong, but not "as the paper does". | Align with Table 1 if the paper is the authority. |
| F11 | low | §4 scopes "Continuous" (judgment), "Per-ecosystem" (coherence) | Paper §3 gives judgment as reflexive and coherence as plural, not as scopes. Two readings: map terminology kept on purpose, or a leftover. | Leave, or add nothing; flag for the author. |
| F12 | low | §4 source note, "From the Component Reference Map, March 2026" | The cards now carry paper definitions (e.g. Coherence "ensemble of decisions"), so the attribution is inaccurate; and a dated source label next to a November paper reads as an older edition. Two readings on the public-copy rule: a date is not a version label, or it signals one. | "Drawn from the paper and the Component Reference Map." |
| F13 | low | §6, Reference Map card "What each component looks like when implemented" | The linked map (and the Audit Protocol) contain no mention of the substrate or lexical engineering; the page counts eight components. | "... each of the seven components ..." or note the substrate is in the paper. |
| F14 | low | §6 links | All five link targets are well-formed; the three repo files exist locally, but the links point at `main` and the local PDF was updated 2026-12-02. Unverified (no git, no web): whether `main` carries the updated PDF yet. | Confirm after merge. |
| F15 | low | §5, "the exact skills needed to build organizational intent architecture" | Paper §7: skill "should transfer". Hedged by "If the property holds", but "exact" is stronger. | "the skills needed". |
| F16 | low | §5, "cannot be automated without circularity, because ... constitutive of human agency itself" | Not in the paper (§4: "In our framing the regress ends in human governance"); from the long document. A philosophical claim stated flatly. | Prefix "We argue that". |
| F17 | low | §5, "The paper proposes that the property extends to the substrate" | "The paper" is first introduced in §6; a reader meets an unexplained reference. | "Our paper (below) proposes ..." or link the DOI. |
| F18 | low | §4 Lexical card, "Instruments, in order of use" | Paper Table 2: "in suggested order of use". | Add "suggested". |
| F19 | low | §3 attribution figure, "five times no" and "Harness / or the limits of the model" then "Repair there" | Wording: "five times no" reads oddly; "limits of the model" cannot be repaired. | "all five no"; "Repair there, or work around the model, then evaluate again". |
| F20 | low | §6 heading "The two protocol documents" | The Reference Map is a reference, not a protocol. | "The two companion documents". |
| F21 | low | Diagram interactivity | Brief asks that click/focus on a layer still works. No such behaviour exists: layers are not focusable and `field.js` only runs the pulses (which work). Two readings: interactivity was removed earlier on purpose, or it is missing. | Author to confirm; nothing to fix if intended. |
| F22 | low | Footer colophon, "Built by an AI agent from my written briefs" | Brief rule: "no statement about AI assistance". Two readings: the build-log colophon is the site's deliberate exception, or the rule applies site-wide. | Author to confirm. |

No high findings: no banned words, prices, internal file names in body copy (footer `_qa/qa-report.md` is inside the colophon),
version labels, undated statistics or other authors credited as authors; Jones is cited as a source, which the lineage allows.
Checked and correct against the paper: the three membership tests, the substrate definition and boundary test, the five attribution
questions and their order, lowest-yes re-entry and multi-cause rule, the paraphrase-test step, misfiled failure, the nine instruments
and their order, prompt and intent signatures, "most teams in 2026 ... context or intent", the paper's title, date and DOI.

Verdict: fix first (F1 to F7; none is large).
