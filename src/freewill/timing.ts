// Beat times in composition seconds (voice at VO_AT = 0.1 s). Word times from faster-whisper (images/freewill/words.json) + 0.1.
// Take 1, pauses in the first 6 s trimmed to 0.28 s. The last word ends at 46.22; the tail holds Joe's last sign, then settles into frame 0 (loop).
export const FPS = 60;
export const VO_AT = 0.1;
export const DUR = 47.6;
/** Whole-mix gain (voice and effects), dB: brings the mix to about -19 LUFS (the first render measured -16.5). */
export const MIX_DB = -2.5;
export const T = {
  // Doctors once split a patient's brain in two, and he started making things up without knowing it.
  doctors: 0.1, split: 0.82, brain1: 1.72, two: 2.28, making: 3.42, things: 3.82, knowing: 4.72, l1End: 5.34,
  // It was to treat his seizures. But the strange part came after.
  it1: 5.48, treat: 5.88, seizures: 6.28, but1: 7.32, strange: 7.64, after: 8.58, l2End: 9.02,
  // Scientists showed each half of his brain a different picture: a chicken claw, and a snowy scene.
  scientists: 9.72, showed: 10.0, half1: 10.66, picture: 12.12, chicken1: 13.1, claw1: 13.38, snowy: 14.3, scene: 14.68, l3End: 15.04,
  // Then he pointed to matching cards. One hand picked a chicken. The other, a snow shovel.
  then: 15.64, pointed: 15.92, cards: 16.78, one1: 17.78, chicken2: 18.68, other: 19.52, snow1: 20.18, shovel1: 20.5, l4End: 20.78,
  // But only one half could talk, and it never saw the snow. So they asked: why the shovel?
  but2: 21.26, only: 21.4, half2: 21.98, talk: 22.42, never: 23.4, snow2: 24.2, so1: 25.0, asked: 25.36, why1: 25.9, shovel2: 26.38, l5End: 26.7,
  // You'd think he'd say "I don't know." He didn't.
  youd: 27.24, say: 27.8, dont: 28.52, know: 28.62, didnt: 29.48, l6End: 30.04,
  // "Oh, the chicken claw goes with the chicken, and you need a shovel to clean out the chicken shed."
  oh: 30.56, chicken3: 31.06, claw2: 31.4, goes: 31.66, chicken4: 32.2, need: 33.08, shovel3: 33.34, clean: 33.86, chicken5: 34.32, shed: 34.54, l7End: 34.82,
  // He made up a reason, and believed it.
  he2: 35.4, made: 35.52, reason1: 36.08, believed: 36.9, l8End: 37.64,
  // Some scientists think your brain does this all day. It acts first, then invents the reason.
  some: 38.1, think: 38.6, brain2: 39.08, day: 40.04, acts: 41.02, first: 41.28, invents: 42.18, reason2: 42.88, l9End: 43.2,
  // So be honest. Why did you keep watching?
  so2: 43.82, honest: 44.38, why2: 45.26, keep: 45.72, watching: 45.88, l10End: 46.22,
} as const;
