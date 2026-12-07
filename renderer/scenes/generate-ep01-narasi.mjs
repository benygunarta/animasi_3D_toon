// EP01 versi narasi final — scene dipetakan ke TIMESTAMP audio asli (134,2 s)
// dan mengikuti aturan skill terbaru (sinematografi §9–§15):
//  §9  shot dari fungsi beat, establish dulu, show-then-react;
//  §10 jarak dialog terukur, tidak ada mount manual (motor hanya properti);
//  §12 flashback = scene terpisah satu era + hold_hand_l/r;
//  §13 anti-reveal sumur (kamera menahan pendengar, bukan lubang);
//  §14 kecepatan walk sesuai stride, belok tajam dipotong;
//  §15 nama yang disebut tidak otomatis memunculkan wajah.
//
// Revisi v4 (setelah audit stills v3): staging dihitung ulang dari geometri
// frame 9:16 — kepala dewasa lebarnya ~0,9 m, jadi origin berpasangan dijaga
// ≥1,4 m dan disusun berjenjang kedalaman (bukan sejajar horizontal); kamera
// medium pada jarak ~4–5 m setinggi mata (bukan wide 8–10 m dari bawah);
// S03 memakai prop meja_hutang, S04–S06 memakai sudut_goresan sebagai objek
// match beneran; S09 kamera reaksi kini di depan-sisi Yuda (sumur di belakang
// kamera) dan insert jejak dari timur yang tidak memasukkan sumur ke frame.
//
// Batas beat diambil dari jeda antar paragraf narasi (transkripsi WAV).
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'scenes', 'ep01-narasi');
const camerasDir = join(root, 'src', 'cameras');
mkdirSync(outDir, { recursive: true });

const W = 1080, H = 1920, FPS = 30;
const BEATS = [0, 15.6, 35.9, 53.6, 60.0, 66.0, 74.3, 90.4, 115.5, 134.2];
const dur = (i) => Math.round((BEATS[i + 1] - BEATS[i]) * 100) / 100;

const CAMERA_FILES = [];
const shot = (name, time, end, preset, p0, p1, target, extra = {}) => {
  const s = {
    time, end, preset, transition: 'cut',
    cameraKeyframes: [{ time, pos: p0, target }, { time: end, pos: p1, target }],
    ...extra,
  };
  CAMERA_FILES.push({ name, shot: s });
  return name;
};
const KF = (time, pos, rotY = 0, scale = [1, 1, 1]) => ({ time, pos, rot: [0, rotY, 0], scale });
const TR = (time, animation, expression) => ({ time, animation, expression });
const ch = (config, keyframes, tracks, vibe = 'normal') => ({ config, vibe, keyframes, tracks });
const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// Arah hadap ke pasangan, cheat maks ~35% ke kamera (§4).
const faceTo = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 0.65 * 1000) / 1000;
// Arah hadap persis ke titik (tanpa cheat) — untuk menatap objek/sumber.
const rawFace = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 1000) / 1000;

const YUDA = (expression = 'suspicious') => ({
  gender: 'laki', age: 'dewasa', bodyType: 'kurus',
  skinColor: '#e0ac69', hairColor: '#27272a', hairStyle: 'neat',
  expression, shirtStyle: 'jacket', shirtColor: '#1c1917',
  pantsColor: '#0f172a', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});
// Versi anak memakai warna pakaian yang sama — penanda era flashback (§12.1).
const YUDA_ANAK = (expression = 'happy') => ({
  ...YUDA(expression), age: 'anak', bodyType: 'kurus', hairStyle: 'neat',
  customHairOverride: false,
});
const BAYU = (expression = 'suspicious') => ({
  gender: 'laki', age: 'dewasa', bodyType: 'kurus',
  skinColor: '#ffdbac', hairColor: '#1e1b18', hairStyle: 'messy',
  expression, shirtStyle: 'tshirt', shirtColor: '#b91c1c',
  pantsColor: '#1e3a8a', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});
