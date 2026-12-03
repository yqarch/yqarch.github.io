# Watch Every Tile Flip: Full Prompt Guide
by @yq_arch

Here are the exact prompts and settings behind the reel.

**What you are making:** one bathroom whose tiles flip like dominoes: green zellige > white marble > terrazzo > black hexagon > green zellige. 12 seconds, vertical.

**Tools**
- ChatGPT: makes the 4 images
- Google Flow: makes the 4 clips
- Any video editor (I used ffmpeg)

**Flow cost when I made it:** 9 credits per clip, 36 in total. Check the current price in your account.

---

## Step 1: Make the images

Where: ChatGPT, one conversation. Send the prompts one at a time.

### Image prompt 1: Green zellige (base)

Save as `green`.

```
Create an image: photorealistic interior photograph, vertical 9:16 portrait, shot with an ultra-wide 0.6x smartphone lens (about 13mm), camera at chest height from the doorway so the whole bathroom is visible: ceiling, floor and walls, with slight natural wide-angle perspective. A richly detailed luxury modern master bathroom: ALL walls from floor to ceiling are covered in small handmade glossy emerald green zellige tiles with visible grout lines, the floor is also tiled. A freestanding oval stone bathtub in the center under a large window with sheer curtains, a floating double vanity in walnut wood with two round vessel basins, brushed brass wall-mounted taps, two round backlit mirrors, a walk-in shower with fluted glass partition and brass rain shower on the right, a niche with candles and folded towels, brass towel rail, a wooden stool, potted olive tree, pampas grass vase, recessed ceiling lights and a sculptural pendant above the tub. Soft warm daylight, architectural photography, sharp details everywhere, natural colors, no people, no text.
```

### Image prompt 2: White marble

Same chat. Save as `marble`.

```
Edit the ORIGINAL bathroom image (the green zellige one). Keep EXACTLY the same room, camera position, ultra-wide 0.6x framing, perspective, layout, bathtub, vanity, basins, mirrors, shower, window, curtains, lighting, plants and decor. Only change the wall and floor tiles: all walls and the floor become large-format polished white Calacatta marble tiles with soft grey and gold veins and thin grout lines. Same 9:16 format, photorealistic, no text.
```

### Image prompt 3: Terrazzo

Same chat. Save as `terrazzo`.

```
Edit the ORIGINAL bathroom image (the green zellige one) again. Keep EXACTLY the same room, camera position, ultra-wide 0.6x framing, perspective, layout, bathtub, vanity, basins, mirrors, shower, window, curtains, lighting, plants and decor. Only change the wall and floor tiles: all walls and the floor become square terrazzo tiles with a warm cream base and colorful chips of terracotta, sage green, ochre and black, with thin grout lines. Same 9:16 format, photorealistic, no text.
```

### Image prompt 4: Black hexagon

Same chat. Save as `hex`.

```
Edit the ORIGINAL bathroom image (the green zellige one) one more time. Keep EXACTLY the same room, camera position, ultra-wide 0.6x framing, perspective, layout, bathtub, vanity, basins, mirrors, shower, window, curtains, lighting, plants and decor. Only change the wall and floor tiles: all walls become matte black hexagon tiles with thin white grout lines, and the floor becomes large black and white hexagon tiles. Same 9:16 format, photorealistic, no text.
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

### Clip 1: `green` to `marble`

Start frame: `green`. End frame: `marble`.

```
Locked-off static camera, no camera movement, same ultra-wide view. The wall and floor tiles flip over one by one like falling dominoes in a fast continuous wave, starting at the left wall, travelling across the back wall and the shower wall and then across the floor, each tile flipping on its edge to reveal the new tile on its back side. The tiles change from glossy emerald green zellige to large polished white Calacatta marble with gold veins. Everything else stays perfectly still and unchanged: bathtub, vanity, basins, mirrors, shower glass, window, curtains, plants and lighting. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 2: `marble` to `terrazzo`

Start frame: `marble`. End frame: `terrazzo`.

```
Locked-off static camera, no camera movement, same ultra-wide view. The wall and floor tiles flip over one by one like falling dominoes in a fast continuous wave, starting at the left wall, travelling across the back wall and the shower wall and then across the floor, each tile flipping on its edge to reveal the new tile on its back side. The tiles change from polished white Calacatta marble to cream terrazzo with colorful terracotta, sage, ochre and black chips. Everything else stays perfectly still and unchanged: bathtub, vanity, basins, mirrors, shower glass, window, curtains, plants and lighting. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 3: `terrazzo` to `hex`

Start frame: `terrazzo`. End frame: `hex`.

```
Locked-off static camera, no camera movement, same ultra-wide view. The wall and floor tiles flip over one by one like falling dominoes in a fast continuous wave, starting at the left wall, travelling across the back wall and the shower wall and then across the floor, each tile flipping on its edge to reveal the new tile on its back side. The tiles change from cream terrazzo to matte black hexagon tiles on the walls and large black and white hexagon tiles on the floor. Everything else stays perfectly still and unchanged: bathtub, vanity, basins, mirrors, shower glass, window, curtains, plants and lighting. Smooth, satisfying, realistic motion. No people, no text.
```

### Clip 4: `hex` to `green`

Start frame: `hex`. End frame: `green`.

```
Locked-off static camera, no camera movement, same ultra-wide view. The wall and floor tiles flip over one by one like falling dominoes in a fast continuous wave, starting at the left wall, travelling across the back wall and the shower wall and then across the floor, each tile flipping on its edge to reveal the new tile on its back side. The tiles change from matte black and white hexagon tiles to small glossy emerald green handmade zellige tiles on the walls and floor. Everything else stays perfectly still and unchanged: bathtub, vanity, basins, mirrors, shower glass, window, curtains, plants and lighting. Smooth, satisfying, realistic motion. No people, no text.
```

## Step 3: Edit

1. Put the clips in the order above. Total: 12 seconds.
2. Export at 1080x1920, 30 fps. My clips were 720p, so I upscaled and lightly sharpened them.
3. Keep the sound Flow makes with each clip, with very short fades where clips meet.
4. Cover: the green zellige bathroom.

---

## Make it your own

Ideas to try:

- Blue Moroccan zellige
- Pink fish-scale tiles
- Checkerboard limestone

## Common problems

| Problem | Fix |
|---|---|
| Objects move between images | Keep "Keep EXACTLY the same room, camera position" in the edit and regenerate |
| The camera drifts | Keep "Locked-off static camera" as the first words |
| Two looks blend together | Regenerate that clip, or cut the blended frames |
| The loop jumps | The last clip must end on the same image the first clip starts with |

AI results vary, so you may need more than one try per image or clip.

Made one? Tag **@yq_arch**, I'd love to see it.
