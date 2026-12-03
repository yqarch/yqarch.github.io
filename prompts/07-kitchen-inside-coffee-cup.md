# A Kitchen Inside a Coffee Cup: Full Prompt Guide
by @yq_arch

Here are the exact prompts and settings behind the reel.

**What you are making:** one coffee drop reveals a kitchen in the cup. It rises, you fly in, take a tour, and land back at the same cup. About 14 seconds, vertical.

**Tools**
- ChatGPT: makes the images
- Google Flow: makes the 6 clips
- Any video editor (I used ffmpeg)

**Flow cost when I made it:** 9 credits per clip, 54 in total. Check the current price in your account.

---

## Step 1: Make the images

Where: ChatGPT, one conversation. Send the prompts one at a time.

### Image prompt 1: The cup, first version

My spoon came out tilted. You won't animate this one.

```
Create an image. Photorealistic vertical 9:16 photograph, ultra-wide 0.6x lens, camera perfectly level and centered, symmetrical, looking down at about 40 degrees. A large wide handmade cream ceramic coffee cup on a saucer stands exactly in the center of a white marble table in a bright airy daylight kitchen studio. The cup is big in the frame and its whole round coffee surface is clearly visible, filled with smooth glossy dark coffee with a thin golden crema ring at the edge, calm like a mirror. Soft morning sunlight, gentle leaf shadows on the marble, thin curl of steam, blurred big window with green trees and bright sky behind. Around the cup, neatly placed: scattered coffee beans, a brass spoon laid straight, a small walnut tray with caramel cubes, a folded linen napkin, a sprig of eucalyptus. Light marble in the bottom-left corner. Rich macro detail, warm, fresh, bright. No readable text, no logos, no people, no hands.
```

### Image prompt 2: The cup, straightened

Same chat. Save as `1-cup`.

```
Edit this image, same 9:16 format, same cup, coffee, marble, daylight and materials. Fix the composition: camera exactly centered and level, cup and saucer perfectly centered left to right with the handle pointing exactly right, the coffee surface a clean horizontal ellipse and larger in the frame. Lay the brass spoon perfectly horizontal and parallel to the bottom edge in front of the saucer. Place the walnut tray and folded napkin square to the camera, not angled. Keep the bottom-left corner empty light marble. Background: big bright window with green trees and sky, window frame straight and level. No readable text, no logos, no people.
```

### Image prompt 3: Kitchen in the coffee

Same chat. Save as `2-mirror`.

```
Edit this last image. Keep the exact same camera, framing, cup, saucer, spoon, tray, napkin, beans, marble, window and daylight, same 9:16 format. Change only the coffee surface: it is now a perfect calm liquid mirror, and inside the dark glossy ellipse there is a clear warm upright reflection of a luxury mocha kitchen: walnut tall cabinets on the left, sculptural copper hood at the center back, caramel marble island in the center parallel to the back wall with two stools, three glowing globe pendants in a row, tall bright window with a tree on the right. One delicate ripple ring around the edge, golden crema rim, reflection tinted coffee-brown and slightly liquid. No readable text, no people.
```

### Image prompt 4: Kitchen rising

Same chat. Save as `3-rise`.

```
Edit this last image. Keep the exact same camera, framing, cup, saucer, spoon, tray, napkin, beans, marble, window and daylight, same 9:16 format. The kitchen has risen out of the coffee and is now a real, fully detailed miniature luxury kitchen standing inside and above the cup, filling the space above the rim, front side fully open toward the camera, standing perfectly straight and level: walnut tall cabinets with double oven on the left, sage and walnut back wall with sculptural copper hood at the center back, caramel-veined marble waterfall island in the center parallel to the back wall with two stools, three glowing globe pendants in a row, black-framed window with olive tree on the right, warm wood floor, white ceiling with cove light. Its floor edge melts into a swirling coffee and golden crema surface with a few frozen coffee droplets and a soft coffee splash crown around the rim, a little steam. Bright fresh daylight, tilt-shift miniature realism. No readable text, no people.
```