const IBU = (expression = 'sad') => ({
  gender: 'perempuan', age: 'dewasa', bodyType: 'normal',
  skinColor: '#f1c27d', hairColor: '#1e1b18', hairStyle: 'long',
  expression, shirtStyle: 'shirt', shirtColor: '#0f766e',
  pantsColor: '#134e4a', shoeColor: '#1e293b',
  hasEyelashes: true, hasGlasses: false, hasCane: false, customHairOverride: true,
});
const NENEK = (expression = 'happy') => ({
  gender: 'perempuan', age: 'tua', bodyType: 'kurus',
  // Pakaian SENGAJA tidak putih: rambut lansia wajib putih (#e2e8f0) — baju/celana
  // krem-putih + kulit terang membuat siluetnya terbaca hantu (keluhan user).
  skinColor: '#f1c27d', hairColor: '#e2e8f0', hairStyle: 'bun',
  expression, shirtStyle: 'dress', shirtColor: '#7c2d12',
  pantsColor: '#5b3413', shoeColor: '#292524',
  hasEyelashes: true, hasGlasses: true, hasCane: false, customHairOverride: false,
});
const WARGA = (i) => ({
  gender: i % 2 ? 'perempuan' : 'laki', age: 'dewasa', bodyType: 'normal',
  skinColor: '#e0ac69', hairColor: '#1e1b18', hairStyle: i % 2 ? 'bob' : 'neat',
  expression: 'suspicious', shirtStyle: 'tshirt',
  shirtColor: ['#1e3a8a', '#7f1d1d', '#3f6212'][i % 3],
  pantsColor: '#1c1917', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});

const scene = (location, characters, shots, extra = {}) => ({
  version: '1.0-ext', width: W, height: H, fps: FPS,
  duration: extra.duration, location,
  renderer: { toneMapping: 'aces', exposure: 0.95, outlineThickness: 0.032 },
  objects: extra.objects || [], characters, shots,
});

// Sudut rumah tua dengan goresan lama — objek match S04 (kini) → S05
// (flashback) → S06 (kini). Panel belakang menghadap kamera (+Z), goresan di
// sekitar titik dunia [-1.44, 2.3, -4.62].
const SUDUT = { assetId: 'sudut_goresan', color: '#9a8a72', accentColor: '#17110c',
  keyframes: [{ time: 0, pos: [-2.0, 0.2, -4.7], rot: [0, 0.12, 0], scale: [1, 1, 1] }] };
const GORESAN_PT = [-1.44, 0, -4.62];

// ---------- S01 kedatangan, 0–15.6 s ----------
// Motor berhenti = properti statis diputar menyamping supaya terbaca sebagai
// motor dari kamera selatan (transisi dismount belum terdata di skill, jadi
// tidak dibuat rider manual). Yuda berdiri di samping motor 0–1 dtk, lalu
// jalan 2,22 m dalam 1,0 s = 2,22 m/s (langkah dewasa 2,23 m/s, rasio 1,00).
// Belok tajam dibuat di batas cut 5,5 s (dua keyframe 0,01 s), bukan diputar pelan.
const D1 = dur(0);
const A1 = [-0.15, 0, -0.55], B1 = [1.35, 0, -1.85];
const FACE_WALK = rawFace(A1, B1);
const s01 = scene('dusun-jalan', [
  ch(YUDA('suspicious'), [
    KF(0, A1, FACE_WALK), KF(1, A1, FACE_WALK), KF(2, B1, FACE_WALK),
    KF(5.49, B1, FACE_WALK), KF(5.5, B1, -0.55), KF(D1, B1, -0.75),
  ], [TR(0, 'idle', 'suspicious'), TR(1, 'walk', 'suspicious'), TR(2, 'idle', 'suspicious'), TR(12, 'idle', 'scared')]),
], [
  shot('ep01v3-s01-wide', 0, 5.5, 'push_in', [0.3, 2.6, 9.8], [0.15, 2.5, 9.0], [0, 1.55, -1.2]),
  shot('ep01v3-s01-medium', 5.5, 10.5, 'push_in', [-2.6, 2.6, 3.4], [-2.7, 2.55, 3.05], [1.35, 1.95, -1.85]),
  shot('ep01v3-s01-crane', 10.5, D1, 'crane', [-2.3, 2.6, 3.1], [-2.3, 2.6, 3.1], [1.3, 1.95, -1.9], { params: { rise: 0.7 } }),
], { duration: D1, objects: [
  { assetId: 'motor', source: 'studio', color: '#7f1d1d', accentColor: '#111827',
    keyframes: [{ time: 0, pos: [-1.15, 0, -0.9], rot: [0, 1.25, 0], scale: [0.95, 0.95, 0.95] }] },
] });

