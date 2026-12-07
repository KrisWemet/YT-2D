import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {K} from './sprites';
import {S as PK} from '../pigeon/sprites';
import {T, DUR} from './timing';
import {END_AT} from './Sfx';
import {textEm} from './fontMetrics';
import {camKeys, clamp, easeInCubic, easeInOutCubic, easeInOutSine, easeOutBack, easeOutCubic, inv, key, lerp, pop, shake, spring, wobble} from '../pigeon/lib';
import {Layer, Pic, Pos} from '../pigeon/world';
import {INK, RED} from '../pigeon/fx';
import {FONT} from '../thumbs/Thumbs';

type Cam = {x: number; y: number; z: number};
type Pt = {x: number; y: number};
type Side = 'left' | 'right';

// ---------------------------------------------------------------- the experiment's facts (images/freewill/fact-check.md)
// Joe is seen from behind in j_desk and j_slap, so the viewer's left is Joe's left. The brain over his head is drawn
// as seen from behind too, so its left half is on the viewer's left.
const SNOW_SIDE = 'left' as const; // the snowy scene is in Joe's left visual field (the screen's left panel)
const other = (s: Side): Side => (s === 'left' ? 'right' : 'left');
const CLAW_SIDE = other(SNOW_SIDE); // the chicken claw is in the right visual field
const SNOW_HALF = other(SNOW_SIDE); // each picture crosses to the opposite half: the snow reaches the right half
const CLAW_HALF = other(CLAW_SIDE); // and the claw reaches the left half
const SHOVEL_HAND = 'handL' as const; // the right half (saw the snow) drives Joe's left hand: the shovel
const CHICKEN_HAND = 'handR' as const; // the left half (saw the claw) drives his right hand: the chicken
const TALKING_HALF = 'left' as const; // speech is in the left half, which never saw the snow

// ---------------------------------------------------------------- world (depth-1000 plane)
const YG = 1540; // floor line (feet)
const HEADR = 116; // every character's head radius, world px
const AX = 600; // Joe's feet in the opening (frame 0)
const JX = 2330; // Joe's feet in the experiment
type JName = 'j_shovel' | 'j_desk' | 'j_slap' | 'j_explain';
const jS = (n: JName) => HEADR / K[n].head[2];
const jAt = (n: JName, fx: number, px: number, py: number): Pt => ({x: fx + (px - K[n].feet[0]) * jS(n), y: YG + (py - K[n].feet[1]) * jS(n)});
const WHIP1 = T.scientists; // mid-whip to the experiment
const WHIP2 = END_AT + 0.17; // mid-whip back to frame 0
const SWAPS: Array<[number, JName, number]> = [
  [0, 'j_shovel', AX],
  [WHIP1, 'j_desk', JX],
  [T.pointed, 'j_slap', JX],
  [T.youd + 0.1, 'j_explain', JX],
  [WHIP2, 'j_shovel', AX],
];
const isWhip = (t0: number) => t0 === WHIP1 || t0 === WHIP2;
const swapIndex = (t: number) => {
  let i = 0;
  while (i + 1 < SWAPS.length && t >= SWAPS[i + 1][0]) i++;
  return i;
};
/** Whole cycles over DUR, so idle motion loops cleanly. */
const cyc = (t: number, n: number, ph = 0) => Math.sin((2 * Math.PI * n * t) / DUR + ph);
const live = (t: number, a: number, b: number) => t >= a && t < b;

// brain
const BH = 280;
const BS = BH / K.brain_top.h;
const brainHome = (n: JName, fx: number): Pt => {
  const p = K[n];
  const top = n === 'j_explain' ? p.head[1] - 1.22 * p.head[2] : 0;
  const h = jAt(n, fx, p.head[0], top);
  return {x: h.x + (n === 'j_explain' ? -22 : 0), y: h.y - 30 - BH / 2};
};
const brainAt = (t: number): Pt => {
  const i = swapIndex(t);
  const cur = brainHome(SWAPS[i][1], SWAPS[i][2]);
  const bob = 7 * cyc(t, 18);
  if (i === 0 || isWhip(SWAPS[i][0])) return {x: cur.x, y: cur.y + bob};
  const prev = brainHome(SWAPS[i - 1][1], SWAPS[i - 1][2]);
  const u = spring(t - SWAPS[i][0], 2.4, 0.55);
  return {x: lerp(prev.x, cur.x, u), y: lerp(prev.y, cur.y, u) + bob};
};
const G0 = 26;
const G1 = 70;
const gapAt = (t: number) => {
  if (t < T.split) return G0;
  if (t < END_AT + 0.1) return G0 + (G1 - G0) * spring(t - T.split, 2.2, 0.4);
  return G1 - (G1 - G0) * easeInOutCubic(clamp((t - END_AT - 0.1) / 0.3));
};
const halfAt = (side: Side, t: number): Pt => {
  const b = brainAt(t);
  const g = gapAt(t);
  const {mid, w} = K.brain_top;
  const cx = side === 'left' ? (mid / 2 - w / 2) * BS - g / 2 : ((mid + w) / 2 - w / 2) * BS + g / 2;
  return {x: b.x + cx, y: b.y};
};

// monitor (the experiment), hung above Joe's head
const SS = 0.385;
const SCR_CLIP = 905; // sprite rows kept: the frame, not the stand
const BRAIN_B = brainHome('j_desk', JX);
const SX0 = BRAIN_B.x - (K.screen.w * SS) / 2;
const SY0 = 60;
const panel = (side: Side) => {
  const b = K.screen[side];
  return {x0: SX0 + b[0] * SS, y0: SY0 + b[1] * SS, x1: SX0 + b[2] * SS, y1: SY0 + b[3] * SS};
};

// cards under Joe's hands, a table, his open palm, his sign
const HAND = {handL: jAt('j_slap', JX, K.j_slap.handL[0], K.j_slap.handL[1]), handR: jAt('j_slap', JX, K.j_slap.handR[0], K.j_slap.handR[1])};
const TABLE_Y = Math.max(HAND.handL.y, HAND.handR.y) + 14;
const PALM = jAt('j_explain', JX, K.j_explain.palm[0], K.j_explain.palm[1]);

