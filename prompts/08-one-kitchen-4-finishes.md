# One Kitchen, 4 Finishes: Full Prompt Guide
by @yq_arch

Here are the prompts and settings to recreate the reel.

**What you are making:** one kitchen whose doors and marble fly off and snap back in new finishes: walnut and navy > oak and olive > oak and grey > white and black marble > walnut and navy. 12 seconds, vertical.

**Tools**
- An AI image generator that can edit a reference image (ChatGPT or Google Flow): makes the images
- Google Flow: turns them into clips
- Any video editor (I used ffmpeg)

**Flow cost:** about 9 credits per clip, 36 in total. Check the current price in your account.

---

## Step 1: Make the images

Make them all vertical 9:16, the same size and framing. Send the prompts one at a time.

### Image prompt 1: Walnut and navy (base)

This is your base image. Pick the best result and save it as `walnut-navy`.

```
Photorealistic interior photograph, vertical 9:16, eye-level three-quarter view of a bright modern kitchen with a waterfall island on the right of center. Handleless walnut wood upper cabinets, matte navy blue lower cabinets and island panel, white marble with bold gold and grey veins on the countertop, backsplash and waterfall island, brass tap. Black-framed window on the left with trees outside, black linear pendant bar with two black cylinder lights, warm under-cabinet lighting, slim black hood, black gas hob, black double built-in oven and black fridge on the right. Two grey upholstered bar stools with thin black legs. On the island: a black vase with green branches and a black bowl of green apples. Light grey polished large-format floor tiles with soft sunlight patches. Sharp details, natural colors, no people, no text.
```

### Image prompt 2: Oak and olive

Attach `walnut-navy` as the reference image. Save as `oak-olive`.

```
Use this image as the reference. Keep the exact same kitchen, camera angle, framing and lighting. Change only the finishes: upper cabinets light natural oak wood, lower cabinets and island panel matte olive green, countertop, backsplash and waterfall island white marble with soft grey veins, tap matte black. Keep everything else identical: layout, window, floor, lights, appliances, stools, plants, vase and apples.
```

### Image prompt 3: Oak and grey

Attach `walnut-navy` as the reference image. Save as `oak-grey`.

```
Use this image as the reference. Keep the exact same kitchen, camera angle, framing and lighting. Change only the finishes: upper cabinets light natural oak wood, lower cabinets and island panel matte medium grey, countertop, backsplash and waterfall island white marble with soft grey veins, tap matte black. Keep everything else identical: layout, window, floor, lights, appliances, stools, plants, vase and apples.
```

### Image prompt 4: White and black marble

Attach `walnut-navy` as the reference image. Save as `white-black-marble`.

```
Use this image as the reference. Keep the exact same kitchen, camera angle, framing and lighting. Change only the finishes: upper cabinets matte white, lower cabinets and island panel light grey wood with vertical grain, countertop, backsplash and waterfall island black marble with thin white veins, tap matte black. Keep everything else identical: layout, window, floor, lights, appliances, stools, plants, vase and apples.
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

### Clip 1: `walnut-navy` to `oak-olive`

Start frame: `walnut-navy`. End frame: `oak-olive`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from walnut wood to light natural oak wood, the lower cabinets and island panel change from matte navy blue to matte olive green, the countertop, backsplash and waterfall island change from white marble with gold and grey veins to white marble with soft grey veins, and the tap changes from brass to matte black. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, pendant lights, window, oven, fridge, gas hob, hood, bar stools, plants, vase, apples and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 2: `oak-olive` to `oak-grey`

Start frame: `oak-olive`. End frame: `oak-grey`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets stay light natural oak wood, the lower cabinets and island panel change from matte olive green to matte medium grey, and the countertop, backsplash and waterfall island stay white marble with soft grey veins. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, pendant lights, window, oven, fridge, gas hob, hood, sink and tap, bar stools, plants, vase, apples and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 3: `oak-grey` to `white-black-marble`

Start frame: `oak-grey`. End frame: `white-black-marble`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from light natural oak wood to matte white, the lower cabinets and island panel change from matte medium grey to light grey wood, and the countertop, backsplash and waterfall island change from white marble to black marble with thin white veins. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, pendant lights, window, oven, fridge, gas hob, hood, sink and tap, bar stools, plants, vase, apples and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 4: `white-black-marble` to `walnut-navy`

Start frame: `white-black-marble`. End frame: `walnut-navy`.

```
Locked-off static camera, no camera movement. The kitchen cabinet doors and drawer fronts quickly detach one by one, swing open and fly off out of frame, while new cabinet panels in the new colors fly in and snap into place, one after another along the kitchen. The upper cabinets change from matte white to walnut wood, the lower cabinets and island panel change from light grey wood to matte navy blue, the countertop, backsplash and waterfall island change from black marble with white veins to white marble with gold and grey veins, and the tap changes from matte black to brass. Everything else stays perfectly still and unchanged: room, floor, ceiling lights, pendant lights, window, oven, fridge, gas hob, hood, bar stools, plants, vase, apples and sunlight. Smooth, satisfying, realistic motion. No people, no text.
```

## Step 3: Edit

1. Put the clips in the order above, straight cuts. Total: 12 seconds.
2. Export at 1080x1920, 24 fps.
3. Keep the sound Flow makes with each clip.
4. Cover: the walnut and navy kitchen.

---

## Make it your own

Ideas to try:

- Walnut + sage + travertine
- White oak + terracotta + cream marble
- Charcoal + smoked oak + white marble

## Common problems

| Problem | Fix |
|---|---|
| Objects move between images | Keep "Keep the exact same kitchen, camera angle, framing and lighting" in the edit and regenerate |
| The camera drifts | Keep "Locked-off static camera" as the first words |
| Two looks blend together | Regenerate that clip, or cut the blended frames |
| The loop jumps | The last clip must end on the same image the first clip starts with |

AI results vary, so you may need more than one try per image or clip.

Made one? Tag **@yq_arch**, I'd love to see it.
