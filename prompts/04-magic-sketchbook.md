# The Magic Sketchbook: Full Prompt Guide
by @yq_arch

Here are the exact prompts and settings behind the reel.

**What you are making:** a pencil drawing that pops up into a paper room, becomes a real miniature, pulls you inside, then folds back into the drawing. About 10.5 seconds, vertical.

**Tools**
- ChatGPT: makes the 4 images
- Google Flow: makes the 4 clips
- Any video editor (I used ffmpeg)

**Flow cost when I made it:** 9 credits per clip, 36 in total. Check the current price in your account.

---

## Step 1: Make the images

Where: ChatGPT, one conversation. Send the prompts one at a time.

### Image prompt 1: The sketchbook

Save as `1-sketch`.

```
Create an image. Photorealistic vertical 9:16 photograph, ultra-wide 0.6x lens, low three-quarter view. A large open architect's sketchbook lies on a dark walnut desk at night under a warm brass desk lamp, the book fills the lower middle of the frame with empty dark space above it. Across its blank cream pages is a detailed pencil perspective drawing of a luxury living room: arched tall window at the back, curved sofa on the right, round coffee table in the center, fireplace wall with shelves on the left, sculptural pendant above, olive tree by the window. Pencils, brass compass, rolled plans and wood shavings around it, floating dust in the light. Rich detail, cinematic depth. No readable text, no people.
```

### Image prompt 2: Paper pop-up

Same chat. Save as `2-paper`.

```
Edit this image. Keep the exact same camera, framing, desk, open book, lamp and all objects in the same positions, same 9:16 format. The drawing has risen out of the pages as an intricate white paper pop-up model of the same living room standing tall on the book and filling the dark space above it: same layout with arched window at the back, curved sofa on the right, round table in the center, fireplace wall with arched shelves on the left, sculptural pendant hanging from paper ceiling beams, and olive tree by the window, all cut and folded from cream paper with fine pencil lines, glowing softly from inside. The pages under it are now blank. No readable text, no people.
```

### Image prompt 3: Real miniature

Same chat. Save as `3-mini`.

```
Edit this last image. Keep the exact same camera, framing, desk, open book, lamp, objects, room layout and furniture shapes, same 9:16 format. The paper model has become a real, fully furnished miniature living room standing on the open book: emerald green velvet curved sofa with mustard cushions, round travertine table, walnut and marble fireplace wall with arched lit shelves and a real tiny burning fire, brass pendant glowing, real living olive tree with green leaves, linen curtains, oak herringbone floor with a rug, golden sunset light pouring through the arched window and spilling onto the blank pages. Tilt-shift miniature realism, extremely detailed. No readable text, no people.
```

### Image prompt 4: Inside the room

Same chat. Save as `4-real`.

```
Using this miniature living room as the exact design, create a full-size photorealistic interior photo taken from inside it, vertical 9:16, ultra-wide 0.6x lens, eye level, facing the arched window straight on so the whole room is visible. Same positions and materials: emerald velvet curved sofa with mustard cushions on the right, round travertine table in the center, walnut and marble fireplace wall with arched lit shelves on the left, same brass pendant, olive tree by the window on the right, linen curtains, oak herringbone floor, rug, golden sunset light. Extremely detailed, magazine quality. No book or desk visible, no text, no people.
```

## Step 2: Animate in Google Flow

Use the saved images as start and end frames.

| Setting | Value |
|---|---|
| Mode | Video > Frames |
| Aspect ratio | 9:16 |
| Model | Omni 1.2 Flash |
| Quality | 720p |
| Duration | 3 seconds |
| Outputs | x1 |

I downloaded the finished clips at 1080p.

### Clip 1: `1-sketch` to `2-paper`

Start frame: `1-sketch`. End frame: `2-paper`.

```
Locked-off static camera, no camera movement. Immediately the pencil lines lift off the open sketchbook pages and the drawing folds upward into an intricate paper pop-up room: the arched window wall swings up first, then the fireplace wall and shelves unfold with crisp creases, the ceiling beams hinge over, the sofa, round table and olive tree pop up one by one, and the pendant drops and lights up from inside. The pages below become blank. Lamp, desk and tools stay still, dust floats in the light. Magical, smooth, satisfying, realistic paper physics. Sound: crisp paper folding, page rustles and soft paper snaps. No music, no voices, no people, no text.
```

### Clip 2: `2-paper` to `3-mini`

Start frame: `2-paper`. End frame: `3-mini`.

```
Locked-off static camera, no camera movement. Immediately a glowing wave of color and real materials sweeps across the paper pop-up room from left to right: paper shelves become walnut and marble, the paper fire ignites into real tiny flames, the pendant turns to glowing brass, paper sofa blooms into emerald velvet with mustard cushions, the table hardens into travertine, herringbone oak planks click into place one after another, paper leaves turn into a living olive tree, linen curtains unfold and golden sunset bursts through the arched window, spilling light onto the blank pages. Magical, smooth, satisfying, realistic. Sound: soft wood clicks, fabric rustle, fire crackle. No music, no voices, no people, no text.
```

### Clip 3: `3-mini` to `4-real`

Start frame: `3-mini`. End frame: `4-real`.

```
One continuous FPV drone shot. Immediately the camera swoops forward and down over the open book pages and flies straight into the tiny living room standing on the book. As it crosses the edge of the rug the scale shifts seamlessly from miniature to full size: the book and desk slide out of frame behind the camera, the ceiling rises overhead, and the camera glides to a gentle stop at eye level inside the real room facing the arched sunset window. Same sofa, travertine table, fireplace, pendant and olive tree throughout. Fire flickers, curtains sway, dust glows in sunlight. Smooth, cinematic, breathtaking, realistic. Sound: soft air whoosh then warm fire crackle. No music, no voices, no people, no text.
```

### Clip 4: `4-real` to `1-sketch`

Start frame: `4-real`. End frame: `1-sketch`.

```
One continuous shot. Immediately the camera pulls back fast out of the real living room while the room drains of color and folds flat like paper: the walls, ceiling, sofa, table, fireplace and olive tree fold inward as cream paper panels and collapse down onto the pages of an open sketchbook, flattening into a pencil drawing of the same room. The camera keeps pulling back and settles on the book lying on a dark walnut desk under a brass lamp, with pencils and compass around it. Smooth, magical, satisfying, realistic. Sound: fast paper folding, a soft whoosh, a final page thump. No music, no voices, no people, no text.
```

## Step 3: Edit

1. Put the clips in the order above.
2. Trim: clip 1 from 0.15 s, clip 2 from 0.08 s, clip 3 to 2.45 s.
3. Clip 4 starts almost still: I played its first second 2.5x faster, then normal speed, ending at 2.9 s.
4. Export at 1080x1920, 24 fps. Keep Flow's own sound with short fades.
5. Cover: the miniature room on the book.

---

## Make it your own

Ideas to try:

- A bedroom, cafe or villa instead of the living room
- Daylight instead of the night desk
- An old map or a recipe book instead of a sketchbook

## Common problems

| Problem | Fix |
|---|---|
| The scene changes between images | Edit the previous image in the same chat and keep "exact same camera, framing" |
| The dive shows two images mixed | Regenerate the clip, or cut the blended frames and cover the cut with fast motion or a quick zoom |
| Furniture looks tilted | Say "parallel to the back wall" and "all verticals vertical" |
| A clip starts slowly | Trim the start or speed it up |
| A clip fails in Flow | Retry it, and check that any failed credits were refunded |

AI results vary, so you may need more than one try per image or clip.

Made one? Tag **@yq_arch**, I'd love to see it.
