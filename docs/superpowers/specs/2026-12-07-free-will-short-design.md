# Design: the free will Short (first contrarian Short)

Date: 2026-12-07 · Status: approved (Script 1, "The split brain")

## Why

The science channel ("Weird questions. Real science.", the cut-out cartoon Shorts) wants **more comments and shares**. The new direction is contrarian Shorts: each one takes the side most people instinctively reject and argues it with real evidence. It argues; it doesn't referee. The first topic is **"Is free will real?"**, and the Short's answer is **no**. It's the first of three free will Shorts for December; all three scripts are in `docs/free-will-series.md`.

## Goals

- A Short that makes viewers want to argue back in the comments and send it to a friend.
- One clear side, argued confidently, built on true and sourced facts.
- A recurring foil character who can come back in every contrarian Short.

## Non-goals

- No pinned comment presenting the other side. The owner decided against it.
- No change to the channel name, banner, picture or description in this piece of work.
- Building Scripts 2 and 3. They're stored in `docs/free-will-series.md` and get their own builds later this month.
- No changes to the Night Guard work.

## Anti-goals (these would make it a failure even if it renders fine)

- **Stating a falsehood or overclaiming the science.** The facts must be ones a well-read commenter can't knock down. The conclusion is the scientist's opinion ("I think…"), never "science proved free will is fake". Titles follow the same rule: no "proof" and no "science says".
- **A contrarian take on health or medicine.** The format is for the mind, philosophy and everyday beliefs only. A wrong health take can hurt people and runs into YouTube's misinformation rules.
- **A lecture.** If the foil isn't doing something funny at every beat, it's become a lecture.
- A voiced "comment below" or other call to action. Comments should come from the take itself.

## Approaches considered

1. **The scientist argues alone**, like the first four Shorts. Cheapest, with about 7–8 pictures and one voice, but it gives viewers nobody to side with.
2. **A debate with a foil who doesn't speak. Chosen.** A new "common sense" character holds up signs with the normal belief and gets taken apart at every beat. Viewers who agree with him defend him in the comments, there's still only one voice, and he can come back as the running gag for later contrarian Shorts. It costs about 4–5 extra pictures and more animation.
3. **A full spoken debate**, with a second voice for the foil. Strongest for comments, but it means two voice-overs and timing two speakers, the back-and-forth eats into the running time, and it's easy for it to look like we stacked the deck.

The owner picked approach 2.

## Decided by the owner

- The topic is free will, and the Short's answer is that it isn't real.
- The Short takes the side against what most people believe, not the safest side.
- The evidence is real experiments. Script 1 uses the split-brain experiment and Script 2 the brain-scan studies. The stove reflex the owner suggested is kept as a spare beat in `docs/free-will-series.md`.
- Approach 2: a foil who doesn't speak, plus the scientist's voice.
- No pinned comment with the counterargument.
- "Did you know free will isn't real?" is the hook.
- Open loops, with a new loop always opened before the last one closes, and a storytelling framework copied from outlier videos in the weird-science niche.
- A little longer than the earlier Shorts, for watch time, without losing retention.
- **Script 1, "The split brain"**, out of three options. The other two are kept for later in the month.
- Every fact stays true; only the conclusion is ours.
- Never contrarian on health or medicine.

## My calls, as proposals to correct

- **Length: about 45 seconds.** The weird-science outliers we studied run 40–60 s, so about 45 s is longer than the earlier 20–25 s Shorts without being long.
- **"Did you know free will isn't real?" is on screen, not voiced.** Every outlier opens its voice-over on a strange scene, so the voice starts with the split brain, and the hook line sits as big text from frame 0 (and in the title). The README house style currently bans "Did you know"; it gets an exception for this format, along with the loop rule.
- **The foil is "Joe"**, as in "Average Joe". He's in the same drawing style as the scientist, with thick outlines and flat colours, but shaped to contrast with him: taller, with a T-shirt and a cap instead of a lab coat. **In this Short he plays the patient**, as a cartoon re-enactment. His signs are blank in the pictures, and the words are drawn in code with the channel's thumbnail font (Luckiest Guy), so they're sharp and easy to change.
- **One voice:** ElevenLabs "Chris" through vidIQ reads everything, including the patient's quote.
- **The ending is a question that loops:** "So be honest. Why did you keep watching?" and the last frame matches frame 0.
- **Branching:** the work builds on PR #3's branch (`claude/pigeon-head-bob-short`), which has the tickle and Pisa code, the hook rules and `scripts/tighten.py`. It's merged into this session's branch, and the draft PR targets PR #3's branch, so it shows only this Short.

