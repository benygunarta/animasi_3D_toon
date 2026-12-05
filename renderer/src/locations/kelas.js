// Tempat latar: Ruang Kelas — interior cutaway (dinding belakang + kiri),
// papan tulis di belakang, meja guru kiri, 6 meja siswa (2 baris x 3 kolom).
// Lantai set kelas: bagian atas lantai di y=0.2 (karakter berdiri di y=0.2).
export const location = {
  name: 'kelas',
  background: { preset: '#d7dee8', fogDensity: 0.006 },
  ground: { color: '#16a34a', radius: 30 },
  lighting: 'day_soft',
  marks: {
    maya_stand: [-1.45, 0.2, -2.3],   // di depan papan, kiri tengah
    dito_stand: [0.95, 0.2, -0.55],   // lorong tengah-kanan menghadap Maya
    sari_desk: [0.2, 0.2, 0.28],      // duduk di kursi meja tengah-baris depan
    teacher_desk: [-2.5, 0.2, -2.5],
  },
  objects: [
    {
      assetId: 'set_ruang_kelas',
      color: '#e2e8f0',
      accentColor: '#15803d',
      keyframes: [{ time: 0, pos: [0, 0, 0], rot: [0, 0, 0], scale: [1, 1, 1] }],
    },
  ],
};
export default location;
