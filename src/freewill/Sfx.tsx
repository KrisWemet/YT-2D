import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {FPS, MIX_DB, T} from './timing';

// One-shots: the earlier Shorts' procedural set (public/pigeon/sfx) plus this Short's own (public/freewill/sfx, images/freewill/sfx.py).
type Cue = {f: string; at: number; db: number; dur?: number};
const P = (n: string) => `pigeon/sfx/${n}.wav`;
const F = (n: string) => `freewill/sfx/${n}.wav`;
export const END_AT = 47.0; // the whip back to frame 0
const CUES: Cue[] = [
  // frame 0 and the split
  {f: P('whoosh_soft'), at: 0, db: -27},
  {f: F('unzip'), at: T.split - 0.08, db: -20},
  {f: P('pop'), at: T.split + 0.32, db: -25},
  {f: P('pop'), at: T.making - 0.05, db: -22}, // "I KNOW WHAT I'M DOING"
  // seizures
  {f: P('whoosh'), at: T.it1 - 0.05, db: -24},
  {f: P('zip'), at: T.it1 + 0.05, db: -28},
  {f: P('zip'), at: T.treat, db: -29},
  {f: P('bloop'), at: T.seizures, db: -24},
  {f: P('click'), at: T.seizures + 0.12, db: -21},
  {f: F('sting'), at: T.strange - 0.1, db: -19},
  // the screen
  {f: P('whoosh'), at: T.scientists - 0.22, db: -22},
  {f: P('click'), at: T.picture, db: -23},
  {f: P('pop'), at: T.chicken1 - 0.04, db: -22},
  {f: F('cluck'), at: T.claw1, db: -24},
  {f: P('zip'), at: T.claw1 + 0.18, db: -27},
  {f: P('pop'), at: T.snowy - 0.04, db: -22},
  {f: P('sparkle'), at: T.snowy + 0.05, db: -27},
  {f: P('zip'), at: T.scene + 0.05, db: -27},
  // the cards
  {f: P('whoosh_soft'), at: T.then - 0.05, db: -24},
  {f: P('pop_big'), at: T.pointed + 0.05, db: -23},
  {f: P('thud'), at: T.chicken2 - 0.02, db: -20},
  {f: F('cluck'), at: T.chicken2 + 0.1, db: -23},
  {f: P('thud'), at: T.shovel1 - 0.02, db: -20},
  {f: P('stamp'), at: T.shovel1 + 0.02, db: -26},
  // only one half could talk
  {f: P('bloop'), at: T.talk - 0.05, db: -22},
  {f: P('pop'), at: T.never, db: -23},
  {f: P('whoosh'), at: T.asked - 0.1, db: -24},
  {f: P('pop_big'), at: T.why1 - 0.03, db: -21},
  // "I don't know." He didn't.
  {f: P('whoosh'), at: T.youd - 0.08, db: -22},
  {f: P('pop'), at: T.youd + 0.2, db: -25},
  {f: P('pop'), at: T.dont - 0.03, db: -22},
  {f: F('crumple'), at: T.didnt - 0.04, db: -19},
  {f: P('whoosh_soft'), at: T.didnt + 0.36, db: -25},
  // the quote
  {f: P('bloop'), at: T.oh - 0.05, db: -24},
  {f: P('pop'), at: T.chicken3 + 0.05, db: -24},
  {f: F('cluck'), at: T.chicken4, db: -24},
  {f: P('pop'), at: T.shovel3, db: -24},
  {f: P('stamp'), at: T.shed - 0.02, db: -20},
  {f: P('sparkle'), at: T.shed + 0.08, db: -26},
  // made up a reason, believed it
  {f: F('scribble'), at: T.made, db: -22},
  {f: P('whoosh_soft'), at: T.believed - 0.15, db: -25},
  {f: P('tick'), at: T.believed + 0.2, db: -23},
  // all day
  {f: P('zip'), at: T.some - 0.05, db: -26},
  {f: P('bloop'), at: T.brain2, db: -26},
  {f: P('pop'), at: T.acts - 0.05, db: -23},
  {f: P('gulp'), at: T.acts + 0.15, db: -26},
  {f: P('pop_big'), at: T.invents, db: -21},
  // the ending
  {f: P('whoosh_soft'), at: T.so2, db: -26},
  {f: P('stamp'), at: T.watching, db: -19},
  {f: P('whoosh'), at: END_AT - 0.05, db: -22},
];
const db = (d: number) => 10 ** ((d + MIX_DB) / 20);

export const FreeWillSfx: React.FC = () => (
  <>
    {CUES.map((c, i) => (
      <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={c.dur ? Math.round(c.dur * FPS) : undefined} layout="none">
        <Audio src={staticFile(c.f)} volume={db(c.db)} />
      </Sequence>
    ))}
  </>
);
