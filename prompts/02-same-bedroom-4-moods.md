# Same Bedroom, 4 Moods: Full Prompt Guide
by @yq_arch

Thanks for commenting "prompt"! Here are the exact prompts and settings behind the reel.

**What you are making:** one bedroom that changes style 4 times and loops back to the start: oak > emerald > terracotta > white > oak. 12 seconds, vertical.

**Tools**
- ChatGPT: makes the 4 images
- Google Flow: turns them into 4 clips
- Any video editor: joins the clips (I used ffmpeg; CapCut or similar works too)

**Flow cost when I made it:** 9 credits per clip, 36 in total. Check the current price in your account.

---

## Step 1: Make the base image (ChatGPT)

This is your oak bedroom. Regenerate until you love it, because everything is built on it.

```
Create a new image from scratch: photorealistic interior photograph, vertical 9:16 portrait, shot with an ultra-wide 0.6x smartphone lens (about 13mm), camera at chest height from the doorway corner so the whole room is visible: ceiling, floor and side walls, with slight natural wide-angle perspective. A richly detailed luxury modern master bedroom: king bed with a tall channel-tufted upholstered headboard, back wall with vertical fluted oak panels and a recessed niche with warm hidden LED strip lighting, a gypsum false ceiling with a cove light and a sculptural pendant chandelier, layered bedding with throw pillows and a knitted throw, two floating nightstands with marble tops and brass wall sconces, a large arched window with sheer and blackout curtains, a reading corner with a boucle lounge chair, floor lamp and side table with books, a built-in wardrobe with ribbed glass doors on the right, a dressing table with round mirror, a large textured area rug on herringbone oak parquet, framed abstract art, plants, decorative vases, a bench at the foot of the bed. Soft warm evening light mixed with daylight, architectural photography, sharp details everywhere, natural colors, no people, no text.
```

Save it as `1-oak.png`.

## Step 2: Make the 3 color versions (same chat)

Stay in the same ChatGPT conversation so the room stays the same. Send these one at a time.

**Emerald** (save as `2-emerald.png`)

```
Edit the last image (the ultra-wide luxury bedroom). Keep EXACTLY the same room, camera position, ultra-wide 0.6x framing, perspective, layout, furniture shapes and positions, ceiling, chandelier, window, lighting and composition. Only change the colors and materials: the fluted wall panels and wardrobe frames become dark walnut wood, the headboard, bench and lounge chair become deep emerald green velvet, the throw pillows become mustard and emerald, the bedding becomes white and sand, the rug becomes a dark green and cream pattern, the curtains become olive green, and the nightstand and table tops become black marble with gold veins. Same 9:16 format, photorealistic, no text.
```

**White** (save as `3-white.png`)

```
Now edit the ORIGINAL ultra-wide bedroom image (the warm oak and cream one). Keep EXACTLY the same room, camera position, ultra-wide 0.6x framing, perspective, layout, furniture shapes and positions, ceiling, chandelier, window, lighting and composition. Only change the colors and materials: the fluted wall panels and wardrobe frames become matte white, the headboard, bench and lounge chair become light grey boucle, the throw pillows become soft grey and white, the bedding becomes crisp white, the rug becomes light grey, the curtains become white linen, the parquet floor becomes pale whitewashed oak, and the nightstand and table tops become white Carrara marble. Same 9:16 format, photorealistic, no text.
```

**Terracotta** (save as `4-terracotta.png`)

```
Now edit the ORIGINAL ultra-wide bedroom image (the warm oak and cream one) again. Keep EXACTLY the same room, camera position, ultra-wide 0.6x framing, perspective, layout, furniture shapes and positions, ceiling, chandelier, window, lighting and composition. Only change the colors and materials: the fluted wall panels and wardrobe frames become warm terracotta clay plaster color, the headboard, bench and lounge chair become rust orange velvet, the throw pillows become burnt orange and beige, the bedding becomes warm beige linen, the rug becomes a terracotta and cream pattern, the curtains become sand beige, and the nightstand and table tops become beige travertine. Same 9:16 format, photorealistic, no text.
```

**Tip:** put the 4 images side by side. If the bed, window or chandelier moved, regenerate that one.

## Step 3: Animate in Google Flow

Create a project, upload the 4 images, and use these settings:

| Setting | Value |
|---|---|
| Mode | Video > Frames |
| Aspect ratio | 9:16 |
| Model | Omni 1.2 Flash |
| Quality | 720p |
| Duration | 3 seconds |
| Outputs | x1 |

Make 4 clips:

| Clip | Start frame | End frame |
|---|---|---|
| 1 | 1-oak | 2-emerald |
| 2 | 2-emerald | 4-terracotta |
| 3 | 4-terracotta | 3-white |
| 4 | 3-white | 1-oak |

