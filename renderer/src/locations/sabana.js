// Tempat latar: Sabana — padang rumput senja dengan pohon rindang & kelapa,
// singa (fauna, berjalan pelan), jerapah, dan merak. (Turunan dari scenes/sample-fauna.json)
export const location = {
  name: 'sabana',
  background: { preset: 'sunset', fogDensity: 0.011 },
  ground: { color: '#7a9a3d', radius: 30 },
  lighting: 'golden_hour',
  atmosphere: { sun: true, godRays: true, motes: 120, groundMist: false, seed: 42 },
  marks: {
    singa_start: [-1.6, 0, 0.9],
    jerapah_stand: [1.9, 0, -1.4],
    merak_stand: [0.9, 0, 1.5],
  },
  objects: [
    {
      assetId: 'pohon_rindang', color: '#16a34a', accentColor: '#22c55e',
      keyframes: [{ time: 0, pos: [-3.4, 0, -3.2], rot: [0, 0.4, 0], scale: [1.25, 1.25, 1.25] }],
    },
    {
      assetId: 'pohon_kelapa', color: '#16a34a', accentColor: '#65a30d',
      keyframes: [{ time: 0, pos: [3.6, 0, -2.6], rot: [0, -0.5, 0], scale: [1.1, 1.1, 1.1] }],
    },
    {
      assetId: 'singa', source: 'fauna', color: '#eab308', accentColor: '#78350f', expression: 'angry', particleMode: 'anger',
      keyframes: [
        { time: 0, pos: [-1.6, 0, 0.9], rot: [0, 0.5, 0], scale: [1, 1, 1] },
        { time: 5, pos: [-0.7, 0, 1.1], rot: [0, 0.42, 0], scale: [1, 1, 1] },
      ],
    },
    {
      assetId: 'jerapah', source: 'fauna', color: '#f59e0b', accentColor: '#78350f',
      keyframes: [{ time: 0, pos: [1.9, 0, -1.4], rot: [0, -0.35, 0], scale: [1, 1, 1] }],
    },
    {
      assetId: 'merak', source: 'fauna', color: '#1d4ed8', accentColor: '#10b981', expression: 'love', particleMode: 'hearts',
      keyframes: [{ time: 0, pos: [0.9, 0, 1.5], rot: [0, -0.45, 0], scale: [1, 1, 1] }],
    },
    {
      assetId: 'semak_batu', color: '#22c55e', accentColor: '#f43f5e',
      keyframes: [{ time: 0, pos: [2.8, 0, 1.8], rot: [0, 0.7, 0], scale: [0.85, 0.85, 0.85] }],
    },
  ],
};
export default location;
