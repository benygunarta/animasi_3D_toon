// EP01 versi narasi final — 9 scene mengikuti TIMESTAMP audio asli (134,2 s).
// Sesuai skill terbaru: flashback scene terpisah + hold_hand, anti-reveal sumur,
// jarak dialog terukur, kecepatan jalan sesuai stride, establish-before-intimate.
// Tidak ada lip-sync/animasi 'talk'; narator tunggal, karakter bereaksi saja.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { BenyScene } from './BenyScene';
import { Subtitles } from './Subtitles';
import s01 from '../../renderer/scenes/ep01-narasi/s01-arrival.json';
import s02 from '../../renderer/scenes/ep01-narasi/s02-family.json';
import s03 from '../../renderer/scenes/ep01-narasi/s03-debt.json';
import s04 from '../../renderer/scenes/ep01-narasi/s04-present-corner.json';
import s05 from '../../renderer/scenes/ep01-narasi/s05-flashback.json';
import s06 from '../../renderer/scenes/ep01-narasi/s06-memory-after.json';
import s07 from '../../renderer/scenes/ep01-narasi/s07-doubt.json';
import s08 from '../../renderer/scenes/ep01-narasi/s08-village.json';
import s09 from '../../renderer/scenes/ep01-narasi/s09-footprint.json';

const FPS = 30;
// Batas frame dari transkripsi WAV (lihat generate-ep01-narasi.mjs).
const BEATS = [0, 15.6, 35.9, 53.6, 60.0, 66.0, 74.3, 90.4, 115.5, 134.2];
const FRAMES = BEATS.map((t) => Math.round(t * FPS));
const SCENES = [s01, s02, s03, s04, s05, s06, s07, s08, s09];

export const EP01_NARASI_DURATION = FRAMES[FRAMES.length - 1]; // 4026 frame = 134,2 s

// Kartu konteks fiksi di 5 detik pembuka — bukan sensor isi: memberi konteks
// eksplisit ke penonton & peninjau bahwa ini animasi fiksi, bukan kejadian
// nyata atau panduan praktik. Ditulis di langit kosong shot pembuka.
const FictionDisclaimer: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [6, 18, 138, 150], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (frame < 6 || frame > 150) return null;
  return (
    <div
      style={{
        position: 'absolute',
        top: '9%',
        left: '10%',
        right: '22%',
        padding: '16px 24px',
        borderRadius: 14,
        background: 'rgba(6, 8, 18, 0.72)',
        border: '1px solid rgba(226, 232, 240, 0.22)',
        color: '#f8fafc',
        fontFamily: 'Arial, "Segoe UI", sans-serif',
        textAlign: 'center',
        opacity,
      }}
    >
      <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: 2.5 }}>ANIMASI HOROR FIKSI</div>
      <div style={{ fontSize: 27, fontWeight: 500, marginTop: 6, color: '#cbd5e1' }}>
        Bukan kejadian nyata • tidak untuk ditiru
      </div>
    </div>
  );
};

export const Ep01Narasi: React.FC = () => (
  <AbsoluteFill>
    {SCENES.map((scene, i) => (
      <Sequence key={i} from={FRAMES[i]} durationInFrames={FRAMES[i + 1] - FRAMES[i]}>
        <BenyScene scene={scene} />
      </Sequence>
    ))}
    <Audio src={staticFile('ep01-narasi-final.wav')} />
    {/* SFX non-vokal: angin, motor, kertas, deritan, lampu, degup, drone sumur. */}
    <Audio src={staticFile('ep01-sfx.wav')} volume={0.35} />
    <Subtitles />
    <FictionDisclaimer />
  </AbsoluteFill>
);
