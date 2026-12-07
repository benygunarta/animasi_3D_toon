// EP02 "Penawaran Mbah Gemblung" versi narasi final — scene dipetakan ke TIMESTAMP
// audio asli (101,59 s, lampiran "Generated Audio December 06, 2026 - 8_09PM.wav"),
// mengikuti aturan skill yang sama seperti EP01 (sinematografi §9–§15):
//  §9  shot dari fungsi beat, show-then-react;
//  §10 jarak dialog terukur (1,4–2,4 m), tidak ada mount manual;
//  §12.1 memori Bayu = scene terpisah (eksterior gubuk, lalu interior gubuk-dalam),
//        masa kini disambung cut di dalam ruangan yang sama saat Yuda masuk;
//  §14 kecepatan walk sesuai stride (dewasa 2,23 m/s);
//  §15 nama yang disebut tidak otomatis memunculkan wajah (Ibu Sari hanya teks
//        di halaman buku — narasi menyebut namanya, kamera tetap di buku).
// Bicara visual: animasi 'talk' dipakai HANYA pada jendela tuturan yang dilaporkan
// ("Bayu bertanya…", "Mbah menjawab…") dan hanya saat pembicaranya on-camera —
// mulut/gestur bergerak, suara tetap narator tunggal. Saat kamera di pendengar
// atau di insert buku, mulutnya berhenti (voice bridging, §9).
// Aturan staging EP02 (permintaan user): Bayu DAN Yuda HADIR di setiap scene — dan
// terlihat di frame shot-shot utamanya — walaupun narasi tidak sedang menyebutnya.
// Karena itu kamera medium Mbah/Yuda dan insert buku ditarik mundur + target digeser
// ke titik tengah subjek–Bayu–Yuda, agar keduanya tidak keluar frame. Di scene memori
// Bayu (S02–S05) Yuda tampil sebagai pengamat di samping/di belakang Bayu.
// Batas beat = permulaan kalimat dari transkripsi faster-whisper (word timestamps):
//  0.00 janji… 3.58 hutang… 6.82 malam itu Bayu… 12.58 terjaga… 15.96 gubuk tidak
//  berkunci 20.32 cahaya hijau 24.80 Mbah menyambut 30.20 nada halus 36.74 cukup satu
//  hal kecil 42.06 Bayu bertanya 46.06 Mbah menjawab 51.78 milik Bayu 55.04 buku tua
//  60.22 menegaskan 65.70 saya ikut masuk 70.60 tersenyum tenang 76.46 Bayu
//  menatap buku 83.46 saya memotongnya 88.80 membalik lembar 91.72 nama Ibu Sari…
//  100.08 "tumbal" 101.94 sejak detik itu.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'scenes', 'ep02-narasi');
const camerasDir = join(root, 'src', 'cameras');
mkdirSync(outDir, { recursive: true });

const W = 1080, H = 1920, FPS = 30;
const BEATS = [0, 15.96, 24.8, 42.06, 55.04, 65.7, 76.46, 88.8, 106.3];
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
// Arah hadap ke pasangan, cheat maks ~35% ke kamera (§4) — sama seperti EP01.
const faceTo = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 0.65 * 1000) / 1000;
const faceFull = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 1000) / 1000;

// Config karakter dipertahankan persis dari EP01 (konsistensi antar episode).
const YUDA = (expression = 'suspicious') => ({
  gender: 'laki', age: 'dewasa', bodyType: 'kurus',
  skinColor: '#e0ac69', hairColor: '#27272a', hairStyle: 'neat',
  expression, shirtStyle: 'jacket', shirtColor: '#1c1917',
  pantsColor: '#0f172a', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});
const BAYU = (expression = 'suspicious') => ({
  gender: 'laki', age: 'dewasa', bodyType: 'kurus',
  skinColor: '#ffdbac', hairColor: '#1e1b18', hairStyle: 'messy',
  expression, shirtStyle: 'tshirt', shirtColor: '#b91c1c',
  pantsColor: '#1e3a8a', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});