// ---------- S02 keluarga, 15.6–35.9 s ----------
// Berjenjang kedalaman: Ibu belakang-kiri, Bayu depan-tengah-kanan, Yuda
// belakang-kanan. Jarak: Bayu–Yuda 1,69 m (dialog), Ibu–Yuda 2,95 m
// (formal — ditampilkan wide dulu, lalu medium bergantian §10.1).
// Beat lokal: 0–5 Yuda masuk + Ibu menunggu (wide), 5–10 Ibu bicara,
// 10–15 Yuda menjawab, 15–20 Bayu menimpali (medium bergantian §9).
const D2 = dur(1);
const IBU2 = [-1.45, 0.2, -3.35], BAYU2 = [0.05, 0.2, -1.8], YUDA2 = [1.5, 0.2, -3.2];
const s02 = scene('rumah-senja', [
  ch(IBU('sad'), [KF(0, IBU2, faceTo(IBU2, YUDA2))],
    [TR(0, 'idle', 'sad'), TR(5.55, 'idle', 'suspicious'), TR(5.9, 'talk', 'sad'), TR(8.3, 'idle', 'sad')]),
  ch(YUDA('sad'), [KF(0, YUDA2, faceTo(YUDA2, IBU2))],
    [TR(0, 'idle', 'sad'), TR(10.15, 'idle', 'suspicious'), TR(10.5, 'talk', 'suspicious'), TR(13.5, 'idle', 'suspicious')]),
  ch(BAYU('suspicious'), [KF(0, BAYU2, faceTo(BAYU2, YUDA2))],
    [TR(0, 'idle', 'suspicious'), TR(14.65, 'idle', 'sad'), TR(15, 'talk', 'sad'), TR(19.8, 'idle', 'sad')]),
], [
  shot('ep01v3-s02-wide', 0, 5, 'push_in', [0.35, 2.55, 7.8], [0.25, 2.5, 7.2], [0.15, 2.0, -2.9]),
  shot('ep01v3-s02-ibu', 5, 10.5, 'push_in', [-2.95, 2.6, 0.9], [-3.05, 2.55, 0.55], [-1.45, 2.4, -3.35]),
  shot('ep01v3-s02-medium', 10.5, 15, 'push_in', [1.55, 2.6, 2.3], [1.5, 2.55, 1.9], [1.5, 2.35, -3.2]),
  shot('ep01v3-s02-bayu', 15, D2, 'push_in', [2.6, 2.55, 2.6], [2.5, 2.5, 2.25], [0.05, 2.3, -1.8]),
], { duration: D2 });

// ---------- S03 catatan hutang, 35.9–53.6 s ----------
// Meja hutang di antara Ibu–Yuda (jarak origin 2,21 m across-meja §10.1).
// Urutan §9: catatan di meja dulu (0–4), ekspresi Ibu (4–10), baru reaksi
// Yuda (10–17,7). Yuda tidak menyentuh kertas — tangan tetap idle di sisi.
const D3 = dur(2);
const IBU3 = [-1.15, 0.2, -3.05], YUDA3 = [0.95, 0.2, -2.35];
const s03 = scene('rumah-senja', [
  ch(IBU('sad'), [KF(0, IBU3, faceTo(IBU3, YUDA3))],
    [TR(0, 'idle', 'sad')]),
  ch(YUDA('suspicious'), [KF(0, YUDA3, faceTo(YUDA3, IBU3))],
    [TR(0, 'idle', 'suspicious'), TR(6.5, 'idle', 'sad'), TR(12, 'idle', 'suspicious')]),
], [
  shot('ep01v3-s03-wide', 0, 4, 'push_in', [1.1, 2.35, 3.6], [1.0, 2.3, 3.2], [-0.1, 1.6, -2.85]),
  shot('ep01v3-s03-ibu', 4, 10, 'push_in', [1.05, 2.6, 3.05], [0.95, 2.55, 2.7], [-1.15, 2.4, -3.05]),
  shot('ep01v3-s03-reaksi', 10, D3, 'handheld', [-1.65, 2.6, 3.55], [-1.75, 2.55, 3.2], [0.95, 2.4, -2.35], { shake: 0.01 }),
], { duration: D3, objects: [
  { assetId: 'meja_hutang', color: '#6b4632', accentColor: '#e8dcc0',
    keyframes: [{ time: 0, pos: [-0.1, 0.2, -2.7], rot: [0, -0.32, 0], scale: [1, 1, 1] }] },
] });