### Image prompt 5: Inside the kitchen

Mine came out too short for 9:16. If yours is already 9:16, save it as `4-wide` and skip the next prompt.

```
Using this miniature kitchen as the exact design, create a full-size photorealistic interior photo taken from inside it, vertical 9:16, ultra-wide 0.6x lens, eye level, camera perfectly level and centered, one-point perspective facing the hood wall straight on so the whole kitchen is visible. Same positions and materials: walnut tall cabinets with double oven on the left, sage and walnut back wall with sculptural copper hood at the center back, caramel-veined marble waterfall island in the center perfectly parallel to the back wall with two cream stools in front, three amber globe pendants in a straight row, black-framed window with olive tree on the right and green trees outside, warm wood floor, white ceiling with cove light, espresso cup on the island. Bright fresh daylight, light floor in the bottom-left corner, extremely detailed, magazine quality. No coffee cup around the room, no table visible, no text, no people.
```

### Image prompt 6: Fix the format

Only if needed. Save as `4-wide`.

```
Same image, but output it in exact tall vertical 9:16 format (941 x 1672), the same size as the previous coffee cup images. Keep the kitchen, straight centered camera, layout, materials and daylight identical, and simply extend the view with more ceiling at the top and more sunlit floor at the bottom. Do not crop the sides. No text, no people.
```

### Image prompt 7: Tour: copper hood

Same chat. Save as `5-hood`.

```
Create a new image in exact tall vertical 9:16 format (941 x 1672): the same kitchen as the last image, photographed from inside after the camera has moved forward past the left side of the island, now close to the cooking wall, level straight camera, facing the wall square-on. The same copper hood centered, same sage cabinets with brass handles, same marble backsplash with caramel veins, warm under-cabinet light, gas range with a small real flame under a copper pot with steam, walnut lower cabinets, ceramic jars and olive oil bottles on the left, cutting boards on the right, one amber globe pendant at the top foreground. A slice of the marble island edge in the lower foreground. Rich material detail: brushed copper, marble veins, wood grain. Bright fresh daylight from the right, light bottom-left corner. No text, no people.
```

### Image prompt 8: Tour: garden window

Same chat. Save as `6-window`.

