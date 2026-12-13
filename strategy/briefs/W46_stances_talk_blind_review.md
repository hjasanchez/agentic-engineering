# W46: blind review of the public Fourteen Stances presentation page

Tier: Opus, high effort. No helpers. Budget: about 45 minutes. Return at most 12 lines.

## Task

Find what is wrong with a new public page of modefluency.com before its owner sees it. You did not build it. Do not fix
anything.

## What the page is for

`docs/talk/stances/index.html` lets a visitor step through the presentation that Henrique Sanchez's video "Mode Fluency
and the 14 Different Stances of Using AI" was recorded from: 79 steps, moved by arrow keys, mouse or touch. It must work
for a stranger on an unknown device and is a professional first impression. The requirement is the brief
`strategy/briefs/W45_stances_talk_public_page.md`: read its sections "What the public page must do", "Site links",
"Acceptance criteria" and "Non-goals". Treat those as the standard.

## Inputs (repo root: C:\Users\henri\Desktop\CCode\modefluency\repo-agentic-engineering)

- `docs/talk/stances/` (the page and its files), and the changed lines of `docs/stances.html`, `docs/learn.html`,
  `README.md`, `docs/README.md` (`git diff meta-strategy -- <file>`; ignore the footer build-log lines, a tool rewrites them).
- `strategy/qa/talk_qa.py`: the builder's own check script. Judge whether its checks really test what the brief asks;
  a check that cannot fail is a finding.
- The draft it was made from, for comparison only: `strategy/drafts/stances-video/f-the-field/` and
  `strategy/drafts/stances-video/shared/beats.js`.
- Do NOT read `strategy/drafts/stances-video/public/STATUS.md` or the `talk-qa-report*.md` files until you have formed
  your own findings; then read them last and note where they disagree with what you saw.

## What to do

Open the page yourself with Playwright for Python (plain `python`; Chromium and Firefox are installed), from `file://`.
Use it as a visitor would, and look at full-size screenshots. At least:
- desktop 1280x720 and 1920x1080: start screen, ten or more beats spread over the five parts, contents panel, end
  panel, full-screen button, keyboard-only use (Tab order, visible focus, Escape);
- phone landscape 844x390 with touch, phone portrait 390x844, tablet 1024x768 and 768x1024;
- JavaScript off; reduced motion; fonts loaded from the network and fonts blocked;
- a browser with WebGL switched off or failing, and one where the WebGL context is lost mid-visit;
- rapid key presses, holding the arrow key, resizing and rotating mid-presentation, the back button after using
  beat addresses, a visit that starts on `#close`;
- each of the three tiers via `window.__talk.setTier`.
Read the shipped source for anything a curious visitor should not find: speaker notes, internal remarks, how the page
was made, names of internal files, leftover test hooks that do more than the brief allows. Check the voice rules on all
new copy: plain and direct, none of the words revolutionary, unlock, supercharge, game-changing, seamless, empower, no
prices, no claims that were not measured. Check the new copy on the two site pages and the README against the brief's
exact wording.

## Output

Write `strategy/site-review/review-2026-12-stances-talk.md`, at most 120 lines:
1. Verdict in two sentences.
2. Table of the brief's requirements and acceptance criteria you tested: pass / fail / not tested, with the evidence.
3. Findings table: id, severity (A: breaks a requirement or would embarrass the owner; B: a visitor would notice;
   C: polish), where (file and line, or beat id and viewport), what you saw, how to reproduce. Most severe first.
4. What you could not test.
Screenshots that support a finding go in the scratchpad directory
C:\Users\henri\AppData\Local\Temp\claude\s\391097768264\scratchpad\review\ and are named in the table.

## Rules

- Report what you observed, not what you expect. A finding needs a reproduction or a file and line.
- If you are unsure whether something is a defect, list it as C with the doubt stated. Do not leave it out, do not
  inflate it.
- Do not edit any file except your review file and scratch files. Do not commit.
- Do not compare the page with other designs or suggest redesigns.