// scientist
type SName = 'g_clip' | 'g_lean';
const SCI = {g_clip: PK.g_clip, g_lean: K.g_lean};
const sS = (n: SName) => HEADR / SCI[n].head[2];
const SXA = 200; // in the opening (clipboard)
const SXB = 1880; // in the experiment (leaning in)
const SCI_HEAD_B = {x: SXB + (K.g_lean.head[0] - K.g_lean.feet[0]) * sS('g_lean'), y: YG + (K.g_lean.head[1] - K.g_lean.feet[1]) * sS('g_lean')};
const CLIPBOARD = {x: SXA + (320 - PK.g_clip.feet[0]) * sS('g_clip'), y: YG + (1040 - PK.g_clip.feet[1]) * sS('g_clip')};

// ---------------------------------------------------------------- camera [t, x, y, k]
/** Close on Joe facing us: the sign's text area ends at screen x 900 (Shorts safe box). */
const SIGN_W = 0.8; // share of the sign board's width the words may use
const SIGN_TEXT_R = jAt('j_explain', JX, (K.j_explain.sign[0] + K.j_explain.sign[2]) / 2 + ((K.j_explain.sign[2] - K.j_explain.sign[0]) * SIGN_W) / 2, 0).x;
const SIGN_CAM = {k: 1.4, x: SIGN_TEXT_R - (900 - 540) / 1.4};
const SIGN_CLOSE = {k: 1.8, x: SIGN_TEXT_R - (900 - 540) / 1.8}; // the last sign: brain, face and sign only
const BRAIN_SLAP = brainHome('j_slap', JX);
const CAM: Array<[number, number, number, number, ((u: number) => number)?]> = [
  [0, 540, 960, 1.0], // frame 0: hook text, Joe, the split brain
  [T.it1 - 0.1, 540, 960, 1.0],
  [T.it1 + 0.5, 430, 1120, 1.22], // the scientist walks in; seizures
  [T.but1, 434, 1116, 1.24],
  [9.55, 465, 930, 1.6, easeInOutSine], // "the strange part": slow push in
  [9.9, BRAIN_B.x, 800, 1.15], // whip to the experiment
  [T.then - 0.05, BRAIN_B.x, 790, 1.2],
  [T.pointed + 0.25, JX, 950, 1.12], // down to the cards
  [T.but2 + 0.05, JX, 950, 1.12],
  [T.only + 0.35, BRAIN_SLAP.x - 60, BRAIN_SLAP.y - 40, 1.6], // the talking half
  [T.so1, BRAIN_SLAP.x - 60, BRAIN_SLAP.y - 40, 1.64],
  [T.asked + 0.3, 2230, 1060, 1.0], // the scientist asks
  [T.youd - 0.05, 2230, 1060, 1.0],
  [T.youd + 0.35, 2300, 1000, 1.0], // Joe turns round
  [T.dont - 0.3, 2300, 1000, 1.0],
  [T.dont + 0.1, SIGN_CAM.x, 860, SIGN_CAM.k], // "I DON'T KNOW": in on Joe, his brain and his sign
  [T.oh, SIGN_CAM.x, 860, SIGN_CAM.k],
  [T.oh + 0.3, SIGN_CAM.x, 820, SIGN_CAM.k], // the quote: bubble, brain, sign, then the REASON card
  [T.some - 0.1, SIGN_CAM.x, 820, SIGN_CAM.k],
  [T.some + 0.4, 2290, 1000, 1.0], // the scientist nods
  [T.brain2 - 0.1, 2290, 1000, 1.0],
  [T.brain2 + 0.4, 2320, 940, 1.08], // both halves pulse
  [T.acts - 0.3, 2320, 940, 1.08],
  [T.acts + 0.05, SIGN_CAM.x, 860, SIGN_CAM.k], // the snack, then "I WAS HUNGRY"
  [T.so2 - 0.05, SIGN_CAM.x, 860, SIGN_CAM.k],
  [T.honest + 0.1, SCI_HEAD_B.x + 36, SCI_HEAD_B.y + 50, 1.7], // the raised eyebrow
  [T.why2 - 0.1, SCI_HEAD_B.x + 36, SCI_HEAD_B.y + 50, 1.72],
  [T.why2 + 0.3, SIGN_CAM.x, 860, SIGN_CAM.k],
  [T.watching + 0.15, SIGN_CLOSE.x, 880, SIGN_CLOSE.k], // "BECAUSE I WANTED TO"
  [END_AT, SIGN_CLOSE.x, 880, SIGN_CLOSE.k + 0.03],
  [END_AT + 0.35, 540, 960, 1.0], // whip back to frame 0 (loop)
  [DUR, 540, 960, 1.0],
];
const IMPACTS: Array<[number, number, number]> = [
  [T.split, 5, 0.12], [T.strange - 0.05, 4, 0.25], [T.chicken2, 6, 0.1], [T.shovel1, 6, 0.1], [T.why1, 4, 0.1],
  [T.didnt, 5, 0.1], [T.shed, 7, 0.14], [T.invents, 5, 0.1], [T.watching, 7, 0.14],
];
const camAt = (t: number): Cam => {
  const c = camKeys(t, CAM);
  let a = 0;
  for (const [t0, amp, tau] of IMPACTS) if (t >= t0) a += amp * Math.exp(-(t - t0) / tau);
  if (a < 0.05) return c;
  const s = shake(t, a);
  const k = 1000 / (1000 - c.z);
  return {...c, x: c.x + s.x / k, y: c.y + s.y / k};
};
/** Screen px moved per frame by the camera (for whip blur). */
const camSpeed = (t: number) => {
  const a = camKeys(t - 1 / 120, CAM), b = camKeys(t + 1 / 120, CAM);
  const k = 1000 / (1000 - b.z);
  return Math.hypot(b.x - a.x, b.y - a.y) * k;
};

