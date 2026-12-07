// Tempat latar: ladang kering dekat Sumur Jago, malam berkabut — EP03.
// Sumur jauh di utara (-Z) sebagai latar; tiang tua di midground barat.
// Tanda di tanah & jejak adalah objek scene (tanda_ladang / jejak_babi di
// assets-extra.js) supaya transformasi tanda→jejak di EP03 bisa dikendalikan
// per-scene tanpa bocor ke episode lain. Horor dari kabut + rim merah tipis.
export const location = {
  name: 'ladang-kering',
  background: { preset: 'night', fogDensity: 0.038 },
  ground: { color: '#77644a', radius: 42, y: 0 },
  lighting: {
    preset: 'horror',
    ambient: { color: '#94a3b8', intensity: 0.4 },
    hemi: { sky: '#475569', ground: '#090412', intensity: 0.34 },
    key: { color: '#fef3c7', intensity: 1.18, pos: [6, 7, 5] },
    rim: { color: '#ef4444', intensity: 1.3, pos: [-6, 5, 8] },
    exposure: 1.05,
    flicker: 0.12,
  },
  atmosphere: { sun: false, godRays: false, motes: 80, groundMist: true, seed: 11 },
  marks: {
    yudaMasuk: [0.3, 0, 5.2],
    tanda: [0.75, 0, -0.9],
    tiang: [-1.7, 0, -3.4],
    sumur: [0.5, 0, -13],
    buku: [0.55, 0, -0.1],
  },
  objects: [
    { assetId: 'sumur_jago', color: '#6b6257', accentColor: '#2a2522',
      keyframes: [{ time: 0, pos: [0.5, 0, -13], rot: [0, 0, 0], scale: [1.35, 1.35, 1.35] }] },
    { assetId: 'tiang_tua', color: '#4a3826', accentColor: '#241a12',
      keyframes: [{ time: 0, pos: [-1.7, 0, -3.4], rot: [0, 0.35, 0], scale: [1, 1, 1] }] },
    { assetId: 'pohon_rindang', color: '#14532d', accentColor: '#166534',
      keyframes: [{ time: 0, pos: [-8.5, 0, -12], rot: [0, 0.4, 0], scale: [1.2, 1.2, 1.2] }] },
    { assetId: 'pohon_rindang', color: '#14532d', accentColor: '#166534',
      keyframes: [{ time: 0, pos: [7.5, 0, -11], rot: [0, -0.6, 0], scale: [1.05, 1.05, 1.05] }] },
    { assetId: 'semak_batu', color: '#7a6a35', accentColor: '#57534e',
      keyframes: [{ time: 0, pos: [-3.4, 0, 1.2], rot: [0, 0.8, 0], scale: [0.9, 0.9, 0.9] }] },
    { assetId: 'semak_batu', color: '#7a6a35', accentColor: '#57534e',
      keyframes: [{ time: 0, pos: [3.1, 0, -2.2], rot: [0, -0.4, 0], scale: [0.75, 0.75, 0.75] }] },
    { assetId: 'semak_batu', color: '#6d5c2e', accentColor: '#57534e',
      keyframes: [{ time: 0, pos: [-2.6, 0, -6.5], rot: [0, 1.7, 0], scale: [1.0, 1.0, 1.0] }] },
  ],
};
export default location;