Clip 4 ends where clip 1 starts. That is what makes the loop.

**Clip 1: oak to emerald**

```
Locked-off static camera, no camera movement, same ultra-wide view. Quick satisfying room makeover: the fluted wall panels flip over one by one in a fast wave from left to right revealing the new color, the wardrobe doors swing open and close in the new finish, the headboard, bench and lounge chair re-upholster themselves with a smooth fabric ripple, the pillows and throw fly up, swap and land neatly back, and the rug quickly rolls up and unrolls in the new pattern. The wall panels change from light oak to dark walnut, the upholstery changes from cream boucle to deep emerald green velvet, and the rug changes to a dark green and cream pattern. Everything else stays perfectly still and unchanged: ceiling, chandelier, window, floor and lighting. Smooth, realistic motion. No people, no text.
```

**Clip 2: emerald to terracotta**

```
Locked-off static camera, no camera movement, same ultra-wide view. Quick satisfying room makeover: the fluted wall panels flip over one by one in a fast wave from left to right revealing the new color, the wardrobe doors swing open and close in the new finish, the headboard, bench and lounge chair re-upholster themselves with a smooth fabric ripple, the pillows and throw fly up, swap and land neatly back, and the rug quickly rolls up and unrolls in the new pattern. The wall panels change from dark walnut to warm terracotta, the upholstery changes from emerald green velvet to rust orange velvet, the curtains change from olive to sand beige, and the rug changes to a terracotta and cream pattern. Everything else stays perfectly still and unchanged: ceiling, chandelier, window, floor and lighting. Smooth, realistic motion. No people, no text.
```

**Clip 3: terracotta to white**

```
Locked-off static camera, no camera movement, same ultra-wide view. Quick satisfying room makeover: the fluted wall panels flip over one by one in a fast wave from left to right revealing the new color, the wardrobe doors swing open and close in the new finish, the headboard, bench and lounge chair re-upholster themselves with a smooth fabric ripple, the pillows and throw fly up, swap and land neatly back, the rug quickly rolls up and unrolls in the new pattern, and the floor planks flip to a paler tone in a wave. The wall panels change from terracotta to matte white, the upholstery changes from rust velvet to light grey boucle, the curtains become white linen, the rug becomes light grey, and the floor becomes pale whitewashed oak. Everything else stays perfectly still and unchanged: ceiling, chandelier, window and lighting. Smooth, realistic motion. No people, no text.
```

**Clip 4: white to oak**

```
Locked-off static camera, no camera movement, same ultra-wide view. Quick satisfying room makeover: the fluted wall panels flip over one by one in a fast wave from left to right revealing the new color, the wardrobe doors swing open and close in the new finish, the headboard, bench and lounge chair re-upholster themselves with a smooth fabric ripple, the pillows and throw fly up, swap and land neatly back, the rug quickly rolls up and unrolls in the new pattern, and the floor planks flip to a warmer tone in a wave. The wall panels change from matte white to warm light oak, the upholstery changes from light grey boucle to cream boucle, the pillows become burgundy and cream, the curtains become warm beige, the rug becomes a soft beige textured rug, and the floor becomes warm oak herringbone. Everything else stays perfectly still and unchanged: ceiling, chandelier, window and lighting. Smooth, realistic motion. No people, no text.
```

## Step 4: Edit

1. Put the clips in order, 1 to 4. Total: 12 seconds.
2. Export at 1080x1920, 30 fps. My clips were 720p, so I upscaled them and added light sharpening. If Flow offers you a 1080p download, use it.
3. Keep the original sound Flow makes with each clip. Add very short fades where clips meet so you don't hear a click.
4. Fade the sound out at the very end.
5. Cover: pick the strongest look. I used the emerald room.

---

## Make it your own

Change only the color sentence in each prompt and keep the rest. Try:
- Navy velvet + light ash + brass
- Dusty rose + cream + travertine
- Charcoal + smoked oak + black marble

The same method works for kitchens, bathrooms and living rooms.

## Common problems

| Problem | Fix |
|---|---|
| The room changes shape | Say "edit the ORIGINAL image" and "keep EXACTLY the same camera" |
| The camera drifts | Keep "Locked-off static camera" as the first words |
| Two looks blend together | Regenerate that clip, or cut the blended frames in the edit |
| Motion feels slow | Add "quick" or "quickly" to the action words |
| The loop jumps | Check that clip 4 ends on the same image clip 1 starts with |

AI results vary, so you may need more than one try per image or clip.

Made one? Tag **@yq_arch**, I'd love to see it.
