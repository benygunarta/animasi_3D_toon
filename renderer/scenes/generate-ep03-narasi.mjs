// EP03 "Bisikan di Ladang Kering" versi narasi final — scene dipetakan ke TIMESTAMP
// audio asli (71,21 s, lampiran "Generated Audio December 07, 2026 - 9_53AM.wav").
// Mengikuti aturan skill yang sama seperti EP01/EP02 (sinematografi §9–§15) +
// 12 prinsip animasi (§9.2): ANTISIPASI sebelum aksi utama (ekspresi/hadap berubah
// ±0,35 dtk sebelum mode talk/walk), slow-in/out pada putaran hadap, timing per usia,
// aksi sekunder bawaan rig (napas idle, kedip, frase partikel) dipertahankan.
// 'talk' hanya untuk tuturan yang dilaporkan saat pembicaranya on-camera (EP03:
// Yuda memanggil Bayu di S05). Flashback (S03) = scene terpisah satu era (§12.1)
// dengan hold_hand_l/r; anti-reveal sumur (§13): insert jejak, bukan lubang sumur.
// Batas beat dari transkripsi faster-whisper (word timestamps):
//  0.00 anehnya… 5.48 melangkah masuk… 8.86 kabut tiang tua 12.14 di tanah melihat
//  tanda 16.28 lingkaran kecil… 21.50 tiang tua 23.76 menyentuhnya…ingatan
//  28.50 masa kecil kembali 30.54 Nenek memegang tangan 33.62 suara dari air
//  36.06 memperingatkan 39.84 janji instan 42.54 menyalahkan diri 45.98 halaman
//  kuning 50.00 frasa… 53.42 "calon tumbal" 55.58 memanggil Bayu 58.12 tidak ada
//  siapa-siapa 60.04 yakin Bayu mendengarnya 62.68 menunduk lagi…tanda bergeser
//  66.04 lingkaran memudar…jejak babi.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'scenes', 'ep03-narasi');
const camerasDir = join(root, 'src', 'cameras');
mkdirSync(outDir, { recursive: true });

const W = 1080, H = 1920, FPS = 30;
const BEATS = [0, 12.14, 28.5, 42.54, 55.58, 62.68, 71.21];
const dur = (i) => Math.round((BEATS[i + 1] - BEATS[i]) * 100) / 100;

const CAMERA_FILES = [];
const shot = (name, time, end, preset, p0, p1, target, extra = {}) => {
  const s = {
    time, end, preset, transition: 'cut',
    cameraKeyframes: [
      { time, pos: p0, target, ...(extra.fov ? { fov: extra.fov } : {}) },
      { time: end, pos: p1, target: extra.targetEnd || target, ...(extra.fov ? { fov: extra.fov } : {}) },
    ],
  };
  if (extra.params) s.params = extra.params;
  if (extra.shake) s.shake = extra.shake;
  CAMERA_FILES.push({ name, shot: s });
  return name;
};
const KF = (time, pos, rotY = 0, scale = [1, 1, 1]) => ({ time, pos, rot: [0, rotY, 0], scale });
const TR = (time, animation, expression) => ({ time, animation, expression });
const ch = (config, keyframes, tracks, vibe = 'normal') => ({ config, vibe, keyframes, tracks });
const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// Arah hadap ke pasangan, cheat maks ~35% ke kamera (§4) — sama seperti EP01/EP02.
const faceTo = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 0.65 * 1000) / 1000;
const faceFull = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 1000) / 1000;

// Config Yuda dipertahankan persis dari EP01/EP02 (konsistensi antar episode).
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
// Pakaian SENGAJA tidak putih (rambut lansia wajib putih — putih semua terbaca hantu).
const NENEK = (expression = 'happy') => ({
  gender: 'perempuan', age: 'tua', bodyType: 'kurus',
  skinColor: '#f1c27d', hairColor: '#e2e8f0', hairStyle: 'bun',
  expression, shirtStyle: 'dress', shirtColor: '#7c2d12',
  pantsColor: '#5b3413', shoeColor: '#292524',
  hasEyelashes: true, hasGlasses: true, hasCane: false, customHairOverride: false,
});

const scene = (location, characters, shots, extra = {}) => ({
  version: '1.0-ext', width: W, height: H, fps: FPS,
  duration: extra.duration, location,
  renderer: { toneMapping: 'aces', exposure: 0.95, outlineThickness: 0.032 },
  objects: extra.objects || [], characters, shots,
});

// Buku nenek di tanah ladang (dibuka Yuda saat kneel di S04).
const BUKU_LADANG = (bookTimeline) => ({
  assetId: 'buku_tua', bookTimeline,
  keyframes: [{ time: 0, pos: [0.5, 0.42, -1.85], rot: [0, 2.75, 0], scale: [0.34, 0.34, 0.34] }],
});