// Mbah Gemblung (fiksi): sesepuh berjubah gelap + kacamata tipis, senyum tenang
// yang tidak sampai ke mata → dress sebagai jubah panjang, ekspresi creepy
// dengan vibe normal (manusia, bukan hantu — kulit tidak dipucatkan rig horor).
const MBAH = (expression = 'creepy') => ({
  gender: 'laki', age: 'tua', bodyType: 'kurus',
  skinColor: '#e0ac69', hairColor: '#e2e8f0', hairStyle: 'bald',
  expression, shirtStyle: 'jacket', shirtColor: '#14532d',
  pantsColor: '#1c1917', shoeColor: '#111827',
  hasGlasses: false, hasMustache: false, hasCane: false, customHairOverride: false,
});

const scene = (location, characters, shots, extra = {}) => ({
  version: '1.0-ext', width: W, height: H, fps: FPS,
  duration: extra.duration, location,
  renderer: { toneMapping: 'aces', exposure: 0.95, outlineThickness: 0.032 },
  objects: extra.objects || [], characters, shots,
});

// Buku tua di atas meja kerja interior gubuk (meja_kerja mark [-2.13, 1.32, 0.22]);
// rotY menghadap pembaca di sisi ruangan yang terbuka. Timeline per scene.
const BUKU = (bookTimeline) => ({
  assetId: 'buku_tua', bookTimeline,
  keyframes: [{ time: 0, pos: [-1.95, 1.33, -0.05], rot: [0, 1.35, 0], scale: [0.36, 0.36, 0.36] }],
});

// Grading kenangan (nested frame tale, sinematografi §12.1b): S02–S05 adalah
// kenangan Bayu — rig dingin kehijauan + fog lebih tebal, berbeda dari masa
// kini S06–S08 (horror rim merah di ruangan yang sama). Batas era = grading + cut.
const MEMORI_LUAR = {
  ref: 'gubuk-pemujaan',
  background: { preset: 'night', fogDensity: 0.05 },
  lighting: { preset: 'night_moody', exposure: 1.05, rim: { color: '#4ade80', intensity: 1.1, pos: [-8, 5, -10] } },
};
const MEMORI_DALAM = {
  ref: 'gubuk-dalam',
  background: { preset: '#0d1712', fogDensity: 0.02 },
  lighting: { preset: 'night_moody', exposure: 1.12 },
};

