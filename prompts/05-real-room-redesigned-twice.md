# A Real Room, Redesigned Twice: Full Prompt Guide
by @yq_arch

Here are the exact prompts and settings behind the reel.

**What you are making:** a real room photo that turns into two new designs: before > warm luxury > Mediterranean. About 5 seconds, vertical.

**Tools**
- Google Flow: makes both the images (Nano Banana 2.1) and the clips
- Any video editor (I used ffmpeg)

**Flow cost when I made it:** 9 credits per clip, 18 in total. Check the current price in your account.

---

**Before you start:** only use a photo you own or have permission to use and post. Blur faces, family photos, documents and numbers in the picture BEFORE you upload it.

These prompts describe the room I worked on. Replace the furniture list with what is in your own photo.

## Step 1: Make the images

Where: Google Flow, image mode, 9:16. Send the prompts one at a time.

### Image prompt 1: Vertical before photo

Upload your photo and attach it as the reference. Save as `before`.

```
Use the reference photo of a real living room. Recreate it as a vertical 9:16 photo of the exact same room from the same viewpoint, slightly wider like a 0.6x ultra-wide phone lens, showing more of the ceiling and the floor so the full room fits vertically. Keep EVERYTHING the same: the drop-ceiling tiles, ceiling fan, window with security bars, dark blue curtains, navy sofa, light blue sofa, blurred framed photos, red framed paintings, lamp, round table with white tablecloth, chairs, TV cabinet on the left, floor and lighting. Do not redesign or tidy anything. Realistic amateur phone photo, no text.
```

### Image prompt 2: Privacy clean-up

Send as an edit of `before` if framed photos came back visible. Check the result closely.

```
Keep the image exactly the same. Only change the small framed photos standing behind the light blue sofa: make every picture inside those small frames a soft out-of-focus blur with no people or faces visible.
```

### Image prompt 3: Warm luxury redesign

Attach `before` as the reference. Save as `luxury`.

```
Redesign this living room as a professional interior designer. Keep the same room shape, camera position, vertical framing, window position and walls. New design: smooth white false ceiling with warm hidden cove lighting and a slim modern ceiling fan, sheer linen curtains, warm greige walls with a fluted oak accent wall, a curved cream boucle sofa with cushions, built-in oak TV unit with hidden lighting on the left, light travertine floor, round travertine dining table with four upholstered chairs in front, sculptural pendant, textured rug, olive tree, abstract art and decor. Photorealistic magazine-quality interior photo, no people, no text.
```

### Image prompt 4: Mediterranean redesign

Attach `before` as the reference. Save as `mediterranean`.

```
Redesign this living room as a professional interior designer, in a warm Mediterranean modern style. Keep the same room shape, camera position, vertical framing, window position and walls. New design: exposed light wooden ceiling beams with warm hidden lighting, a rattan pendant, white limewash plaster walls with a soft arched niche, linen curtains, a low sand linen sofa with terracotta and olive cushions, built-in plaster TV bench with niches on the left, warm terracotta floor tiles, solid oak round dining table with woven chairs in front, ceramic vases, olive branches, jute rug and books. Photorealistic magazine-quality interior photo, no people, no text.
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

### Clip 1: `before` to `luxury`

Start frame: `before`. End frame: `luxury`.

```
Locked-off static camera, no camera movement, same view. Fast satisfying full room makeover: the old sofas, ottoman, round table with white tablecloth, chairs, TV cabinet, framed pictures, ceiling fan and dark curtains fly up and zoom out of frame one by one, the drop-ceiling tiles fall away and a smooth white ceiling with warm cove lighting slides into place, the old floor tiles flip over in a wave revealing light travertine, the walls get freshly painted in a sweep, then the new sofa, oak TV unit, dining table, chairs, pendant, rug, plants and decor drop in and land in place, sheer curtains unfold. The window and room shape stay exactly the same. Smooth, realistic motion. No people, no text.
```

### Clip 2: `luxury` to `mediterranean`

Start frame: `luxury`. End frame: `mediterranean`.

```
Locked-off static camera, no camera movement, same view. Quick satisfying style switch: the smooth ceiling opens and light wooden beams slide in one by one with warm lighting, the pendant swaps to a rattan lantern, the walls wash over into white limewash plaster with an arched niche, the travertine floor tiles flip in a wave into warm terracotta tiles, the sofa re-upholsters in sand linen with a fabric ripple and terracotta cushions drop on it, the dining table and chairs spin and become oak and woven rattan, the TV unit turns into a plaster bench with niches, and vases and olive branches pop into place. Window and room shape stay exactly the same. Smooth, realistic motion. No people, no text.
```

## Step 3: Edit

1. Open with half a second of the finished Mediterranean room (slow zoom out), then go straight to the before.
2. Trim clip 1 to 0.25-2.65 s and clip 2 to 0.60-2.95 s.
3. No text banners. End on the same room you opened with, so it loops.
4. Export at 1080x1920, 30 fps. My clips were 720p, so I upscaled them. Keep Flow's own sound.
5. Cover: the finished room.

---

## Make it your own

Ideas to try:

- Japandi
- Parisian apartment
- Modern farmhouse

## Common problems

| Problem | Fix |
|---|---|
| Objects move between images | Keep "Keep EXACTLY the same room, camera position" in the edit and regenerate |
| The camera drifts | Keep "Locked-off static camera" as the first words |
| Two looks blend together | Regenerate that clip, or cut the blended frames |
| The loop jumps | The last clip must end on the same image the first clip starts with |

AI results vary, so you may need more than one try per image or clip.

Made one? Tag **@yq_arch**, I'd love to see it.