// ---------- S01 ladang: bisikan tak berarah + masuk ladang, 0–12.14 s ----------
// Antisipasi: Yuda memindai arah suara (rotY berputar pelan 0–5,0) sebelum
// berjalan masuk (5,48). Jalan 4,91 m dalam 2,2 s = 2,23 m/s (langkah dewasa).
const D1 = dur(0);
const Y1A = [2.6, 0, 3.4], Y1B = [1.35, 0, -1.35];
const FACE_WALK1 = faceFull(Y1A, Y1B);
const s01 = scene('ladang-sumur', [
  ch(YUDA('suspicious'), [
    KF(0, Y1A, faceFull(Y1A, [4.5, 0, 2.0])), KF(2.6, Y1A, faceFull(Y1A, [-3, 0, 1.0])),
    KF(5.0, Y1A, FACE_WALK1), KF(5.48, Y1A, FACE_WALK1),
    KF(7.68, Y1B, faceFull(Y1B, [0, 0, -3.4])), KF(D1, Y1B, faceFull(Y1B, [0, 0, -3.4])),
  ], [TR(0, 'idle', 'suspicious'), TR(5.48, 'walk', 'suspicious'), TR(7.68, 'idle', 'suspicious'), TR(8.86, 'idle', 'scared')]),
], [
  shot('ep03v1-s01-wide', 0, 6, 'push_in', [1.2, 2.4, 9.2], [1.05, 2.3, 8.6], [0.8, 1.6, -1.2]),
  shot('ep03v1-s01-masuk', 6, D1, 'push_in', [3.4, 2.3, 6.4], [2.9, 2.2, 5.6], [1.5, 1.7, -1.2]),
], { duration: D1 });

// ---------- S02 tanda di tanah + tiang, 12.14–28.50 s ----------
// Urutan §9: wide konteks → insert tanah/jejak mengarah ke sumur → reaksi Yuda
// saat menyentuh & ingatan menghantam (lokal 11,62). Tiang tua tidak punya
// factory — dibingkai sebagai garis tanda di tanah saja (pola EP01).
const D2 = dur(1);
const Y2 = [1.35, 0, -1.35];
const s02 = scene('ladang-sumur', [
  ch(YUDA('suspicious'), [KF(0, Y2, faceTo(Y2, [0, 0, -3.4]))],
    [TR(0, 'idle', 'suspicious'), TR(11.62, 'idle', 'scared')]),
], [
  shot('ep03v1-s02-wide', 0, 4.14, 'push_in', [0.6, 2.3, 6.8], [0.45, 2.2, 6.3], [0.2, 1.5, -2.2]),
  shot('ep03v1-s02-jejak', 4.14, 11.62, 'push_in', [1.5, 2.0, 1.6], [1.2, 1.7, 1.1], [0.05, 0.1, -2.05]),
  shot('ep03v1-s02-reaksi', 11.62, D2, 'handheld', [2.2, 2.2, 2.6], [2.1, 2.15, 2.3], [1.35, 1.9, -1.35], { shake: 0.01 }),
], { duration: D2 });

// ---------- S03 flashback: Nenek memegang tangan, 28.50–42.54 s ----------
// Scene terpisah satu era (§12.1), rig golden_hour. Genggaman searah
// hold_hand_l/r (jarak 0,75 m, §12.2). Nenek tidak animasi talk — pose
// genggaman adalah kontak fisiknya; peringatan dibaca lewat ekspresi
// (happy → sad pada lokal 7,56) dan narasi.
const D3 = dur(2);
const N3 = [-0.375, 0, -1.7], Y3 = [0.375, 0, -1.7];
const s03 = scene({
  ref: 'ladang-sumur',
  background: { preset: '#17100b', fogDensity: 0.003 },
  lighting: { preset: 'golden_hour', exposure: 1.05 },
  atmosphere: { sun: false, motes: 0, groundMist: false, seed: 4 },
}, [
  ch(NENEK('happy'), [KF(0, N3, faceTo(N3, [0, 0, -3.4]))],
    [TR(0, 'hold_hand_l', 'happy'), TR(7.56, 'hold_hand_l', 'sad')]),
  ch(YUDA_ANAK('happy'), [KF(0, Y3, faceTo(Y3, [0, 0, -3.4]))],
    [TR(0, 'hold_hand_r', 'happy'), TR(5.04, 'hold_hand_r', 'surprised'), TR(7.56, 'hold_hand_r', 'sad')]),
], [
  // Match-on-subject: mulai dari wajah Yuda anak (sambung reaksi Yuda dewasa
  // di S02), lalu melebar membuka Nenek yang menggenggam tangannya.
  shot('ep03v1-s03-wide', 0, 4.0, 'push_in', [1.15, 1.9, 2.9], [0.2, 2.0, 6.2], [0.375, 1.6, -1.7], { targetEnd: [0, 1.5, -2.4] }),
  shot('ep03v1-s03-hand', 4.0, D3, 'push_in', [0.35, 1.75, 2.6], [0.3, 1.7, 2.3], [0, 1.25, -1.7]),
], { duration: D3 });