// ---------------------------------------------------------------- text helpers
/** Best split of `text` into one to three lines for a w x h text area, and the font size that fills it (Luckiest Guy metrics). */
const fit = (text: string, w: number, h: number) => {
  const words = text.split(' ');
  const cands: string[][] = [[text]];
  for (let i = 1; i < words.length; i++) {
    cands.push([words.slice(0, i).join(' '), words.slice(i).join(' ')]);
    for (let j = i + 1; j < words.length; j++) cands.push([words.slice(0, i).join(' '), words.slice(i, j).join(' '), words.slice(j).join(' ')]);
  }
  let best = {lines: [text], size: 0};
  for (const lines of cands) {
    const em = Math.max(...lines.map(textEm));
    const size = Math.min(w / em, h / (lines.length - 1 + 0.75));
    if (size > best.size) best = {lines, size};
  }
  return best;
};
/** Text fitted into a text area (centre cx, cy; size w x h), in the parent's px. Words listed in `red` are drawn red. */
const BoxText: React.FC<{text: string; cx: number; cy: number; w: number; h: number; s?: number; rot?: number; red?: string[]}> = ({text, cx, cy, w, h, s = 1, rot = 0, red = []}) => {
  if (s <= 0.01) return null;
  const f = fit(text, w, h);
  const n = f.lines.length;
  return (
    <svg width={10} height={10} style={{position: 'absolute', left: cx, top: cy, overflow: 'visible'}}>
      <g transform={`rotate(${rot}) scale(${s})`}>
        {f.lines.map((l, i) => (
          <text key={i} x={0} y={(i - (n - 1) / 2) * f.size * 1.0 + f.size * 0.36} textAnchor="middle" fontFamily={FONT} fontSize={f.size} fill={INK}>
            {l.split(' ').map((wd, j) => (
              <tspan key={j} fill={red.includes(wd) ? RED : INK}>
                {(j ? ' ' : '') + wd}
              </tspan>
            ))}
          </text>
        ))}
      </g>
    </svg>
  );
};
/** Big outlined cartoon text (one line), centred at x, y. */
const Label: React.FC<{x: number; y: number; size: number; color: string; s: number; rot?: number; children: string}> = ({x, y, size, color, s, rot = 0, children}) =>
  s <= 0.01 ? null : (
    <svg width={10} height={10} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      <g transform={`rotate(${rot}) scale(${s})`}>
        {[INK, color].map((c, i) => (
          <text key={i} x={i ? 0 : size * 0.04} y={size * 0.36 + (i ? 0 : size * 0.06)} textAnchor="middle" fontFamily={FONT} fontSize={size} fill={c} stroke={INK} strokeWidth={size * 0.15} strokeLinejoin="round" paintOrder="stroke">
            {children}
          </text>
        ))}
      </g>
    </svg>
  );

/** A sprite centred on a point. */
const Sprite: React.FC<{n: keyof typeof K; x: number; y: number; h: number; s?: number; rot?: number; style?: React.CSSProperties; ay?: number}> = ({n, x, y, h, s = 1, rot = 0, style, ay}) => {
  if (s <= 0.01) return null;
  const p = K[n];
  return (
    <Pos x={x} y={y} s={(h / p.h) * s} rot={rot} style={style}>
      <Pic file={p.file} w={p.w} h={p.h} ax={p.w / 2} ay={ay ?? p.h / 2} />
    </Pos>
  );
};

// ---------------------------------------------------------------- Joe
const joeState = (t: number) => {
  const i = swapIndex(t);
  const [t0, name, fx] = SWAPS[i];
  const next = SWAPS[i + 1]?.[0] ?? Infinity;
  let sy = 1;
  if (t > next - 0.09 && !isWhip(next)) sy = 1 - 0.07 * Math.sin((Math.PI / 2) * inv(next - 0.09, next, t)); // squash before the swap
  else if (i > 0 && !isWhip(t0)) sy = 1 + 0.06 * (1 - spring(t - t0, 3.2, 0.3)); // stretch out of it
  const nt = t - (T.believed + 0.3); // "and believed it": two little nods
  if (nt > 0 && nt < 0.6) sy *= 1 - 0.025 * Math.sin((Math.PI * nt) / 0.3) ** 2;
  sy *= 1 + 0.008 * cyc(t, 20);
  const rot = name === 'j_shovel' ? 0.7 * cyc(t, 9) : 0;
  return {name, fx, sy, rot};
};
/** Words on Joe's sign (j_explain), in order. The first is crumpled at "He didn't". */
const SIGN_TEXTS: Array<{t0: number; t1: number; text: string; red?: string[]}> = [
  {t0: T.dont - 0.03, t1: T.didnt, text: "I DON'T KNOW"},
  {t0: T.shed - 0.02, t1: T.some - 0.05, text: 'CHICKEN SHED. OBVIOUSLY.', red: ['OBVIOUSLY.']},
  {t0: T.invents, t1: T.watching - 0.06, text: 'I WAS HUNGRY'},
  {t0: T.watching, t1: WHIP2, text: 'BECAUSE I WANTED TO', red: ['WANTED', 'TO']},
];
const SignWords: React.FC<{t: number}> = ({t}) => {
  const [x0, y0, x1, y1] = K.j_explain.sign;
  const f = K.j_explain.feet;
  const cx = (x0 + x1) / 2 - f[0], cy = (y0 + y1) / 2 - f[1], w = (x1 - x0) * SIGN_W, h = (y1 - y0) * 0.78;
  const out: React.ReactNode[] = [];
  SIGN_TEXTS.forEach((st, i) => {
    if (t < st.t0) return;
    const crumple = i === 0;
    const end = crumple ? st.t1 + 0.9 : st.t1;
    if (t >= end) return;
    let s = pop(t, st.t0, crumple ? Infinity : st.t1, 0.26);
    if (!crumple && st.t1 < WHIP2 && t > st.t1) s = Math.max(0, 1 - clamp((t - st.t1) / 0.12)); // wipe
    if (crumple && t >= st.t1) {
      // the words squeeze into a paper ball, which is thrown off to the left
      const u = clamp((t - st.t1) / 0.22);
      const v = clamp((t - st.t1 - 0.22) / 0.6);
      if (u < 1) out.push(<BoxText key={i} text={st.text} cx={cx} cy={cy} w={w} h={h} s={1 - 0.8 * easeInCubic(u)} rot={30 * u} red={st.red} />);
      const r = h * 0.36 * easeOutBack(u, 2);
      const bx = cx - 1500 * v, by = cy - 900 * v + 1300 * v * v;
      out.push(
        <svg key={`b${i}`} width={10} height={10} style={{position: 'absolute', left: bx, top: by, overflow: 'visible'}}>
          <g transform={`rotate(${400 * v})`}>
            <circle r={r} fill="#f4f4f0" stroke={INK} strokeWidth={14} />
            <path d={`M${-r * 0.6} ${-r * 0.2}L${-r * 0.1} ${r * 0.1}L${r * 0.3} ${-r * 0.4}M${-r * 0.3} ${r * 0.5}L${r * 0.2} ${r * 0.25}L${r * 0.55} ${r * 0.45}`} fill="none" stroke="#9a9a92" strokeWidth={10} strokeLinecap="round" />
          </g>
        </svg>,
      );
      return;
    }
    out.push(<BoxText key={i} text={st.text} cx={cx} cy={cy} w={w} h={h} s={s} red={st.red} />);
  });
  return <>{out}</>;
};
const Joe: React.FC<{t: number}> = ({t}) => {
  const j = joeState(t);
  const p = K[j.name];
  return (
    <Pos x={j.fx} y={YG} s={jS(j.name)} sx={2 - j.sy} sy={j.sy} rot={j.rot}>
      <Pic file={p.file} w={p.w} h={p.h} ax={p.feet[0]} ay={p.feet[1]} />
      {j.name === 'j_explain' && <SignWords t={t} />}
    </Pos>
  );
};

