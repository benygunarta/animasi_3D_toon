// EP01 — 8 separate scenes, one per storyboard panel.
// Each scene is its own Three.js controller; Sequence places them back-to-back,
// so every scene change is a genuine hard cut (no shared/whip camera track).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { BenyScene } from './BenyScene';
import s01 from '../../renderer/scenes/ep01/s01-arrival.json';
import s02 from '../../renderer/scenes/ep01/s02-family.json';
import s03 from '../../renderer/scenes/ep01/s03-debt.json';
import s04 from '../../renderer/scenes/ep01/s04-grandma.json';
import s05 from '../../renderer/scenes/ep01/s05-legend.json';
import s06 from '../../renderer/scenes/ep01/s06-temptation.json';
import s07 from '../../renderer/scenes/ep01/s07-night.json';
import s08 from '../../renderer/scenes/ep01/s08-footprint.json';

const SCENES = [s01, s02, s03, s04, s05, s06, s07, s08];
const BEAT = 450; // 15 s @ 30 fps

export const Ep01Scenes: React.FC = () => (
  <AbsoluteFill>
    {SCENES.map((scene, i) => (
      <Sequence key={i} from={i * BEAT} durationInFrames={BEAT}>
        <BenyScene scene={scene} />
      </Sequence>
    ))}
    <Audio src={staticFile('ep01-dubbing-mix.wav')} />
  </AbsoluteFill>
);