// ---------- S04 masa kini: rumah tua + sudut goresan, 53.6–60.0 s ----------
// Shot terakhir mengarah ke sudut/goresan yang SAMA dengan shot pertama
// flashback (match on object, §12.1). Yuda over-shoulder di kanan foreground.
const D4 = dur(3);
const YUDA4 = [0.1, 0.2, -2.4];
const s04 = scene('rumah-senja', [
  ch(YUDA('suspicious'), [KF(0, YUDA4, rawFace(YUDA4, GORESAN_PT))],
    [TR(0, 'idle', 'suspicious')]),
], [
  shot('ep01v3-s04-wide', 0, 3.2, 'push_in', [2.3, 2.55, 4.4], [2.2, 2.5, 4.0], [-0.8, 1.95, -3.8]),
  shot('ep01v3-s04-sudut', 3.2, D4, 'push_in', [1.7, 2.45, 2.6], [1.55, 2.4, 2.2], [-1.45, 2.05, -4.6]),
], { duration: D4, objects: [SUDUT] });

// ---------- S05 flashback, 60.0–66.0 s (6 detik, satu era) ----------
// Scene terpisah, rig golden_hour, Yuda kecil + Nenek, genggaman tangan
// searah (hold_hand_l/r, jarak 0,68 m — §12.2). Sudut yang sama dengan S04.
const D5 = dur(4);
const N5 = [-0.45, 0.2, -3.15], Y5 = [0.23, 0.2, -3.15];
const s05 = scene({
  ref: 'rumah-senja',
  background: { preset: '#17100b', fogDensity: 0.003 },
  lighting: { preset: 'golden_hour', exposure: 1.05 },
  atmosphere: { sun: false, motes: 0, groundMist: false, seed: 4 },
}, [
  ch(NENEK('happy'), [KF(0, N5, 0.5)],
    [TR(0, 'hold_hand_l', 'happy'), TR(4.2, 'hold_hand_l', 'sad')]),
  ch(YUDA_ANAK('happy'), [KF(0, Y5, 0.5)],
    [TR(0, 'hold_hand_r', 'happy'), TR(4.8, 'hold_hand_r', 'surprised')]),
], [
  shot('ep01v3-s05-match', 0, 2.2, 'push_in', [0.85, 2.4, 2.4], [0.75, 2.35, 2.05], [-0.55, 1.9, -4.0]),
  shot('ep01v3-s05-hand', 2.2, D5, 'push_in', [1.7, 2.1, 1.1], [1.55, 2.05, 0.7], [-0.11, 1.5, -3.15]),
], { duration: D5, objects: [SUDUT] });

// ---------- S06 kembali ke masa kini, 66.0–74.3 s ----------
// Narasi masih mengutip Nenek, tapi kamera di Yuda dewasa — voiceover
// menjembatani (§15: established character boleh disebut off-screen).
// Yuda berbalik dari sudut ke arah kamera saat cut 3 dtk, lalu crane naik.
const D6 = dur(5);
const s06 = scene('rumah-senja', [
  ch(YUDA('sad'), [
    KF(0, YUDA4, rawFace(YUDA4, GORESAN_PT)),
    KF(2.9, YUDA4, rawFace(YUDA4, GORESAN_PT)),
    KF(3.1, YUDA4, 0.7),
    KF(D6, YUDA4, 0.7),
  ], [TR(0, 'idle', 'sad'), TR(4, 'idle', 'scared'), TR(7, 'idle', 'sad')]),
], [
  shot('ep01v3-s06-back', 0, 3, 'push_in', [1.7, 2.45, 2.6], [1.55, 2.4, 2.2], [-1.45, 2.05, -4.6]),
  shot('ep01v3-s06-crane', 3, D6, 'crane', [2.7, 2.55, 3.7], [2.7, 2.55, 3.7], [0.1, 2.35, -2.4], { params: { rise: 0.6 } }),
], { duration: D6, objects: [SUDUT] });

