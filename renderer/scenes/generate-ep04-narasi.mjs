// EP04 ""Tumbal"" versi narasi final — scene dipetakan ke TIMESTAMP audio asli
// (75,30 dtk, "Generated Audio December 07, 2026 - 11_05AM.wav" terlampir user;
// disalin ke remotion/public/ep04-narasi-final.wav). Transkripsi word timestamps:
// ep04-voice/transcribe.py -> ep04-voice/transcripts.json.
// Mengikuti aturan skill yang sama seperti EP01–EP03 (sinematografi §9–§15) +
// 12 prinsip animasi: ANTISIPASI 0,3–0,4 dtk sebelum aksi utama, slow-in/out
// pada putaran hadap, kecepatan walk 2,23 m/s (dewasa), aksi sekunder bawaan rig.
// 'talk' hanya untuk tuturan yang dilaporkan saat pembicaranya on-camera.
// Anti-reveal §13 di S08: kamera tidak pernah dekat/tinggi menatap mulut sumur.
// Beat absolut (detik): P1 0–13,06 · P2 13,06–22,18 · P3a 22,18–26,68 ·
// P3b 26,68–34,18 · P4 34,18–44,78 · P5 44,78–52,10 · P6 52,10–59,28 ·
// P7 59,28–75,30. Kata kunci: mengintip 8,92 · berbisik 27,00 · menjawab 29,40 ·
// lalu mendorong 31,72 · berpesan 39,56 · pasrah 47,28 · tumbalnya 53,68 ·
// sisanya 57,26 · tambang 62,38 · memanggil 66,52 · balasan 70,60..71,04.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'scenes', 'ep04-narasi');
const camerasDir = join(root, 'src', 'cameras');
mkdirSync(outDir, { recursive: true });

const W = 1080, H = 1920, FPS = 30;
const BEATS = [0, 13.06, 22.18, 26.68, 34.18, 44.78, 52.1, 59.28, 75.3];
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
// Arah hadap ke pasangan, cheat maks ~35% ke kamera (§4) — sama seperti EP01–EP03.
const faceTo = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 0.65 * 1000) / 1000;
const faceFull = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 1000) / 1000;

// Config karakter dipertahankan persis dari EP01/EP02 (konsistensi antar episode).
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
const MBAH = (expression = 'creepy') => ({
  gender: 'laki', age: 'tua', bodyType: 'kurus',
  skinColor: '#e0ac69', hairColor: '#e2e8f0', hairStyle: 'bald',
  expression, shirtStyle: 'jacket', shirtColor: '#14532d',
  pantsColor: '#1c1917', shoeColor: '#111827',
  hasGlasses: false, hasMustache: false, hasCane: false, customHairOverride: false,
});
// Mbok Rondo (fiksi, EP04): penjaga pintu berbaju gelap. Rambut ponytail dipilih
// agar unik di ensemble (Yuda neat / Bayu messy / Mbah bald / Mbok ponytail).
const MBOK = (expression = 'suspicious') => ({
  gender: 'perempuan', age: 'dewasa', bodyType: 'normal',
  skinColor: '#f1c27d', hairColor: '#1e1b18', hairStyle: 'ponytail',
  expression, shirtStyle: 'jacket', shirtColor: '#292524',
  pantsColor: '#1c1917', shoeColor: '#111827',
  hasEyelashes: true, hasGlasses: false, hasCane: false, customHairOverride: true,
});

const scene = (location, characters, shots, extra = {}) => ({
  version: '1.0-ext', width: W, height: H, fps: FPS,
  duration: extra.duration, location,
  renderer: { toneMapping: 'aces', exposure: 0.95, outlineThickness: 0.032 },
  objects: extra.objects || [], characters, shots,
});

// Grading EP04: flicker horor diturunkan (0,15 bawaan rig -> 0,08) supaya
// perubahan cahaya di interior tidak mendadak; exposure & rim lokasi dipertahankan.
const GUBUK_LUAR_EP04 = {
  ref: 'gubuk-pemujaan',
  lighting: { preset: 'horror', rim: { color: '#2fbf71', intensity: 1.05, pos: [-8, 5, -10] }, exposure: 1.0, flicker: 0.08 },
};
const GUBUK_DALAM_EP04 = {
  ref: 'gubuk-dalam',
  lighting: { preset: 'horror', exposure: 1.05, flicker: 0.08 },
};