// ---------- S01 framing rumah, 0–15.92 s ----------
// Hook "janji paling sopan" di wide, Bayu bercerita di medium, reaksi Yuda
// (terjaga sampai subuh) di handheld. Jarak Bayu–Yuda 1,72 m (zona normal).
// Arah hadap (permintaan user): mulai SALING BERHADAPAN penuh (tanpa cheat),
// lalu keduanya MENoleh KE KAMERA pada kalimat "membuatmu tidak bisa tidur"
// (lokal 3,6–6,0 — interaksi langsung ke penonton), lalu kembali berhadapan
// saat Bayu mulai bercerita (lokal 6,82).
const D1 = dur(0);
const BAYU1 = [-0.85, 0.2, -3.4], YUDA1 = [0.85, 0.2, -3.6];
const FACE_CAM_BAYU1 = faceFull(BAYU1, [0.1, 0, 5.0]), FACE_CAM_YUDA1 = faceFull(YUDA1, [0.1, 0, 5.0]);
const s01 = scene('rumah-senja', [
  ch(BAYU('suspicious'), [
    KF(0, BAYU1, faceFull(BAYU1, YUDA1)), KF(3.2, BAYU1, faceFull(BAYU1, YUDA1)),
    KF(4.1, BAYU1, FACE_CAM_BAYU1), KF(6.2, BAYU1, FACE_CAM_BAYU1),
    KF(6.82, BAYU1, faceTo(BAYU1, YUDA1)), KF(D1, BAYU1, faceTo(BAYU1, YUDA1)),
  ], [TR(0, 'idle', 'suspicious'), TR(6.47, 'idle', 'sad'), TR(6.82, 'talk', 'sad'), TR(11.66, 'idle', 'sad')]),
  ch(YUDA('suspicious'), [
    KF(0, YUDA1, faceFull(YUDA1, BAYU1)), KF(3.2, YUDA1, faceFull(YUDA1, BAYU1)),
    KF(4.1, YUDA1, FACE_CAM_YUDA1), KF(6.2, YUDA1, FACE_CAM_YUDA1),
    KF(6.82, YUDA1, faceTo(YUDA1, BAYU1)), KF(D1, YUDA1, faceTo(YUDA1, BAYU1)),
  ], [TR(0, 'idle', 'suspicious'), TR(12.58, 'idle', 'scared')]),
], [
  shot('ep02v1-s01-wide', 0, 3.2, 'push_in', [0.3, 2.15, 7.6], [0.22, 2.1, 7.3], [-0.1, 1.55, -2.8]),
  // Zoom masuk selama karakter menoleh ke kamera (lokal 3,2–6,82): dolly maju +
  // FOV 45→32 (preset dolly_zoom) — penonton terasa ditarik mendekat saat direct address.
  // KUNCI tatapan: mata karakter dewasa di y≈2,9 (lantai 0,2 + hip 1,04 + kepala 1,08 +
  // mata 0,58) — kamera WAJIB naik ke setinggi mata dan target diangkat ke tinggi wajah,
  // kalau tidak garis pandang horizontal meleset ±0,85 m di atas lensa dan tatapan
  // terasa melihat melewati penonton (keluhan user 6 Des 2026).
  shot('ep02v1-s01-zoom', 3.2, 6.82, 'dolly_zoom', [0.22, 2.1, 7.3], [0.1, 2.82, 5.0], [-0.1, 1.55, -2.8], { params: { fovStart: 45, fovEnd: 32 }, targetEnd: [0, 2.5, -3.0] }),
  shot('ep02v1-s01-bayu', 6.82, 12.58, 'push_in', [-0.15, 1.95, 4.9], [-0.25, 1.9, 4.5], [-0.85, 1.6, -3.4]),
  shot('ep02v1-s01-yuda', 12.58, D1, 'handheld', [1.95, 2.05, 5.7], [1.85, 2.0, 5.4], [0.1, 1.65, -3.5], { shake: 0.008 }),
], { duration: D1 });

// ---------- S02 memori: Bayu menemukan gubuk, 15.92–24.80 s ----------
// Bayu jalan 3,0 m dalam 1,35 s = 2,22 m/s (langkah dewasa 2,23 m/s, rasio 1,00),
// lalu berhenti menatap gubuk saat cahaya hijau disebut (lokal 4,36 s).
// Karakter hanya di tanah depan tangga — tidak masuk set diorama (§ lokasi).
const D2 = dur(1);
const BAYU2A = [0.38, 0.16, 8.2], BAYU2B = [0.38, 0.16, 5.2];
const FACE_HUT = faceFull(BAYU2B, [0.38, 0.16, 0]);
// Yuda berjalan di belakang-kiri Bayu (3,05 m dalam 1,35 s = 2,26 m/s, rasio 1,01).
const YUDA2A = [-0.3, 0.16, 8.6], YUDA2B = [-0.35, 0.16, 5.55];
const FACE_WALK_YUDA2 = faceFull(YUDA2A, YUDA2B);
const s02 = scene(MEMORI_LUAR, [
  ch(BAYU('suspicious'), [
    KF(0, BAYU2A, FACE_HUT), KF(0.9, BAYU2A, FACE_HUT),
    KF(2.25, BAYU2B, FACE_HUT), KF(D2, BAYU2B, FACE_HUT),
  ], [TR(0, 'idle', 'suspicious'), TR(0.9, 'walk', 'suspicious'), TR(2.25, 'idle', 'suspicious'), TR(4.36, 'idle', 'scared')]),
  ch(YUDA('suspicious'), [
    KF(0, YUDA2A, FACE_WALK_YUDA2), KF(0.9, YUDA2A, FACE_WALK_YUDA2),
    KF(2.25, YUDA2B, FACE_WALK_YUDA2), KF(D2, YUDA2B, FACE_WALK_YUDA2),
  ], [TR(0, 'idle', 'suspicious'), TR(0.9, 'walk', 'suspicious'), TR(2.25, 'idle', 'suspicious'), TR(4.36, 'idle', 'scared')]),
], [
  shot('ep02v1-s02-establishing', 0, 4.36, 'push_in', [5.2, 2.15, 12.4], [4.8, 2.0, 11.4], [0.0, 1.55, 3.8], { fov: 46 }),
  shot('ep02v1-s02-hero', 4.36, D2, 'push_in', [-4.3, 1.45, 10.8], [-4.0, 1.4, 10.2], [0.0, 1.55, 4.7], { fov: 50 }),
], { duration: D2 });

