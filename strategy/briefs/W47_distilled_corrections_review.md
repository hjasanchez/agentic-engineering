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
