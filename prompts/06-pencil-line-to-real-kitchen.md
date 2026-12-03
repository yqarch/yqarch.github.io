# From a Pencil Line to a Real Kitchen: Full Prompt Guide
by @yq_arch

Here are the exact prompts and settings behind the reel.

**What you are making:** a kitchen drawing that becomes a balsa model, then a real miniature, pulls you inside, and folds back into the drawing. About 9.5 seconds, vertical.

**Tools**
- ChatGPT: makes the images
- Google Flow: makes the 4 clips
- Any video editor (I used ffmpeg)

**Flow cost when I made it:** 9 credits per clip, 36 in total. Check the current price in your account.

---

## Step 1: Make the images

Where: ChatGPT, one conversation. Send the prompts one at a time.

### Image prompt 1: The drawing, first version

This one came out dark. You won't animate it.

```
Create an image. Photorealistic vertical 9:16 photograph, ultra-wide 0.6x lens, camera centered and perfectly level, symmetrical front view looking slightly down. A large unrolled sheet of cream drafting paper lies straight and square to the camera on a dark marble table at blue hour, its left and right curled ends held by a brass T-square and material samples (walnut veneer, marble chip, brass plate). It fills the lower middle of the frame, with empty dark moody studio space above and softly blurred city lights far behind. Drawn on the paper in fine DARK graphite and ink lines on a light cream background (normal positive drawing, not inverted, not a blueprint) is a precise one-point perspective drawing of a luxury kitchen: range wall with sculptural hood flat at the center back, tall cabinets with built-in oven on the left, tall window with an olive tree on the right, and a large rectangular waterfall island in the center whose long front face is perfectly horizontal and parallel to the back wall, not rotated or angled, with two bar stools evenly placed in front of it and three globe pendants in a straight row above it. All vertical lines vertical, all horizontals level. Mechanical pencil, scale ruler and espresso cup around it, faint dust in warm lamp light. Rich detail, cinematic depth. No readable text, no people.
```

### Image prompt 2: The drawing in daylight

Same chat. Save as `1-drawing`.

```
Edit this image. Keep the exact same camera, framing, paper, kitchen drawing (every line identical), straight island, tools, samples and object positions, same 9:16 format. Change only the environment to bright daytime: a light airy white architect's studio with big windows full of soft morning sunlight, blurred green trees and bright sky outside, pale cream walls above, the table becomes light white marble with soft grey veins, the lamp is switched off, soft natural shadows, clean fresh bright exposure. No dark areas, especially keep the bottom-left corner light. No readable text, no people.
```

### Image prompt 3: Balsa wood model

Same chat. Save as `2-balsa`.

```
Edit this last daylight image. Keep the exact same camera, framing, bright studio, marble table, paper, tools and samples, same 9:16 format. The drawing has risen off the paper as an intricate architect's scale model of the same kitchen made of pale balsa wood and white card, standing straight on the paper and rising above it: range wall with sculptural hood flat at the center back, tall cabinets with oven on the left, tall window with a wire-and-paper olive tree on the right, large island in the center perfectly parallel to the back wall, two bar stools in front, three globe pendants in a straight row, open ceiling frame of thin balsa beams. Open front so the interior is fully visible. All verticals vertical, all horizontals level. The paper under it is now blank. Bright daylight, crisp soft shadows, very detailed. No readable text, no people.
```

### Image prompt 4: Real miniature

Same chat. Save as `3-mini`.

```
Edit this last image. Keep the exact same camera, framing, bright daylight studio, marble table, paper, tools, samples, and the exact same room layout and shapes, same 9:16 format. The balsa model has become a real, fully finished miniature luxury kitchen standing on the blank paper: rich walnut tall cabinets with built-in oven on the left, sage green back cabinets, brushed brass sculptural hood over a range with a tiny real flame, white Calacatta marble backsplash with gold veins, matching marble waterfall island in the center still perfectly parallel to the back wall, two cream boucle and walnut stools, three glowing glass globe pendants with brass rods, a real living olive tree by the black-framed window, light oak floor, white ceiling with warm cove light, copper pans, bowl of lemons, eucalyptus vase. Bright fresh daylight, tilt-shift miniature realism, extremely detailed. No readable text, no people.
```

### Image prompt 5: Inside the kitchen

Same chat. Save as `4-real`.