// ---------- S07 keraguan, 74.3–90.4 s ----------
// Berjenjang: Ibu belakang-kiri, Bayu depan-tengah-kanan (menatap keluar ke
// kanan frame saat bergumam), Yuda belakang-kanan. Jarak Bayu–Yuda 1,69 m.
// Beat lokal: 0–6 tawa kecil + Bayu menatap keluar,
// 6–11,5 gumaman Bayu, 11,5–16 Yuda menepis.
const D7 = dur(6);
const IBU7 = [-1.45, 0.2, -3.35], BAYU7 = [0.05, 0.2, -1.8], YUDA7 = [1.5, 0.2, -3.2];
const s07 = scene('rumah-senja', [
  ch(IBU('sad'), [KF(0, IBU7, faceTo(IBU7, BAYU7))], [TR(0, 'idle', 'sad')]),
  ch(YUDA('suspicious'), [KF(0, YUDA7, faceTo(YUDA7, BAYU7))],
    [TR(0, 'idle', 'happy'), TR(6, 'idle', 'suspicious'), TR(11.15, 'idle', 'scared'), TR(11.5, 'talk', 'scared'), TR(15, 'idle', 'scared')]),
  ch(BAYU('suspicious'), [KF(0, BAYU7, 0.95)],
    [TR(0, 'idle', 'sad'), TR(5.65, 'idle', 'suspicious'), TR(6, 'talk', 'suspicious'), TR(10.5, 'idle', 'suspicious')]),
], [
  shot('ep01v3-s07-medium', 0, 6, 'push_in', [0.35, 2.55, 7.8], [0.25, 2.5, 7.2], [0.15, 2.0, -2.9]),
  shot('ep01v3-s07-bayu', 6, 11.5, 'push_in', [2.6, 2.55, 2.6], [2.5, 2.5, 2.25], [0.05, 2.35, -1.8]),
  shot('ep01v3-s07-yuda', 11.5, D7, 'handheld', [1.55, 2.6, 2.3], [1.5, 2.55, 1.9], [1.5, 2.35, -3.2], { shake: 0.01 }),
], { duration: D7 });

// ---------- S08 gang malam, 90.4–115.5 s ----------
// Dua kelompok berhadapan lintas gang: warga (kiri-belakang) bercerita ke
// Yuda–Bayu (kanan-depan). Warga2 menoleh pergi saat "ditumbal" (13 dtk
// lokal); Yuda berbalik ke Bayu saat Bayu bergumam (16,7 dtk lokal).
// Jarak: Warga1–Warga2 1,46 m, Bayu–Warga1 2,17 m, Yuda–Bayu 1,39 m.
const D8 = dur(7);
const YUDA8 = [2.45, 0, -1.95], BAYU8 = [1.05, 0, -2.9];
const WG8 = [[-1.58, 0, -4.2], [-0.24, 0, -5.0]];
const s08 = scene('gang-malam', [
  ch(YUDA('suspicious'), [
    KF(0, YUDA8, faceTo(YUDA8, WG8[0])),
    KF(16.4, YUDA8, faceTo(YUDA8, WG8[0])),
    KF(16.9, YUDA8, faceTo(YUDA8, BAYU8)),
    KF(D8, YUDA8, faceTo(YUDA8, BAYU8)),
  ], [TR(0, 'idle', 'suspicious'), TR(16, 'idle', 'scared')]),
  ch(BAYU('scared'), [KF(0, BAYU8, faceTo(BAYU8, WG8[0]))],
    [TR(0, 'idle', 'suspicious'), TR(22, 'idle', 'scared')]),
  ch(WARGA(0), [KF(0, WG8[0], faceTo(WG8[0], YUDA8))],
    [TR(0, 'idle', 'suspicious'), TR(9, 'idle', 'scared')]),
  ch(WARGA(1), [
    KF(0, WG8[1], faceTo(WG8[1], WG8[0])),
    KF(12.9, WG8[1], faceTo(WG8[1], WG8[0])),
    KF(13.5, WG8[1], 1.2),
    KF(D8, WG8[1], 1.2),
  ], [TR(0, 'idle', 'suspicious'), TR(13, 'idle', 'scared')]),
], [
  shot('ep01v3-s08-wide', 0, 8, 'push_in', [0.85, 2.55, 10.2], [0.75, 2.5, 9.5], [0.4, 1.8, -3.4]),
  shot('ep01v3-s08-orbit', 8, 16, 'orbit_arc', [-0.7, 2.6, 1.6], [-0.7, 2.6, 1.6], [-0.9, 2.3, -4.6], { params: { degrees: 20 } }),
  shot('ep01v3-s08-listen', 16, D8, 'handheld', [0.3, 2.55, 3.2], [0.2, 2.5, 2.85], [1.75, 2.25, -2.4], { shake: 0.01 }),
], { duration: D8 });

