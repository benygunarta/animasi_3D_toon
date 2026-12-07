// Tempat latar: Kuburan Berlawin — malam berkabut, dua beringin raksasa,
// lighting horor dengan flicker, ground mist. (Turunan dari scenes/pesugihan-3d.json)
export const location = {
  name: 'kuburan',
  background: { preset: '#090412', fogDensity: 0.02 },
  ground: { color: '#1c1917', radius: 30 },
  lighting: {
    preset: 'horror',
    ambient: { color: '#64748b', intensity: 0.35 },
    hemi: { sky: '#334155', ground: '#090412', intensity: 0.3 },
    key: { color: '#e2e8f0', intensity: 1.05, pos: [6, 7, 5] },
    rim: { color: '#dc2626', intensity: 0.9, pos: [-8, 5, -10] },
    exposure: 0.95,
    flicker: 0.15,
  },
  atmosphere: { sun: false, motes: 60, groundMist: true, seed: 42 },
  marks: {
    apparition_spot: [-1.6, 0.3, -2.6], // kuntilanak melayang
    kneel_spot: [0.9, 0.2, 0.8],        // pria berlutut menghadap apparition
    pocong_spot: [2.8, 0.2, -3.6],
  },
  objects: [
    {
      assetId: 'pohon_beringin', color: '#14532d', accentColor: '#166534',
      keyframes: [{ time: 0, pos: [-6.5, 0, -9], rot: [0, 0.4, 0], scale: [1.1, 1.1, 1.1] }],
    },
    {
      assetId: 'pohon_beringin', color: '#14532d', accentColor: '#166534',
      keyframes: [{ time: 0, pos: [7, 0, -10], rot: [0, -0.6, 0], scale: [0.9, 0.9, 0.9] }],
    },
    // Catatan: set_kuburan studio (pagar + nisan + beringin) tersedia bila mau latar makam yang lebih penuh —
    // tambahkan sebagai objek scene sendiri setelah ditata lewat still, jangan menggandakan beringin di atas.
  ],
};
export default location;