// ---------------------------------------------------------------- scientist
const sciState = (t: number): {name: SName; x: number; sy: number; rot: number} | null => {
  if (live(t, T.it1, WHIP1)) {
    const u = clamp((t - T.it1) / 0.65);
    return {name: 'g_clip', x: lerp(-380, SXA, easeOutCubic(u)), sy: 1 + 0.03 * Math.abs(Math.sin(t * 16)) * (1 - u), rot: 3 * Math.sin(t * 16) * (1 - u)};
  }
  if (live(t, T.asked - 0.12, WHIP2)) {
    const u = clamp((t - (T.asked - 0.12)) / 0.5);
    let rot = 3 * Math.sin(t * 16) * (1 - u) + 2.5 * pop(t, T.why1 - 0.05, T.youd, 0.3); // leans in on "why"
    let sy = 1 + 0.008 * cyc(t, 17, 1);
    const nt = t - (T.think - 0.1); // nods: "Some scientists think"
    if (nt > 0 && nt < 0.5) sy *= 1 - 0.03 * Math.sin((Math.PI * nt) / 0.25) ** 2;
    rot += -3 * wobble(t - T.honest, 2.5, 3); // the eyebrow at the camera
    return {name: 'g_lean', x: lerp(1450, SXB, easeOutCubic(u)), sy, rot};
  }
  return null;
};
const Scientist: React.FC<{t: number}> = ({t}) => {
  const st = sciState(t);
  if (!st) return null;
  const p = SCI[st.name];
  return (
    <Pos x={st.x} y={YG} s={sS(st.name)} sx={2 - st.sy} sy={st.sy} rot={st.rot}>
      <Pic file={p.file} w={p.w} h={p.h} ax={p.feet[0]} ay={p.feet[1]} />
    </Pos>
  );
};

