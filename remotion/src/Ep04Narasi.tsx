// EP04 ""Tumbal"" versi narasi final — 8 scene mengikuti TIMESTAMP audio asli
// (75,30 dtk; ep04-voice/transcribe.py). Interior gubuk-dalam -> tepi Sumur Jago;
// anti-reveal sumur di penutup (kamera tidak menatap ke mulut sumur).
// Prinsip animasi (12 prinsip, sinematografi §9.2) diterapkan sejak awal:
// antisipasi sebelum aksi, slow-in/out pada putaran hadap, timing per usia.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { BenyScene } from './BenyScene';
import { Subtitles } from './Subtitles';
import { EP04_SUBTITLES } from './ep04-subtitles';
import s01 from '../../renderer/scenes/ep04-narasi/s01-mengintip.json';
import s02 from '../../renderer/scenes/ep04-narasi/s02-pintu-ditutup.json';
import s03 from '../../renderer/scenes/ep04-narasi/s03-pilihan-sudah-diambil.json';
import s04 from '../../renderer/scenes/ep04-narasi/s04-bayu-takut.json';
import s05 from '../../renderer/scenes/ep04-narasi/s05-terlambat.json';
import s06 from '../../renderer/scenes/ep04-narasi/s06-bayu-pasrah.json';
import s07 from '../../renderer/scenes/ep04-narasi/s07-tumbal-bukan-babi.json';
import s08 from '../../renderer/scenes/ep04-narasi/s08-sumur-jago.json';

const FPS = 30;
// Batas frame dari transkripsi WAV (lihat generate-ep04-narasi.mjs).
const BEATS = [0, 13.06, 22.18, 26.68, 34.18, 44.78, 52.1, 59.28, 75.3];
const FRAMES = BEATS.map((t) => Math.round(t * FPS));
const SCENES = [s01, s02, s03, s04, s05, s06, s07, s08];

export const EP04_NARASI_DURATION = FRAMES[FRAMES.length - 1]; // 2259 frame = 75,30 s

export const Ep04Narasi: React.FC = () => (
  <AbsoluteFill>
    {SCENES.map((scene, i) => (
      <Sequence key={i} from={FRAMES[i]} durationInFrames={FRAMES[i + 1] - FRAMES[i]}>
        <BenyScene scene={scene} />
      </Sequence>
    ))}
    <Audio src={staticFile('ep04-narasi-final.wav')} />
    {/* SFX non-vokal: angin malam, jangkrik, deritan pintu, langkah, tambang, drone sumur. */}
    <Audio src={staticFile('ep04-sfx.wav')} volume={0.35} />
    <Subtitles cues={EP04_SUBTITLES} />
  </AbsoluteFill>
);
