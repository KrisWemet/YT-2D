import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS, VO_AT} from './timing';
import {FreeWillScene} from './Scene';
import {FreeWillSfx} from './Sfx';
import {useFont} from '../thumbs/Thumbs';

export const FreeWillShort: React.FC = () => {
  useFont();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <FreeWillScene t={t} />
      <Sequence from={Math.round(VO_AT * FPS)} layout="none">
        <Audio src={staticFile('freewill/vo/take1.mp3')} />
      </Sequence>
      <FreeWillSfx />
    </AbsoluteFill>
  );
};