// ---------- staging interior (S02–S07, sama seperti EP02) ----------
// Mbah & Bayu di sisi terbuka menghadap meja/saling berhadapan, jarak 2,15 m.
// Bayu DUDUK di kursi kayu (permintaan naskah) — kursi disamakan rotY hadapnya.
const MBAH_I = [-1.0, 0, -0.5], BAYU_I = [-0.35, 0, 1.55], YUDA_I = [1.25, 0, 1.5];
const MBOK_DOOR = [1.85, 0, 1.4], MBOK_IN = [1.95, 0, 0.95];
const CHAIR_ROT = faceFull(BAYU_I, MBAH_I);
const KURSI = () => ({
  assetId: 'kursi_kayu',
  keyframes: [{ time: 0, pos: [BAYU_I[0], 0, BAYU_I[2]], rot: [0, CHAIR_ROT, 0], scale: [1, 1, 1] }],
});

// ---------- S01 eksterior: membuntuti Bayu + mengintip, 0–13,06 s ----------
// Antisipasi: keduanya berhenti menatap gubuk (lokal 4,83) sebelum walk mulai
// ("Malam itu saya membuntuti…" 5,18); ekspresi scared 8,6 ±0,3 dtk sebelum
// kata "mengintip" (8,92).
// Jalan 2,97 m dalam 1,31 s = 2,27 m/s (langkah dewasa 2,23, rasio 1,02).
// Karakter hanya di tanah di depan tangga set diorama (§ lokasi gubuk-pemujaan).
const D1 = dur(0);
const BAYU1A = [0.95, 0.16, 7.3], BAYU1B = [0.6, 0.16, 4.35];
const YUDA1A = [-0.55, 0.16, 7.7], YUDA1B = [-0.3, 0.16, 4.8];
const HUT = [0.38, 0.16, 0.4];
const FACE_WALK_B1 = faceFull(BAYU1A, BAYU1B), FACE_WALK_Y1 = faceFull(YUDA1A, YUDA1B);
const s01 = scene(GUBUK_LUAR_EP04, [
  ch(BAYU('suspicious'), [
    KF(0, BAYU1A, faceFull(BAYU1A, HUT)), KF(4.83, BAYU1A, faceFull(BAYU1A, HUT)),
    KF(6.14, BAYU1B, faceFull(BAYU1B, HUT)), KF(D1, BAYU1B, faceFull(BAYU1B, HUT)),
  ], [TR(0, 'idle', 'suspicious'), TR(4.83, 'walk', 'suspicious'), TR(6.14, 'idle', 'suspicious'), TR(8.6, 'idle', 'scared')]),
  ch(YUDA('suspicious'), [
    KF(0, YUDA1A, faceFull(YUDA1A, HUT)), KF(4.83, YUDA1A, faceFull(YUDA1A, HUT)),
    KF(6.14, YUDA1B, faceFull(YUDA1B, HUT)), KF(D1, YUDA1B, faceFull(YUDA1B, HUT)),
  ], [TR(0, 'idle', 'suspicious'), TR(4.83, 'walk', 'suspicious'), TR(6.14, 'idle', 'suspicious'), TR(8.6, 'idle', 'scared')]),
], [
  shot('ep04v1-s01-wide', 0, 5.18, 'push_in', [1.9, 2.7, 14.6], [1.8, 2.6, 14.2], [-0.5, 1.55, 4.3], { fov: 48 }),
  shot('ep04v1-s01-jalan', 5.18, 8.67, 'push_in', [3.4, 3.0, 10.5], [3.2, 2.9, 10.0], [0.2, 1.7, 4.8]),
  shot('ep04v1-s01-intip', 8.67, D1, 'push_in', [4.9, 2.65, 7.6], [4.7, 2.6, 7.3], [0.0, 1.9, 3.8], { fov: 42 }),
], { duration: D1, objects: [] });

