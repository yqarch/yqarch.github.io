# One Kitchen, 5 Finishes: Full Prompt Guide
by @yq_arch

Here are the prompts and settings to recreate the reel.

**What you are making:** one kitchen whose doors and drawers fly off and snap back in new finishes: white and grey oak > glossy white and grey > oak and olive > walnut and beige oak > beige oak > white and grey oak. 15 seconds, vertical.

**Tools**
- An AI image generator that can edit a reference image (ChatGPT or Google Flow): makes the images
- Google Flow: turns them into clips
- Any video editor (I used ffmpeg)

**Flow cost:** 9 credits per clip when I made it, 45 in total. Check the current price in your account.

---

## Step 1: Make the images

Make them all vertical 9:16, the same size and framing. Send the prompts one at a time.

### Image prompt 1: White and grey oak (base)

This is your base image. Pick the best result and save it as `white-grey-oak`.

```
Photorealistic interior photograph, vertical 9:16, eye-level perspective view along a modern single-wall kitchen on the right. Handleless matte white upper cabinets, light grey oak wood lower cabinets with black recessed handle lines, dark grey marble countertop and backsplash with white veins. Black-framed glass display cabinet with warm LED shelf lights, glasses and plates at the near right end of the uppers. Slim black hood, black gas hob, built-in black and steel oven, black sink tap, warm under-cabinet lighting. Black-framed balcony door at the far left, beige dining chair and table edge at the near left, light grey polished large-format floor, white ceiling with one linear LED light. Wooden cutting boards, small plant and fruit bowl on the counter. Sharp details, natural colors, no people, no text.
```

### Image prompt 2: Glossy white and light grey

Attach `white-grey-oak` as the reference image. Save as `glossy-white`.

```
Use this image as the reference. Keep the exact same kitchen, camera angle, framing and lighting. Change only the finishes: upper cabinets glossy white, lower cabinets matte light grey, countertop and backsplash light grey marble. Keep everything else identical: layout, black glass display cabinet, oven, gas hob, hood, sink and tap, balcony door, floor, ceiling lights, dining chair and decor.
```

### Image prompt 3: Oak and olive

Attach `white-grey-oak` as the reference image. Save as `oak-olive`.

```
Use this image as the reference. Keep the exact same kitchen, camera angle, framing and lighting. Change only the finishes: upper cabinets natural oak wood, lower cabinets matte olive green, countertop and backsplash cream marble with gold veins. Keep everything else identical: layout, black glass display cabinet, oven, gas hob, hood, sink and tap, balcony door, floor, ceiling lights, dining chair and decor.
```

### Image prompt 4: Walnut and brown granite

Attach `white-grey-oak` as the reference image. Save as `walnut-granite`.

```
Use this image as the reference. Keep the exact same kitchen, camera angle, framing and lighting. Change only the finishes: upper cabinets dark walnut wood, lower cabinets light beige oak wood, countertop and backsplash brown granite. Keep everything else identical: layout, black glass display cabinet, oven, gas hob, hood, sink and tap, balcony door, floor, ceiling lights, dining chair and decor.
```

### Image prompt 5: Beige oak and beige marble

Attach `white-grey-oak` as the reference image. Save as `beige-oak`.

```
Use this image as the reference. Keep the exact same kitchen, camera angle, framing and lighting. Change only the finishes: upper cabinets light beige oak wood, lower cabinets light beige oak wood, countertop and backsplash beige marble. Keep everything else identical: layout, black glass display cabinet, oven, gas hob, hood, sink and tap, balcony door, floor, ceiling lights, dining chair and decor.
```

**Check before you continue:** compare the images. If the camera, furniture or window moved, regenerate that image.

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
| Download | 1080p (upscaled) |

Check that you picked the right image each time, because the picker changes its order.

### Clip 1: `white-grey-oak` to `glossy-white`

Start frame: `white-grey-oak`. End frame: `glossy-white`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from matte white to glossy white, the lower cabinets change from light grey oak wood to matte light grey, and the backsplash and countertop change from dark grey marble to light grey marble. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, black glass display cabinet, oven, gas hob, sink and tap, balcony door, dining chair and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 2: `glossy-white` to `oak-olive`

Start frame: `glossy-white`. End frame: `oak-olive`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from glossy white to natural oak wood, the lower cabinets change from matte light grey to matte olive green, and the backsplash and countertop change from light grey marble to cream marble with gold veins. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, black glass display cabinet, oven, gas hob, sink and tap, balcony door, dining chair and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 3: `oak-olive` to `walnut-granite`

Start frame: `oak-olive`. End frame: `walnut-granite`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from natural oak wood to dark walnut wood, the lower cabinets change from matte olive green to light beige oak wood, and the backsplash and countertop change from cream marble to brown granite. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, black glass display cabinet, oven, gas hob, sink and tap, balcony door, dining chair and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 4: `walnut-granite` to `beige-oak`

Start frame: `walnut-granite`. End frame: `beige-oak`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from dark walnut wood to light beige oak wood, the lower cabinets are replaced with fresh light beige oak wood panels, and the backsplash and countertop change from brown granite to beige marble. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, black glass display cabinet, oven, gas hob, sink and tap, balcony door, dining chair and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 5: `beige-oak` to `white-grey-oak`

Start frame: `beige-oak`. End frame: `white-grey-oak`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from light beige oak wood to matte white, the lower cabinets change from light beige oak wood to light grey oak wood, and the backsplash and countertop change from beige marble to dark grey marble with white veins. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, black glass display cabinet, oven, gas hob, sink and tap, balcony door, dining chair and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

## Step 3: Edit

1. Put the clips in the order above, straight cuts. Total: 15 seconds.
2. Export at 1080x1920, 30 fps.
3. Keep the sound Flow makes with each clip, with very short fades where clips meet.
4. Cover: the beige oak kitchen.

---

## Make it your own

Ideas to try:

- Navy + brass + white marble
- Sage + walnut + travertine
- Charcoal + smoked oak

## Common problems

| Problem | Fix |
|---|---|
| Objects move between images | Keep "Keep the exact same kitchen, camera angle, framing and lighting" in the edit and regenerate |
| The camera drifts | Keep "Locked-off static camera" as the first words |
| Two looks blend together | Regenerate that clip, or cut the blended frames |
| The loop jumps | The last clip must end on the same image the first clip starts with |

AI results vary, so you may need more than one try per image or clip.

Made one? Tag **@yq_arch**, I'd love to see it.