// ---------- S04 buku nenek: "calon tumbal", 42.54–55.58 s ----------
// Yuda berlutut di depan buku tua di tanah (dibuka lokal 2,8). Urutan §9:
// medium berlutut → insert halaman → reaksi wajah saat "calon tumbal"
// (lokal 10,88). Antisipasi: ekspresi sad sejak buku dibuka (lokal 3,44).
const D4 = dur(3);
const Y4 = [1.0, 0, -0.85];
const s04 = scene('ladang-sumur', [
  ch(YUDA('suspicious'), [KF(0, Y4, faceTo(Y4, [0.5, 0, -1.85]))],
    [TR(0, 'kneel', 'suspicious'), TR(3.44, 'kneel', 'sad'), TR(10.88, 'kneel', 'scared')]),
], [
  shot('ep03v1-s04-wide', 0, 3.44, 'push_in', [2.9, 2.6, 4.0], [2.7, 2.5, 3.7], [0.7, 1.35, -1.4]),
  shot('ep03v1-s04-book', 3.44, 10.88, 'push_in', [1.55, 1.75, 0.35], [1.35, 1.6, 0.1], [0.5, 0.4, -1.85], { fov: 40 }),
  shot('ep03v1-s04-reaksi', 10.88, D4, 'push_in', [2.0, 2.2, 2.8], [1.9, 2.15, 2.55], [1.0, 2.1, -0.85]),
], { duration: D4, objects: [BUKU_LADANG([{ time: 2.8, action: 'open' }])] });

// ---------- S05 ladang kosong: memanggil Bayu, 55.58–62.68 s ----------
// Bayu TIDAK ada di adegan ini secara cerita ("Tidak ada siapa-siapa") —
// Yuda menoleh memindai ladang kosong sambil memanggil (talk lokal 0,3–2,06,
// antisipasi ekspresi surprised 0,3 dtk pertama). Kamera lalu melebar
// memperlihatkan kekosongan ladang.
const D5 = dur(4);
const Y5 = [1.35, 0, -1.35];
const s05 = scene('ladang-sumur', [
  ch(YUDA('surprised'), [
    KF(0, Y5, faceFull(Y5, [4, 0, 2])), KF(1.1, Y5, faceFull(Y5, [-4, 0, -1])),
    KF(2.06, Y5, faceFull(Y5, [0, 0, -3.4])), KF(D5, Y5, faceFull(Y5, [0, 0, -3.4])),
  ], [TR(0, 'idle', 'surprised'), TR(0.3, 'talk', 'suspicious'), TR(2.06, 'idle', 'suspicious'), TR(2.54, 'idle', 'scared')]),
], [
  shot('ep03v1-s05-panggil', 0, 2.54, 'push_in', [2.4, 2.3, 3.2], [2.3, 2.25, 3.0], [1.35, 2.0, -1.35]),
  shot('ep03v1-s05-wide', 2.54, D5, 'push_in', [3.2, 2.6, 5.2], [3.6, 2.8, 5.8], [0.6, 1.6, -2.2]),
], { duration: D5 });

// ---------- S06 tanda menjadi jejak babi, 62.68–71.21 s ----------
// §9 show-then-react + §13 anti-reveal: medium menunduk → insert jejak di
// tanah → profil Yuda yang membeku. Kamera tidak pernah menatap mulut sumur.
const D6 = dur(5);
const Y6 = [1.35, 0, -1.35];
const s06 = scene('ladang-sumur', [
  ch(YUDA('suspicious'), [KF(0, Y6, faceTo(Y6, [0.1, 0, -2.0]))],
    [TR(0, 'idle', 'suspicious'), TR(3.36, 'idle', 'scared')]),
], [
  shot('ep03v1-s06-medium', 0, 3.36, 'push_in', [2.2, 2.2, 2.8], [2.1, 2.15, 2.6], [1.35, 1.9, -1.35]),
  shot('ep03v1-s06-jejak', 3.36, 6.8, 'push_in', [1.1, 1.6, 1.2], [0.95, 1.45, 0.95], [0.1, 0.05, -1.95]),
  shot('ep03v1-s06-reaksi', 6.8, D6, 'push_in', [-0.6, 2.3, 2.6], [-0.75, 2.25, 2.35], [1.35, 2.2, -1.35]),
], { duration: D6 });

// ---------- tulis scene + kamera ----------
const scenes = [s01, s02, s03, s04, s05, s06];
const names = ['s01-bisikan', 's02-tanda', 's03-flashback', 's04-buku-nenek', 's05-panggilan', 's06-jejak'];
scenes.forEach((s, i) => {
  writeFileSync(join(outDir, names[i] + '.json'), JSON.stringify(s, null, 2) + '\n');
  console.log(names[i] + '.json  dur=' + s.duration + 's  shots=' + s.shots.length);
});

for (const { name, shot: s } of CAMERA_FILES) {
  writeFileSync(join(camerasDir, name + '.js'),
    `// Sudut kamera "${name}" — EP03 narasi final (satu sudut = satu file).\nexport const shot = ${JSON.stringify(s, null, 2)};\nexport default shot;\n`);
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
