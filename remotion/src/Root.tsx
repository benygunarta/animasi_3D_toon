import React from 'react';
import { Composition } from 'remotion';
import { BenyScene } from './BenyScene';
import { BenyPesugihanVO } from './BenyPesugihanVO';
import { Ep01Scenes } from './Ep01Scenes';
// Scene JSON yang sama dengan pipeline PNG/ffmpeg (renderer/scenes/).
import sample from '../../renderer/scenes/sample.json';
import sampleSit from '../../renderer/scenes/sample-sit.json';
import sampleFauna from '../../renderer/scenes/sample-fauna.json';
import pesugihan from '../../renderer/scenes/pesugihan-3d.json';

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
      <Composition id="BenyPesugihan" component={BenyScene} defaultProps={{ scene: pesugihan }} {...meta(pesugihan)} />
      <Composition id="BenyPesugihanVO" component={BenyPesugihanVO} {...meta(pesugihan)} />
      <Composition
        id="Ep01Scenes"
        component={Ep01Scenes}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={8 * 450}
      />
    </>
  );
};