// ---------- S02 interior: Mbok menutup pintu, Bayu duduk, 13,06–22,18 s ----------
// Mbok melangkah menutup (lokal 0,35–1,9, geser kecil pengecualian validator).
// Bayu duduk di kursi kayu sepanjang episode interior; reaksi scared lokal 6,4
// mendahului penegasan akhir "…jelas tidak aman" (21,06). Yuda di luar (celah
// pintu ditutup) — sengaja tidak ada di scene ini.
const D2 = dur(1);
const s02 = scene(GUBUK_DALAM_EP04, [
  ch(MBOK('suspicious'), [
    KF(0, MBOK_DOOR, faceTo(MBOK_DOOR, BAYU_I)), KF(1.9, MBOK_IN, faceTo(MBOK_IN, BAYU_I)),
    KF(D2, MBOK_IN, faceTo(MBOK_IN, BAYU_I)),
  ], [TR(0, 'idle', 'suspicious'), TR(0.35, 'walk', 'suspicious'), TR(1.9, 'idle', 'suspicious')]),
  ch(BAYU('suspicious'), [KF(0, BAYU_I, CHAIR_ROT)],
    [TR(0, 'sit', 'suspicious'), TR(6.4, 'sit', 'scared')]),
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy'), TR(7.8, 'idle', 'suspicious')]),
], [
  shot('ep04v1-s02-wide', 0, 1.9, 'push_in', [5.2, 3.4, 7.4], [5.0, 3.3, 7.1], [0.3, 1.4, 0.8], { fov: 48 }),
  shot('ep04v1-s02-bayu', 1.9, D2, 'push_in', [-3.15, 2.25, -1.55], [-3.05, 2.2, -1.4], [-0.25, 1.72, 1.55]),
], { duration: D2, objects: [KURSI()] });

// ---------- S03: "pilihan sudah diambil dan tinggal dijalani", 22,18–26,68 s ----------
// Mbah talk lokal 0,35–4,05 (antisipasi ekspresi di 0; kalimat selesai ±4,0).
// Kamera tetap memuat Mbah saat ia talk; reaksi Bayu/Yuda hanya di akhir shot kedua.
const D3 = dur(2);
const s03 = scene(GUBUK_DALAM_EP04, [
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy'), TR(0.35, 'talk', 'creepy'), TR(3.55, 'idle', 'creepy')]),
  ch(BAYU('scared'), [KF(0, BAYU_I, CHAIR_ROT)],
    [TR(0, 'sit', 'scared'), TR(3.4, 'sit', 'sad')]),
  ch(YUDA('suspicious'), [KF(0, YUDA_I, faceTo(YUDA_I, MBAH_I))],
    [TR(0, 'idle', 'suspicious'), TR(3.6, 'idle', 'scared')]),
  ch(MBOK('suspicious'), [KF(0, MBOK_IN, faceTo(MBOK_IN, BAYU_I))],
    [TR(0, 'idle', 'suspicious')]),
], [
  shot('ep04v1-s03-mbah', 0, 3.2, 'push_in', [-3.4, 3.5, 5.2], [-3.25, 3.45, 5.0], [-0.95, 2.05, -0.45]),
  shot('ep04v1-s03-berdua', 3.2, D3, 'push_in', [-3.0, 2.35, 2.2], [-2.9, 2.3, 2.05], [-0.8, 1.88, 0.35], { fov: 52 }),
], { duration: D3, objects: [KURSI()] });

