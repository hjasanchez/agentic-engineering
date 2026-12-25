# W47: blind review of the corrected summary document

Tier: Opus, high effort. No helpers. Budget: about 20 minutes. Return at most 15 lines.

## Task

Find what is wrong with the corrected edition of "AI @ Workplace: the six modules in one document" before it replaces the
published PDF. You did not make the changes. Do not fix or edit anything.

## Background

Henrique Sanchez (he/him) publishes the document under his own name. A source check on 24 December 2026 found statements with
no source, a wrong credit or wording stronger than the evidence. He approved 21 changes. The approved wording is settled:
do not propose other wording for taste. Report it only if it is false, contradicts another place in the document, or is
bad English.

## Inputs (given as full paths in the message that starts you)

- the approved table: row number, sentence before, sentence after, reason;
- the published PDF (before) and the new PDF (after);
- the new Word file.

## What to check

1. Every approved row is in the new PDF, word for word, in the right place, and nothing else changed (compare the full text).
2. No other sentence, table cell, figure caption, figure drawing or appendix line in the new PDF still says what a changed
   row corrected, or now contradicts it. Read the whole document for this.
3. Each new sentence reads correctly in its paragraph: grammar, reference words ("it", "that", "the first three"), numbers
   that point at list items, cross-references such as "B7" or "Figure 6".
4. Layout: render the pages to images and look at them. No heading alone at the foot of a page, no table row or figure cut
   badly that was not cut before, no figure parted from its caption, still 34 pages.
5. Formatting of the changed text matches its surroundings (bold, size, font, bullets).
6. None of these words: revolutionary, unlock, supercharge, game-changing, seamless, empower. No internal file names or
   talk of how the document was made.

## Non-goals

The content of statements the table does not touch. The slide decks. The website.

## If unsure

Report it as a question with the page number. Do not guess.

## Return

Per finding: page, what is wrong, evidence (quote under 20 words), severity (high, medium, low). Then one line per check
1 to 6: pass or fail. Say which checks you could not do.

## Second pass: six touch-ups (25 December 2026)

Tier: Sonnet. No helpers. Budget: about 10 minutes. Return at most 12 lines. Read only; do not fix anything.
The first review led to six small wording changes, which Henrique approved. Their wording is settled.

| | Place | Before | After |
|---|---|---|---|
| a | E2 table, p. 26 | Each layer adds cost and loses detail. | Each layer adds cost and can lose detail. |
| b | B2, p. 6 | Give the whole instruction in one message. | Give the whole instruction for a step in one message. |
| c | Figure 6 caption, p. 15 (and its alt text) | Two of the three lowers the risk | Having only two of the three lowers the risk |
| d | B7, p. 9 | Then revise it openly | Then revise the eval openly |
| e | D6, p. 21 | until it is clean again | until the results are clean again |
| f | D1, p. 18 | removes the person who approved in between, the lethal trifecta (C7) becomes absolute: never all three. | removes the person who could approve, the lethal trifecta (C7) has no exception left: never all three. |

Check, pass or fail with evidence: (1) the full text of the PDF before and after differs in these six places and nowhere else,
and the Word file also carries the change in the alt text; (2) each new sentence is good English in its paragraph and does not
contradict another place in the document (read the whole document); (3) layout of pages 6, 9, 15, 18, 21 and 26, rendered to
images: nothing cut, no stranded heading, still 34 pages.
