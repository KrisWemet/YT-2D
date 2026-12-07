import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {S} from '../pigeon/sprites';
import {OX, PigeonRig, Pose} from '../pigeon/Pigeon';
import {Pic, Pos} from '../pigeon/world';
import {DashedLine, INK, PauseBadge} from '../pigeon/fx';
import {H} from '../hurricane/sprites';
import {HUR, Hurricane, Sparks} from '../hurricane/Scene';
import {K} from '../tickle/sprites';
import {PisaWorld} from '../pisa/Scene';
import {K as FW} from '../freewill/sprites';

export const FONT = 'Luckiest Guy';
export const useFont = () => {
  const [handle] = useState(() => delayRender('thumbnail font'));
  useEffect(() => {
    const f = new FontFace(FONT, `url(${staticFile('fonts/LuckiestGuy-Regular.ttf')})`);
    f.load()
      .then((ff) => {
        (document.fonts as unknown as {add: (f: FontFace) => void}).add(ff);
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
  }, [handle]);
};

/** Big outlined headline (SVG text so the outline sits behind the fill). */
const Headline: React.FC<{lines: Array<{text: string; size: number; color: string}>; y: number; tilt?: number}> = ({lines, y, tilt = 0}) => {
  let cy = y;
  const rows = lines.map((l, i) => {
    cy += l.size * (i === 0 ? 0.8 : 0.98);
    return (
      <text
        key={i}
        x={540}
        y={cy}
        textAnchor="middle"
        fontFamily={FONT}
        fontSize={l.size}
        fill={l.color}
        stroke={INK}
        strokeWidth={l.size * 0.16}
        strokeLinejoin="round"
        paintOrder="stroke"
        style={{letterSpacing: '0.02em'}}
      >
        {l.text}
      </text>
    );
  });
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`rotate(${tilt} 540 ${y + 200})`}>
        <g transform="translate(8 12)">{rows.map((r) => React.cloneElement(r, {key: `s${r.key}`, fill: INK}))}</g>
        {rows}
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------ pigeon on a treadmill
export const PigeonThumb: React.FC = () => {
  useFont();
  const tm = S.treadmill;
  const TS = 0.66;
  const tfoot = tm.h - 12;
  const floorY = 1800;
  const tmX = 540 - (tm.w * TS) / 2 + 20;
  const beltY = floorY - (tfoot - tm.beltTop) * TS;
  const ps = 0.6;
  const px = 505;
  const headDx = -8;
  const pose: Pose = {headDx, near: {x: 100, lift: 42, curl: -20}, far: {x: -75}, eyePop: 1.18, brow: 18, look: [10, 2]};
  const beakX = px + ps * (1462 - OX + headDx) + 16;
  const headTop = beltY - ps * S.rig.ground;
  const slat = 74;
  return (
    <AbsoluteFill style={{background: '#ffc93a', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'repeating-conic-gradient(from 0deg at 50% 60%, #ffd75a 0deg 9deg, #ffc12b 9deg 18deg)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(closest-side at 50% 60%, rgba(255,255,255,0.55), rgba(255,255,255,0) 75%)'}} />
      <div style={{position: 'absolute', left: 0, top: floorY - 60, width: 1080, height: 400, background: '#e9e6df', borderTop: `8px solid ${INK}`}} />
      <Pos x={tmX} y={floorY} s={TS}>
        <Pic file={tm.file} w={tm.w} h={tm.h} ax={0} ay={tfoot} />
        <div style={{position: 'absolute', left: 212, top: tm.bandTop - tfoot + 6, width: 1594 - 212, height: tm.bandBot - tm.bandTop - 10, overflow: 'hidden'}}>
          {Array.from({length: 22}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: i * slat - 30, top: 0, width: 16, height: 200, background: '#68707c', transform: 'skewX(-18deg)'}} />
          ))}
        </div>
      </Pos>
      {/* motion lines behind the feet: the belt is running */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{position: 'absolute', left: 150 - i * 20, top: beltY - 70 + i * 34, width: 170 - i * 30, height: 14, borderRadius: 7, background: '#ffffff', border: `4px solid ${INK}`}} />
      ))}
      <DashedLine x={beakX} y0={headTop - 70} y1={beltY + 10} s={1} />
      <Pos x={px} y={beltY} s={ps}>
        <PigeonRig pose={pose} id="thumbp" />
      </Pos>
      <PauseBadge x={beakX + 78} y={headTop - 4} s={1} r={66} />
      <Headline y={120} tilt={-3} lines={[{text: "IT'S NOT", size: 170, color: '#ffffff'}, {text: 'BALANCE', size: 205, color: '#ff5a4a'}]} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ just nuke it?
