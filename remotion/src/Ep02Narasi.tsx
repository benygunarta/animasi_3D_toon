// EP02 "Penawaran Mbah Gemblung" versi narasi final — 8 scene mengikuti TIMESTAMP
// audio asli (106,3 s). Memori Bayu = scene terpisah (eksterior gubuk, lalu interior
// gubuk-dalam), disambung cut ke masa kini di ruangan yang sama saat Yuda masuk.
// Tidak ada lip-sync/animasi 'talk'; narator tunggal, karakter bereaksi saja.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { BenyScene } from './BenyScene';
import { Subtitles } from './Subtitles';
import { EP02_SUBTITLES } from './ep02-subtitles';
import s01 from '../../renderer/scenes/ep02-narasi/s01-rumah-kisah.json';
import s02 from '../../renderer/scenes/ep02-narasi/s02-gubuk-ditemukan.json';
import s03 from '../../renderer/scenes/ep02-narasi/s03-tawaran-mbah.json';
import s04 from '../../renderer/scenes/ep02-narasi/s04-pengorbanan-kecil.json';
import s05 from '../../renderer/scenes/ep02-narasi/s05-buku-dibuka.json';
import s06 from '../../renderer/scenes/ep02-narasi/s06-yuda-masuk.json';
import s07 from '../../renderer/scenes/ep02-narasi/s07-bayu-berharap.json';
import s08 from '../../renderer/scenes/ep02-narasi/s08-lembar-tumbal.json';

const FPS = 30;
// Batas frame dari transkripsi WAV (lihat generate-ep02-narasi.mjs).
const BEATS = [0, 15.96, 24.8, 42.06, 55.04, 65.7, 76.46, 88.8, 106.3];
const FRAMES = BEATS.map((t) => Math.round(t * FPS));
const SCENES = [s01, s02, s03, s04, s05, s06, s07, s08];

export const EP02_NARASI_DURATION = FRAMES[FRAMES.length - 1]; // 3189 frame = 106,3 s

// Kartu konteks fiksi di 5 detik pembuka (sama seperti EP01).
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

export const Ep02Narasi: React.FC = () => (
  <AbsoluteFill>
    {SCENES.map((scene, i) => (
      <Sequence key={i} from={FRAMES[i]} durationInFrames={FRAMES[i + 1] - FRAMES[i]}>
        <BenyScene scene={scene} />
      </Sequence>
    ))}
    <Audio src={staticFile('ep02-narasi-final.wav')} />
    {/* SFX non-vokal: angin, jangkrik, pintu kayu, hum hijau, kertas buku, degup. */}
    <Audio src={staticFile('ep02-sfx.wav')} volume={0.35} />
    <Subtitles cues={EP02_SUBTITLES} />
    <FictionDisclaimer />
  </AbsoluteFill>
);