## Script 1: "The split brain" (133 words, about 45 s)

The storytelling framework is copied from the biggest free-will outlier, a split-brain story (9.9M views, 122× its channel's usual), told play by play like "The Crying Crocodile Experiment" (3M views, 50×): one real experiment, step by step, a "you'd think X, but" turn, and a punchline quote.

> Doctors once split a patient's brain in two, and he started making things up without knowing it. *(① opens: making what up?)*
> It was to stop his seizures. But the strange part came after. *(② opens: what strange part?)*
> Scientists showed each half of his brain a different picture: a chicken foot, and a snowy scene.
> Then he pointed to matching cards. One hand picked a chicken. The other, a snow shovel.
> But only one half could talk, and it never saw the snow. So they asked: why the shovel? *(③ opens)*
> You'd think he'd say "I don't know." He didn't.
> "Oh, that's simple. You need a shovel to clean out the chicken shed." *(③ closes)*
> He made up a reason, and believed it. *(① and ② close)*
> Some scientists think your brain does this all day. It acts first, then invents the reason. *(④ opens: does mine?)*
> So be honest. Why did you keep watching? *(loops back to frame 0)*

"Some" was added to "Some scientists think" during the fact-check: the interpreter idea is Gazzaniga's theory, not settled science.

### What happens on screen (a sketch; the builder's beat sheet sets exact timings)

Frame 0 and the last frame: Joe sits smugly holding a snow shovel, with a cartoon brain split in two floating over his head, and the big text "DID YOU KNOW FREE WILL ISN'T REAL?".

| Line | On screen |
|---|---|
| "Doctors once split a patient's brain in two" | The brain over Joe's head unzips into two halves |
| "making things up without knowing it" | Joe holds up "I KNOW WHAT I'M DOING" |
| "to stop his seizures" | Little lightning bolts around the brain fizzle out; the scientist ticks his clipboard |
| "But the strange part came after" | The camera pushes in; an ominous sting |
| "each half… a different picture" | Joe faces a screen with a divider down the middle: a snowy scene on his left, a chicken foot on his right. Arrows show each picture going to the opposite half of the brain. |
| "One hand picked a chicken. The other, a snow shovel." | Cards on the table; his right hand slaps the chicken, his left hand slaps the shovel |
| "only one half could talk… never saw the snow" | The talking half gets a mouth; the snowy picture greys out for it |
| "why the shovel?" | The scientist leans in; a big "?" over the shovel |
| "You'd think he'd say 'I don't know.' He didn't." | An "I DON'T KNOW" sign appears and gets crumpled |
| "You need a shovel to clean out the chicken shed." | Joe, totally confident, with "CHICKEN SHED. OBVIOUSLY." and a chicken shed in a thought bubble |
| "He made up a reason, and believed it." | The talking half scribbles a "REASON" card and hands it over; Joe nods |
| "your brain does this all day" | Quick everyday gag: Joe grabs a snack, and only then a sign pops up: "I WAS HUNGRY" |
| "Why did you keep watching?" | The scientist raises an eyebrow at the camera; Joe holds up "BECAUSE I WANTED TO", then everything settles back into frame 0 |

## Fact-check (the builder does this first, against primary sources)

| Claim in the script | Source to confirm | What to watch |
|---|---|---|
| Split-brain surgery (cutting the corpus callosum) was done to stop severe epilepsy seizures | Gazzaniga, "The Split Brain Revisited", *Scientific American* 1998; general reviews | "Split in two" is the standard plain description; the cartoon unzips the brain |
| A split-brain patient (P.S.) was shown a chicken claw in one visual field and a snow scene in the other, picked a chicken and a snow shovel, and explained "you need a shovel to clean out the chicken shed" | Gazzaniga & LeDoux 1978, *The Integrated Mind*; Gazzaniga 1998 | Use the exact quote. The left hemisphere (talking) saw the chicken claw; the right hemisphere saw the snow, and the left hand (right hemisphere) picked the shovel. Don't give a year or an age in the voice-over unless the source confirms it. |
| Only the left half could talk | The same sources | This was true for this patient's speech |
| The brain "acts first, then invents the reason", all day | Gazzaniga's "interpreter" theory (e.g. *Who's in Charge?*, 2011) | Keep "Some scientists think". It's a theory built on these experiments. |

