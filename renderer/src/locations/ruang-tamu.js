// Tempat latar: Ruang Tamu — interior rumah dari set_ruang_tamu studio
// (sofa 3 dudukan, meja kopi, TV, tanaman sudut). Lantai set di y≈0.2.
export const location = {
  name: 'ruang-tamu',
  background: { preset: '#d7dee8', fogDensity: 0.004 },
  ground: { color: '#92400e', radius: 30 },
  lighting: 'day_soft',
  marks: {
    sofa_center: [0, 0.2, 0.8],
    tv_facing: [0, 0.2, -2.2],
    door_side: [2.4, 0.2, 0.6],
  },
  objects: [
    {
      assetId: 'set_ruang_tamu', source: 'studio', color: '#fef3c7', accentColor: '#3b82f6',
      keyframes: [{ time: 0, pos: [0, 0, 0], rot: [0, 0, 0], scale: [1, 1, 1] }],
    },
  ],
};
export default location;
