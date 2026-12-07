# Design: the free will Short (first contrarian Short)

Date: 2026-12-07 · Status: draft, waiting for approval

## Why

The science channel ("Weird questions. Real science.", the cut-out cartoon Shorts) wants **more comments and shares**. The new direction is contrarian Shorts: each one takes the side most people instinctively reject and argues it with real evidence. It argues; it doesn't referee. The first topic is **"Is free will real?"**, and the Short's answer is **no**.

## Goals

- A Short that makes viewers want to argue back in the comments and send it to a friend.
- One clear side, argued confidently, built on true and sourced facts.
- A recurring foil character who can come back in every contrarian Short.

## Non-goals

- No pinned comment presenting the other side. The owner decided against it.
- No change to the channel name, banner, picture or description in this piece of work.
- No series plan or topic list beyond this Short. That can come after we see how it does.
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
- The evidence includes pain and reflexes: your body reacts before "you" do.
- Approach 2: a foil who doesn't speak, plus the scientist's voice.
- No pinned comment with the counterargument.
- The same form as the earlier Shorts, opening with "Did you know free will isn't real?"
- Open loops, with a new loop always opened before the last one closes.
- Every fact stays true; only the conclusion is ours.
- Never contrarian on health or medicine.

## My calls, as proposals to correct

- **Length: about 25–30 seconds,** close to the earlier Shorts. Two pieces of evidence (the brain scans and the stove) fit in that; Libet 1983 is left out to keep it there.
- **"Did you know" is allowed for contrarian Shorts.** The README house style currently bans it, so it gets an exception line for this format, along with the rule about opening a loop before closing the last.
- **The foil is "Joe"**, as in "Average Joe". He's in the same drawing style as the scientist, with thick outlines and flat colours, but shaped to contrast with him: taller, with a T-shirt and a cap instead of a lab coat. His signs are blank in the pictures, and the words are drawn in code with the channel's thumbnail font (Luckiest Guy), so they're sharp and easy to change.
- **The scientist keeps his voice:** ElevenLabs "Chris" through vidIQ.
- **The ending is a dare that loops:** "So who decided you'd keep watching?" runs back into the first line, "You didn't choose to watch this." The last frame matches frame 0.
- **Branching:** the work builds on PR #3's branch (`claude/pigeon-head-bob-short`), which has the tickle and Pisa code, the hook rules and `scripts/tighten.py`. It's merged into this session's branch, and the draft PR targets PR #3's branch, so it shows only this Short.

## Script (about 80 words, roughly 26–28 s)

It uses the same form as the earlier Shorts: a "Did you know" claim, then open loops, then a dare that loops back to the start. The owner's rule is that **a new loop opens before the last one closes**, so there's always an unanswered question on screen.

> **Did you know free will isn't real?**
> Brain scans can spot your choice up to seven seconds before you know you've made it. *(loop A opens: how?)*
> And you've already felt this happen, on a hot stove. *(loop B opens before A closes: what does a stove have to do with it?)*
> People in a scanner picked left or right, and their brains gave it away early. Not every time, but better than a coin flip. *(A closes)*
> And that stove? Your hand jumped back before you decided anything. Your spinal cord did it. You took the credit. *(B closes)*
> So who decided you'd keep watching? *(the dare opens a new loop, and the Short starts again: "Did you know free will isn't real?")*

| Time (roughly) | Loop A: the brain scans | Loop B: the stove | The dare |
|---|---|---|---|
| 0–2 s | the claim | | |
| 2–7 s | **opens** | | |
| 7–10 s | open | **opens** | |
| 10–17 s | **closes** | open | |
| 17–24 s | | **closes** | |
| 24–27 s | | | **opens**, then loops to frame 0 |

The exact wording can change during the fact-check (below). The loop order stays.

### What happens on screen (a sketch; the builder's beat sheet sets exact timings)