// ---------- S04: Bayu berbisik takut; Yuda menjawab & mendorong pintu, 26,68–34,18 s ----------
// Bisikan Bayu dilaporkan ("berbisik" 27,00; lokal 0–2,4): ia tetap sit,
// ekspresi scared→sad. Jawaban Yuda ("Saya menjawab…" 29,12; lokal 2,44):
// talk on-camera mulai 2,6. "Lalu mendorong pintu" (31,72; lokal 5,04):
// Yuda melangkah maju lokal 4,9–5,28 lalu berhenti menahan pintu.
const D4 = dur(3);
const YUDA4 = [0.95, 0, 1.15];
const s04 = scene(GUBUK_DALAM_EP04, [
  ch(BAYU('scared'), [KF(0, BAYU_I, CHAIR_ROT)],
    [TR(0, 'sit', 'scared'), TR(1.7, 'sit', 'sad')]),
  ch(YUDA('suspicious'), [
    KF(0, YUDA_I, faceTo(YUDA_I, MBAH_I)), KF(4.9, YUDA_I, faceTo(YUDA_I, MBAH_I)),
    KF(5.28, YUDA4, faceTo(YUDA4, MBAH_I)), KF(D4, YUDA4, faceTo(YUDA4, MBAH_I)),
  ], [TR(0, 'idle', 'suspicious'), TR(2.2, 'idle', 'scared'), TR(2.6, 'talk', 'scared'),
      TR(4.9, 'walk', 'scared'), TR(5.28, 'idle', 'scared')]),
  ch(MBOK('suspicious'), [
    KF(0, MBOK_IN, faceTo(MBOK_IN, BAYU_I)), KF(2.4, MBOK_IN, faceTo(MBOK_IN, YUDA_I)),
    KF(D4, MBOK_IN, faceTo(MBOK_IN, YUDA_I)),
  ], [TR(0, 'idle', 'suspicious'), TR(5.0, 'idle', 'scared')]),
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy'), TR(5.4, 'idle', 'suspicious')]),
], [
  shot('ep04v1-s04-bayu', 0, 2.6, 'push_in', [-3.2, 2.1, -1.5], [-3.1, 2.05, -1.35], [-0.25, 1.7, 1.55]),
  shot('ep04v1-s04-yuda', 2.6, 4.9, 'push_in', [-1.8, 2.3, 4.6], [-1.7, 2.25, 4.4], [1.1, 1.95, 1.35]),
  shot('ep04v1-s04-dorong', 4.9, D4, 'handheld', [3.1, 2.5, 7.4], [3.0, 2.45, 7.1], [0.8, 1.7, 1.1], { shake: 0.012 }),
], { duration: D4, objects: [KURSI()] });

// ---------- S05: Terlambat — Mbok menghalangi, Mbah berpesan sopan, 34,18–44,78 s ----------
// "Terlambat" (34,18–34,88): Yuda membeku menahan pintu. Mbok melangkah ke
// sisi pintu lokal 0,85–1,35 (antisipasi setelah kata itu selesai). Pesan sopan
// Mbah mulai "berpesan" 39,56 (lokal 5,38): talk lokal 5,2–9,7.
const D5 = dur(4);
const MBOK_BLOCK = [1.55, 0, 1.35], YUDA5 = [0.95, 0, 1.15];
const s05 = scene(GUBUK_DALAM_EP04, [
  ch(MBOK('suspicious'), [
    KF(0, MBOK_IN, faceTo(MBOK_IN, YUDA4)), KF(1.35, MBOK_BLOCK, faceTo(MBOK_BLOCK, YUDA5)),
    KF(D5, MBOK_BLOCK, faceTo(MBOK_BLOCK, YUDA5)),
  ], [TR(0, 'idle', 'suspicious'), TR(0.85, 'walk', 'suspicious'), TR(1.35, 'idle', 'suspicious')]),
  ch(YUDA('scared'), [
    KF(0, YUDA4, faceTo(YUDA4, MBAH_I)), KF(D5, YUDA4, faceTo(YUDA4, MBAH_I)),
  ], [TR(0, 'idle', 'scared'), TR(8.6, 'idle', 'suspicious')]),
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy'), TR(4.9, 'idle', 'suspicious'), TR(5.2, 'talk', 'creepy'), TR(9.7, 'idle', 'creepy')]),
  ch(BAYU('sad'), [KF(0, BAYU_I, CHAIR_ROT)],
    [TR(0, 'sit', 'sad'), TR(6.8, 'sit', 'scared')]),
], [
  shot('ep04v1-s05-wide', 0, 5.2, 'push_in', [5.3, 3.6, 7.6], [5.05, 3.5, 7.3], [0.1, 1.45, 0.8], { fov: 48 }),
  shot('ep04v1-s05-mbah', 5.2, D5, 'push_in', [-3.4, 3.5, 5.2], [-3.25, 3.45, 5.0], [-0.95, 2.05, -0.45]),
], { duration: D5, objects: [KURSI()] });

