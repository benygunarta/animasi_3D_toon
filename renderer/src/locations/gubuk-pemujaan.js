// Tempat latar: Gubuk Pemujaan — gubuk tua di atas pulau tanah di tepi ladang kering,
// dari references/gubuk_tua_3d_toon_shader.html (panggung kayu, dinding papan miring,
// pintu ajar, lentera minyak point-light berkelip, pohon bengkok, asap cerobong).
// Set diskala 1 (bawaan sumber): pulau tanahnya sendiri adalah lantainya (y atas ±0,16),
// jadi ground global dimatikan. PENTING: skala set ini skala diorama — pintu badan 1,62
// hanya setinggi pinggul karakter kita. Karakter TIDAK boleh masuk ke dalam/berdiri di
// teras set ini (kepala menembus atap teras); staging yang sah adalah di tanah di depan
// tangga (Kyai menyapa dari bawah teras, Bayu menghadap dari tanah) — interior gubuk
// dibaca lewat pintu ajar dan jendela rusak dari luar.
export const location = {
  name: 'gubuk-pemujaan',
  background: { preset: 'night', fogDensity: 0.035 },
  ground: false,
  lighting: {
    preset: 'horror',
    rim: { color: '#2fbf71', intensity: 1.05, pos: [-8, 5, -10] },
    exposure: 1.0,
  },
  atmosphere: { sun: false, godRays: false, motes: 40, groundMist: true, seed: 5 },
  marks: {
    kyai_tangga: [0.38, 0.16, 3.3],
    bayu_depan: [0.38, 0.16, 5.2],
    tangga_bawah: [0.38, 0.16, 2.9],
    pintu: [0.45, 0.97, 0.45],
  },
  objects: [
    {
      assetId: 'gubuk_tua',
      keyframes: [{ time: 0, pos: [0, 0, 0], rot: [0, 0, 0], scale: [1, 1, 1] }],
    },
  ],
};
export default location;
