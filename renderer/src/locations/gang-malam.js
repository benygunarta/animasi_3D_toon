// Tempat latar: gang sempit Dusun Senja malam hari — EP01 beat legenda dari warga.
// Dua rumah mengapit gang (lapis background), semak di depan (foreground),
// area Yuda & Bayu di midground. Cahaya malam biru dengan satu key hangat dari rumah.
export const location = {
  name: 'gang-malam',
  background: { preset: 'night', fogDensity: 0.03 },
  ground: { color: '#292524', radius: 30, y: 0 },
  lighting: {
    preset: 'night_moody',
    ambient: { color: '#94a3b8', intensity: 0.22 },
    hemi: { sky: '#1e3a8a', ground: '#050918', intensity: 0.35 },
    key: { color: '#fde68a', intensity: 0.85, pos: [5, 6, 4] },
    rim: { color: '#38bdf8', intensity: 0.8, pos: [-7, 5, -8] },
    exposure: 0.96,
  },
  atmosphere: { sun: false, godRays: false, motes: 45, groundMist: true, seed: 23 },
  marks: {
    yuda: [1.05, 0, -2.5],
    bayu: [0.05, 0, -3.2],
    warga1: [-1.25, 0, -2.8],
    warga2: [-0.1, 0, -3.7],
  },
  objects: [
    { assetId: 'rumah_modern', color: '#3f3f46', accentColor: '#fbbf24',
      keyframes: [{ time: 0, pos: [-4.2, 0, -5.2], rot: [0, 0.35, 0], scale: [1, 1, 1] }] },
    { assetId: 'rumah_modern', color: '#44403c', accentColor: '#fcd34d',
      keyframes: [{ time: 0, pos: [4.4, 0, -5.8], rot: [0, -0.4, 0], scale: [1, 1, 1] }] },
    { assetId: 'pohon_rindang', color: '#14532d', accentColor: '#166534',
      keyframes: [{ time: 0, pos: [6.5, 0, -9], rot: [0, -0.5, 0], scale: [1.2, 1.2, 1.2] }] },
    { assetId: 'semak_batu', color: '#365314', accentColor: '#a16207',
      keyframes: [{ time: 0, pos: [2.7, 0, 1.5], rot: [0, 0.5, 0], scale: [0.9, 0.9, 0.9] }] },
    { assetId: 'semak_batu', color: '#365314', accentColor: '#a16207',
      keyframes: [{ time: 0, pos: [-2.8, 0, 1.2], rot: [0, -0.3, 0], scale: [0.8, 0.8, 0.8] }] },
  ],
};
export default location;