// ---------- S03 memori: Mbah menyambut + tawaran, 24.80–41.04 s ----------
// Mbah di mark tangga, Bayu di mark depan (jarak 1,9 m). Urutan §9: Mbah sumber
// tawaran dulu (hero + medium Mbah), reaksi Bayu saat "satu hal kecil" (lokal 11,94).
const D3 = dur(2);
const MBAH3 = [0.38, 0.16, 3.3], BAYU3 = [0.38, 0.16, 5.2], YUDA3 = [-1.15, 0.16, 6.3];
const s03 = scene(MEMORI_LUAR, [
  ch(MBAH('creepy'), [KF(0, MBAH3, faceTo(MBAH3, BAYU3))],
    [TR(0, 'idle', 'creepy'), TR(5.05, 'idle', 'suspicious'), TR(5.4, 'talk', 'creepy'), TR(11.04, 'idle', 'creepy')]),
  ch(BAYU('suspicious'), [KF(0, BAYU3, faceTo(BAYU3, MBAH3))],
    [TR(0, 'idle', 'suspicious'), TR(11.94, 'idle', 'scared')]),
  ch(YUDA('suspicious'), [KF(0, YUDA3, faceTo(YUDA3, MBAH3))],
    [TR(0, 'idle', 'suspicious'), TR(11.94, 'idle', 'scared')]),
], [
  shot('ep02v1-s03-hero', 0, 5.4, 'push_in', [-5.6, 1.7, 12.2], [-5.2, 1.6, 11.4], [0.38, 1.7, 4.0], { fov: 50 }),
  shot('ep02v1-s03-mbah', 5.4, 11.94, 'push_in', [2.8, 2.4, 11.6], [2.7, 2.35, 11.1], [0.0, 1.7, 4.5]),
  shot('ep02v1-s03-bayu', 11.94, D3, 'push_in', [-1.7, 2.15, 10.6], [-1.8, 2.1, 10.1], [0.0, 1.7, 5.5]),
], { duration: D3 });

// ---------- staging interior (S04–S08) ----------
// Meja kerja di dinding kiri; Mbah & Bayu berdiri di sisi terbuka menghadap
// meja/saling berhadapan, jarak 2,15 m. Yuda masuk dari sisi terbuka (sudut).
const MBAH_I = [-1.0, 0, -0.5], BAYU_I = [-0.35, 0, 1.55], YUDA_I = [1.25, 0, 1.5];
// Di scene memori (S04–S05) Yuda sudah berada di sisi ruangan terbuka itu;
// jarak Mbah–Yuda 3,12 m tetap masuk zona dialog validator (<3,4 m).
const YUDA_MEMORI = [1.05, 0, 1.85];

// ---------- S04 memori interior: pertanyaan + jawaban, 41.04–53.84 s ----------
const D4 = dur(3);
const s04 = scene(MEMORI_DALAM, [
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy'), TR(3.65, 'idle', 'suspicious'), TR(4.0, 'talk', 'creepy'), TR(12.14, 'idle', 'creepy')]),
  ch(BAYU('suspicious'), [KF(0, BAYU_I, faceTo(BAYU_I, MBAH_I))],
    [TR(0, 'talk', 'suspicious'), TR(3.12, 'idle', 'suspicious'), TR(4.0, 'idle', 'scared')]),
  ch(YUDA('suspicious'), [KF(0, YUDA_MEMORI, faceTo(YUDA_MEMORI, MBAH_I))],
    [TR(0, 'idle', 'suspicious'), TR(4.0, 'idle', 'scared')]),
], [
  shot('ep02v1-s04-wide', 0, 4.0, 'push_in', [5.4, 4.2, 6.8], [5.05, 4.0, 6.35], [-0.4, 1.45, 0.8], { fov: 48 }),
  shot('ep02v1-s04-mbah', 4.0, D4, 'push_in', [3.2, 2.9, 8.0], [3.1, 2.85, 7.7], [-0.15, 1.72, 0.95]),
], { duration: D4, objects: [BUKU([{ time: 0, action: 'close' }])] });

