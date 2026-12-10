// TEMPLATE tempat latar baru — salin file ini menjadi <nama-lokasi>.js,
// lalu daftarkan di locations/index.js. Jangan impor file ini langsung dari index.
// Lihat juga: references/sinematografi.md §8 (aturan menyusun set) + §8.1 (alur AI dari cerita).
export const location = {
  name: 'nama-lokasi',
  // background: preset studio (day/sunset/night/mist/greenscreen), hex, atau { preset, fogDensity }
  background: { preset: 'night', fogDensity: 0.015 },
  ground: { color: '#57534e', radius: 30 },
  // lighting: nama rig (studio_clean/day_soft/golden_hour/night_moody/horror/noir/neon/greenscreen_even
  //   + sinematik: cinematic_soft/window_day/golden_key/moonlight/firelight/candle_ritual/interrogation/
  //   fluorescent_sick/blue_hour/backlit_silhouette/practical_night)
  // atau objek { preset, ambient/hemi/key/fill/rim override, practicals[], exposure, shadows, flicker }
  lighting: 'night_moody',
  // atmosphere: { sun, godRays, motes: <jumlah>, groundMist, seed }
  atmosphere: { sun: false, motes: 60, groundMist: true, seed: 7 },
  // marks: dokumentasi titik berdiri karakter (y mengikuti lantai lokasi ini)
  marks: {
    // nama_titik: [x, y, z],
  },
  // objects: penempatan aset — tiga lapis: foreground (dekat kamera), midground (aksi), background
  objects: [
    // { assetId: 'set_warung', source: 'studio', color: '#16a34a', accentColor: '#facc15',
    //   keyframes: [{ time: 0, pos: [0, 0, -1.8], rot: [0, 0, 0], scale: [1, 1, 1] }] },
  ],
};
export default location;
