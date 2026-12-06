// Tempat latar: Interior Gubuk Tua — satu ruangan 4,4 x 3,8 dari
// references/interior_gubuk_tua_3d_toon_shader.html (dinding papan, tungku batu menyala,
// meja kerja dengan buku+surat bersegel+lentera, ranjang, rak, poros cahaya jendela).
// Set diskalakan 1,5 agar proporsional dengan rig karakter kita (dinding 2,35 -> 3,53,
// di atas kepala karakter 3,2); kamera file sumber juga diskalakan 1,5 di file kameranya.
// Dinding depan+kanan adalah cutaway permanen di porting-nya — kamera hanya dari sisi terbuka itu.
export const location = {
  name: 'gubuk-dalam',
  background: { preset: '#17100b', fogDensity: 0.012 },
  ground: false,
  lighting: {
    preset: 'horror',
    exposure: 1.05,
  },
  atmosphere: { sun: false, godRays: false, motes: 35, groundMist: false, seed: 11 },
  marks: {
    tengah: [0, 0, 1.2],
    kyai: [1.8, 0, 1.35],
    bayu: [-1.35, 0, 2.25],
    meja_kerja: [-2.13, 1.32, 0.22],
    tungku: [2.13, 0, -1.92],
  },
  objects: [
    {
      assetId: 'interior_gubuk',
      keyframes: [{ time: 0, pos: [0, 0, 0], rot: [0, 0, 0], scale: [1.5, 1.5, 1.5] }],
    },
  ],
};
export default location;
