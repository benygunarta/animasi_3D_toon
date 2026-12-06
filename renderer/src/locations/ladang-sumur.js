// Tempat latar: tepi ladang kering dekat Sumur Jago, malam ber kabut — EP01 cliffhanger.
// Sumur dan jejak adalah prop lokal (assets-extra.js) yang dipakai storyboard.
// Horor dibangun dari kabut, key merah tipis, dan ketidakpastian — bukan hantu yang tampil penuh.
export const location = {
  name: 'ladang-sumur',
  background: { preset: 'night', fogDensity: 0.035 },
  ground: { color: '#6b5b45', radius: 30, y: 0 },
  lighting: {
    preset: 'horror',
    ambient: { color: '#94a3b8', intensity: 0.38 },
    hemi: { sky: '#475569', ground: '#090412', intensity: 0.32 },
    key: { color: '#fef3c7', intensity: 1.15, pos: [6, 7, 5] },
    rim: { color: '#ef4444', intensity: 1.35, pos: [-6, 5, 8] },
    exposure: 1.0,
    flicker: 0.12,
  },
  atmosphere: { sun: false, godRays: false, motes: 70, groundMist: true, seed: 7 },
  marks: {
    yuda: [1.0, 0, -1.1],
    sumur: [0, 0, -3.4],
    jejak: [-0.9, 0, -1.4],
  },
  objects: [
    { assetId: 'sumur_jago', color: '#6b6257', accentColor: '#2a2522',
      keyframes: [{ time: 0, pos: [0, 0, -3.4], rot: [0, 0, 0], scale: [1, 1, 1] }] },
    { assetId: 'jejak_babi', color: '#15100e', accentColor: '#9a825f',
      keyframes: [{ time: 0, pos: [-0.95, 0, -1.2], rot: [0, 0.35, 0], scale: [1.6, 1, 1.6] }] },
    { assetId: 'jejak_babi', color: '#15100e', accentColor: '#9a825f',
      keyframes: [{ time: 0, pos: [-0.55, 0, -1.9], rot: [0, 0.3, 0], scale: [1.5, 1, 1.5] }] },
    { assetId: 'jejak_babi', color: '#15100e', accentColor: '#9a825f',
      keyframes: [{ time: 0, pos: [-0.15, 0, -2.6], rot: [0, 0.25, 0], scale: [1.4, 1, 1.4] }] },
    { assetId: 'pohon_rindang', color: '#14532d', accentColor: '#166534',
      keyframes: [{ time: 0, pos: [-6.5, 0, -9], rot: [0, 0.4, 0], scale: [1.15, 1.15, 1.15] }] },
    { assetId: 'pohon_rindang', color: '#14532d', accentColor: '#166534',
      keyframes: [{ time: 0, pos: [6, 0, -10], rot: [0, -0.6, 0], scale: [1, 1, 1] }] },
    { assetId: 'semak_batu', color: '#365314', accentColor: '#a16207',
      keyframes: [{ time: 0, pos: [2.8, 0, 1.6], rot: [0, 0.7, 0], scale: [0.9, 0.9, 0.9] }] },
  ],
};
export default location;
