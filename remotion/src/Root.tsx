import React from 'react';
import { Composition } from 'remotion';
import { BenyScene } from './BenyScene';
// Scene JSON yang sama dengan pipeline PNG/ffmpeg (renderer/scenes/).
import sample from '../../renderer/scenes/sample.json';
import sampleSit from '../../renderer/scenes/sample-sit.json';
import sampleFauna from '../../renderer/scenes/sample-fauna.json';

const meta = (s: any) => ({
  width: s.width,
  height: s.height,
  fps: s.fps,
  durationInFrames: Math.round(s.duration * s.fps),
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="BenyScene" component={BenyScene} defaultProps={{ scene: sample }} {...meta(sample)} />
      <Composition id="BenySit" component={BenyScene} defaultProps={{ scene: sampleSit }} {...meta(sampleSit)} />
      <Composition id="BenyFauna" component={BenyScene} defaultProps={{ scene: sampleFauna }} {...meta(sampleFauna)} />
    </>
  );
};
