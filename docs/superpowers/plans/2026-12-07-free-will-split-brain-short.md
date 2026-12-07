# Free Will Short 1, "The split brain": Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce the about-45-second cut-out cartoon Short "The split brain" (`FreeWillShort`), from fact-check to a 4K render, with its thumbnail and upload details.

**Architecture:** The same pipeline as the tickle and Pisa Shorts. AI pictures of each pose and prop are keyed to transparent sprites and measured by a prep script into `src/freewill/sprites.ts`. The voice-over's word timings drive `src/freewill/timing.ts`, and one Remotion scene draws the camera, sprites, signs and effects in code, with sound cues on their own layer.

**Tech Stack:** Remotion 4.0.539 (React, TypeScript), Python 3 (numpy, opencv, Pillow, faster-whisper), Kie.ai GPT Image 2.5 through `images/pigeon/scripts/kie.py`, and the vidIQ voice-over ("Chris").

**Spec:** `docs/superpowers/specs/2026-12-07-free-will-short-design.md`. The script is also in `docs/free-will-series.md`, Short 1.

## Global Constraints

- Composition 1080×1920 at 60 fps, rendered with `--scale=2 --crf=16 --pixel-format=yuv420p` to 2160×3840.
- The voice-over is ElevenLabs "Chris" through vidIQ, placed at `VO_AT = 0.1` s. Take length 40–50 s; `DUR` = the last sound + about 0.8 s.
- The hook text is exactly `DID YOU KNOW FREE WILL ISN'T REAL?`, in Luckiest Guy (`FONT` from `src/thumbs/Thumbs.tsx`), on screen from frame 0. It is not voiced.
- Sign text is drawn in code in Luckiest Guy; the sign pictures are blank. The name "Joe" never appears on screen. No captions are burned in.
- The script is the one in the spec, word for word, except for changes the fact-check (Task 1) records with a reason.
- The last frame matches frame 0, so the Short loops.
- Picture prompts end with the house style block used in `images/tickle/prompts.md`: thick smooth black outlines of even weight, flat colours, isolated on flat `#9BCFFD`, no text, no border, no shadow.
- Keys are never printed or committed. Run `kie.py` with `KIE_API_KEY=dummy`; the proxy injects the real key.
- Budget: at most about 130 Kie.ai credits (13 pictures, retries included) and about 40 vidIQ credits.
- Work on `claude/practical-lamport-q7hocg`, after merging `origin/claude/pigeon-head-bob-short` into it. PR #17 targets that branch.

## Review Focus

1. **The brain halves wired wrong.** Viewers who know the experiment will notice. The snowy scene must sit on Joe's left (it reaches the right half of the brain, which drives his left hand, which picks the shovel), and the chicken foot on his right (left half of the brain, the talking half, right hand, the chicken). Task 6 pins this in constants and checks it in a still.
2. **A pop at the loop seam.** Task 7 compares the first and last frames and fails above a mean difference of 1.5 (0–255 scale).
3. **Text hidden under the Shorts interface.** All text (the hook, signs, labels) has to sit inside the safe box x 60–900, y 220–1450 at 1080×1920. Task 6 checks it in the stills.
4. **Joe drifting between poses** (cap, shirt colour, proportions). Task 3 checks the four Joe poses side by side before keying.
5. **Dead air or rushing in the first seconds.** Task 2 trims pauses before 6 s to 0.28 s and checks the words file.

---

### Task 0: Branch and tools

**Files:**
- Modify: the session branch (a merge commit)

- [ ] **Step 1:** `git fetch origin claude/pigeon-head-bob-short && git merge --no-edit origin/claude/pigeon-head-bob-short`. Expected: a clean merge, because the branch adds only `docs/` files.
- [ ] **Step 2:** `pip install opencv-python-headless faster-whisper` and `npm install`. Expected: `python3 -c "import cv2, faster_whisper"` exits 0.
- [ ] **Step 3:** `npx tsc --noEmit`. Expected: no output, exit 0.
- [ ] **Step 4:** Push. The merge commit is enough; there's nothing else to commit.

### Task 1: Fact-check and the final words

**Files:**
- Create: `images/freewill/fact-check.md`, `images/freewill/vo_text.txt`

**Interfaces:**
- Produces: `images/freewill/vo_text.txt`, the exact narration (one line per script line, no loop markers), used by Task 2.