```
Create a new image in exact tall vertical 9:16 format (941 x 1672): the same kitchen, camera now turned to the right side, level and straight, standing behind the island near the cooking wall and facing the big black-framed window wall square-on. The same olive tree in its stone pot by the window, green garden and bright sky outside, sheer sunlight and leaf shadows on the warm wood floor, the end of the same caramel-veined marble island in the foreground on the right side of the frame with one cream stool, a small espresso cup with steam on the marble, amber globe pendants at the top, white ceiling with cove light, a strip of sage cabinets on the left edge. Same materials and colors, bright fresh daylight, light bottom-left corner, extremely detailed, magazine quality. No text, no people.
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

### Clip 1: `1-cup` to `2-mirror`

Start frame: `1-cup`. End frame: `2-mirror`.

```
Locked-off static camera, no camera movement. Immediately a single coffee drop falls from above into the center of the cup, making a crisp splash crown and round ripples that run to the golden crema rim. As the ripples calm down, the dark coffee surface turns into a perfect liquid mirror and the warm reflection of a luxury kitchen fades in and sharpens inside it, its globe pendants lighting up one by one. Cup, saucer, spoon, tray, napkin, beans and window stay still, steam drifts, bright daylight. Smooth, satisfying, realistic slow-motion liquid. Sound: a clear coffee drip, soft liquid plop and gentle ripple. No music, no voices, no people, no text.
```

### Clip 2: `2-mirror` to `3-rise`

Start frame: `2-mirror`. End frame: `3-rise`.

```
Locked-off static camera, no camera movement. Immediately the coffee mirror starts to swirl and the reflected kitchen pushes up out of the liquid: walnut cabinets rise on the left streaming with coffee that pours off and dries into polished wood, the copper hood lifts up shining, the marble island surfaces in the center perfectly straight, stools pop up, the ceiling rises overhead, globe pendants swing in and glow, the olive tree unfolds on the right. Golden crema splashes into a crown around the rim and droplets hang in the air. Cup, saucer, spoon and background stay still, bright daylight. Smooth, magical, satisfying, realistic liquid. Sound: rich liquid swirl, pouring and soft splashes. No music, no voices, no people, no text.
```

### Clip 3: `3-rise` to `4-wide`

Start frame: `3-rise`. End frame: `4-wide`.

```
One single continuous straight FPV drone shot, camera level, one physical space with no dissolve and no crossfade. Immediately the camera flies forward over the saucer and the splashing coffee rim, straight into the open front of the kitchen standing in the cup. Coffee droplets pass by the lens. While moving forward the kitchen simply grows larger and larger until it fills the whole frame, the cup rim drops below the frame, the window and table disappear behind its walls, the ceiling passes overhead, and the camera glides to a gentle stop inside the full-size kitchen facing the copper hood, island straight and centered. The same island, two stools and three pendants stay one continuous object the whole time, never duplicated or overlapped. Bright daylight. Sound: liquid whoosh then calm kitchen ambience. No music, no voices, no people, no text.
```

### Clip 4: `4-wide` to `5-hood`

Start frame: `4-wide`. End frame: `5-hood`.

```
One continuous smooth gimbal walkthrough inside the same kitchen, camera always level, no cuts and no crossfade. Immediately the camera glides forward and slightly left, passing close along the left end of the marble island so its caramel veins slide by on the right side, an amber globe pendant passing overhead, then settles facing the cooking wall: copper hood, sage cabinets, marble backsplash and a copper pot steaming over a blue flame. Island, cabinets and hood stay solid and perfectly straight. Sunlight and leaf shadows move on the wood floor. Photorealistic, cinematic. Sound: quiet footsteps, soft flame and simmering pot. No music, no voices, no people, no text.
```

### Clip 5: `5-hood` to `6-window`

Start frame: `5-hood`. End frame: `6-window`.

```
One continuous smooth gimbal walkthrough inside the same kitchen, camera always level, no cuts and no crossfade. Immediately the camera steps into the aisle between the cooking wall and the island and pans smoothly to the right, the copper hood and steaming pot sliding past on the left side, until it faces the tall black-framed window with the olive tree and the sunny garden, the marble island with one stool and a steaming espresso cup on the right. Cabinets, island and window stay solid and straight. Olive leaves sway, sunlight flares gently, leaf shadows drift on the wood floor. Photorealistic, cinematic. Sound: quiet footsteps, birds from the garden, soft breeze. No music, no voices, no people, no text.
```

### Clip 6: `6-window` to `1-cup`

Start frame: `6-window`. End frame: `1-cup`.

```
One continuous smooth forward camera move, no cuts and no crossfade. Immediately the camera glides toward the small steaming espresso cup standing on the marble island on the right, flying low over the marble surface. The cup comes closer and grows until it becomes the large cream ceramic coffee cup centered in the frame on the same veined marble, with its saucer, the garden window staying behind it, a brass spoon sliding straight into place in front and coffee beans rolling to a stop beside it. The camera settles in front of the cup, dark glossy coffee surface calm, steam rising, bright daylight. Photorealistic, cinematic, satisfying. Sound: soft glide, light ceramic clink and a few beans rolling. No music, no voices, no people, no text.
```

## Step 3: Edit

1. Put the clips in the order above.
2. Trim: clip 1 to 0.2-2.35 s, clip 2 to 0.1-2.3 s, clip 3 to 0-2.3 s, clip 5 to 0-2.65 s, clip 6 to 0-2.3 s.
3. Clip 4 had 5 blended frames: I used frames 0-32 and 38-60 (24 fps).
4. Export at 1080x1920, 24 fps. Keep Flow's own sound with short fades.
5. Cover: the kitchen rising from the cup.

---

## Make it your own

Ideas to try:

- Matcha with a green Japandi kitchen
- Tea with a Moroccan kitchen
- Hot chocolate with a cozy cabin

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