| Line | The scientist (voice) | Joe (signs and faces) |
|---|---|---|
| "Did you know free will isn't real?" | Smug, arms crossed | Lounging with a phone, holding up "I CHOSE THIS". Frame 0 is this shot. |
| "…seven seconds before you know" | Taps a brain scan picture | A big "7 SEC" stopwatch pops up over Joe, who frowns |
| "…on a hot stove" | Points | Joe hovers a finger over a glowing stove, then the camera cuts away before he touches it, leaving the loop open |
| Scanner, left or right | Holds a clipboard | Joe lies in a brain scanner. Its screen shows "LEFT" before his "LEFT!" sign pops up. |
| "better than a coin flip" | Shrugs | A coin flips and lands near the screen |
| "And that stove?" | Gestures back | Back to the stove: Joe touches it, his hand flies back, and an X-ray flash lights up his spinal cord. He holds up "I MEANT TO DO THAT". |
| "You took the credit" | Deadpan | Joe bows with a trophy that says "ME" |
| "So who decided you'd keep watching?" | Raises an eyebrow | Defiantly holds up "I CHOSE TO KEEP WATCHING", which loops back to frame 0's "I CHOSE THIS" |

## Fact-check (the builder does this first, against primary sources)

| Claim in the script | Source to confirm | What to watch |
|---|---|---|
| The hand pulls back from a hot stove through a spinal reflex, before any decision | A physiology text, e.g. Purves *Neuroscience* (NCBI Bookshelf) on the withdrawal reflex | Don't say "before you feel pain". Sources disagree on that timing. "Before you decide" and "your spinal cord did it" are safe. |
| Soon et al. 2008, *Nature Neuroscience* 11:543: a simple left/right choice could be decoded from brain activity seconds before awareness, at about 60% accuracy | The paper's abstract | Check the abstract's "up to 10 s" against the commonly quoted 7 s, and use the conservative figure. Keep "up to", "left or right" and "not every time, but better than a coin flip", which together keep the hook line honest. |
| The counterargument, for our own records only: Schurger et al. 2012 (*PNAS*) reads the readiness potential (Libet's signal, which the Soon study builds on) as background noise rather than a decision | The paper | Not in the script, the pinned comment or the description. It's written down so the facts stay honest. |

The sources go in the YouTube description, the same way as earlier Shorts.

## What gets built

- **Pictures** (GPT Image 2.5 through Kie.ai, about 10 credits each, about 10–11 pictures, so about 110 credits): 4–5 poses of Joe (smug with a sign, hand jerking off the stove, lying in the scanner, bowing with a trophy, defiant with a sign); 2–3 new scientist poses (smug with arms crossed, pointing, raised eyebrow; reuse existing poses where they fit); and props (stove, brain scanner with a screen, coin, trophy). The stopwatch, the X-ray flash and all the sign text are drawn in code. Use earlier pictures as references so the style stays consistent.
- **Voice:** one take of "Chris" through vidIQ (under 1,000 characters, at most 28 credits). Trim the pauses in the first seconds with `scripts/tighten.py`, then get word timings with faster-whisper.
- **Code:** `src/freewill/` (Scene, Short, Sfx, sprites, timing) with `FreeWillShort` registered in `Root.tsx`, plus `FreeWillThumb` in `src/thumbs/`. Assets go in `images/freewill/` and `public/freewill/`, following the tickle and Pisa layout.
- **Sound:** synthesized effects for the stove sizzle, a yelp sting, the reflex snap, beeps, the scanner hum and the coin, on their own layer.
- **Packaging:** a thumbnail with Joe holding "I CHOSE THIS" and big text like "YOU DIDN'T CHOOSE THIS"; titles brainstormed and scored with vidIQ (5 credits, no overclaiming); upload details in `publish/upload-details.md`; and README updates (the Short, its storyboard, the contrarian house-style lines and costs).
- **QA:** the existing checks: stills and contact sheets at every beat, the pop scan, `verify.sh`, the last frame matching frame 0, and `tsc --noEmit`. Render in 4K (2160×3840, 60 fps).

## Constraints

- The same pipeline and tools as the first four Shorts: Remotion 4.0.539, Kie.ai, vidIQ, faster-whisper and Python for keying and sound. In this environment opencv and faster-whisper still need installing.
- Keys are never printed or committed. The Kie.ai key is supplied by the environment's proxy.
- Budget: about 110 Kie.ai credits (about 1,005 available) and about 35 vidIQ credits (2,085 available).

## Smaller calls made while checking the design

- Joe's name never appears on screen. It's only a working name for prompts and code.
- No captions are burned in, the same as the first four Shorts. The only words on screen are Joe's signs and short labels such as "0.35 SEC" and "LEFT".
- If the take runs past 30 s, cut words from the scanner line before cutting a joke or a loop.

## Left to the builder

The exact beat timings, the camera moves, Joe's exact look within the brief above, which existing scientist poses to reuse, the sound design, and the thumbnail layout.
