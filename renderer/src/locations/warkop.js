// Tempat latar: Warkop Malam — warung makan tradisional di taman malam.
// Disusun dari kebutuhan cerita: tempat curhat dua orang di malam hari,
// lampu hangat jadi sumber motivasinya, kabut tipis di tanah.
export const location = {
  name: 'warkop',
  background: { preset: 'night', fogDensity: 0.015 },
  ground: { color: '#57534e', radius: 30 },
  lighting: {
    preset: 'night_moody',
    key: { color: '#fbbf24', intensity: 1.0, pos: [4, 6, 5] },
    rim: { color: '#f472b6', intensity: 0.8, pos: [-8, 5, -10] },
  },
  atmosphere: { sun: false, motes: 80, groundMist: true, seed: 7 },
  marks: {
    dito_stand: [0.9, 0.2, 0.9],
    maya_stand: [-0.7, 0.2, 0.4],
    counter_front: [0, 0.2, -0.6],
  },
  objects: [
    {
      assetId: 'set_warung', source: 'studio', color: '#16a34a', accentColor: '#facc15',
      keyframes: [{ time: 0, pos: [0, 0, -3.2], rot: [0, 0, 0], scale: [1, 1, 1] }],
    },
    {
      assetId: 'pohon_rindang', color: '#16a34a', accentColor: '#22c55e',
      keyframes: [{ time: 0, pos: [-3.2, 0, -2.5], rot: [0, 0.3, 0], scale: [1.1, 1.1, 1.1] }],
    },
    {
      assetId: 'semak_batu', color: '#22c55e', accentColor: '#f43f5e',
      keyframes: [{ time: 0, pos: [3, 0, -0.5], rot: [0, 0.7, 0], scale: [0.7, 0.7, 0.7] }],
    },
  ],
};
export default location;
