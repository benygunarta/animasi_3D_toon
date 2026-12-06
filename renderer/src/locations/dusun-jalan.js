// Tempat latar: jalan tanah Dusun Senja pagi ber kabut — EP01 beat kedatangan.
// Tiga lapis: semak di foreground, jalan+mark Yuda di midground, rumah/pohon di background.
// Lighting siang lembut dengan kabut tipis; bukan horor penuh (horor baru naik di malam hari).
export const location = {
  name: 'dusun-jalan',
  background: { preset: 'mist', fogDensity: 0.032 },
  ground: { color: '#6b6252', radius: 30, y: 0 },
  lighting: {
    preset: 'day_soft',
    ambient: { color: '#e2e8f0', intensity: 0.55 },
    hemi: { sky: '#e0f2fe', ground: '#57534e', intensity: 0.7 },
    key: { color: '#fffbeb', intensity: 1.05, pos: [9, 14, 7] },
    rim: { color: '#bae6fd', intensity: 0.55, pos: [-8, 6, -9] },
    exposure: 1.0,
  },
  atmosphere: { sun: false, godRays: false, motes: 30, groundMist: true, seed: 11 },
  marks: {
    yuda_start: [-1.2, 0, 0.8],
    yuda_stop: [1.1, 0, -0.6],
  },
  objects: [
    { assetId: 'rumah_modern', color: '#d6d3d1', accentColor: '#78350f',
      keyframes: [{ time: 0, pos: [-4.6, 0, -6.4], rot: [0, 0.28, 0], scale: [1, 1, 1] }] },
    { assetId: 'rumah_modern', color: '#c9c3b6', accentColor: '#78350f',
      keyframes: [{ time: 0, pos: [4.8, 0, -8.2], rot: [0, -0.35, 0], scale: [0.9, 0.9, 0.9] }] },
    { assetId: 'pohon_rindang', color: '#166534', accentColor: '#22c55e',
      keyframes: [{ time: 0, pos: [-6.2, 0, -9.5], rot: [0, 0.4, 0], scale: [1.1, 1.1, 1.1] }] },
    { assetId: 'semak_batu', color: '#4d7c0f', accentColor: '#a16207',
      keyframes: [{ time: 0, pos: [2.6, 0, 1.9], rot: [0, 0.7, 0], scale: [0.8, 0.8, 0.8] }] },
    { assetId: 'semak_batu', color: '#4d7c0f', accentColor: '#a16207',
      keyframes: [{ time: 0, pos: [-2.9, 0, 1.4], rot: [0, -0.4, 0], scale: [0.7, 0.7, 0.7] }] },
  ],
};
export default location;