// ---------- S06: Bayu pasrah, 44,78–52,10 s ----------
// Close Bayu duduk: ekspresi sad berubah 2,2 ±0,3 dtk sebelum kata "pasrah"
// (47,28). Kamera setinggi mata duduk (±1,9 m) agar tatapan turunnya terbaca.
const D6 = dur(5);
const s06 = scene(GUBUK_DALAM_EP04, [
  ch(BAYU('scared'), [KF(0, BAYU_I, CHAIR_ROT)],
    [TR(0, 'sit', 'scared'), TR(2.2, 'sit', 'sad')]),
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy')]),
  ch(YUDA('suspicious'), [KF(0, YUDA5, faceTo(YUDA5, MBAH_I))],
    [TR(0, 'idle', 'suspicious'), TR(6.0, 'idle', 'scared')]),
  ch(MBOK('suspicious'), [KF(0, MBOK_BLOCK, faceTo(MBOK_BLOCK, YUDA5))],
    [TR(0, 'idle', 'suspicious')]),
], [
  shot('ep04v1-s06-bayu', 0, 3.4, 'push_in', [-3.25, 2.1, -1.5], [-3.15, 2.05, -1.35], [-0.25, 1.7, 1.55]),
  shot('ep04v1-s06-tableau', 3.4, D6, 'push_in', [4.6, 3.2, 7.8], [4.35, 3.05, 7.45], [-0.1, 1.5, 0.8], { fov: 48 }),
], { duration: D6, objects: [KURSI()] });

// ---------- S07: "tumbalnya bukan babi, melainkan yang terpilih", 52,10–59,28 s ----------
// Frasa kunci "tumbalnya bukan babi" mulai 53,68 (lokal 1,58): kamera dolly_zoom
// masuk pada tinggi mata Mbah berdiri (y≈2,45) selama frasa itu. Reaksi scared
// Yuda/Bayu diantisipasi sebelum "sisanya menuai hasil" (57,26; lokal 5,16).
const D7 = dur(6);
const s07 = scene(GUBUK_DALAM_EP04, [
  ch(MBAH('creepy'), [KF(0, MBAH_I, faceTo(MBAH_I, BAYU_I))],
    [TR(0, 'idle', 'creepy'), TR(0.35, 'talk', 'creepy'), TR(1.58, 'talk', 'suspicious'), TR(3.9, 'idle', 'suspicious')]),
  ch(BAYU('sad'), [KF(0, BAYU_I, CHAIR_ROT)],
    [TR(0, 'sit', 'sad'), TR(4.85, 'sit', 'scared')]),
  ch(YUDA('suspicious'), [KF(0, YUDA5, faceTo(YUDA5, MBAH_I))],
    [TR(0, 'idle', 'suspicious'), TR(4.9, 'idle', 'scared')]),
  ch(MBOK('suspicious'), [KF(0, MBOK_BLOCK, faceTo(MBOK_BLOCK, YUDA5))],
    [TR(0, 'idle', 'suspicious')]),
], [
  shot('ep04v1-s07-mbah', 0, 1.58, 'push_in', [-3.4, 3.5, 5.2], [-3.3, 3.47, 5.05], [-0.95, 2.05, -0.45]),
  shot('ep04v1-s07-zoom', 1.58, 3.9, 'dolly_zoom', [-3.3, 3.47, 5.05], [-2.85, 3.35, 4.55], [-0.95, 2.05, -0.45], { params: { fovStart: 45, fovEnd: 33 }, targetEnd: [-1.0, 2.15, -0.5] }),
  shot('ep04v1-s07-yuda', 3.9, D7, 'handheld', [-3.2, 2.4, 4.4], [-3.1, 2.35, 4.25], [1.1, 2.0, 1.2], { shake: 0.01 }),
], { duration: D7, objects: [KURSI()] });