// ---------------------------------------------------------------- the brain
const pulse = (t: number, t0: number, tau = 0.5) => (t < t0 ? 0 : clamp((t - t0) / 0.08) * Math.exp(-Math.max(0, t - t0 - 0.08) / tau));
const glowAt = (t: number): Record<Side, number> => {
  const both = live(t, T.brain2 - 0.1, T.day + 0.5) ? 0.5 + 0.5 * Math.sin((t - T.brain2) * 9) : 0;
  const g: Record<Side, number> = {left: 0, right: 0};
  g[CLAW_HALF] = Math.max(pulse(t, T.claw1 + 0.45), pulse(t, T.chicken2, 0.7), both);
  g[SNOW_HALF] = Math.max(pulse(t, T.scene + 0.2), pulse(t, T.shovel1, 0.7), both);
  return g;
};
const Brain: React.FC<{t: number}> = ({t}) => {
  const b = brainAt(t);
  const g = gapAt(t);
  const s = K.brain_top;
  const gs = g / 2 / BS;
  const glow = glowAt(t);
  const half = (side: Side) => {
    const L = side === 'left';
    const gl = glow[side];
    return (
      <div key={side} style={{position: 'absolute', left: 0, top: 0, filter: gl > 0.01 ? `drop-shadow(0 0 ${90 * gl}px rgba(255,205,40,${gl})) brightness(${1 + 0.1 * gl})` : undefined}}>
        <div style={{position: 'absolute', left: L ? -s.w / 2 - gs : -s.w / 2 + s.mid + gs, top: -s.h / 2, width: L ? s.mid : s.w - s.mid, height: s.h, overflow: 'hidden'}}>
          <Img src={staticFile(s.file)} style={{position: 'absolute', left: L ? 0 : -s.mid, top: 0, width: s.w, height: s.h, maxWidth: 'none'}} />
        </div>
      </div>
    );
  };
  // the cut: a dashed red line down the gap, from "split" until the end
  const cut = clamp((t - T.split) / 0.35) * (t < END_AT + 0.1 ? 1 : 1 - clamp((t - END_AT - 0.1) / 0.3));
  return (
    <>
      <Pos x={b.x} y={b.y} s={BS}>
        {half('left')}
        {half('right')}
      </Pos>
      {cut > 0.01 && (
        <svg width={10} height={10} style={{position: 'absolute', left: b.x, top: b.y, overflow: 'visible'}}>
          <line x1={0} y1={(-BH / 2 - 10) * cut} x2={0} y2={(BH / 2 + 10) * cut} stroke={RED} strokeWidth={7} strokeDasharray="16 12" strokeLinecap="round" />
        </svg>
      )}
    </>
  );
};
/** The talking half's mouth: pops on at "talk", flaps while the patient talks. */
const TALK_WINDOWS: Array<[number, number]> = [[T.talk - 0.04, T.talk + 0.36], [T.oh - 0.04, T.l7End], [T.invents - 0.04, T.l9End]];
const Mouth: React.FC<{t: number}> = ({t}) => {
  const s = pop(t, T.talk - 0.08, END_AT, 0.25);
  if (s <= 0.01) return null;
  const h = halfAt(TALKING_HALF, t);
  const talking = TALK_WINDOWS.some(([a, b]) => live(t, a, b));
  const open = talking ? 0.55 + 0.45 * Math.sin(2 * Math.PI * 8.5 * t) : 0;
  return (
    <svg width={10} height={10} style={{position: 'absolute', left: h.x, top: h.y + BH * 0.17, overflow: 'visible'}}>
      <g transform={`scale(${s})`}>
        {open > 0.08 ? (
          <>
            <ellipse cx={0} cy={0} rx={30} ry={6 + 22 * open} fill="#5a2230" stroke={INK} strokeWidth={7} />
            <ellipse cx={0} cy={(6 + 22 * open) * 0.55} rx={16} ry={5 + 6 * open} fill="#ff8fa3" />
          </>
        ) : (
          <path d="M-30 -6Q0 22 30 -6" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};
/** A little round badge on a brain half showing what it saw. */
const Badge: React.FC<{t: number; side: Side; n: 'card_chickenfoot' | 'card_snow'; t0: number}> = ({t, side, n, t0}) => {
  const s = pop(t, t0, T.youd, 0.3);
  if (s <= 0.01) return null;
  const h = halfAt(side, t);
  return (
    <Pos x={h.x} y={h.y - 30} s={s}>
      <div style={{position: 'absolute', left: -46, top: -46, width: 92, height: 92, borderRadius: '50%', background: '#fff', border: `7px solid ${INK}`, boxSizing: 'border-box'}} />
      <Sprite n={n} x={0} y={0} h={70} />
    </Pos>
  );
};

// ---------------------------------------------------------------- the monitor, its pictures and the crossing arrows
const Monitor: React.FC<{t: number}> = ({t}) => {
  if (!live(t, WHIP1 - 0.3, T.youd + 0.5)) return null;
  const dy = -700 * easeInCubic(clamp((t - T.youd) / 0.4));
  const off = t < T.picture ? 1 : Math.max(0, 1 - (t - T.picture) / 0.12) * (Math.sin((t - T.picture) * 140) > 0 ? 1 : 0.4);
  const pic = (side: Side, n: 'card_snow' | 'card_chickenfoot', t0: number) => {
    const p = panel(side);
    const s = pop(t, t0, Infinity, 0.3);
    const ph = (p.y1 - p.y0) * 0.86;
    return <Sprite key={side} n={n} x={(p.x0 + p.x1) / 2} y={(p.y0 + p.y1) / 2} h={ph} s={s} />;
  };
  return (
    <div style={{position: 'absolute', left: 0, top: dy}}>
      <div style={{position: 'absolute', left: SX0, top: SY0, width: K.screen.w * SS, height: SCR_CLIP * SS, overflow: 'hidden'}}>
        <Img src={staticFile(K.screen.file)} style={{position: 'absolute', left: 0, top: 0, width: K.screen.w * SS, height: K.screen.h * SS, maxWidth: 'none'}} />
      </div>
      {pic(SNOW_SIDE, 'card_snow', T.snowy - 0.04)}
      {pic(CLAW_SIDE, 'card_chickenfoot', T.chicken1 - 0.04)}
      {(['left', 'right'] as Side[]).map((side) => {
        const p = panel(side);
        return off > 0.01 ? <div key={side} style={{position: 'absolute', left: p.x0, top: p.y0, width: p.x1 - p.x0, height: p.y1 - p.y0, background: '#2b3138', opacity: off}} /> : null;
      })}
    </div>
  );
};
const CrossArrow: React.FC<{from: Pt; to: Pt; u: number; a: number; color: string}> = ({from, to, u, a, color}) => {
  if (u <= 0.01 || a <= 0.01) return null;
  const c = {x: from.x, y: (from.y + to.y) / 2};
  const d = `M${from.x} ${from.y}Q${c.x} ${c.y} ${to.x} ${to.y}`;
  const ang = Math.atan2(to.y - c.y, to.x - c.x);
  const head = (r: number) => {
    const p = (da: number, rr: number) => `${to.x + Math.cos(ang + da) * rr},${to.y + Math.sin(ang + da) * rr}`;
    return `${p(0, r * 0.35)} ${p(Math.PI - 0.55, r)} ${p(Math.PI + 0.55, r)}`;
  };
  const hs = clamp((u - 0.85) / 0.15);
  return (
    <svg width={10} height={10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: a}}>
      <path d={d} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} />
      <path d={d} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} />
      {hs > 0.01 && <polygon points={head(52 * hs)} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
    </svg>
  );
};
const Arrows: React.FC<{t: number}> = ({t}) => {
  const a = 1 - clamp((t - T.then) / 0.3);
  if (t < T.claw1 || a <= 0) return null;
  const from = (side: Side) => {
    const p = panel(side);
    return {x: (p.x0 + p.x1) / 2, y: p.y1 + 18};
  };
  const to = (side: Side) => {
    const h = halfAt(side, t);
    return {x: h.x, y: h.y - BH * 0.46};
  };
  return (
    <>
      <CrossArrow from={from(CLAW_SIDE)} to={to(CLAW_HALF)} u={easeInOutCubic(clamp((t - T.claw1 - 0.05) / 0.4))} a={a} color="#ffd23f" />
      <CrossArrow from={from(SNOW_SIDE)} to={to(SNOW_HALF)} u={easeInOutCubic(clamp((t - T.scene + 0.1) / 0.4))} a={a} color="#8fd3ff" />
    </>
  );
};

// ---------------------------------------------------------------- table and cards
const tableDy = (t: number) => 420 * (1 - easeOutBack(clamp((t - T.then - 0.1) / 0.38), 1.4)) + 700 * easeInCubic(clamp((t - T.youd) / 0.35));
const Table: React.FC<{t: number}> = ({t}) => {
  if (!live(t, T.then, T.youd + 0.4)) return null;
  const dy = tableDy(t);
  return (
    <div style={{position: 'absolute', left: 0, top: dy}}>
      {[2075, 2585].map((x) => (
        <div key={x} style={{position: 'absolute', left: x - 18, top: TABLE_Y + 30, width: 36, height: YG - TABLE_Y - 40, background: '#9a6a3c', border: `7px solid ${INK}`, boxSizing: 'border-box'}} />
      ))}
      <div style={{position: 'absolute', left: 2020, top: TABLE_Y - 30, width: 620, height: 64, background: '#c18a52', border: `8px solid ${INK}`, borderRadius: 12, boxSizing: 'border-box'}} />
    </div>
  );
};
const Cards: React.FC<{t: number}> = ({t}) => {
  if (!live(t, T.then, T.youd + 0.4)) return null;
  const dy = tableDy(t);
  const card = (hand: 'handL' | 'handR', n: 'card_shovel' | 'card_chicken', pick: number) => {
    const h = HAND[hand];
    const s = 1 + 0.16 * wobble(t - pick, 3, 6) * (t > pick ? 1 : 0);
    const ring = t > pick ? clamp((t - pick) / 0.15) : 0;
    const q = n === 'card_shovel' ? 4 * wobble(t - T.shovel2, 3, 3) : 0;
    return (
      <Pos key={n} x={h.x} y={h.y - 6 + dy} s={1} rot={q}>
        {ring > 0.01 && <div style={{position: 'absolute', left: -96, top: -64, width: 192, height: 128, borderRadius: 24, border: `9px solid #ffd23f`, boxSizing: 'border-box', opacity: ring, boxShadow: '0 0 24px rgba(255,210,63,0.9)'}} />}
        <Pos x={0} y={0} sx={s} sy={s * 0.62}>
          <Sprite n={n} x={0} y={0} h={220} />
        </Pos>
      </Pos>
    );
  };
  return (
    <>
      {card(SHOVEL_HAND, 'card_shovel', T.shovel1)}
      {card(CHICKEN_HAND, 'card_chicken', T.chicken2)}
    </>
  );
};
/** Slap lines around a hand. */
const Slap: React.FC<{t: number; at: number; p: Pt}> = ({t, at, p}) => {
  const u = (t - at) / 0.3;
  if (u <= 0 || u >= 1) return null;
  return (
    <svg width={10} height={10} style={{position: 'absolute', left: p.x, top: p.y - 30, overflow: 'visible', opacity: 1 - u}}>
      {[-160, -125, -90, -55, -20].map((a, i) => {
        const r0 = 70 + 50 * u, r1 = r0 + 40;
        const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
        return <line key={i} x1={c * r0} y1={s * r0} x2={c * r1} y2={s * r1} stroke={INK} strokeWidth={10} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// ---------------------------------------------------------------- speech bubble from the talking half
const BUB = {w: 300, h: 200};
/** Bubble centre relative to the brain: beside it at the desk, above it once Joe faces us (keeps it in frame with the sign). */
const bubOff = (t: number) => (joeState(t).name === 'j_explain' ? {dx: -110, dy: -300} : {dx: -190, dy: -215});
const BUBBLE_FRAMES: Array<[number, number]> = [[T.never - 0.05, T.so1 + 0.1], [T.oh + 0.05, T.he2 - 0.1]];
const Bubble: React.FC<{t: number}> = ({t}) => {
  const s = Math.max(...BUBBLE_FRAMES.map(([a, b]) => pop(t, a, b, 0.28)));
  if (s <= 0.01) return null;
  const b = brainAt(t);
  const o = bubOff(t);
  const c = {x: b.x + o.dx, y: b.y + o.dy};
  const h = halfAt(TALKING_HALF, t);
  const tip = {x: h.x - 30, y: h.y - BH * 0.3};
  const base = [{x: c.x + 60, y: c.y + BUB.h / 2 - 12}, {x: c.x + 118, y: c.y + BUB.h / 2 - 40}];
  const item = (n: 'card_snow' | 'card_chickenfoot' | 'card_chicken' | 'card_shovel' | 'shed', x: number, sc: number, grey = false) => (
    <Sprite key={n} n={n} x={x} y={0} h={n === 'shed' ? 120 : 140} s={sc} style={grey ? {filter: 'grayscale(1)', opacity: 0.55} : undefined} />
  );
  const arrow = (a: number) =>
    a > 0.01 ? (
      <svg width={10} height={10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: a}}>
        <path d="M-22 0L14 0M2 -14L18 0L2 14" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) : null;
  const w1 = pop(t, T.never - 0.05, T.so1 + 0.1, 0.25);
  const w2 = pop(t, T.oh + 0.05, T.need - 0.12, 0.25);
  const w3 = pop(t, T.need - 0.12, T.he2 - 0.1, 0.25);
  return (
    <Pos x={0} y={0} s={1}>
      <svg width={10} height={10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <polygon points={`${base[0].x},${base[0].y} ${base[1].x},${base[1].y} ${lerp(c.x + 90, tip.x, s)},${lerp(c.y + 80, tip.y, s)}`} fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      </svg>
      <Pos x={c.x} y={c.y} s={s}>
        <div style={{position: 'absolute', left: -BUB.w / 2, top: -BUB.h / 2, width: BUB.w, height: BUB.h, borderRadius: 60, background: '#fff', border: `8px solid ${INK}`, boxSizing: 'border-box', boxShadow: '6px 10px 0 rgba(11,11,11,0.14)'}} />
        {w1 > 0.01 && (
          <>
            {item('card_snow', 0, w1, true)}
            <svg width={10} height={10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <g transform={`scale(${w1})`}>
                {[[-1, -1], [-1, 1]].map(([a, b2], i) => (
                  <line key={i} x1={-48 * a} y1={-48 * b2} x2={48 * a} y2={48 * b2} stroke={RED} strokeWidth={20} strokeLinecap="round" />
                ))}
              </g>
            </svg>
          </>
        )}
        {w2 > 0.01 && (
          <>
            {item('card_chickenfoot', -82, w2)}
            <Pos x={0} y={0}>{arrow(pop(t, T.goes - 0.05, T.need - 0.12, 0.2))}</Pos>
            {item('card_chicken', 82, pop(t, T.chicken4 - 0.06, T.need - 0.12, 0.25))}
          </>
        )}
        {w3 > 0.01 && (
          <>
            {item('card_shovel', -82, w3)}
            <Pos x={0} y={0}>{arrow(pop(t, T.clean - 0.05, T.he2 - 0.1, 0.2))}</Pos>
            {item('shed', 82, pop(t, T.shed - 0.15, T.he2 - 0.1, 0.3))}
          </>
        )}
      </Pos>
    </Pos>
  );
};

// ---------------------------------------------------------------- the REASON card and the snack
const ReasonCard: React.FC<{t: number}> = ({t}) => {
  if (!live(t, T.made - 0.1, T.some + 0.3)) return null;
  const b = brainAt(t);
  const o = bubOff(t);
  const start = {x: b.x + o.dx + 20, y: b.y + o.dy + 10};
  const land = {x: PALM.x + 10, y: PALM.y - 52};
  const u = easeInOutCubic(clamp((t - (T.believed - 0.15)) / 0.4));
  const x = lerp(start.x, land.x, u);
  const y = lerp(start.y, land.y, u) - 160 * Math.sin(Math.PI * u);
  const s = pop(t, T.made - 0.1, T.some, 0.25);
  const word = 'REASON';
  const shown = Math.floor(word.length * clamp((t - T.made) / (T.reason1 + 0.3 - T.made)) + 0.001);
  const size = 54;
  const x0 = (-textEm(word) * size) / 2;
  return (
    <Pos x={x} y={y} s={s} rot={-6 * (1 - u) + 4 * Math.sin(Math.PI * u)}>
      <div style={{position: 'absolute', left: -105, top: -50, width: 210, height: 100, background: '#fffdf3', border: `7px solid ${INK}`, borderRadius: 10, boxSizing: 'border-box', boxShadow: '5px 8px 0 rgba(11,11,11,0.16)'}} />
      <svg width={10} height={10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <text x={x0} y={size * 0.36} textAnchor="start" fontFamily={FONT} fontSize={size} fill={RED}>
          {word.slice(0, shown)}
        </text>
        {shown < word.length && t > T.made && <line x1={x0 + textEm(word.slice(0, shown)) * size + 6} y1={-24} x2={x0 + textEm(word.slice(0, shown)) * size + 30} y2={-60} stroke={INK} strokeWidth={9} strokeLinecap="round" />}
      </svg>
    </Pos>
  );
};
const Snack: React.FC<{t: number}> = ({t}) => {
  if (!live(t, T.acts - 0.3, WHIP2)) return null;
  const u = clamp((t - (T.acts - 0.28)) / 0.3);
  const y = lerp(PALM.y - 620, PALM.y + 6, easeInCubic(u));
  const sq = t > T.acts + 0.02 ? 1 - 0.12 * wobble(t - T.acts - 0.02, 3, 6) : 1;
  const p = K.snack;
  const h = 170;
  return (
    <Pos x={PALM.x + 4} y={y} s={h / p.h} sx={2 - sq} sy={sq} rot={-8}>
      <Pic file={p.file} w={p.w} h={p.h} ax={p.w / 2} ay={p.h} />
    </Pos>
  );
};

// ---------------------------------------------------------------- the opening's props
const Placard: React.FC<{t: number}> = ({t}) => {
  if (!live(t, T.making - 0.1, T.it1 + 0.45)) return null;
  const dy = 420 * (1 - easeOutBack(clamp((t - (T.making - 0.08)) / 0.35), 1.5)) + 700 * easeInCubic(clamp((t - T.it1) / 0.4));
  const c = {x: 212, y: 950 + dy};
  return (
    <Pos x={c.x} y={c.y} rot={-4 + 1.5 * Math.sin(t * 5)}>
      <div style={{position: 'absolute', left: -16, top: 100, width: 32, height: 460, background: '#c18a52', border: `7px solid ${INK}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: -150, top: -125, width: 300, height: 250, background: '#fff', border: `9px solid ${INK}`, borderRadius: 10, boxSizing: 'border-box', boxShadow: '6px 10px 0 rgba(11,11,11,0.16)'}} />
      <BoxText text="I KNOW WHAT I'M DOING" cx={0} cy={0} w={256} h={200} />
    </Pos>
  );
};
const Bolts: React.FC<{t: number}> = ({t}) => {
  if (!live(t, T.it1, T.seizures + 0.4)) return null;
  const b = brainAt(t);
  const fizz = clamp((t - T.seizures) / 0.35);
  const spots: Array<[number, number, number]> = [[-170, -40, -20], [168, -70, 15], [-150, 105, 200], [160, 95, 160]];
  return (
    <svg width={10} height={10} style={{position: 'absolute', left: b.x, top: b.y, overflow: 'visible'}}>
      {spots.map(([x, y, r], i) => {
        const on = Math.sin(t * 37 + i * 2.1) > -0.3 || fizz > 0;
        if (!on) return null;
        const s = pop(t, T.it1 + i * 0.07, Infinity, 0.2) * (1 - fizz);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <polygon points="-14,-48 16,-48 2,-8 22,-8 -18,52 -6,6 -26,6" fill={fizz > 0 ? '#b9b9b9' : '#ffd23f'} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          </g>
        );
      })}
    </svg>
  );
};
const Check: React.FC<{t: number}> = ({t}) => {
  const s = pop(t, T.seizures + 0.1, WHIP1, 0.28);
  if (s <= 0.01) return null;
  return (
    <svg width={10} height={10} style={{position: 'absolute', left: CLIPBOARD.x, top: CLIPBOARD.y, overflow: 'visible'}}>
      <path d={`M${-34 * s} ${2 * s}L${-8 * s} ${28 * s}L${40 * s} ${-34 * s}`} fill="none" stroke={INK} strokeWidth={26 * s} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${-34 * s} ${2 * s}L${-8 * s} ${28 * s}L${40 * s} ${-34 * s}`} fill="none" stroke="#4cc760" strokeWidth={13 * s} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// ---------------------------------------------------------------- room
const Wall: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 4800, background: 'linear-gradient(180deg, #efe3cf 0%, #f5ecdd 100%)'}} />
    <div style={{position: 'absolute', left: -2500, top: 1250, width: 8000, height: 1500, background: '#e6d3b6', borderTop: `10px solid ${INK}`}} />
    {Array.from({length: 40}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: -2500 + i * 200, top: 1300, width: 6, height: 1400, background: 'rgba(11,11,11,0.06)'}} />
    ))}
    {/* a framed brain diagram in the opening, a clock in the lab */}
    <div style={{position: 'absolute', left: 860, top: 420, width: 300, height: 360, background: '#fffaf0', border: `10px solid ${INK}`, borderRadius: 12, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 60, top: 70, width: 160, height: 200, borderRadius: '50% 50% 46% 46%', background: '#f6b7c3', border: `8px solid ${INK}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 136, top: 62, width: 8, height: 216, background: INK}} />
    </div>
    <div style={{position: 'absolute', left: 1800, top: 360, width: 180, height: 180, borderRadius: '50%', background: '#fff', border: `10px solid ${INK}`, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 76, top: 30, width: 9, height: 56, background: INK}} />
      <div style={{position: 'absolute', left: 76, top: 76, width: 50, height: 9, background: INK}} />
    </div>
  </>
);
const Floor: React.FC = () => (
  <div style={{position: 'absolute', left: -2500, top: YG - 30, width: 8000, height: 2400, background: 'linear-gradient(180deg, #d9cbb4, #cbbba1)', borderTop: `10px solid ${INK}`}}>
    {Array.from({length: 40}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: i * 220, top: 0, width: 6, height: 2400, background: 'rgba(11,11,11,0.07)'}} />
    ))}
  </div>
);
const Shadow: React.FC<{x: number; w: number}> = ({x, w}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: YG - 22, width: w, height: 44, borderRadius: '50%', background: 'rgba(11,11,11,0.16)'}} />
);

// ---------------------------------------------------------------- hook text (screen px)
const HOOK: Array<{text: string; size: number; y: number; color: string}> = [
  {text: 'DID YOU KNOW', size: 84, y: 300, color: '#ffffff'},
  {text: 'FREE WILL', size: 140, y: 410, color: '#ffd23f'},
  {text: "ISN'T REAL?", size: 140, y: 530, color: RED},
];
const HOOK_X = 480; // centre of the Shorts safe box (x 60-900)
const Hook: React.FC<{t: number}> = ({t}) => {
  let s = 1, dy = 0, a = 1;
  if (t >= T.it1 && t < END_AT) {
    const u = clamp((t - T.it1) / 0.35);
    dy = -320 * easeInCubic(u);
    a = 1 - u;
  } else if (t >= END_AT) {
    const u = clamp((t - (END_AT + 0.12)) / 0.4);
    s = 0.6 + 0.4 * easeOutBack(u, 2);
    a = clamp(u * 3);
  }
  if (a <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 0, top: dy, width: 1080, height: 1920, opacity: a}}>
      {HOOK.map((l, i) => (
        <Label key={i} x={HOOK_X} y={l.y} size={l.size} color={l.color} s={s} rot={0.9 * cyc(t, 12, i * 0)}>
          {l.text}
        </Label>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------- scene
export const FreeWillScene: React.FC<{t: number}> = ({t}) => {
  const cam = camAt(t);
  const blur = Math.min(14, camSpeed(t) * 0.1);
  const vig = 0.6 * key(t, [[T.but1, 0], [T.l2End, 1], [9.55, 1], [9.75, 0]]);
  const sci = sciState(t);
  const j = joeState(t);
  return (
    <AbsoluteFill style={{background: '#efe3cf', overflow: 'hidden'}}>
      <Layer cam={cam} z={1500} blur={blur * 0.7 + 1.2}>
        <Wall />
      </Layer>
      <Layer cam={cam} z={1000} blur={blur}>
        <Floor />
        <Monitor t={t} />
        <Table t={t} />
        <Cards t={t} />
        <Shadow x={j.fx + (j.name === 'j_shovel' ? 0 : -20)} w={j.name === 'j_explain' ? 300 : 360} />
        {sci && <Shadow x={sci.x + 10} w={260} />}
        <Scientist t={t} />
        <Joe t={t} />
        <Slap t={t} at={T.chicken2} p={HAND[CHICKEN_HAND]} />
        <Slap t={t} at={T.shovel1} p={HAND[SHOVEL_HAND]} />
        <Check t={t} />
        <Placard t={t} />
        <Arrows t={t} />
        <Brain t={t} />
        <Bolts t={t} />
        <Badge t={t} side={CLAW_HALF} n="card_chickenfoot" t0={T.claw1 + 0.45} />
        <Badge t={t} side={SNOW_HALF} n="card_snow" t0={T.scene + 0.25} />
        <Mouth t={t} />
        <Bubble t={t} />
        <ReasonCard t={t} />
        <Snack t={t} />
        <Label x={SCI_HEAD_B.x + 150} y={SCI_HEAD_B.y - 150} size={170} color={RED} s={pop(t, T.why1 - 0.03, T.youd, 0.3)} rot={10}>
          ?
        </Label>
      </Layer>
      {vig > 0.01 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(20,10,30,0.85) 100%)', opacity: vig}} />}
      <Hook t={t} />
    </AbsoluteFill>
  );
};
export const _debug = {HAND, PALM, BRAIN_B, BRAIN_SLAP, SCI_HEAD_B, panel, brainHome};
