# Free will Short (the split brain) — beat sheet

Script (140 words, `vo_text.txt`): "Doctors once split a patient's brain in two, and he started making things up without knowing it. It was to treat his seizures. But the strange part came after. Scientists showed each half of his brain a different picture: a chicken claw, and a snowy scene. Then he pointed to matching cards. One hand picked a chicken. The other, a snow shovel. But only one half could talk, and it never saw the snow. So they asked: why the shovel? You'd think he'd say "I don't know." He didn't. "Oh, the chicken claw goes with the chicken, and you need a shovel to clean out the chicken shed." He made up a reason, and believed it. Some scientists think your brain does this all day. It acts first, then invents the reason. So be honest. Why did you keep watching?"

Voice: ElevenLabs premade "Chris" (via vidIQ); the two pauses in the first 6 s were trimmed to 0.28 s with `scripts/tighten.py` (take1_raw.mp3 → take1.mp3). Placed at 0.10 s; take 46.46 s; composition 47.6 s @ 60 fps. Times are composition seconds (`src/freewill/timing.ts`).

Structure: a strange claim with three loops open by 9 s (making what up? / what strange part? / why the shovel?), the experiment told play by play, a "you'd think… he didn't" turn, the punchline quote, the turn to the viewer ("your brain does this all day"), and a question that loops back to frame 0. Joe (red cap) plays the patient; his signs and the hook text are drawn in code with Luckiest Guy.

Hemisphere mapping (from `fact-check.md`): Joe is seen from behind in the experiment, so the viewer's left is Joe's left. The snow scene is on the screen's left panel, the chicken claw on the right; each arrow crosses to the opposite half. The left half (viewer's left) saw the claw, talks, and drives the right hand (chicken); the right half saw the snow and drives the left hand (shovel). The brain is a floating diagram: when Joe turns to face us it keeps the same orientation (talking half still on the viewer's left), so the mouth never jumps sides.

| Time | Words | On screen | Pictures / code | Sound |
|---|---|---|---|---|
| 0.00 | (frame 0) | Joe sits smugly with a snow shovel; a split pink brain floats over his head; "DID YOU KNOW / FREE WILL / ISN'T REAL?" at the top | j_shovel, brain_top (two clipped halves), hook text | soft whoosh |
| 0.82 | "split" | The brain halves jolt apart, with a zip line between them | brain halves, gap 26 → 70 px | unzip, pop |
| 3.42–5.34 | "making things up without knowing it" | A placard pops up beside Joe: "I KNOW WHAT I'M DOING" | code sign | pop |
| 5.48 | "It was" | Hook text and placard slide away; camera pushes in; the scientist walks in from the left with his clipboard; yellow lightning bolts crackle round the brain | g_clip, code bolts | whoosh, zip |
| 6.28 | "seizures" | Bolts fizzle grey and vanish; a check mark pops by the clipboard | code | bloop, click |
| 7.32–9.02 | "But the strange part came after." | Slow push in on Joe and the brain, the edges darken | camera, vignette | sting |
| 9.72 | "Scientists" | Whip pan to the experiment: Joe from behind on his stool, facing a monitor; the brain over his head | j_desk, screen | whoosh |
| 12.12 | "picture" | The monitor flickers on (blank panels) | screen panels | click |
| 13.10–13.70 | "a chicken claw" | Chicken claw on the right panel; an arrow draws from it to the brain's left half; a small claw badge lands on that half | card_chickenfoot, code arrow | pop, cluck, zip |
| 14.30–15.04 | "and a snowy scene" | Snowy house on the left panel; an arrow crosses to the right half; a snowflake badge lands there | card_snow, code arrow | pop, sparkle, zip |
| 15.64 | "Then he pointed" | Camera drops: a table slides in under his hands with a chicken card and a shovel card; swap to the slapping pose | j_slap, card_chicken, card_shovel, code table | whoosh, pop_big |
| 18.68 | "chicken" | His right hand slaps the chicken card; the left half glows | code glow | thud, cluck |
| 20.50 | "shovel" | His left hand slaps the shovel card; the right half glows | code glow | thud, stamp |
| 21.40–22.80 | "only one half could talk" | Camera to the brain; the left half grows a talking mouth | code mouth | bloop |
| 23.40–24.52 | "and it never saw the snow" | A bubble from the left half shows the snowy picture greyed out with a red X | card_snow (greyscale), XMark | pop |
| 25.36 | "So they asked" | Camera back; the scientist leans in from the left | g_lean | whoosh |
| 25.90–26.70 | "why the shovel?" | Big red "?" between the scientist's head and Joe; the shovel card wobbles | code text | pop_big |
| 27.24 | "You'd think" | Joe spins round to face us, standing, holding a blank sign; the table and cards drop away | j_explain | whoosh, pop |
| 28.52 | "I don't know" | Camera pushes in on Joe, brain and sign; the sign reads "I DON'T KNOW" | code sign text | pop |
| 29.48 | "He didn't." | The words crumple into a paper ball that flies off | code | crumple, soft whoosh |
| 30.56–32.44 | "Oh, the chicken claw goes with the chicken" | The left half's mouth talks; a speech bubble above it shows claw → chicken | card_chickenfoot, card_chicken, code arrow | bloop, pop, cluck |
| 33.08–34.82 | "you need a shovel to clean out the chicken shed" | The bubble swaps to shovel → shed; on "shed" Joe's sign: "CHICKEN SHED. OBVIOUSLY." | card_shovel, shed, code sign | pop, stamp, sparkle |
| 35.52–36.38 | "He made up a reason" | The left half scribbles a little "REASON" card, letter by letter | code card | scribble |
| 36.90–37.64 | "and believed it" | The card flies into Joe's open hand; he nods | code card, nod | soft whoosh, tick |
| 38.10 | "Some scientists think" | The sign wipes blank, the card pops away; the scientist nods | code | zip |
| 39.08–40.38 | "your brain does this all day" | Camera to Joe; both brain halves pulse | code glow | bloop |
| 41.02 | "It acts first" | Camera pushes back in; a bag of chips drops into Joe's open hand | snack | pop, gulp |
| 42.18 | "then invents the reason" | The sign pops: "I WAS HUNGRY"; the left half's mouth talks | code sign | pop_big |
| 43.82–44.66 | "So be honest." | Camera pushes in on the scientist's raised eyebrow | camera | soft whoosh |
| 45.26–46.22 | "Why did you keep watching?" | Camera back to Joe, then close on the sign for "watching": "BECAUSE I WANTED TO" | code sign | stamp |
| 47.00–47.60 | (end) | Whip back to the opening: Joe sitting with the shovel, the split brain, the hook text = frame 0 (loop) | j_shovel, hook text | whoosh |