// ---------- S08: mengikuti ke Sumur Jago; tambang; panggilan tanpa jawaban, 59,28–75,30 s ----------
// §13 anti-reveal: semua kamera ≥3 m horizontal dari pusat sumur dan ≤2,45 m
// tinggi — mulut sumur tidak pernah ditatap dari atas. Bayu kneel terikat
// tambang_batu di tepi sumur, membelakangi kamera (pasrah, tanpa kekerasan
// visual). Yuda jalan 3,76 m dalam 1,69 s = 2,22 m/s lalu memanggil ("memanggil"
// 66,52; talk lokal 7,55–11,9, berakhir di kata "balasan" 71,04); Bayu tidak
// menjawab — diam sad sampai hard cut.
const D8 = dur(7);
const SUMUR = [0, 0, -3.4];
const BAYU8 = [0.95, 0, -2.35], MBAH8 = [-0.55, 0, -2.3], MBOK8 = [1.95, 0, -2.75];
const YUDA8A = [2.6, 0, 2.2], YUDA8B = [1.35, 0, -1.35];
const FACE_BAYU8 = faceFull(BAYU8, SUMUR);
const FACE_WALK8 = faceFull(YUDA8A, YUDA8B);
const s08 = scene('ladang-sumur', [
  ch(YUDA('suspicious'), [
    KF(0, YUDA8A, FACE_WALK8), KF(0.4, YUDA8A, FACE_WALK8),
    KF(2.09, YUDA8B, faceTo(YUDA8B, BAYU8)), KF(D8, YUDA8B, faceTo(YUDA8B, BAYU8)),
  ], [TR(0, 'idle', 'suspicious'), TR(0.4, 'walk', 'suspicious'), TR(2.09, 'idle', 'suspicious'),
      TR(7.24, 'idle', 'surprised'), TR(7.55, 'talk', 'scared'), TR(11.9, 'idle', 'scared')]),
  ch(BAYU('sad'), [KF(0, BAYU8, FACE_BAYU8)],
    [TR(0, 'kneel', 'sad')]),
  ch(MBAH('creepy'), [KF(0, MBAH8, faceTo(MBAH8, YUDA8B))],
    [TR(0, 'idle', 'creepy'), TR(11.0, 'idle', 'suspicious')]),
  ch(MBOK('suspicious'), [KF(0, MBOK8, faceTo(MBOK8, BAYU8))],
    [TR(0, 'idle', 'suspicious')]),
], [
  shot('ep04v1-s08-wide', 0, 3.1, 'push_in', [7.4, 3.6, 2.2], [7.1, 3.5, 1.9], [-1.2, 1.4, -3.0], { fov: 46 }),
  shot('ep04v1-s08-tambang', 3.1, 7.24, 'push_in', [5.4, 2.6, -0.2], [5.15, 2.55, -0.45], [0.6, 1.45, -2.5]),
  shot('ep04v1-s08-panggil', 7.24, 11.9, 'push_in', [5.6, 3.0, 4.2], [5.4, 2.95, 3.9], [0.5, 1.55, -2.4]),
  shot('ep04v1-s08-hold', 11.9, D8, 'push_in', [7.4, 3.1, 3.4], [7.1, 3.0, 3.1], [-0.6, 1.5, -2.7]),
], { duration: D8, objects: [
  { assetId: 'tambang_batu', keyframes: [{ time: 0, pos: [BAYU8[0], 0, BAYU8[2]], rot: [0, FACE_BAYU8, 0], scale: [1, 1, 1] }] },
] });

// ---------- tulis scene + kamera ----------
const scenes = [s01, s02, s03, s04, s05, s06, s07, s08];
const names = ['s01-mengintip', 's02-pintu-ditutup', 's03-pilihan-sudah-diambil', 's04-bayu-takut',
  's05-terlambat', 's06-bayu-pasrah', 's07-tumbal-bukan-babi', 's08-sumur-jago'];
scenes.forEach((s, i) => {
  writeFileSync(join(outDir, names[i] + '.json'), JSON.stringify(s, null, 2) + '\n');
  console.log(names[i] + '.json  dur=' + s.duration + 's  shots=' + s.shots.length);
});

for (const { name, shot: s } of CAMERA_FILES) {
  writeFileSync(join(camerasDir, name + '.js'),
    `// Sudut kamera "${name}" — EP04 narasi final (satu sudut = satu file).\nexport const shot = ${JSON.stringify(s, null, 2)};\nexport default shot;\n`);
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
