// 3D cel-shaded horror scene on the Remotion adapter (jalur A), with audio
// added natively by Remotion instead of muxing afterwards.
import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { BenyScene } from './BenyScene';
import pesugihan from '../../renderer/scenes/pesugihan-3d.json';

export const BenyPesugihanVO: React.FC = () => (
  <AbsoluteFill>
    <BenyScene scene={pesugihan} />
    <Audio src={staticFile('pesugihan-3d.wav')} />
  </AbsoluteFill>
);