// ---------- S09 jejak + panggilan, 115.5–134.2 s ----------
// §9 show-then-react: wide (sumur diperkenalkan sekali) → insert jejak →
// reaksi. §13 anti-reveal: insert jejak dari sisi barat menatap ke timur
// (jejak foreground, Yuda di latar; sumur di luar frame, kamera ≥2,8 m dari
// mulut sumur); shot reaksi
// 10,7–18,7 di timur-laut Yuda menatap wajahnya 3/4 — sumur di belakang
// kamera, tidak pernah jadi pusat frame saat suara memanggil. Satu hold
// diam 4,3 dtk diizinkan per adegan (§13), lalu push halus.
const D9 = dur(8);
const Y9 = [1.35, 0, -1.35], SUMUR9 = [0, 0, -3.4], JEJAK9 = [0.35, 0, -1.45];
const CALL_T = 10.7;
const s09 = scene('ladang-sumur', [
  ch(YUDA('scared'), [
    KF(0, Y9, rawFace(Y9, [-0.3, 0, -2.2])),
    KF(6.5, Y9, rawFace(Y9, JEJAK9)),
    KF(CALL_T, Y9, rawFace(Y9, SUMUR9)),
    KF(D9, Y9, rawFace(Y9, SUMUR9)),
  ], [TR(0, 'idle', 'scared'), TR(8, 'idle', 'surprised'), TR(CALL_T, 'idle', 'scared')]),
], [
  shot('ep01v3-s09-wide', 0, 6.5, 'push_in', [0.8, 2.6, 7.6], [0.7, 2.5, 7.0], [0.25, 1.35, -2.3]),
  shot('ep01v3-s09-jejak', 6.5, CALL_T, 'push_in', [-2.7, 2.25, -2.3], [-2.45, 2.05, -2.2], [0.3, 0.05, -1.55]),
  shot('ep01v3-s09-hold', CALL_T, 15, 'push_in', [5.6, 2.6, -5.2], [5.6, 2.6, -5.2], [1.1, 2.3, -1.35]),
  shot('ep01v3-s09-hold2', 15, D9, 'push_in', [5.6, 2.6, -5.2], [5.35, 2.55, -4.95], [1.1, 2.3, -1.35]),
], { duration: D9 });

// ---------- tulis scene + kamera ----------
const scenes = [s01, s02, s03, s04, s05, s06, s07, s08, s09];
const names = ['s01-arrival', 's02-family', 's03-debt', 's04-present-corner',
  's05-flashback', 's06-memory-after', 's07-doubt', 's08-village', 's09-footprint'];
scenes.forEach((s, i) => {
  writeFileSync(join(outDir, names[i] + '.json'), JSON.stringify(s, null, 2) + '\n');
  console.log(names[i] + '.json  dur=' + s.duration + 's  shots=' + s.shots.length);
});

for (const { name, shot: s } of CAMERA_FILES) {
  writeFileSync(join(camerasDir, name + '.js'),
    `// Sudut kamera "${name}" — EP01 narasi final (satu sudut = satu file).\nexport const shot = ${JSON.stringify(s, null, 2)};\nexport default shot;\n`);
}
const indexPath = join(camerasDir, 'index.js');
let idx = readFileSync(indexPath, 'utf8');
let changed = false;
for (const { name } of CAMERA_FILES) {
  const varName = 'shot_' + name.replaceAll('-', '_');
  const imp = `import ${varName} from './${name}.js';`;
  if (!idx.includes(imp)) {
    idx = idx.replace('export const CAMERA_LIBRARY', imp + '\nexport const CAMERA_LIBRARY');
    changed = true;
  }
  if (!idx.includes(`'${name}':`)) {
    const close = idx.lastIndexOf('\n};');
    idx = idx.slice(0, close) + `\n  '${name}': ${varName},` + idx.slice(close);
    changed = true;
  }
}
if (changed) writeFileSync(indexPath, idx);
console.log('kamera baru: ' + CAMERA_FILES.length + ', index ' + (changed ? 'diperbarui' : 'sudah lengkap'));
console.log('total: ' + BEATS[BEATS.length - 1] + ' s = ' + Math.round(BEATS[BEATS.length - 1] * FPS) + ' frame');
