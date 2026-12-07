// Tempat latar: Rumah Senja — interior rumah tua malam hari, cutaway ruang tamu.
// Bawaan dari kebutuhan cerita EP01 "Pesugihan": dialog di ruang tamu yang remang,
// sofa+TV di belakang sebagai latar, meja makan sebagai foreground di kanan.
// Lantai set ruangan di y≈0.2; marks memakai y itu. Disusun menurut sinematografi §8:
// tiga lapis (meja foreground / area dialog midground / set ruang tamu background),
// sisi kamera terbuka, satu rig horor dingin dengan rim merah.
// Perbaikan: set didekatkan supaya lantai set menutup area marks, ground disamakan
// dengan lantai set, dan plafon_ruangan (aset project-local) menutup bagian atas
// agar background tidak terbaca sebagai "langit-langit hitam".
// Revisi EP01 v4: set digeser mundur (TV tidak lagi tepat di belakang marks),
// plafon dinaikkan ke y=4.35 (sebelumnya 3.45 — kepala dewasa ~3.26 m menempel
// slab di still), meja_makan_set dipindah ke tepi kanan luar frame medium
// (sebelumnya foreground kanan menabrak kamera medium); meja dialog kini
// dipasang per-scene lewat prop meja_hutang.
export const location = {
  name: 'rumah-senja',
  background: { preset: '#090412', fogDensity: 0.004 },
  ground: { color: '#e2e8f0', radius: 30, y: 0.19 },
  lighting: {
    preset: 'horror',
    ambient: { color: '#64748b', intensity: 0.35 },
    hemi: { sky: '#334155', ground: '#090412', intensity: 0.3 },
    key: { color: '#e2e8f0', intensity: 1.05, pos: [6, 7, 5] },
    rim: { color: '#dc2626', intensity: 0.9, pos: [-8, 5, -10] },
    exposure: 0.95,
    flicker: 0.15,
  },
  atmosphere: { sun: false, motes: 0, groundMist: false, seed: 42 },
  marks: {
    ibu_s02: [-1.45, 0.2, -3.35],
    bayu_s02: [0.05, 0.2, -1.8],
    yuda_s02: [1.5, 0.2, -3.2],
    ibu_s03: [-1.15, 0.2, -3.05],
    yuda_s03: [0.95, 0.2, -2.35],
    yuda_s04: [0.1, 0.2, -2.4],
    nenek_s05: [-0.45, 0.2, -3.15],
    yuda_s05: [0.23, 0.2, -3.15],
    ibu_s07: [-1.45, 0.2, -3.35],
    bayu_s07: [0.05, 0.2, -1.8],
    yuda_s07: [1.5, 0.2, -3.2],
  },
  objects: [
    {
      assetId: 'set_ruang_tamu', source: 'studio', color: '#fef3c7', accentColor: '#3b82f6',
      keyframes: [{ time: 0, pos: [0, 0, -8.2], rot: [0, 0, 0], scale: [1, 1, 1] }],
    },
    {
      assetId: 'plafon_ruangan', color: '#3a2f27', accentColor: '#fbbf24',
      keyframes: [{ time: 0, pos: [0, 4.35, -8.5], rot: [0, 0, 0], scale: [1, 1, 1] }],
    },
    {
      assetId: 'meja_makan_set', source: 'studio', color: '#b45309', accentColor: '#fef3c7',
      keyframes: [{ time: 0, pos: [4.3, 0, -0.8], rot: [0, -0.4, 0], scale: [0.85, 0.85, 0.85] }],
    },
  ],
};
export default location;