const Bolt: React.FC<{x: number; y: number; s: number; rot: number}> = ({x, y, s, rot}) => (
  <svg width={10} height={10} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    <path d="M0 0L60 0L28 90L80 90L-10 260L14 130L-30 130Z" transform={`rotate(${rot}) scale(${s})`} fill="#ffe14d" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  </svg>
);

export const HurricaneThumb: React.FC = () => {
  useFont();
  const k = 540 / HUR.R; // hurricane radius on screen
  const g = H.g_bomb_hold;
  const gs = 0.56;
  const gx = 420;
  const gy = 2140;
  const fx = gx + (g.fuse[0] - g.feet[0]) * gs;
  const fy = gy + (g.fuse[1] - g.feet[1]) * gs;
  return (
    <AbsoluteFill style={{background: '#2b4462', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #24384f 0%, #3f5f80 45%, #8aa7c2 70%, #b9cbd9 100%)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(closest-side at 50% 21%, rgba(255,160,70,0.35), rgba(255,160,70,0) 80%)'}} />
      <Bolt x={110} y={150} s={1.1} rot={12} />
      <Bolt x={950} y={560} s={0.75} rot={-18} />
      {/* hurricane with a smug face, looking down at him */}
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(560px, 400px) scale(${k}) translate(${-HUR.x}px, ${-HUR.y}px)`}}>
        <Hurricane t={6.2} glow={0.2} look={[-0.75, 0.62]} />
      </div>
      {/* sea and beach */}
      <div style={{position: 'absolute', left: 0, top: 1240, width: 1080, height: 700, background: '#3f86a8', borderTop: `8px solid ${INK}`}} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: 60 + i * 180 + (i % 2) * 60, top: 1300 + (i % 3) * 60, width: 110, height: 14, borderRadius: 7, background: '#7cbcd6'}} />
      ))}
      <div style={{position: 'absolute', left: 0, top: 1560, width: 1080, height: 400, background: '#f1d49b', borderTop: `8px solid ${INK}`}} />
      <Pos x={gx} y={gy} s={gs}>
        <Pic file={g.file} w={g.w} h={g.h} ax={g.feet[0]} ay={g.feet[1]} />
      </Pos>
      <Sparks x={fx} y={fy} t={0.83} s={1.4} />
      <Headline y={620} tilt={-4} lines={[{text: 'JUST', size: 150, color: '#ffffff'}, {text: 'NUKE IT?', size: 215, color: '#ffd84a'}]} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ it takes a robot (tickle Short)
export const TickleThumb: React.FC = () => {
  useFont();
  const g = K.g_laugh;
  const gs = 235 / g.head[2];
  const gx = 350;
  const gy = 1905;
  const r = K.robot;
  const rs = 0.42;
  const tip = {x: 452, y: 1205}; // feather tip at his side
  return (
    <AbsoluteFill style={{background: '#ff9ec7', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'repeating-conic-gradient(from 0deg at 45% 62%, #ffb3d4 0deg 9deg, #ff8cbd 9deg 18deg)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(closest-side at 45% 62%, rgba(255,255,255,0.6), rgba(255,255,255,0) 75%)'}} />
      <div style={{position: 'absolute', left: 0, top: 1800, width: 1080, height: 200, background: '#e9e4da', borderTop: `8px solid ${INK}`}} />
      <Pos x={gx} y={gy} s={gs} rot={-4}>
        <Pic file={g.file} w={g.w} h={g.h} ax={g.feet[0]} ay={g.feet[1]} />
      </Pos>
      <Pos x={tip.x + (r.base[0] - r.tip[0]) * rs} y={tip.y + (r.base[1] - r.tip[1]) * rs} s={rs}>
        <Pic file={r.file} w={r.w} h={r.h} ax={r.base[0]} ay={r.base[1]} />
      </Pos>
      {/* laugh lines and tickle marks */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {[-140, -105, -70, -35].map((a, i) => {
          const hx = gx + (g.head[0] - g.feet[0]) * gs, hy = gy + (g.head[1] - g.feet[1]) * gs;
          const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
          return <line key={i} x1={hx + c * 290} y1={hy + s * 290} x2={hx + c * 380} y2={hy + s * 380} stroke={INK} strokeWidth={16} strokeLinecap="round" />;
        })}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${tip.x - 10 + i * 34} ${tip.y + 70 + i * 26}q16 22 32 0`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        ))}
      </svg>
      <Headline y={110} tilt={-3} lines={[{text: 'IT TAKES', size: 165, color: '#ffffff'}, {text: 'A ROBOT', size: 220, color: '#ffd84a'}]} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 4 quakes, no damage (Pisa Short)
export const PisaThumb: React.FC = () => {
  useFont();
  const k = 1.05;
  const cam = {x: 600, y: 719, z: 1000 - 1000 / k};
  const groundY = 960 + k * (1260 - 719);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <PisaWorld t={7.32} cam={cam} />
      {/* shaking marks around the base and the wobbling scientist */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {[[70, groundY - 150, 1], [70, groundY - 60, 1], [1010, groundY - 330, -1], [1010, groundY - 220, -1]].map(([x, y, d], i) => (
          <path key={i} d={`M${x} ${y}l${18 * d} -22l${18 * d} 22l${18 * d} -22l${18 * d} 22`} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${330 + i * 150} ${groundY + 40}l26 70l-30 40l34 80`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        ))}
      </svg>
      <Headline y={60} tilt={-3} lines={[{text: '4 QUAKES', size: 185, color: '#ffffff'}, {text: 'NO DAMAGE', size: 172, color: '#ffd84a'}]} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ did you know free will isn't real? (free will Short 1)
export const FreeWillThumb: React.FC = () => {
  useFont();
  const j = FW.j_shovel;
  const js = 172 / j.head[2];
  const feet = {x: 620, y: 1870};
  const head = {x: feet.x + (j.head[0] - j.feet[0]) * js, y: feet.y + (j.head[1] - j.feet[1]) * js};
  const b = FW.brain_top;
  const bh = 310;
  const bs = bh / b.h;
  const bc = {x: head.x + 10, y: head.y - j.head[2] * js - 62 - bh / 2}; // clear of the cap
  const gap = 64;
  const half = (left: boolean) => (
    <div
      key={String(left)}
      style={{position: 'absolute', left: left ? bc.x - gap / 2 - b.mid * bs : bc.x + gap / 2, top: bc.y - bh / 2, width: (left ? b.mid : b.w - b.mid) * bs, height: bh, overflow: 'hidden'}}
    >
      <Pic file={b.file} w={b.w * bs} h={bh} ax={left ? 0 : b.mid * bs} ay={0} />
    </div>
  );
  return (
    <AbsoluteFill style={{background: '#6c4bd8', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `repeating-conic-gradient(from 0deg at ${(bc.x / 1080) * 100}% ${(bc.y / 1920) * 100}%, #7e5ff0 0deg 9deg, #6544cf 9deg 18deg)`}} />
      <AbsoluteFill style={{background: `radial-gradient(closest-side at ${(bc.x / 1080) * 100}% ${(bc.y / 1920) * 100}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 70%)`}} />
      <div style={{position: 'absolute', left: 0, top: 1800, width: 1080, height: 200, background: '#e6d3b6', borderTop: `8px solid ${INK}`}} />
      <Pos x={feet.x} y={feet.y} s={js}>
        <Pic file={j.file} w={j.w} h={j.h} ax={j.feet[0]} ay={j.feet[1]} />
      </Pos>
      {half(true)}
      {half(false)}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={bc.x} y1={bc.y - bh / 2 - 16} x2={bc.x} y2={bc.y + bh / 2 + 16} stroke="#ff5a4a" strokeWidth={12} strokeDasharray="26 18" strokeLinecap="round" />
        {[[-1, -0.25], [1, -0.3], [-1, 0.3], [1, 0.25]].map(([d, v], i) => {
          const x = bc.x + d * (b.w * bs * 0.5 + gap / 2 + 40), y = bc.y + v * bh;
          return <path key={i} d={`M${x} ${y - 34}l${18 * d} 22l${-22 * d} 8l${22 * d} 30`} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />;
        })}
      </svg>
      <Headline
        y={64}
        tilt={-3}
        lines={[
          {text: 'DID YOU KNOW', size: 112, color: '#ffffff'},
          {text: 'FREE WILL', size: 196, color: '#ffd84a'},
          {text: "ISN'T REAL?", size: 168, color: '#ff5a4a'},
        ]}
      />
    </AbsoluteFill>
  );
};