// ---------- S05 memori interior: buku dibuka, 53.84–64.08 s ----------
// Buku dibuka lokal 0,3 s; insert meja saat kalimat menekan (lokal 1,8–5,18),
// lalu medium Mbah menegaskan "tidak bisa ditarik kembali" sambil talk (lokal 5,18–9,58).
const D5 = dur(4);
const s05 = scene(MEMORI_DALAM, [
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy'), TR(4.83, 'idle', 'suspicious'), TR(5.18, 'talk', 'suspicious'), TR(9.58, 'idle', 'suspicious')]),
  ch(BAYU('scared'), [KF(0, BAYU_I, faceTo(BAYU_I, MBAH_I))],
    [TR(0, 'idle', 'scared')]),
  ch(YUDA('suspicious'), [KF(0, YUDA_MEMORI, faceTo(YUDA_MEMORI, MBAH_I))],
    [TR(0, 'idle', 'suspicious'), TR(5.18, 'idle', 'scared')]),
], [
  shot('ep02v1-s05-wide', 0, 1.8, 'push_in', [5.25, 4.15, 6.65], [4.95, 4.0, 6.2], [-0.55, 1.45, 0.7], { fov: 48 }),
  shot('ep02v1-s05-book', 1.8, 5.18, 'push_in', [0.1, 2.65, 3.3], [-0.25, 2.55, 2.9], [-1.55, 1.42, 0.4], { fov: 40 }),
  shot('ep02v1-s05-mbah', 5.18, D5, 'push_in', [3.0, 2.85, 7.9], [2.9, 2.8, 7.6], [-0.15, 1.72, 0.95]),
], { duration: D5, objects: [BUKU([{ time: 0.3, action: 'open' }])] });

// ---------- S06 masa kini: Yuda masuk bertanya, 64.08–73.98 s ----------
// Yuda jalan 1,48 m dalam 0,62 s = 2,39 m/s (rasio 1,07 terhadap langkah dewasa),
// berhenti menghadap Mbah. Mbah menjawab "bukan uang" di medium Mbah.
const D6 = dur(5);
const YUDA6A = [2.05, 0, 2.75], YUDA6B = [1.25, 0, 1.5];
const FACE_WALK6 = faceFull(YUDA6A, YUDA6B);
const s06 = scene('gubuk-dalam', [
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy'), TR(4.55, 'idle', 'suspicious'), TR(4.9, 'talk', 'creepy'), TR(9.5, 'idle', 'creepy')]),
  ch(BAYU('scared'), [KF(0, BAYU_I, faceTo(BAYU_I, MBAH_I))],
    [TR(0, 'idle', 'scared')]),
  ch(YUDA('suspicious'), [
    KF(0, YUDA6A, FACE_WALK6), KF(0.62, YUDA6B, faceTo(YUDA6B, MBAH_I)), KF(D6, YUDA6B, faceTo(YUDA6B, MBAH_I)),
  ], [TR(0, 'walk', 'suspicious'), TR(0.62, 'talk', 'suspicious'), TR(3.6, 'idle', 'suspicious')]),
], [
  shot('ep02v1-s06-wide', 0, 4.9, 'push_in', [5.6, 4.3, 7.2], [5.25, 4.1, 6.75], [0.2, 1.45, 0.9], { fov: 48 }),
  shot('ep02v1-s06-mbah', 4.9, D6, 'push_in', [2.8, 2.75, 7.2], [2.7, 2.7, 6.9], [-0.68, 1.72, 0.52]),
], { duration: D6, objects: [BUKU([{ time: 0, action: 'open' }])] });

