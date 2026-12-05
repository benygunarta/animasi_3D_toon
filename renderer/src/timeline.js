// Evaluasi keyframe track — porting dari studio (evaluateTrack + smoothStep).
// Di luar rentang: clamp ke keyframe pertama/terakhir. Di dalam rentang: lerp tiap array
// [pos]/[rot]/[scale]/[target] dengan smoothStep (ease-in-out, berhenti halus di keyframe).

export function smoothStep(t) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

export function evaluateTrack(keyframes, t) {
  if (!keyframes || keyframes.length === 0) return null;
  if (keyframes.length === 1 || t <= keyframes[0].time) return keyframes[0];
  const last = keyframes[keyframes.length - 1];
  if (t >= last.time) return last;
  for (let k = 0; k < keyframes.length - 1; k++) {
    const k0 = keyframes[k], k1 = keyframes[k + 1];
    if (t >= k0.time && t <= k1.time) {
      const span = Math.max(0.0001, k1.time - k0.time);
      const alpha = smoothStep((t - k0.time) / span);
      const out = { time: t };
      for (const key of Object.keys(k0)) {
        if (key === 'time') continue;
        const a = k0[key], b = k1[key];
        out[key] = Array.isArray(a) && Array.isArray(b)
          ? a.map((v, idx) => v + (b[idx] - v) * alpha)
          : (typeof a === 'number' && typeof b === 'number' ? a + (b - a) * alpha : a);
      }
      return out;
    }
  }
  return last;
}

// Track langkah (step) untuk animasi/ekspresi: entri terakhir dengan time <= t (atau entri pertama).
export function activeStepTrack(track, t) {
  if (!track || track.length === 0) return null;
  let active = track[0];
  for (const entry of track) {
    if (entry.time <= t + 1e-9) active = entry;
    else break;
  }
  return active;
}