The sources go in the YouTube description, the same way as earlier Shorts. The free-will counterargument (Schurger et al. 2012) stays in our records for the series, since Script 2 uses the brain-scan studies.

## What gets built

- **Pictures** (GPT Image 2.5 through Kie.ai, about 10 credits each, about 9–10 pictures, so about 100 credits):
  - Joe, 4 poses: sitting smugly holding a snow shovel (frame 0 and the end); sitting at a desk facing a screen; reaching with both hands to slap two cards; confidently explaining while holding a blank sign.
  - The scientist: one new pose (raised eyebrow, leaning in to ask). Reuse the clipboard pose from the pigeon Short.
  - Props: a cartoon brain seen from above, so code can split it into two halves; a desk screen with a divider; one sheet with the four cards (chicken foot, snowy scene, chicken, snow shovel), split into separate sprites in code; a chicken shed; a snack.
  - Use earlier pictures as references so the style stays consistent. The signs, arrows, "?" marks, lightning bolts and the "DID YOU KNOW…" text are drawn in code.
- **Voice:** one take of "Chris" through vidIQ (under 1,000 characters, at most 28 credits). Trim the pauses in the first seconds with `scripts/tighten.py`, then get word timings with faster-whisper.
- **Code:** `src/freewill/` (Scene, Short, Sfx, sprites, timing) with `FreeWillShort` registered in `Root.tsx`, plus `FreeWillThumb` in `src/thumbs/`. Assets go in `images/freewill/` and `public/freewill/`, following the tickle and Pisa layout.
- **Sound:** synthesized effects for the unzip, the seizure fizzle, the ominous sting, card slaps, the crumple, a chicken cluck, a pen scribble and pops, on their own layer.
- **Packaging:** a thumbnail with Joe, the shovel and the split brain under "DID YOU KNOW FREE WILL ISN'T REAL?" (or a shorter version if it scores better); titles brainstormed and scored with vidIQ (5 credits, no overclaiming); upload details in `publish/upload-details.md`; and README updates (the Short, its storyboard, the contrarian house-style lines and costs).
- **QA:** the existing checks: stills and contact sheets at every beat, the pop scan, `verify.sh`, the last frame matching frame 0, and `tsc --noEmit`. Render in 4K (2160×3840, 60 fps).

## Constraints

- The same pipeline and tools as the first four Shorts: Remotion 4.0.539, Kie.ai, vidIQ, faster-whisper and Python for keying and sound. In this environment opencv and faster-whisper still need installing.
- Keys are never printed or committed. The Kie.ai key is supplied by the environment's proxy.
- Budget: about 100 Kie.ai credits (about 1,005 available) and about 35 vidIQ credits (about 1,995 available).

## Smaller calls made while checking the design

- Joe's name never appears on screen. It's only a working name for prompts and code.
- No captions are burned in, the same as the first four Shorts. The only words on screen are the hook text, Joe's signs and short labels.
- If the take runs past 50 s, trim the setup lines (seizures, pictures) before cutting a joke or a loop.

## Left to the builder

The exact beat timings, the camera moves, Joe's exact look within the brief above, which existing scientist poses to reuse, the sound design, and the thumbnail layout.
