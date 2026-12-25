# Mode Fluency — handoff to the next Claude instance
*Written 2026-10-25 by the cloud session that did the work below. The next instance runs locally on Henrique's laptop in
`C:\Users\henri\Desktop\CCode\modefluency\`, inside a Claude project, with direct git push. Read this whole file first.*

## 1. Who and what
- **Owner:** Henrique Jr. Sanchez (he/him). GitHub `hjasanchez`. Full-time job in another field; this is a side project
  (5–10 h/week) that he hopes grows into the main job. Global, English-only. Solo. Philosophy: give the resources away,
  charge for their human time. The co-author on two older PDFs is his own pen name, not a second person.
- **The venture:** **Mode Fluency** ("Know which mode you're in"). A practice for working with AI deliberately, built on four
  of Henrique's artifacts: the **AI @ Workplace** video curriculum (101→601), the **AI-Human Engineering Stack** (5 layers +
  2 meta-functions), the **Specifying Work for AI** guide, and the **Fourteen Stances** (archetypes of human-AI interaction).
  The unifying model is four axes: Stance (what you expect), Structure (what you must supply), Autonomy (how much you
  watch), Ambition (how big the ask). The new artifact is the **stance × layer matrix** (MODE_FLUENCY_MATRIX.md).
- **Primary customer:** non-technical knowledge workers and SME teams; secondary: technical teams, leadership, individual learners.

## 2. Decisions already made (do not re-litigate unless Henrique asks)
| Decision | Outcome |
|---|---|
| Umbrella name | **Mode Fluency** (kept after a 120-name second round; "Agent Stance" was my recommendation, Henrique preferred Mode Fluency). Google's "AI Mode" search product shadows the term; mitigate with the essay and the matrix, not the two words. |
| Hero copy | "We taught everyone to press the buttons. Nobody taught them which problems the **machine** is for." Essay title: preview branch `preview/essay-mode-confusion` proposes "Mode Confusion" (R8); Henrique to decide. |
| Website design | **Direction C, "The Field"** (reactive particle field, two-voice typography: serif human / monospace system). Full nine-page build done. |
| Repo name | keep `agentic-engineering` for now (rides Karpathy's generic term); the site/branding is Mode Fluency. |
| Retitle | "AIES" → spell out "The AI-Human Engineering Stack" (AIES is an AAAI/ACM conference). "Archetypes" → "The Fourteen Stances" in headlines, archetypes kept in lineage. |
| Business model | Ladder: free videos → free diagnostic skill → (later) course → workshops from $1,200 → **Mode Fluency Assessment** from $3,500 (incl. EU AI Act Art. 4 "literacy measures" evidence pack) → Workflow Delegation Sprint → retainer. Skills are free (MIT). |
| Prices on the site | **None** (2026-10-29). The site says engagements are scoped in writing and points to hello@modefluency.com. Reference points stay internal (assessment from $3,500, workshop from $1,200). |
| Public copy | Never exposes build mechanics, agent housekeeping, internal file names, document versions or open decisions (2026-10-29). The footer "cat build.log" colophon is the one deliberate exception. |
| Hosting | Static site in `docs/`; recommended Cloudflare Pages connected to the repo (output dir `docs`), or GitHub Pages (main, /docs). Henrique buys the domain (modefluency.com and .dev were free on 2026-10-21; .ai/.io unverified). |
| Evidence rules | Every stat dated and sourced; METR's "19% slower" is history (METR's Feb 2026 update shows no slowdown); S&P 42% figure is March 2025. Banned words everywhere: revolutionary, unlock, supercharge, game-changing, seamless, empower. No testimonials, logos or invented numbers. |

## 3. Where everything is (after extracting the backup zip into the folder above)
```
modefluency/
  README-FIRST.txt
  repo-agentic-engineering/      <- THE SOURCE OF TRUTH. A git clone; branch meta-strategy, merged to main via PR #2 on 2026-10-25.
    README.md                    new newcomer README (three doors: learn / diagnose / go deeper)
    MODE_FLUENCY_MATRIX.md       the stance x layer artifact
    docs/                        the full website (Direction C, 9 pages, static, .nojekyll, README with deploy steps, _qa/ QA report + build log)
    LICENSES/                    MIT.txt and CC-BY-SA-4.0.txt; root LICENSE is the pointer
    skills/mode-fluency-diagnostic/   the free skill: SKILL.md (INTERVIEW/AUDIT/FIX/BUILD), references/, scripts/score_audit.py
                                 (+ scripts/tests/run_tests.py, 4/4 pass with python -I on Windows and python3 -I elsewhere), PROMPT_PACK.md, README.md, EVAL.md, examples/, evals/, LICENSE (MIT)
    strategy/                    STRATEGY_BRIEF.md, OFFER_BRAINSTORM.md, HANDOFF.md (this file; the older 2026-10-21 handoff is in git history), research/R1–R6 + Archetypes v3, qa/ (site_qa.py, the QA gate), site-review/,
                                 naming/ (N1–N4 + NAMING_ROUND2.md), design-directions/ (A, B, C single pages + DR_design_principles_2026.md),
                                 briefs/ (every agent spec, W1–W11), skill-review/ (blind reviews + EVAL_RERUN_2026-10-25.md)
    (original files: the 6 AI@Workplace PDFs, the two guide PDFs, the two protocol .md files, two diagrams)
  workspace/                     the cloud working folder: same content as strategy/ plus site/ (first prototype), site-c/ (= docs/),
                                 design-directions/, deliverables/ (the HTML pages that were published as Claude artifacts,
                                 make_artifact_variant.py), readme/, naming/, research/ (incl. third-party source texts: do NOT commit those)