- [ ] **Step 1:** Confirm each claim in the spec's fact-check table against a primary or authoritative source (Gazzaniga 1998 *Scientific American* "The Split Brain Revisited"; Gazzaniga & LeDoux 1978; Gazzaniga, *Who's in Charge?* 2011). Record each claim, its source URL, the exact wording it supports, and anything the source contradicts.
- [ ] **Step 2:** Confirm the exact patient quote, and which half saw which picture and which hand picked which card. Record them in `fact-check.md`, because Task 6 uses the mapping.
- [ ] **Step 3:** Write `vo_text.txt` from the spec's script, with only the changes the fact-check forces. Each change is listed in `fact-check.md` with its reason.
- [ ] **Step 4:** Check: `wc -w images/freewill/vo_text.txt` gives 125–140 words.
- [ ] **Step 5:** Commit: `Free will Short: fact-check and final narration`.

### Task 2: The voice-over and word timings

**Files:**
- Create: `public/freewill/vo/take1_raw.mp3`, `public/freewill/vo/take1.mp3`, `images/freewill/words.json`

**Interfaces:**
- Consumes: `images/freewill/vo_text.txt`
- Produces: `public/freewill/vo/take1.mp3` (the Short's voice) and `images/freewill/words.json` (`{duration, first_sound, last_sound, pauses[{s,e}], words[{w,s,e}]}`, as written by `words.py`)

- [ ] **Step 1:** Find "Chris" with `vidiq_voiceover_list_voices` (language `en`), then `vidiq_voiceover_generate` with the full text as `script`. Download the MP3 to `take1_raw.mp3`.
- [ ] **Step 2:** `python3 images/pigeon/scripts/words.py public/freewill/vo/take1_raw.mp3 /tmp/words_raw.json`, then `python3 scripts/tighten.py public/freewill/vo/take1_raw.mp3 /tmp/words_raw.json public/freewill/vo/take1.mp3 6 0.28`.
- [ ] **Step 3:** `python3 images/pigeon/scripts/words.py public/freewill/vo/take1.mp3 images/freewill/words.json`.
- [ ] **Step 4:** Check:
  - `duration` is 40–50 s;
  - no pause in `pauses` that starts before 6 s is longer than 0.32 s;
  - the words in `words.json`, lowercased with punctuation removed, match `vo_text.txt` in order, allowing whisper's mishearings of "seizures", "chicken" and "shovel";
  - listen to the quote line: it should read as a confident aside.

  If the take fails, make one new take (at most 28 credits) before changing any words.
- [ ] **Step 5:** Commit: `Free will Short: voice-over and word timings`.

### Task 3: Pictures

**Files:**
- Create: `images/freewill/prompts.md`, `images/freewill/raw/*.png|.json|.prompt.txt`, `images/freewill/keyed/*.png`

**Interfaces:**
- Produces these keyed sprites (transparent PNGs) in `images/freewill/keyed/`:
  - `j_shovel`: Joe sitting on a stool, smug, holding a snow shovel upright, facing three-quarters right; frame 0 and the end.
  - `j_desk`: Joe sitting on a stool, seen from behind three-quarters, facing a screen.
  - `j_slap`: Joe sitting, seen from behind three-quarters like `j_desk`, both arms reaching down and forward, palms flat as if slapping two cards on a table. Seen from behind, his left hand is on the image's left.
  - `j_explain`: Joe standing, confident, one hand raised holding a blank white rectangular sign on a stick, the other hand gesturing.
  - `g_lean`: the scientist leaning in with one eyebrow raised.
  - `brain_top`: a pink cartoon brain seen from directly above, with a clear vertical groove down the middle.
  - `screen`: a desk monitor with a thick black vertical divider down the middle of a blank white screen.
  - `card_chickenfoot`, `card_snow`, `card_chicken`, `card_shovel`: split from one picture, `cards`, which shows four playing-card-sized white cards with thick outlines, in a row and well spaced: a chicken foot, a snowy house with a snowy tree, a whole chicken, a snow shovel.
  - `shed`: a small red wooden chicken shed.
  - `snack`: a bag of chips.

- [ ] **Step 1:** Write `prompts.md` in the format of `images/tickle/prompts.md`.
  - Joe's look, used word for word in every Joe prompt: "a tall simple white guy with a big round head, a small soft body, noodle arms with simple four-finger hands and short legs with rounded feet, flat white fill, small solid black oval eyes, simple curved black eyebrows, no nose, no hair, wearing a bright red baseball cap facing forward and a plain mustard-yellow T-shirt and blue jeans; no glasses, no lab coat".
  - The house style block goes at the end of every prompt.
- [ ] **Step 2:** Generate `j_shovel` first, with `images/tickle/raw/ref_guy.png` as the style reference: `cd images/freewill/raw && KIE_API_KEY=dummy python3 ../../pigeon/scripts/kie.py image j_shovel 2:3 2K j_shovel.prompt.txt ../../tickle/raw/ref_guy.png`.
- [ ] **Step 3:** Generate the other Joe poses with both `j_shovel.png` and `ref_guy.png` as references. Generate the scientist's `g_lean` with `ref_guy.png`. Generate the props (`brain_top`, `screen`, `cards`, `shed`, `snack`) with `ref_guy.png`, at aspect 1:1, except `cards`, which is 3:2.
- [ ] **Step 4 (Review Focus 4):** Put the four Joe pictures side by side with `python3 scripts/sheet.py`, or a one-off PIL grid in the scratchpad. Cap, shirt colour, head size and outline weight must match. Regenerate any that drift, up to 3 retries in all.
- [ ] **Step 5:** Key every picture: `python3 ../pigeon/scripts/key.py raw/X.png keyed/X.png`, with `--no-holes` for `screen`. Split `keyed/cards.png` into the four `card_*` sprites with `cv2.connectedComponentsWithStats` on alpha (the four largest components, ordered left to right), in a small `images/freewill/split_cards.py`.
- [ ] **Step 6:** Check: every sprite in `keyed/` has a transparent border row, and no key-coloured fringe shows on a contact sheet over dark grey. Note the credits used, from the `.json` files, in `prompts.md`.
- [ ] **Step 7:** Commit: `Free will Short: pictures and cut-outs`.

### Task 4: Sprite measurements

**Files:**
- Create: `images/freewill/prep.py`, `images/freewill/sprites.json`, `src/freewill/sprites.ts`, `public/freewill/*.png`

**Interfaces:**
- Produces `src/freewill/sprites.ts`, exporting `K` as const. Every entry has `{w, h, file}`, plus:
  - Joe poses and `g_lean`: `head: [x, y, r]`, `feet: [x, y]` (the same measuring as `images/tickle/prep.py`'s `head_feet`);
  - `j_slap`: `handL: [x, y]`, `handR: [x, y]` (Joe's own left and right hands: the lowest opaque point of each arm on the image's left and right of the body's centre, since the pose is seen from behind);
  - `j_explain`: `sign: [x0, y0, x1, y1]` (the bounding box of the largest near-white region in the upper half);
  - `j_shovel`: `shovel: [x0, y0, x1, y1]` (the bounding box of the shovel blade, the largest non-white non-skin region below the hands; hand-check it on a still);
  - `brain_top`: `mid: number` (the x of the darkest vertical groove between 40% and 60% of the width);
  - `screen`: `left: [x0, y0, x1, y1]`, `right: [x0, y0, x1, y1]` (the two white panel boxes either side of the divider).

- [ ] **Step 1:** Write `prep.py` following `images/tickle/prep.py`: measure, copy to `public/freewill/`, and write `sprites.json` and `src/freewill/sprites.ts` with the header `// generated by images/freewill/prep.py`.
- [ ] **Step 2:** Run `cd images/freewill && python3 prep.py`. Expected: one printed line per sprite, with each measured point inside its sprite's `w×h`.
- [ ] **Step 3:** Draw each measured point and box onto its sprite in a scratch image and look at it. The points should land on the head, feet, hands, sign, blade, groove and panels.
- [ ] **Step 4:** `npx tsc --noEmit`. Expected: exit 0.
- [ ] **Step 5:** Commit: `Free will Short: sprite measurements`.

### Task 5: Beat sheet, timing and sound

**Files:**
- Create: `images/freewill/beats.md`, `src/freewill/timing.ts`, `images/freewill/sfx.py`, `public/freewill/sfx/*.wav`, `src/freewill/Sfx.tsx`

**Interfaces:**
- Consumes: `images/freewill/words.json`
- Produces:
  - `timing.ts`, exporting `FPS = 60`, `VO_AT = 0.1`, `DUR` (a number, in seconds), and `T`, a const object of word times in composition seconds (word start + `VO_AT`). Keys are one per beat word in the beat sheet, named after the word, with a digit suffix for repeats (`split`, `half1`, `seizures`, `strange`, `picture`, `chicken1`, `snowy`, `pointed`, `chicken2`, `shovel1`, `talk`, `snow`, `why`, `know`, `didnt`, `simple`, `shed`, `made`, `believed`, `day`, `invents`, `honest`, `watching`) plus `lNEnd` line ends.
  - `FreeWillSfx: React.FC` in `Sfx.tsx`.

- [ ] **Step 1:** Write `beats.md` in the format of `images/tickle/beats.md`. Use one row per line of the spec's on-screen table, with times from `words.json` + 0.1, the sprites and code used, and the sound cue.
- [ ] **Step 2:** Write `timing.ts` from `words.json`, with the comment header in the style of `src/tickle/timing.ts`.
- [ ] **Step 3:** Write `sfx.py` to synthesize the new one-shots at 48 kHz mono, in the style of `images/hurricane/sfx.py`: `unzip.wav` (0.5 s, rising noise ticks), `sting.wav` (1.0 s, low minor chord swell), `crumple.wav` (0.4 s, crackly noise bursts), `scribble.wav` (0.6 s, band-passed scratch), `cluck.wav` (0.35 s, two pitched blips). Run it.
- [ ] **Step 4:** Write `Sfx.tsx` in the structure of `src/tickle/Sfx.tsx`, with the cue list from `beats.md`. Reuse the `pigeon/sfx` one-shots (`pop`, `pop_big`, `whoosh`, `thud`, `zip`, `bloop`, `stamp`, `sparkle`, `click`) and the new `freewill/sfx` ones, each cue between −30 and −18 dB.
- [ ] **Step 5:** `npx tsc --noEmit`. Expected: exit 0.
- [ ] **Step 6:** Commit: `Free will Short: beat sheet, timing and sound`.

### Task 6: Scene and composition

**Files:**
- Create: `src/freewill/Scene.tsx`, `src/freewill/Short.tsx`
- Modify: `src/Root.tsx` (register `FreeWillShort`)

**Interfaces:**
- Consumes: `K` (Task 4), `T, DUR, FPS, VO_AT` (Task 5), `FreeWillSfx` (Task 5); `camKeys, clamp, ease*, inv, lerp, pop, shake, spring` from `src/pigeon/lib`; `Layer, Pic, Pos, toScreen` from `src/pigeon/world`; `INK, RED` from `src/pigeon/fx`; and `FONT, useFont` from `src/thumbs/Thumbs`.
- Produces: `FreeWillScene: React.FC<{t: number}>` and `FreeWillShort: React.FC`, registered as `<Composition id="FreeWillShort" … durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={1080} height={1920} />`.

- [ ] **Step 1:** Write `Short.tsx` the same as `src/tickle/Short.tsx`, with `freewill/vo/take1.mp3`, and register it in `Root.tsx`.
- [ ] **Step 2:** Write `Scene.tsx` following `src/tickle/Scene.tsx`'s structure: world constants, a `CAM` key list, `IMPACTS`, pose `SWAPS` with squash-and-swap, then one component each for Joe, the scientist, the brain, the screen, the cards, the signs, the thought bubble and the hook text. Fixed decisions:
  - **Hemispheres (Review Focus 1):** `const SNOW_SIDE = 'left'`, the viewer's left, which is Joe's left, since he's seen from behind in `j_desk` and `j_slap`. The brain over his head is drawn as seen from behind too, so its left half is on the viewer's left. The snowy scene goes in `screen.left` and the chicken foot in `screen.right`. Arrows cross over: the snow arrow goes to the right brain half, the chicken-foot arrow to the left half. In the card beat, Joe's left hand (`handL`) slaps `card_shovel` and his right hand slaps `card_chicken`. The talking half (the left half) gets the mouth.
  - **Brain split:** draw `brain_top` twice, each clipped at `K.brain_top.mid`, and separate the halves by 40 px over 0.5 s from `T.split`.
  - **Signs:** a `Sign` component draws text centred in a sign box, auto-fitted in `FONT` to at most two lines. Texts: `I KNOW WHAT I'M DOING`, `I DON'T KNOW` (crumpled at `T.didnt`), `CHICKEN SHED. OBVIOUSLY.`, `REASON`, `I WAS HUNGRY`, `BECAUSE I WANTED TO`.
  - **Hook text:** `DID YOU KNOW FREE WILL ISN'T REAL?` in two lines at the top of the safe box, visible at frame 0. It eases out after the first line and is back, settled, for the last 1.2 s.
  - **Loop:** the camera, poses and props at `t = DUR - 1/FPS` are identical to `t = 0`. The breathing and sway cycles complete a whole number of cycles over `DUR`, as `src/tickle/Scene.tsx` does with `/ DUR`.
- [ ] **Step 3:** `npx tsc --noEmit`. Expected: exit 0.
- [ ] **Step 4:** Stills at every beat: `node scripts/stills.mjs out/qa 0.5 FreeWillShort 0 <one time per beats.md row> <DUR - 0.02>`, then `python3 scripts/sheet.py out/qa out/qa-sheet.jpg 5`. Look at the sheet and check:
  - each beat shows what `beats.md` says;
  - the snowy scene is on the left of the screen, the shovel goes to the left hand, and the chicken foot is on the right (Review Focus 1);
  - all text sits inside x 60–900, y 220–1450, measured on the 0.5-scale stills as x 30–450, y 110–725 (Review Focus 3).

  Fix the scene and repeat until all of them pass.
- [ ] **Step 5:** Commit: `Free will Short: scene and composition`.

### Task 7: Render and QA

**Files:**
- Create: `out/free-will-split-brain-4K.mp4` (not committed), `docs/freewill-storyboard.jpg`

- [ ] **Step 1:** `npx remotion render src/index.ts FreeWillShort out/free-will-split-brain-4K.mp4 --scale=2 --crf=16 --pixel-format=yuv420p`.
- [ ] **Step 2:** `bash scripts/verify.sh out/free-will-split-brain-4K.mp4`. Expected: 2160×3840, 60/1 fps, a frame count of `round(DUR*60)`, audio of `DUR` ±0.05 s, loudness between −21 and −17 LUFS, and peak at or below −1 dBFS.
- [ ] **Step 3 (Review Focus 2):** Extract frame 0 and the last frame at 270×480 grey with ffmpeg and compute their mean absolute difference in a one-liner. Expected: ≤ 1.5.
- [ ] **Step 4:** `python3 scripts/popscan.py out/free-will-split-brain-4K.mp4`. Every flagged frame must be an intended moment (a swap, the unzip, a slap, the crumple). Fix the others in the scene, re-render and re-scan.
- [ ] **Step 5:** `python3 scripts/storyboard.py out/free-will-split-brain-4K.mp4 docs/freewill-storyboard.jpg` with four labelled moments: the split, the two cards, the chicken shed, and frame 0.
- [ ] **Step 6:** Commit: `Free will Short: 4K render checks and storyboard`.

### Task 8: Packaging and docs

**Files:**
- Modify: `src/thumbs/Thumbs.tsx` (add `FreeWillThumb`), `src/Root.tsx` (register the still), `publish/upload-details.md`, `README.md`
- Create: `thumbnails/free-will-split-brain-thumbnail.jpg`

- [ ] **Step 1:** Add `FreeWillThumb: React.FC` in the style of `TickleThumb`: Joe from `j_shovel`, the split brain, and `DID YOU KNOW FREE WILL ISN'T REAL?`. Register it as `<Still id="FreeWillThumb" … width={1080} height={1920} />`. Render it with `npx remotion still src/index.ts FreeWillThumb out/free-will-thumb.png` and save a JPG (quality 92) to `thumbnails/`.
- [ ] **Step 2:** Titles: `vidiq_generate_titles` for the script, then `vidiq_score_title` on the best 3. Reject any title with "proof", "proves" or "science says". Keep the winner and the runner-up.
- [ ] **Step 3:** Add a "Free will 1: The split brain" section to `publish/upload-details.md`, in the format of the existing sections: file, thumbnail, title, a description with the fact-check sources, hashtags and tags.
- [ ] **Step 4:** README:
  - add the Short to "Finished Shorts", with the storyboard, script, story and sources;
  - add to the house style: contrarian Shorts run about 45 s; "Did you know" is allowed as on-screen hook text; a new loop always opens before the last one closes; a silent foil carries the opposing belief; never contrarian on health or medicine;
  - add a cost column;
  - add the render and still commands for `FreeWillShort` and `FreeWillThumb`.
- [ ] **Step 5:** `npx tsc --noEmit` (exit 0), and check `git status` shows no `out/` files staged.
- [ ] **Step 6:** Commit: `Free will Short: thumbnail, upload details and README`. Push, and update PR #17's title and description to say the Short is built.
