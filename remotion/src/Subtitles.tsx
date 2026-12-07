// Overlay subtitle untuk EP01 narasi. Teks berasal dari ep01-subtitles.ts,
// waktu dihitung dari frame deterministik Remotion (t = frame / fps).
import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EP01_SUBTITLES } from './ep01-subtitles';
import type { SubtitleCue } from './ep01-subtitles';

export const SUBTITLE_STYLE: React.CSSProperties = {
  position: 'absolute',
  left: '7%',
  right: '7%',
  top: '76%',
  padding: '14px 26px',
  borderRadius: 14,
  background: 'rgba(6, 8, 18, 0.74)',
  border: '1px solid rgba(226, 232, 240, 0.18)',
  color: '#f8fafc',
  fontFamily: 'Arial, "Segoe UI", sans-serif',
  fontSize: 42,
  fontWeight: 600,
  lineHeight: 1.28,
  letterSpacing: 0.2,
  textAlign: 'center',
  textShadow: '0 2px 8px rgba(0,0,0,0.85)',
  boxShadow: '0 8px 30px rgba(0,0,0,0.35)',
};

export const Subtitles: React.FC<{ cues?: SubtitleCue[] }> = ({ cues = EP01_SUBTITLES }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;

  const startFrame = Math.round(cue.start * fps);
  const endFrame = Math.round(cue.end * fps);
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 4, endFrame - 4, endFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return <div style={{ ...SUBTITLE_STYLE, opacity }}>{cue.text}</div>;
};