```
Using this miniature kitchen as the exact design, create a full-size photorealistic interior photo taken from inside it, vertical 9:16, ultra-wide 0.6x lens, eye level, camera perfectly level and centered, one-point perspective facing the range wall straight on so the whole kitchen is visible. Same positions and materials: walnut tall cabinets with oven on the left, sage green back cabinets, brass sculptural hood, flame and marble backsplash at the center back, Calacatta marble waterfall island in the center perfectly parallel to the back wall, two cream stools in front, three glass globe pendants in a straight row, black-framed window with olive tree and green garden on the right, light oak floor, white ceiling with walnut beams and cove light, copper pans, bowl of lemons. Bright fresh daylight, extremely detailed, magazine quality, light floor in the bottom-left corner. No table, paper or frame visible, no text, no people.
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

### Clip 1: `1-drawing` to `2-balsa`

Start frame: `1-drawing`. End frame: `2-balsa`.

```
Locked-off static camera, no camera movement. Immediately the ink lines lift off the cream paper and become thin balsa wood sticks and white card panels that fly up and assemble into an architect's scale model of the same kitchen: the back wall rises flat, tall cabinets click into place on the left, window frame on the right, ceiling beams lock in, the hood drops in, the island snaps together in the center staying perfectly straight and parallel to the back wall, stools, pendants and olive tree pop in last. The paper below becomes blank. Table, lamp, cup and tools stay still, bright daylight. Smooth, precise, satisfying, realistic. Sound: light wooden clicks and snaps, paper rustle. No music, no voices, no people, no text.
```

### Clip 2: `2-balsa` to `3-mini`

Start frame: `2-balsa`. End frame: `3-mini`.

```
Locked-off static camera, no camera movement. Immediately the balsa model turns into a real miniature kitchen piece by piece: walnut veneer panels flip over one after another along the tall cabinets, sage green doors snap onto the back wall, molten brass flows over the hood and polishes itself, marble slabs slide down and wrap the island which stays perfectly straight, oak planks flip across the floor like dominoes, stools puff into cream boucle, glass globes inflate and light up, the olive tree grows real leaves, lemons drop into the bowl and a tiny flame ignites. Table, lamp, cup and tools stay still, bright daylight. Smooth, satisfying, realistic. Sound: wood panel clicks, marble slide, soft flame ignition. No music, no voices, no people, no text.
```

### Clip 3: `3-mini` to `4-real`

Start frame: `3-mini`. End frame: `4-real`.

```
One continuous straight FPV drone shot, camera level. Immediately the camera swoops forward over the paper and flies straight through the open walnut front frame into the tiny kitchen. As it passes the frame the scale shifts seamlessly from miniature to full size: the table, paper and frame slide out of view behind the camera, the beamed ceiling rises overhead, and the camera glides to a gentle stop at eye level inside the real kitchen facing the brass hood, the marble island straight and centered. Same cabinets, stools, pendants and olive tree throughout, never duplicated. Flame flickers, leaf shadows move on the floor, sunlight glows. Smooth, cinematic, realistic. Sound: soft air whoosh then quiet kitchen ambience. No music, no voices, no people, no text.
```

### Clip 4: `4-real` to `1-drawing`

Start frame: `4-real`. End frame: `1-drawing`.

```
One continuous shot, camera level. Immediately the camera pulls straight back out of the real kitchen while the cabinets, hood, island, stools, pendants and ceiling beams come apart into flat cream paper panels that fold inward and collapse down onto a sheet of drafting paper, flattening into a fine graphite line drawing of the same kitchen. The camera keeps pulling back and settles on the drawing lying on a white marble table in a bright daylight studio, with a brass lamp, espresso cup, pencil and material samples around it. Smooth, satisfying, realistic, bright daylight the whole time. Sound: fast paper folding, soft whoosh, a final paper pat. No music, no voices, no people, no text.
```

## Step 3: Edit

1. Put the clips in the order above.
2. Trim: clip 1 to 0.2-2.3 s, clip 2 to 0.2-2.75 s, clip 4 to 0-2.75 s.
3. My dive clip had two images blended in the middle. I kept 0-1.08 s and 1.79-3.0 s and joined them with a 0.25 s zoom-in transition.
4. Export at 1080x1920, 24 fps. Keep Flow's own sound with short fades.
5. Cover: the miniature kitchen.

---

## Make it your own

Ideas to try:

- A bathroom or living room
- Clay or cardboard instead of balsa
- A studio with a sea view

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
