// Tempat latar: Rumah Senja — interior rumah tua malam hari, cutaway ruang tamu.
// Bawaan dari kebutuhan cerita EP01 "Pesugihan": dialog di ruang tamu yang remang,
// sofa+TV di belakang sebagai latar, meja makan sebagai foreground di kanan.
// Lantai set ruangan di y≈0.2; marks memakai y itu. Disusun menurut sinematografi §8:
// tiga lapis (meja foreground / area dialog midground / set ruang tamu background),
// sisi kamera terbuka, satu rig horor dingin dengan rim merah.
export const location = {
  name: 'rumah-senja',
  background: { preset: '#090412', fogDensity: 0.004 },
  ground: { color: '#3b2a1c', radius: 30 },
  lighting: {
    preset: 'horror',
    ambient: { color: '#64748b', intensity: 0.28 },
    hemi: { sky: '#334155', ground: '#090412', intensity: 0.3 },
    key: { color: '#e2e8f0', intensity: 0.95, pos: [6, 7, 5] },
    rim: { color: '#dc2626', intensity: 0.9, pos: [-8, 5, -10] },
    exposure: 0.9,
    flicker: 0.15,
  },
  atmosphere: { sun: false, motes: 0, groundMist: false, seed: 42 },
  marks: {
    ibu_s02: [-1.5, 0.2, -2.8],
    yuda_s02: [1.3, 0.2, -0.6],
    bayu_s02: [-2.6, 0.2, -3.2],
    ibu_s03: [-1.5, 0.2, -2.6],
    yuda_s03: [1.3, 0.2, 0.4],
    bayu_s06: [-1.2, 0.2, -1.0],
    yuda_s06: [1.5, 0.2, -2.4],
  },
  objects: [
    {
      assetId: 'set_ruang_tamu', source: 'studio', color: '#fef3c7', accentColor: '#3b82f6',
      keyframes: [{ time: 0, pos: [0, 0, -8], rot: [0, 0, 0], scale: [1.05, 1.05, 1.05] }],
    },
    {
      assetId: 'meja_makan_set', source: 'studio', color: '#b45309', accentColor: '#fef3c7',
      keyframes: [{ time: 0, pos: [3.1, 0, 1.8], rot: [0, -0.4, 0], scale: [0.85, 0.85, 0.85] }],
    },
  ],
};
export default location;
