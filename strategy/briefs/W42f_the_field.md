# W42f — Direction F: The field, grown up

*Read `W42_stances_video_shared.md` first. Slug: `f-the-field`.*

## The idea

The Mode Fluency site is built on a reactive particle field and two voices of type: a serif for the human, a monospace
for the system. This direction takes that field to the full stage. **The same particles become every stance:** they
flow, gather into an emblem, and then behave the way the stance behaves, including the way it fails.

## Extra inputs (read-only)

- `docs/index.html`, `docs/assets/field.js` and the CSS in `docs/assets/`: the site's field, palette and type. Match
  the palette and the two-voice typography so the video and the site read as one thing. Do not edit anything in `docs/`.

## Look

- A dark ground in the site's palette, particles in its light and accent colours. One accent for the rule, one red for
  failure, used on a minority of particles.
- Particles as WebGL points (up to 20,000, point size 3 px or less, no post-processing passes, no bloom), **with a
  Canvas 2D fallback of up to 6,000** chosen automatically when a WebGL context is not available. The checker's
  headless Firefox may have no WebGL: the fallback must pass and must look intentional.
- Emblem targets are sampled from shapes and letterforms drawn once to an offscreen canvas. At rest the field flows on
  a slow noise field, seeded.
- Type: Sitka (Georgia fallback) for the `line`, Consolas for `head`, `prompt` and labels, as crisp DOM text over the
  canvas, on a quiet area of the field (the particles clear a space for the text; do not put a panel behind it).

## Behaviour per stance (suggestions; improve on them)

- **Oracle:** an eye, perfectly formed. Failure: the form stays perfect while a share of its particles change colour;
  it looks exactly as sure as before.
- **Genie:** a lamp; the wish forms as an exact box, to the letter, with what was meant left outside it.
- **Tutor:** a path of stepping stones that appears one stone at a time.
- **Mirror:** two halves about an axis, the reflection tidier than the original.
- **Adversary:** two fronts that press against each other.
- **Librarian:** shelves; one spine with nothing behind it.
- **Interpreter:** a lens over lines of text. Failure: the emblem holds while the lines under it dissolve, silently.
  Rule: threads from each conclusion back to a line.
- **Translator:** a bridge between two differently textured banks.
- **Scribe:** scatter drawn into ruled lines; a few particles in the lines that were never in the scatter.
- **Simulator:** a second face formed out of the same particles.
- **Muse:** a single comet across the field.
- **Miner:** strata. A few bright finds get pinned; pinned particles stay fixed on later beats while the rest reshuffle.
- **Executor:** neat lanes marching on by themselves, slightly off course, for a long time.
- **Therapist:** a slow ring around an empty centre.

## Staging the rest

- **Part 0:** an empty field, a caret, the sentence; the field splits three ways around the same words.
- **why-4 (roster):** fourteen small emblems in a constellation, two bright, twelve faint, each named.
- **Part 4:** the field divides into two regions that behave differently, drifting (consumption) and worked
  (construction); the Interpreter on the boundary; the Executor and the Miner at the far ends.
- **close:** the field at rest, the line, the address.

## Risk to manage

This is the look of most ambitious particle demos, so it is the hardest direction in which to be new. The way out is
meaning: every emblem must be legible within a second, and every failure must be a behaviour, not a colour change.
It is also the heaviest on integrated graphics: keep points small, avoid overdraw and additive blending over large
areas, and keep the settled state cheap.
