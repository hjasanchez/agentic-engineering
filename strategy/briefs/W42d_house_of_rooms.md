# W42d — Direction D: The house of rooms

*Read `W42_stances_video_shared.md` first. Slug: `d-house-of-rooms`.*

## The idea

One large cutaway house at night, and **a camera that travels and never cuts.** Each stance is a room. Two rooms at the
front are lit; twelve are dark until we enter them. The source text already speaks this way: "a fluent user holds both,
in different rooms", "load-bearing layer", "the hinge", "the two edges".

## Look

- A front-elevation cutaway (a dolls' house section, not isometric), drawn flat with thin outlines and three or four
  parallax layers per room (back wall, furniture, figures, front wall edge) so camera moves have depth.
- Night outside: deep blue. Lit rooms: warm yellow light with a soft pool on the floor (pre-rendered). Dark rooms:
  slate, furniture in silhouette, a name plate by the door.
- The Person is one small figure, the same in every room, with one red garment so the eye finds them. The Contract is
  a sheet with a seal that the Person carries from room to room.
- Type: the `line` as a large caption in a consistent band or column beside the room the camera is framing (frame the
  room at about 60% of the stage and give the text the rest). Sitka for the caption, Consolas for the `prompt`.
- Idle: curtains, a swinging lamp, chimney smoke, the Person shifting weight.

## The plan of the house (this is the structure of the framework; get it right)

- **Rows are the layers** a stance leans on (`STANCES[...].layer`). Each room stands on the floor of its layer. Take
  the order of the floors from `The-AI-Human-Engineering-Stack.md` in the repo root. Evaluation and Harness are
  meta-functions in that document, not floors like the others: draw Evaluation as a wing or mezzanine and Harness as
  scaffolding and a lift on the outside. The Executor's room touches both the Harness and its Judgment floor.
- **Columns are the axis:** the west wing is consumption (`side: "passive"`), the east wing is construction
  (`"active"`), the middle holds the stances the source does not place (`"unplaced"`). The Interpreter (`"hinge"`) is
  in the middle with a door that swings both ways. The Executor (`"edge"`) is the room furthest west. The Miner is
  furthest east, and its room goes down into the ground.
- **The Muse** leans on no layer: put it on the roof, tethered, with nothing under it.
- Do not label the floors until `use-4`, where the camera pulls back and the floor edges show their names. Do not
  label the wings until part 4.

## Staging by beat kind

- **expectation:** the camera travels to the room (through stairs and doors, not through a cut), the light comes on,
  the Person enters with the Contract, the prompt is typed in the caption.
- **hidden:** the room seen from the corridor, door ajar, easy to walk past.
- **failure / failrule:** something in the room goes wrong in that stance's way (the Oracle's hall answers in a fine
  voice to an empty lectern; the Genie's room delivers exactly the parcel that was asked for; the Interpreter's reading
  lamp shines on the wrong page and nothing looks amiss; the Executor's machinery runs behind a closed door while the
  Person sleeps in the west-most chair).
- **rule:** the Person does one thing in the room, and it is fixed.
- **Part 0:** the house from outside, dark; one window lights; the sentence; three windows.
- **why-4 (roster):** the whole façade, two windows bright, twelve dim, fourteen name plates.
- **Part 4:** pull back; the wings get their names; the hinge door swings; the camera visits the two far edges.
- **close:** the whole house lit.

## Risk to manage

Small figures in rooms can look inert. Give every room one mechanism that moves and matters. Keep a small furniture
kit in one consistent style, and look at the whole façade early: it is the picture people will remember.
