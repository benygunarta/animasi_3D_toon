// Tempat latar: Ruang Tamu + Kerja Minimalis — set tunggal dari
// references/ruang_tamu_kerja_minimalis_3d.html (sofa lounge, meja kerja monitor,
// rak & artwork, tanaman, lampu lantai/meja; lantai parket prosedural di platform y=0).
// Berbeda dari lokasi "ruang-tamu" (set_ruang_tamu studio yang lebih sederhana).
export const location = {
  name: 'ruang-kerja',
  background: { preset: '#cfe4f5', fogDensity: 0.012 },
  ground: false,
  lighting: 'day_soft',
  marks: {
    sofa_front: [-1.8, 0, 2.2],
    maya_stand: [-0.2, 0, 2.0],
    dito_stand: [1.0, 0, 1.0],
    desk: [-3.3, 0, -4.4],
    center: [0, 0, 0.7],
  },
  objects: [
    {
      // Set diskalakan 1.35 agar furnitur proporsional dengan rig karakter kita
      // (tinggi meja kerja ±1.0 terhadap pinggul dewasa ±1.04).
      assetId: 'ruang_tamu_kerja',
      keyframes: [{ time: 0, pos: [0, 0, 0], rot: [0, 0, 0], scale: [1.35, 1.35, 1.35] }],
    },
  ],
};
export default location;
