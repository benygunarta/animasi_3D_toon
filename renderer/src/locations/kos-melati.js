// Tempat latar: Kos Melati — bangunan kos 5 kamar (porting versi (1) terbaru
// ke assets-kos.js; sumber verbatim references/..._v2.html).
// Varian default di sini `kos_5_kamar_terbuka` (atap terangkat & tak terlihat,
// pintu+jendela+lemari kamar tengah terbuka) supaya kamera interior bisa masuk
// bergaya diorama; untuk establishing eksterior ber-atap, pakai scene object
// `kos_5_kamar` pada lokasi override tanpa objek lokasi ini.
// Skala objek 1,7: tinggi dinding 2,75 m -> ±4,7 m agar muat karakter Beny
// (±3,26 m). Lantai kamar di y = 0,24 × 1,7 ≈ 0,41.
// Kamar 13 kita = kamar tengah (index 2, x lokal 0, papan nomor "13").
export const location = {
  name: 'kos-melati',
  background: { preset: '#0b1020', fogDensity: 0.008 },
  ground: { color: '#2a2620', radius: 34, y: -0.05 },
  lighting: {
    preset: 'night_moody',
    exposure: 1.05,
  },
  atmosphere: { sun: false, motes: 40, groundMist: false, seed: 13 },
  marks: {
    kamar13_tengah: [0, 0.41, 0.3],
    kamar13_kasur: [-1.45, 0.41, -1.28],
    kamar13_lemari: [1.35, 0.41, -0.77],
    kamar13_meja: [1.22, 0.41, -1.65],
    teras_tengah: [0, 0.41, 4.9],
    gerbang: [7.48, 0.1, 12.3],
  },
  objects: [
    {
      assetId: 'kos_5_kamar_terbuka',
      keyframes: [{ time: 0, pos: [0, 0, 0], rot: [0, 0, 0], scale: [1.7, 1.7, 1.7] }],
    },
    {
      // Atap pelana + plafon terpisah (assets-kos.js `atap_kos`): varian
      // terbuka menyembunyikan atap bawaannya sehingga dari banyak sudut
      // terlihat void di atas dinding kamar. Objek ini menutupnya tanpa
      // mengubah pintu/jendela/lemari terbuka kamera interior.
      assetId: 'atap_kos',
      keyframes: [{ time: 0, pos: [0, 0, 0], rot: [0, 0, 0], scale: [1.7, 1.7, 1.7] }],
    },
  ],
};
export default location;
