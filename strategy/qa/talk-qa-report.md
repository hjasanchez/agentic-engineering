# talk_qa: docs/talk/stances/

**PASS**, 2026-12-13

```
ok    files: only .html/.css/.js, under 260,000 bytes  12 files, 168,127 bytes
ok    files: node --check on every script  10 scripts
ok    notes: no speaker-note field in the shipped files  word 'notes' elsewhere: beats.js x2
ok    notes: three speaker-note sentences absent from docs/
ok    internal: 0 internal words under docs/talk/
ok    internal: 0 banned words under docs/ (outside _qa/)
ok    links: relative targets exist, YouTube URL exact, README line present  28 links checked
ok    script: head/line/sub/prompt/items/fail of every beat identical to the draft  79 beats; fields present: fail, group, head, id, items, kind, line, pairs, part, prompt, stance, sub
ok    chromium walk-1920x1080: ArrowRight reaches all 79 beats in order
ok    chromium walk-1920x1080: no text outside the stage
ok    chromium walk-1920x1080: no overlapping text blocks
ok    chromium walk-1920x1080: contrast >= 4.5:1  lowest 6.12:1
ok    chromium walk-1920x1080: no stage text under 28 px  smallest 28 px
ok    chromium walk-1920x1080: end panel after the last beat, exact copy
ok    chromium errors: walk-1920x1080  console/page 0, failed 0, outside docs 0
ok    chromium walk-1280x720: ArrowRight reaches all 79 beats in order
ok    chromium walk-1280x720: no text outside the stage
ok    chromium walk-1280x720: no overlapping text blocks
ok    chromium walk-1280x720: contrast >= 4.5:1  lowest 6.12:1
ok    chromium walk-1280x720: visible controls cover no text
ok    chromium walk-1280x720: end panel after the last beat, exact copy
ok    chromium errors: walk-1280x720  console/page 0, failed 0, outside docs 0
ok    chromium walk-844x390: ArrowRight reaches all 79 beats in order
ok    chromium walk-844x390: no text outside the stage
ok    chromium walk-844x390: no overlapping text blocks
ok    chromium walk-844x390: contrast >= 4.5:1  lowest 6.12:1
ok    chromium walk-844x390: visible controls cover no text
ok    chromium walk-844x390: end panel after the last beat, exact copy
ok    chromium errors: walk-844x390  console/page 0, failed 0, outside docs 0
ok    chromium fallback-1280x720 (Georgia, Courier New): ArrowRight reaches all 79 beats in order
ok    chromium fallback-1280x720 (Georgia, Courier New): no text outside the stage
ok    chromium fallback-1280x720 (Georgia, Courier New): no overlapping text blocks
ok    chromium fallback-1280x720 (Georgia, Courier New): contrast >= 4.5:1  lowest 6.12:1
ok    chromium fallback-1280x720 (Georgia, Courier New): visible controls cover no text
ok    chromium errors: fallback-1280x720 (Georgia, Courier New)  console/page 0, failed 0, outside docs 0
ok    chromium copy: start screen exact
ok    chromium copy: pressing N opens nothing  {'list': False, 'end': False, 'i': 0}
ok    chromium copy: G opens the contents (79 beats in 6 parts), Escape closes  {'open': True, 'parts': 6, 'jumps': 79}
ok    chromium copy: #tutor-1 opens on that beat without the start screen  {'id': 'tutor-1', 'start': False, 'beat': 'tutor-1'}
ok    chromium errors: copy  console/page 0, failed 0, outside docs 0
ok    chromium touch: tap right advances, tap left goes back, swipe left/right  sequence [[0, 'play'], 1, 0, 1, 0]
ok    chromium touch: every control at least 44x44 CSS px  93 controls
ok    chromium errors: touch  console/page 0, failed 0, outside docs 0
ok    chromium phone: 390x844 turned to 844x390, Start, controls on screen, 44x44, readout whole   ['play', 0]
ok    chromium phone: turned back to 390x844 shows the portrait notice  {'notice': True, 'stage': False, 'sw': 390}
ok    chromium errors: phone rotation  console/page 0, failed 0, outside docs 0
ok    chromium phone: 1280x720 resized to 844x390 mid-presentation, controls whole
ok    chromium errors: resize  console/page 0, failed 0, outside docs 0
ok    chromium phone: a tap on faded controls advances one beat and opens nothing  0 -> {'i': 1, 'list': False, 'full': False, 'idle': False}
ok    chromium errors: faded tap  console/page 0, failed 0, outside docs 0
ok    chromium phone: 568x320 start card fits without scrolling, targets 44x44  {'top': 32, 'bottom': 288, 'lic': 275, 'sh': 320, 'ch': 320, 'h': 320}
ok    chromium phone: 568x320 controls on screen and 44x44
ok    chromium errors: 568x320  console/page 0, failed 0, outside docs 0
ok    chromium startup: font files held 3 s, Start clicked at 1 s starts, ArrowRight steps  ['play', 0], then 1; 3 font requests held
ok    chromium address: no hash on the start screen or beat 1, later beats survive reload, unknown hash ignored  ['', '', '#open-2', ['#open-2', 'open-2', 'play'], '', ['#nope', 'start']]
ok    chromium errors: address  console/page 0, failed 0, outside docs 0
ok    chromium portrait 390x844: notice and links shown, stage hidden, no horizontal scroll  scrollWidth 390 <= 390
ok    chromium errors: portrait  console/page 0, failed 0, outside docs 0
ok    chromium nojs 390: title, sentence and links visible, no horizontal scroll  scrollWidth 390 <= 390
ok    chromium errors: nojs 390  console/page 0, failed 0, outside docs 0
ok    chromium nojs 1280: title, sentence and links visible, no horizontal scroll  scrollWidth 1280 <= 1280
ok    chromium errors: nojs 1280  console/page 0, failed 0, outside docs 0
ok    chromium reduced motion: 150 ms vs 3 s differ < 1 % on five beats  oracle-1 0.000%, tutor-1 0.000%, interpreter-2 0.000%, miner-3 0.000%, pattern-1 0.000%
ok    chromium errors: reduced motion  console/page 0, failed 0, outside docs 0
ok    chromium tiers: full renders all 79 beats with 0 errors  79 beats (14 painted and captured), tier full, 20000 grains; log [{"tier":"full","why":"default","at":0},{"tier":"full","why":"set","at":227}]
ok    chromium errors: tier full  console/page 0, failed 0, outside docs 0
ok    chromium tiers: lite renders all 79 beats with 0 errors  79 beats (14 painted and captured), tier lite, 10000 grains; log [{"tier":"full","why":"default","at":0},{"tier":"lite","why":"set","at":271}]
ok    chromium errors: tier lite  console/page 0, failed 0, outside docs 0
ok    chromium tiers: setTier never raises a tier  [False, False, 'still']
ok    chromium tiers: still renders all 79 beats with 0 errors  79 beats (14 painted and captured), tier still, 10000 grains; two screenshots 2 s apart identical
ok    chromium errors: tier still  console/page 0, failed 0, outside docs 0
ok    firefox walk-1920x1080: ArrowRight reaches all 79 beats in order
ok    firefox walk-1920x1080: no text outside the stage
ok    firefox walk-1920x1080: no overlapping text blocks
ok    firefox walk-1920x1080: contrast >= 4.5:1  lowest 6.12:1
ok    firefox walk-1920x1080: no stage text under 28 px  smallest 28 px
ok    firefox walk-1920x1080: end panel after the last beat, exact copy
ok    firefox errors: walk-1920x1080  console/page 0, failed 0, outside docs 0
ok    firefox walk-1280x720: ArrowRight reaches all 79 beats in order
ok    firefox walk-1280x720: no text outside the stage
ok    firefox walk-1280x720: no overlapping text blocks
ok    firefox walk-1280x720: contrast >= 4.5:1  lowest 6.12:1
ok    firefox walk-1280x720: visible controls cover no text
ok    firefox walk-1280x720: end panel after the last beat, exact copy
ok    firefox errors: walk-1280x720  console/page 0, failed 0, outside docs 0
ok    firefox walk-844x390: ArrowRight reaches all 79 beats in order
ok    firefox walk-844x390: no text outside the stage
ok    firefox walk-844x390: no overlapping text blocks
ok    firefox walk-844x390: contrast >= 4.5:1  lowest 6.12:1
ok    firefox walk-844x390: visible controls cover no text
ok    firefox walk-844x390: end panel after the last beat, exact copy
ok    firefox errors: walk-844x390  console/page 0, failed 0, outside docs 0
ok    firefox fallback-1280x720 (Georgia, Courier New): ArrowRight reaches all 79 beats in order
ok    firefox fallback-1280x720 (Georgia, Courier New): no text outside the stage
ok    firefox fallback-1280x720 (Georgia, Courier New): no overlapping text blocks
ok    firefox fallback-1280x720 (Georgia, Courier New): contrast >= 4.5:1  lowest 6.12:1
ok    firefox fallback-1280x720 (Georgia, Courier New): visible controls cover no text
ok    firefox errors: fallback-1280x720 (Georgia, Courier New)  console/page 0, failed 0, outside docs 0
ok    firefox copy: start screen exact
ok    firefox copy: pressing N opens nothing  {'list': False, 'end': False, 'i': 0}
ok    firefox copy: G opens the contents (79 beats in 6 parts), Escape closes  {'open': True, 'parts': 6, 'jumps': 79}
ok    firefox copy: #tutor-1 opens on that beat without the start screen  {'id': 'tutor-1', 'start': False, 'beat': 'tutor-1'}
ok    firefox errors: copy  console/page 0, failed 0, outside docs 0
ok    firefox touch: tap right advances, tap left goes back, swipe left/right  sequence [[0, 'play'], 1, 0, 1, 0]
ok    firefox touch: every control at least 44x44 CSS px  93 controls
ok    firefox errors: touch  console/page 0, failed 0, outside docs 0
ok    firefox phone: 390x844 turned to 844x390, Start, controls on screen, 44x44, readout whole   ['play', 0]
ok    firefox phone: turned back to 390x844 shows the portrait notice  {'notice': True, 'stage': False, 'sw': 390}
ok    firefox errors: phone rotation  console/page 0, failed 0, outside docs 0
ok    firefox phone: 1280x720 resized to 844x390 mid-presentation, controls whole
ok    firefox errors: resize  console/page 0, failed 0, outside docs 0
ok    firefox phone: a tap on faded controls advances one beat and opens nothing  0 -> {'i': 1, 'list': False, 'full': False, 'idle': False}
ok    firefox errors: faded tap  console/page 0, failed 0, outside docs 0
ok    firefox phone: 568x320 start card fits without scrolling, targets 44x44  {'top': 32, 'bottom': 288, 'lic': 275, 'sh': 320, 'ch': 320, 'h': 320}
ok    firefox phone: 568x320 controls on screen and 44x44
ok    firefox errors: 568x320  console/page 0, failed 0, outside docs 0
ok    firefox startup: font files held 3 s, Start clicked at 1 s starts, ArrowRight steps  ['play', 0], then 1; 3 font requests held
ok    firefox address: no hash on the start screen or beat 1, later beats survive reload, unknown hash ignored  ['', '', '#open-2', ['#open-2', 'open-2', 'play'], '', ['#nope', 'start']]
ok    firefox errors: address  console/page 0, failed 0, outside docs 0
ok    firefox portrait 390x844: notice and links shown, stage hidden, no horizontal scroll  scrollWidth 390 <= 390
ok    firefox errors: portrait  console/page 0, failed 0, outside docs 0
ok    firefox nojs 390: title, sentence and links visible, no horizontal scroll  scrollWidth 390 <= 390
ok    firefox errors: nojs 390  console/page 0, failed 0, outside docs 0
ok    firefox nojs 1280: title, sentence and links visible, no horizontal scroll  scrollWidth 1280 <= 1280
ok    firefox errors: nojs 1280  console/page 0, failed 0, outside docs 0
ok    firefox reduced motion: 150 ms vs 3 s differ < 1 % on five beats  oracle-1 0.000%, tutor-1 0.000%, interpreter-2 0.000%, miner-3 0.000%, pattern-1 0.000%
ok    firefox errors: reduced motion  console/page 0, failed 0, outside docs 0
ok    firefox tiers: full renders all 79 beats with 0 errors  79 beats (14 painted and captured), tier full, 20000 grains; log [{"tier":"full","why":"default","at":0},{"tier":"full","why":"set","at":362}]
ok    firefox errors: tier full  console/page 0, failed 0, outside docs 0
ok    firefox tiers: lite renders all 79 beats with 0 errors  79 beats (14 painted and captured), tier lite, 10000 grains; log [{"tier":"full","why":"default","at":0},{"tier":"lite","why":"set","at":357}]
ok    firefox errors: tier lite  console/page 0, failed 0, outside docs 0
ok    firefox tiers: setTier never raises a tier  [False, False, 'still']
ok    firefox tiers: still renders all 79 beats with 0 errors  79 beats (14 painted and captured), tier still, 10000 grains; two screenshots 2 s apart identical
ok    firefox errors: tier still  console/page 0, failed 0, outside docs 0
PASS  (0 failing checks, 289 s)
```
