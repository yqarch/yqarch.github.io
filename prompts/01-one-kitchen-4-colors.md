# One Kitchen, 4 Colors: Full Prompt Guide
by @yq_arch

Here are the exact prompts and settings behind the reel.

**What you are making:** one kitchen whose doors fly off and snap back in new colors: white oak > navy > sage > terracotta > white oak. 12 seconds, vertical.

**Tools**
- Google Flow: makes both the images (Nano Banana 2.1) and the clips
- Any video editor (I used ffmpeg)

**Flow cost when I made it:** 9 credits per clip, 36 in total. Check the current price in your account.

---

## Step 1: Make the images

Where: Google Flow, image mode, 9:16. Send the prompts one at a time.

### Image prompt 1: Base kitchen

Pick the best result.

```
Photorealistic interior photograph, vertical 9:16, eye-level straight-on view of a modern L-shaped kitchen in a bright apartment. Upper cabinets in matte white with slim handleless edges, lower cabinets in light natural oak wood, white quartz countertop and matching backsplash, built-in black oven, induction hob, matte black tap, a tall glass display cabinet with warm LED shelf lights on the right, a window with soft afternoon sunlight on the left, light beige large-format floor tiles, one pendant light. Clean, uncluttered, a few ceramic jars and a small olive plant. Architectural photography, sharp details, natural colors, no people, no text.
```

### Image prompt 2: Navy

Open the base image in Flow and send this as an edit. Save as `navy`.

```
Keep the exact same kitchen, camera angle, layout, lighting, window, glass cabinet, oven, floor and decor unchanged. Only change the cabinet colors: upper cabinets become glossy deep navy blue, lower cabinets become matte deep navy blue, add slim brushed brass handles, and the countertop and backsplash become white Calacatta marble with soft grey veins.
```

### Image prompt 3: Sage green

Back in the project, attach `navy` as the reference image. Save as `sage`.

```
Edit the reference image. Keep the exact same kitchen, camera angle, framing, layout, lighting, window, glass cabinet, oven, floor, pendant and decor unchanged. Only change: all cabinets become matte sage olive green with slim brushed brass handles, and the countertop and backsplash become warm cream marble with subtle gold veins.
```

### Image prompt 4: Terracotta

Attach `navy` as the reference again. Save as `terracotta`.

```
Edit the reference image. Keep the exact same kitchen, camera angle, framing, layout, lighting, window, glass cabinet, oven, floor, pendant and decor unchanged. Only change: all cabinets become matte terracotta clay color with slim brushed brass handles, and the countertop and backsplash become beige travertine stone.
```

### Image prompt 5: White oak

Attach `navy` as the reference again. Save as `white-oak`.

```
Edit the reference image. Keep the exact same kitchen, camera angle, framing, layout, lighting, window, glass cabinet, oven, floor, pendant and decor unchanged. Only change: upper cabinets become matte white handleless, lower cabinets become light natural oak wood, and the countertop and backsplash become white quartz with very soft grey veins.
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

### Clip 1: `white-oak` to `navy`

Start frame: `white-oak`. End frame: `navy`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from matte white to glossy deep navy blue, the lower cabinets change from light oak wood to matte deep navy blue with brass handles, and the countertop and backsplash change from white quartz to white Calacatta marble. Everything else stays perfectly still and unchanged: room, floor, pendant light, glass display cabinet, oven, window and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 2: `navy` to `sage`

Start frame: `navy`. End frame: `sage`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The cabinets change from deep navy blue to matte sage olive green, and the countertop and backsplash change from white Calacatta marble to cream marble with gold veins. Everything else stays perfectly still and unchanged: room, floor, pendant light, glass display cabinet, oven, window and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 3: `sage` to `terracotta`

Start frame: `sage`. End frame: `terracotta`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The cabinets change from matte sage olive green to matte terracotta clay, and the countertop and backsplash change from cream marble to beige travertine stone. Everything else stays perfectly still and unchanged: room, floor, pendant light, glass display cabinet, oven, window and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 4: `terracotta` to `white-oak`

Start frame: `terracotta`. End frame: `white-oak`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from terracotta clay to matte white, the lower cabinets change from terracotta clay to light natural oak wood, and the countertop and backsplash change from beige travertine to white quartz. Everything else stays perfectly still and unchanged: room, floor, pendant light, glass display cabinet, oven, window and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

## Step 3: Edit

1. Put the clips in the order above. Total: 12 seconds.
2. Export at 1080x1920, 30 fps. My clips were 720p, so I upscaled and lightly sharpened them.
3. Keep the sound Flow makes with each clip, with very short fades where clips meet.
4. Cover: the navy kitchen.

---

## Make it your own

Ideas to try:

- Blush pink + walnut + brass
- Charcoal + smoked oak
- Butter yellow + white marble

## Common problems

| Problem | Fix |
|---|---|
| Objects move between images | Keep "Keep EXACTLY the same room, camera position" in the edit and regenerate |
| The camera drifts | Keep "Locked-off static camera" as the first words |
| Two looks blend together | Regenerate that clip, or cut the blended frames |
| The loop jumps | The last clip must end on the same image the first clip starts with |

AI results vary, so you may need more than one try per image or clip.

Made one? Tag **@yq_arch**, I'd love to see it.
