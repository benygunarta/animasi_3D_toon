// EP03 "Bisikan di Ladang Kering" versi narasi final — 6 scene mengikuti TIMESTAMP
// audio asli (71,21 s). Flashback ladang = scene terpisah satu era (golden_hour,
// hold_hand); anti-reveal sumur di penutup (insert jejak, bukan lubang sumur).
// Prinsip animasi (§9.2 sinematografi) diterapkan sejak awal: antisipasi sebelum
// aksi, slow-in/out pada putaran hadap, timing per usia, aksi sekunder bawaan rig.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { BenyScene } from './BenyScene';
import { Subtitles } from './Subtitles';
import { EP03_SUBTITLES } from './ep03-subtitles';
import s01 from '../../renderer/scenes/ep03-narasi/s01-bisikan.json';
import s02 from '../../renderer/scenes/ep03-narasi/s02-tanda.json';
import s03 from '../../renderer/scenes/ep03-narasi/s03-flashback.json';
import s04 from '../../renderer/scenes/ep03-narasi/s04-buku-nenek.json';
import s05 from '../../renderer/scenes/ep03-narasi/s05-panggilan.json';
import s06 from '../../renderer/scenes/ep03-narasi/s06-jejak.json';

const FPS = 30;
// Batas frame dari transkripsi WAV (lihat generate-ep03-narasi.mjs).
const BEATS = [0, 12.14, 28.5, 42.54, 55.58, 62.68, 71.21];
const FRAMES = BEATS.map((t) => Math.round(t * FPS));
const SCENES = [s01, s02, s03, s04, s05, s06];

export const EP03_NARASI_DURATION = FRAMES[FRAMES.length - 1]; // 2136 frame = 71,21 s

export const Ep03Narasi: React.FC = () => (
  <AbsoluteFill>
    {SCENES.map((scene, i) => (
      <Sequence key={i} from={FRAMES[i]} durationInFrames={FRAMES[i + 1] - FRAMES[i]}>
        <BenyScene scene={scene} />
      </Sequence>
    ))}
    <Audio src={staticFile('ep03-narasi-final.wav')} />
    {/* SFX non-vokal: angin ladang, jangkrik, deritan tiang, kertas buku, degup, drone jejak. */}
    <Audio src={staticFile('ep03-sfx.wav')} volume={0.35} />
    <Subtitles cues={EP03_SUBTITLES} />
  </AbsoluteFill>
);