```
GitHub: https://github.com/hjasanchez/agentic-engineering. `main` holds everything (merge commit 19db5e2, 2026-10-25); `meta-strategy`
is fast-forwarded to it and stays the working branch. **Live:** GitHub Pages from main /docs at https://hjasanchez.github.io/agentic-engineering/
(checked 2026-10-25: every page 200, 0 console errors). modefluency.com is live on it (DNS at Cloudflare) since 2026-10-28.

Published pages (private to Henrique's account; still valid for reading):
strategy brief https://claude.ai/artifact/P5ZSRJPmn2mFpJaF2gMFVS · naming round 2 https://claude.ai/artifact/FFh29UPzHQCKJAh93kW2bW ·
design compare https://claude.ai/artifact/J8Zapq3J1taJJ9hx7iqsxo · full site https://claude.ai/artifact/E6M4mYgTGMg4MAP3Bf9oaC ·
answers/README/offer https://claude.ai/artifact/8GfCvf7a8Kxq1VvVsGxT7W

## 4. What was done (chronological, condensed)
1. Research (5 parallel agents): competitive landscape, market + monetization (EU AI Act Art. 4 amended July 2026: "take measures to support" literacy, still binding on SMEs), naming collisions, analogy evidence (calculators in math ed, aviation automation, Papert/computational thinking, AI deskilling), footprint baseline (71 stars, 441 video views, YouTube channel is hydroponics; PonicLabs is a separate agritech brand).
2. Strategy brief + the matrix. First prototype site (editorial, 9 pages), blind-reviewed and fixed.
3. Naming round 2 (120 candidates, 32 cleared). Three animated design directions built in parallel and compared. Henrique chose C and kept the name.
4. Full nine-page site in Direction C; blind review (0 high, 4 medium, 14 low) and fix pass; 123/123 checks: 72 clean loads, lowest contrast 4.98:1, 26,880/26,880 diagnostic paths, readable without JS, 330 KB.
5. The diagnostic skill; blind review (4 high, 9 medium, 7 low) and fix pass with rulings: autonomy must be set from cited evidence; binding constraint = lowest weak cognitive layer; Evaluation/Harness ❌ at Autonomous+ = "blocking gap"; a setup outside scope is ◻️ not ❌; the script rejects fabricated citations (test file with 16 planted defects fails as it should).
6. New README, offer brainstorm, hosting + GitHub guidance. Branch published via GitHub Desktop.
7. **2026-10-25 (local session):** decisions recorded; license split; five cards restored; pen-name credit removed; `docs/_qa/blind-review.md`
   deleted; reusable QA gate `strategy/qa/site_qa.py` (97/97, build log rewritten from measurement); blind review of the edits and fix pass;
   skill re-run blind on 3 eval cases (9/9) and Windows fixes (UTF-8 output, `-X utf8`, audit JSON outside scope); R6 one-off offers research;
   PR #2 merged; GitHub Pages enabled and verified.
8. **2026-10-28:** modefluency.com on Cloudflare DNS, HTTPS enforced, Email Routing hello@ → Gmail, mailto on work.html (PRs #4, #5).
9. **2026-10-29 (overnight, Henrique's review of the live site):** PR #6 merged: prices off, work page reframed around engagements, hero
   "AI: Know which mode you're in", "dross" → "noise", method notes/version labels/build disclaimers removed, About trimmed (removed HTML
   archived in workspace/deliverables/), colophon framing, learn 501/601 scopes, Article 4 condensed, Stack diagram rebuilt to the published
   figure, regress paragraph aligned with the PDF (R7). Three preview branches for Henrique to judge (see §5). Research: R7 (stack page vs PDF),
   R8 (essay title options). Reviews: strategy/site-review/review-2026-10-29.md.
10. **2026-10-29 (day):** the three previews merged (PR #8); hero compass fixed for touch and the field's pixel cost capped (PR #10, reviewed);
    Oracle and Genie expectation sentences polished on his decision; research R9 (trademark), R10 (harness-kit job family), R11 (scalable
    products); Stack v2 draft with the lexical substrate written, blind-reviewed and fixed (local, awaiting Henrique).
11. **2026-11-01:** Stack v2 produced to PDF with the new master figure (SVG/PNG) and lexical engineering as the closing section, all
    verification markers resolved (local); first harness kit built, blind-reviewed twice and merged (PR #12); research R12 (navigation pass
    on scalable products), R13 (education track), R14 (grounded ranking of 17 candidates).
12. **2026-11-02:** classroom pack built from existing material and blind-reviewed twice (PR merged); Bastani et al. wording corrected in R13.
13. **2026-11-27/28:** preprint of the Stack drafted for Zenodo and SSRN (local, git-ignored): 10 pages, two figures, three tables, 68
    references, eight hypotheses. Prior-art search, source verification in four passes, one blind review and one Gemini (Neon) review
    done; fixes applied. 2026-11-30: Henrique read it and liked it; early hypothesis mentions now point to Section 9 and H1 explains
    Cohen's kappa. 79 references. Henrique ran the second-round prompt in the same Gemini chat: verdict "publish after minor
    changes" as a conceptual preprint (17 of 39 points resolved, 13 partly, 3 not, 6 declined); its remaining valid points are applied.
    11 pages; the abstract now says "This is a conceptual paper".
    Then: author set to "Henrique Sanchez", contact email added, sources re-checked against the documents themselves
    (research/R17_full_text_checks.md, with a nine-item wishlist), and a final review by a fresh Opus agent (REVIEW-final-2026-11-30.md,
    verdict "publish after minor changes"); its fixes are applied. Henrique then supplied full texts (strategy/drafts/paper/inbox/): Argyris, ADP 6-0, Searle,
    Jackson, Ackoff confirmed, Landis & Koch table read; three wording changes followed. He then supplied the last three
    (Goodhart's 1984 book with the 1975 paper, Cohen 1960, the Bloomberg article): all confirmed, no source is open. He also decided to
    rename the prompt layer's failure signature to "misdirected capability" in the paper; the site's stack page, the skill's maturity map
    and the Component Reference Map still say "incoherent capability". Published on Zenodo 2026-11-30 as a preprint, CC BY-SA 4.0:
    https://doi.org/10.5281/zenodo.24692534 (record checked: file checksum equals the local PDF, abstract and title identical to the paper).
    Henrique also submitted it to SSRN (awaiting their approval) and posted it on Academia.edu. Same day: the site's stack page, the skill's
    maturity map and the Component Reference Map took the paper's two signature names ("misdirected capability", and "collective drift" for
    "emergent misalignment"); the stack page and the README link the DOI; site QA gate 97/97, skill tests 4/4.
14. **2026-11-30 to 12-02:** the long Stack document (the v2 draft) aligned with the published paper (W37: 55 changes; blind review W38: 41
    findings; fix pass W37b: 40 applied), read and approved by Henrique, and put in the repo root in place of the March 2026 PDF, with its
    Markdown source and figures.
15. **2026-12-09:** AI 501 and AI 601 published. Henrique finished both (slides dated 2026-12-07 and 12-08; videos on his channel:
    501 https://youtu.be/t5IAq8ljyhQ, 1:34:59; 601 https://youtu.be/OTdUoiUhgwA, 1:19:24). The two PDFs are in the repo root (no "2026"
    in their file names, unlike 201–401). learn.html has both cards and a second loop band ("In 501: it starts without you…"); index,
    work, the README and the skill's closing line now say 101 to 601. The site diagnostic recommends 501 when the answers are
    "I use agents" and "Continuous"; every other path is unchanged. Blind review (brief W41): 0 high, 0 medium, 4 low, all applied; the essay keeps "101 to 401" in its buttons sentence, because 501 and 601 teach purpose. Findings in
    strategy/site-review/review-2026-12-09-501-601.md. Site QA gate 97/97, skill tests 4/4. Merged as PR #20 and live on modefluency.com (checked 2026-12-09).
16. **2026-12-09 (later):** Henrique's summary of the whole series, "AI @ Workplace: the six modules in one document" (34 pages),
    published as a PDF in the repo root (`AI @ Workplace - distilled.pdf`) and on the site at
    https://modefluency.com/ai-at-workplace-distilled.pdf (short address https://modefluency.com/distilled, a redirect page in `docs/distilled/`, for his LinkedIn post on AI 601); one line on the learn page and one
    under the README table point to it. The two PDFs are the same file: his Word source (`AI @ Workplace - distilled.docx`, local, not
    committed) converted with LibreOffice (`soffice --headless --convert-to pdf`); after any edit, convert again and replace both.
    The QA gate's file and byte inventory now leaves out PDFs under `docs/` (downloads, not page weight). The pen-name surname is gone
    from `strategy/site-review/prelaunch-review-2026-10-25.md`; the repo's text has no hit left (git history and the published PDFs keep it).
17. **2026-12-12/13:** Stances video, six candidate builds. Henrique wants a YouTube video on the fourteen stances after the series,
    presented from an animated HTML file he steps through with the arrow keys (Firefox, his laptop). He could not pick among six art
    directions, so all six were built in full for him to compare: A shadow theatre, B mode selector, C one sentence, D house of rooms,
    E reversed deck, F the field. All live in `strategy/drafts/stances-video/` (git-ignored): one folder per build, `shared/` with the
    single script (`beats.js`, 79 beats, about 30 minutes, supplier-contract scenario), the player (`deck.js`) and the checkers.
    Briefs W42 (contract + six direction briefs), W43 (blind review), W44 (fix pass, with seven rulings that hold for any later work on
    these builds). Each build: built by one agent, blind-reviewed by a fresh one, fixed, then checked at 1920x1080 and at the laptop's
    real window (1536x864 at 125% scaling), held for 60 s, and timed in a visible Firefox window. State and open points: section 5, item 11.
18. **2026-12-24:** the summary document corrected. A source check of the series found statements with no source, a wrong credit or wording
    stronger than the evidence; Henrique approved 21 changes from a table (among them: the 120,000-token and 10-to-20-turn rules, what
    lights-off teams share, the human-approval exception now credited to Meta, Strathern named for "When a measure becomes a target").
    Applied to his Word source, converted with LibreOffice, both PDFs replaced (identical, still 34 pages). Blind review (brief W47):
    all 21 in, nothing else changed; its six leftover wording points were fixed on 2026-12-25 on his yes. The slides and videos were not touched: see section 5, item 9.

## 5. What is left (suggested order)
0. **Preprint published (2026-11-30):** https://doi.org/10.5281/zenodo.24692534 (Zenodo, preprint, CC BY-SA 4.0; the concept DOI for all
   versions ends in 533). Also on SSRN since 2026-12-10: https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7772281 (DOI 10.2139/ssrn.7772281; licence option "no reuse without permission" because SSRN has no
   CC BY-SA; the PDF carries the licence) and posted on Academia.edu. Not on PhilPapers (off-topic); arXiv would need an endorser.
   `strategy/drafts/paper/` (git-ignored) holds the published PDF, its source `paper.md`, `build_paper.py`, `check_citations.py`, the briefs,
   the research files (R15 prior art, R16a-e sources and venues, R17 full-text checks) and four reviews. Zenodo locks published files: any
   change to the PDF is a new version with a new DOI. Decisions on file for the paper: it stands alone (no reference to the v2 document, no
   Mode Fluency, the diagnostic is "layer attribution"), no AI-assistance line, author "Henrique Sanchez". Prior art that limits the claims:
   Vishnyakova (arXiv 2603.09619, 10 Mar 2026), Gartin & Hagerty (2026). Open: (a) no data; a small two-rater coding of public agent
   failure traces (H1, H2) would answer the reviewers' main criticism; Henrique declined a pilot on 2026-11-27 and may revisit.
   (b) Done 2026-12-10: the SSRN link sits beside the DOI on the stack page and in the README. (c) Henrique's LinkedIn post about the paper
   (drafts given 2026-11-30; posting is his). (d) Done: the site's stack page is updated to the paper (branch `preview/stack-page-paper`, 2026-12-02; briefs W39, W40,
   W39b): substrate band in the diagram, three kinds of component, layer attribution figure, an eighth component card, 2,458 words in
   main (was 1,847). Blind review 22 findings (0 high), 16 applied; site QA gate 97/97. Henrique looked at the preview and approved; merged as PR #19 and live
   on modefluency.com (checked 2026-12-02). Follow-up decided by Henrique on 2026-12-10 and done: the home page names the substrate; the Reference Map (now 1.1) has a substrate row and "Confident wrongness at scale"; the skill's maturity map uses "at scale" (questions and scoring untouched); `agentic_loop.jpg` and `agenticengineering.jpg` deleted from the repo root (they carried the old byline inside the image; still in history). Left as is by his decision: the matrix page keeps "7 components" (the matrix wires stances to the seven, not to the substrate); the Audit Protocol has no substrate step yet (skipped for now); the skill does not grade the substrate. The Specifying Work guide PDF keeps both names on its title page (PDFs stay as published).
1. **Stack document, November 2026 edition: published in the repo (2026-12-02).** Henrique read the aligned draft and approved the
   upload. Root `The AI-Human Engineering Stack.pdf` is now this edition (36 pages; the March 2026 PDF is in git history, last at commit
   aa4e2ea), `The-AI-Human-Engineering-Stack.md` is its source and `figures/` holds the three figures (PNG, with the two SVG sources). The
   README links the PDF, the web-page form and the new figures. The build stays local: `strategy/drafts/build_pdf.py` (git-ignored folder);
   after any edit there, copy the .md, the .pdf and changed figures to the root again. How it was aligned: briefs W37, W38, W37b; the
   review and change log are in `strategy/drafts/`. Still open for Henrique: the context-rot "half of the context limit" point has no
   source (worded as a rule of thumb; the Figure 2 image still prints ~100K); the STE word count was dropped as unchecked; author name
   "Henrique Jr. Sanchez" on the document against "Henrique Sanchez" on the paper. `agentic_loop.jpg` and `agenticengineering.jpg` are still
   at the root, no longer linked from the README. The site's stack page: see item 0 d.
2. **First harness kit shipped (PR #12), not announced:** `kits/ops-three-quotes/`. Two known check gaps are stated in its README (prose figures only
   loosely checked; a request line mapped to the wrong quote line passes if figures copy cleanly). Next: one design partner (an SME ops manager)
   runs it on two redacted past quote sets; then announce it with the skill. Finance is the second kit.
3. **Scalable products, decisions for Henrique (R11, R12, R14):** first build is the Article 4 do-it-yourself records kit with a per-person record
   sheet; then the free spec lint with the named spec folded in; the scored "literacy record" only after demand shows and a lawyer has read the
   wording. Decisions to make: may the site link to a priced storefront; keep the certification refusal but allow a "record" that claims neither
   competence nor compliance; whether seat-based records fall under "no team edition for now".
4. **Education track: classroom pack shipped (2026-11-02), not announced:** `kits/classroom/` repackages the existing material for teachers of
   students 16+: teacher guide (11 pp), one-lesson slides (16) with notes, student self-check, "Who checks?" assignment sheet, mode log,
   activity handout, five stance cards; one-command PDF build; blind-reviewed twice as a teacher. Not piloted (the README says so). Next:
   one teacher runs the lesson and sends feedback to hello@; Henrique decides whether and where the site mentions the pack (R13 has the
   longer list: teacher edition of the Diagnostic, a pilot). Nothing here costs Henrique's hours until a pilot.
5. **Real-device checks:** the touch fix for the hero compass still needs one look on Henrique's Android phone; Safari, Firefox, a screen reader.
6. **Launch:** Henrique picks one of the three short LinkedIn posts (2026-10-29 report) and posts when ready; the companion piece and the
   five-post series are still to draft. YouTube playlist + learn-page link.
7. **Trademark:** R9 sanity check done; a lawyer's search only if he wants to register.
8. **Workflow teardown** as the first one-off service: one-page offer and intake form, prices by email only.
9. **Next content:** the core series is complete (101–601, see §4 item 15). Open around it: the "Mode Fluency" playlist and channel
   section on YouTube (Henrique's; then the learn page links the playlist); 601 has no route from the site diagnostic (no question
   asks about several agents); work.html's workshop line now says "101 to 601 material", which widens the offer by two modules
   (Henrique to confirm or revert); the skill's references still stop at AI 401. The 90-day plan is in STRATEGY_BRIEF.md §3.5.
   Slides that still carry statements corrected in the summary document on 2026-12-24 (PDF page): 101: 18; 201: 5, 9; 301: 14, 27, 28, 33,
   36, 37; 401: 13, 14, 16, 17, 31, 38; 501: 11, 32, 33, 35; 601: 7, 18, 31, 39, 42, 50. Henrique decided on 2026-12-25 to leave the decks as they are.
10. **Conference talk on the Stack (2026-12-05):** AI Engineer Europe 2027 (London, 17–19 Feb) call for speakers closes 31 Dec 2026,
    23:59 PT (1 Jan 08:59 in Sweden), three submissions per user, about 10% accepted in 2026 by the organisers' own figure. A proposal is
    drafted in `strategy/drafts/aie-europe-2027/cfp-draft.md` (git-ignored): "Stop Rewriting the Prompt: Layer Attribution for Agent
    Failures", 18-minute breakout, with Mode Fluency as the company. Not submitted, no account created: the account, email, phone,
    headshot and the submit are Henrique's. The weak point is the same as the paper's (no data of our own; see item 0 a).
11. **Stances video: recorded and published by Henrique from build F** (https://www.youtube.com/watch?v=-8YbK8ec7P0, "Mode Fluency and
    the 14 Different Stances of Using AI"). **Public page live (2026-12-13):** PR #25 (branch `preview/stances-talk`, merged to main on Henrique's go-ahead) adds
    `docs/talk/stances/` (the same 79 beats, to step through by keys, mouse or touch; address modefluency.com/talk/stances/), a band
    under the lede on stances.html, a card after 601 on learn.html and a line under the README's series table. The home page links the video too (2026-12-22, Henrique's go-ahead): "Watch the video" beside "See all fourteen stances" in the Stance row of the four axes. Decided by Henrique:
    speaker notes removed; the site's fonts (Newsreader, JetBrains Mono from Google Fonts; the draft's Sitka and Consolas are
    Microsoft's and may not be served); landscape plays, portrait shows a turn-your-phone notice with the video link; plain fallbacks
    (no script, reduced motion, and three tiers for slower devices: full, 10,000 grains, still pictures). Briefs W45 (build), W46
    (blind review: 1 A, 4 B, 10 C; 12 fixed, see `strategy/site-review/review-2026-12-stances-talk.md`). Checks: `python
    strategy/qa/talk_qa.py` (Chromium and Firefox; rotation, touch, fonts blocked and forced, tiers, no notes shipped) PASS, site QA
    gate 97/97, skill tests 4/4. Live check after the merge: all 12 files at modefluency.com/talk/stances/ match main byte for byte; the page starts and steps in Chromium and Firefox with 0 console errors and 0 failed requests, both fonts loaded; the links on the live stances and learn pages are there; the video thumbnail answers 200. Not checked: real phones,
    Safari/iOS, screen readers, frame times on real phone hardware. Open for him: the contents panel shows the part title "Cold open"
    (rename in `docs/talk/stances/beats.js` PARTS if he wants); a link to the page in the YouTube description is his to add; the
    "Mode Fluency" playlist (item 9). The six drafts stay in `strategy/drafts/stances-video/` (git-ignored; README.md there compares
    them); F there is the recording master and is not to be edited.
## 6. How we worked (keep these conventions)
- **Orchestrator thin, agents do bulk work.** Every delegated task got a written brief in `strategy/briefs/` (Minimal Viable Spec or PRD: inputs by path, exact output path, binary acceptance criteria, non-goals, uncertainty policy, budget, tier, "no helpers"). Agents write to disk and return ≤15 lines. Important artefacts get a **blind review** by a fresh agent that did not build them, then a fix pass by the builder, then the orchestrator verifies deterministically (greps, tests, contrast scans) before committing.
- **Save early.** One run of three builders was lost to a cloud worker restart before any file was saved. Builders now write a working file within 15 minutes and keep a STATUS.md.
- **Site QA gate:** `python strategy/qa/site_qa.py docs --write-buildlog --out docs/_qa/qa-report.md` (about 3 minutes). It implements the recipe: Playwright, headless Chromium, file://, 390 and 1280 px, light/dark, reduced-motion on/off, JS off; console errors, failed requests, scrollWidth ≤ viewport; programmatic contrast scan of all text nodes ≥ 4.5:1; grep banned words; exhaustive diagnostic path check; footer build-log numbers must be real.
- **Voice:** Henrique's: plain, direct, dry humor allowed, no hype. Credit lineage generously (Anthropic 4D, Mollick, Nate B. Jones, Karpathy, Felix Rieseberg, CHI 2026 archetypes paper).
- **Pronouns:** he/him for Henrique (set by him on 2026-10-25; the local CLAUDE.md is the authority).

## 7. Known rough edges
- The three third-party article texts (Nadella, Rieseberg, Sivulka) live only in `workspace/research/src_*`; cite by URL, never commit.
- `workspace/` and `repo-agentic-engineering/strategy/` overlap; the repo copy is canonical.
- `place-files.sh` in the skill's evals showed as "changed" on Windows (executable bit); `core.fileMode false` is set in this clone, so it no longer does.
- `docs/_qa/` ships the QA report and build log with the site (the footer links to them); keep them current with `--write-buildlog`.
- Frame rates for the particle field were measured only in headless Chromium.