// ---------- S07 Bayu berharap, Yuda memotong, 73.98–85.26 s ----------
const D7 = dur(6);
const s07 = scene('gubuk-dalam', [
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy')]),
  ch(BAYU('scared'), [KF(0, BAYU_I, faceTo(BAYU_I, MBAH_I))],
    [TR(0, 'idle', 'scared'), TR(2.59, 'idle', 'happy'), TR(2.94, 'talk', 'happy'), TR(6.08, 'idle', 'happy'), TR(7.0, 'idle', 'scared')]),
  ch(YUDA('suspicious'), [KF(0, YUDA_I, faceTo(YUDA_I, MBAH_I))],
    [TR(0, 'idle', 'suspicious'), TR(6.65, 'idle', 'angry'), TR(7.0, 'talk', 'angry'), TR(9.8, 'talk', 'suspicious'), TR(11.08, 'idle', 'suspicious')]),
], [
  shot('ep02v1-s07-bayu', 0, 7.0, 'push_in', [-2.4, 2.4, 6.4], [-2.5, 2.35, 6.0], [-0.35, 1.78, 1.55]),
  shot('ep02v1-s07-yuda', 7.0, D7, 'handheld', [0.9, 2.3, 7.7], [0.85, 2.25, 7.4], [0.45, 1.75, 1.5], { shake: 0.01 }),
], { duration: D7, objects: [BUKU([{ time: 0, action: 'open' }])] });

// ---------- S08 lembar dibalik: nama-nama + "tumbal", 85.26–101.59 s ----------
// Flip lokal 0,6 s (selesai 1,29 s) → spread 1 halaman kanan = daftar nama.
// Insert buku menahan nama-nama (lokal 2,92–10,9); saat kata "tumbal" diucapkan
// (lokal 11,28) CUT ke sorotan halaman kanan (push-in + tele fov 30) yang DITAHAN
// SAMPAI DETIK TERAKHIR (lokal 10,9–17,5 — permintaan user): kata "tumbal", sunyi
// sesudahnya, dan kalimat penutup semuanya bermain di atas close-up nama-nama itu.
const D8 = dur(7);
const s08 = scene('gubuk-dalam', [
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy')]),
  ch(BAYU('scared'), [KF(0, BAYU_I, faceTo(BAYU_I, MBAH_I))],
    [TR(0, 'idle', 'scared')]),
  ch(YUDA('suspicious'), [KF(0, YUDA_I, faceTo(YUDA_I, MBAH_I))],
    [TR(0, 'idle', 'suspicious'), TR(11.28, 'idle', 'scared')]),
], [
  shot('ep02v1-s08-wide', 0, 2.92, 'push_in', [5.25, 4.15, 6.65], [4.95, 4.0, 6.2], [-0.55, 1.45, 0.7], { fov: 48 }),
  shot('ep02v1-s08-book', 2.92, 10.9, 'push_in', [0.15, 2.7, 3.4], [-0.2, 2.6, 3.0], [-1.55, 1.42, 0.4], { fov: 40 }),
  shot('ep02v1-s08-tumbal', 10.9, D8, 'push_in', [-0.75, 2.52, 2.15], [-1.22, 2.3, 1.45], [-1.9, 1.45, -0.25], { fov: 30 }),
], { duration: D8, objects: [BUKU([{ time: 0, action: 'open' }, { time: 0.6, action: 'flip' }])] });

// ---------- tulis scene + kamera ----------
const scenes = [s01, s02, s03, s04, s05, s06, s07, s08];
const names = ['s01-rumah-kisah', 's02-gubuk-ditemukan', 's03-tawaran-mbah', 's04-pengorbanan-kecil',
  's05-buku-dibuka', 's06-yuda-masuk', 's07-bayu-berharap', 's08-lembar-tumbal'];
scenes.forEach((s, i) => {
  writeFileSync(join(outDir, names[i] + '.json'), JSON.stringify(s, null, 2) + '\n');
  console.log(names[i] + '.json  dur=' + s.duration + 's  shots=' + s.shots.length);
});

for (const { name, shot: s } of CAMERA_FILES) {
  writeFileSync(join(camerasDir, name + '.js'),
    `// Sudut kamera "${name}" — EP02 narasi final (satu sudut = satu file).\nexport const shot = ${JSON.stringify(s, null, 2)};\nexport default shot;\n`);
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
