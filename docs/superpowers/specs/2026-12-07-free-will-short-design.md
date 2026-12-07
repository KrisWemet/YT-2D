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
- Every fact stays true; only the conclusion is ours.
- Never contrarian on health or medicine.

## My calls, as proposals to correct

- **Length: 30–40 seconds.** An argument with three pieces of evidence doesn't fit in the old 20–25 seconds. The README house style gets a line saying contrarian Shorts run 30–40 s.
- **The foil is "Joe"**, as in "Average Joe". He's in the same drawing style as the scientist, with thick outlines and flat colours, but shaped to contrast with him: taller, with a T-shirt and a cap instead of a lab coat. His signs are blank in the pictures, and the words are drawn in code with the channel's thumbnail font (Luckiest Guy), so they're sharp and easy to change.
- **The scientist keeps his voice:** ElevenLabs "Chris" through vidIQ.
- **The ending is a dare that loops:** "So who decided you'd keep watching?" runs back into the first line, "You didn't choose to watch this." The last frame matches frame 0.
- **Branching:** the work builds on PR #3's branch (`claude/pigeon-head-bob-short`), which has the tickle and Pisa code, the hook rules and `scripts/tighten.py`. It's merged into this session's branch, and the draft PR targets PR #3's branch, so it shows only this Short.

## Draft script (about 100 words, roughly 35–38 s)

> You didn't choose to watch this. Your brain did, and told you later.
> Touch a hot stove and your hand jumps back before you decide a thing. Your spinal cord did that. You took the credit.
> In 1983, scientists watched brains while people chose when to move. The brain got going about a third of a second before people were aware of deciding.
> In 2008, brain scans guessed simple choices up to seven seconds early. Not perfectly, but better than a coin flip.
> So that feeling of choosing? I think it's just your brain announcing what it already did.
> So who decided you'd keep watching?

The exact wording can change during the fact-check (below). The shape stays: a hook, the stove, Libet, Soon, the opinion, then the dare.

### What happens on screen (a sketch; the builder's beat sheet sets exact timings)

| Line | The scientist (voice) | Joe (signs and faces) |
|---|---|---|
| Hook | Smug, arms crossed | Lounging with a phone, holding up "I CHOSE THIS". Frame 0 is this shot. |
| "Your brain did" | — | His brain pops out in a thought bubble holding a TV remote |
| Stove | Points | Touches the stove, his hand flies back, then he holds up "I MEANT TO DO THAT". An X-ray flash lights up his spinal cord. |
| Libet, 1983 | Holds a clipboard | Wears a wired cap with his finger on a button. A brain-wave line rises, and only after it does his "NOW!" sign pop up, late. |
| Soon, 2008 | — | Lies in a brain scanner. Its screen shows "LEFT" before his "LEFT!" sign appears. A coin flips on "coin flip". |
| Opinion | Leans in | His sign flips to "…?" and he glitches |
| Dare | Raises an eyebrow | Defiantly holds up "I CHOSE TO KEEP WATCHING", which loops back to frame 0 |

## Fact-check (the builder does this first, against primary sources)

| Claim in the script | Source to confirm | What to watch |
|---|---|---|
| The hand pulls back from a hot stove through a spinal reflex, before any decision | A physiology text, e.g. Purves *Neuroscience* (NCBI Bookshelf) on the withdrawal reflex | Don't say "before you feel pain". Sources disagree on that timing. "Before you decide" and "your spinal cord did it" are safe. |
| Libet et al. 1983, *Brain* 106:623: the readiness potential starts about 350 ms before people report being aware of the urge to move | The paper's abstract and a review (e.g. PMC8192467) | "About a third of a second" before awareness, not before the movement |
| Soon et al. 2008, *Nature Neuroscience* 11:543: a simple left/right choice could be decoded from brain activity seconds before awareness, at about 60% accuracy | The paper's abstract | Check the abstract's "up to 10 s" against the commonly quoted 7 s, and use the conservative figure. Keep "not perfectly, but better than a coin flip". |
| The counterargument, for our own records only: Schurger et al. 2012 (*PNAS*) reads the readiness potential as background noise rather than a decision | The paper | Not in the script, the pinned comment or the description. It's written down so the facts stay honest. |

The sources go in the YouTube description, the same way as earlier Shorts.

## What gets built

- **Pictures** (GPT Image 2.5 through Kie.ai, about 10 credits each, about 11–12 pictures, so about 120 credits): 4–5 poses of Joe (smug with a sign, hand jerking off the stove, wired cap at the button, lying in the scanner, glitching or defiant); 2–3 new scientist poses (smug with arms crossed, pointing, raised eyebrow; reuse existing poses where they fit); and props (stove, wired cap with a brain-wave monitor, brain scanner, brain with a remote, coin). Use earlier pictures as references so the style stays consistent.
- **Voice:** one take of "Chris" through vidIQ (under 1,000 characters, at most 28 credits). Trim the pauses in the first seconds with `scripts/tighten.py`, then get word timings with faster-whisper.
- **Code:** `src/freewill/` (Scene, Short, Sfx, sprites, timing) with `FreeWillShort` registered in `Root.tsx`, plus `FreeWillThumb` in `src/thumbs/`. Assets go in `images/freewill/` and `public/freewill/`, following the tickle and Pisa layout.
- **Sound:** synthesized effects for the stove sizzle, a yelp sting, the reflex snap, beeps, the scanner hum and the coin, on their own layer.
- **Packaging:** a thumbnail with Joe holding "I CHOSE THIS" and big text like "YOU DIDN'T CHOOSE THIS"; titles brainstormed and scored with vidIQ (5 credits, no overclaiming); upload details in `publish/upload-details.md`; and README updates (the Short, its storyboard, the contrarian house-style lines and costs).
- **QA:** the existing checks: stills and contact sheets at every beat, the pop scan, `verify.sh`, the last frame matching frame 0, and `tsc --noEmit`. Render in 4K (2160×3840, 60 fps).

## Constraints

- The same pipeline and tools as the first four Shorts: Remotion 4.0.539, Kie.ai, vidIQ, faster-whisper and Python for keying and sound. In this environment opencv and faster-whisper still need installing.
- Keys are never printed or committed. The Kie.ai key is supplied by the environment's proxy.
- Budget: about 120 Kie.ai credits (about 1,005 available) and about 35 vidIQ credits (2,085 available).

## Smaller calls made while checking the design

- Joe's name never appears on screen. It's only a working name for prompts and code.
- No captions are burned in, the same as the first four Shorts. The only words on screen are Joe's signs and short labels such as "0.35 SEC" and "LEFT".
- If the take runs past 40 s, cut words from the Libet and Soon lines before cutting a joke.

## Left to the builder

The exact beat timings, the camera moves, Joe's exact look within the brief above, which existing scientist poses to reuse, the sound design, and the thumbnail layout.
