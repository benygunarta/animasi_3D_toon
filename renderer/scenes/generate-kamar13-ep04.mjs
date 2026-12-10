// Kamar 13 EP04 "Poster yang Miring" — scene per sequence mengikuti
// storyboard di cerita/kamar-kos-13/storyboard-10-episode.md (S01-S08).
// Durasi scene mengikuti storyboard: total 108 dtk. Master VO final
// kamar13-ep04-v2.wav (108 dtk) dirakit mengisi jendela storyboard —
// S01/S07/S08 senyap (keputusan user 10 Des 2026, kamar13-ep04-voice/assemble.py).
// Pola mengikuti generate-kamar13-ep03.mjs (EP01/EP02/EP03).
// BELUM di-render penuh: file ini menyusun project JSON + file kamera.
// Karakter terkunci panduan-produksi-ai.md + EP01-EP03: Dika masih kaus
// motor 2019 (tshirt gelap, hanya EP03-EP05); Bu Lastri bun + dress.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'scenes', 'kamar13-ep04');
const camerasDir = join(root, 'src', 'cameras');
mkdirSync(outDir, { recursive: true });

const W = 1080, H = 1920, FPS = 30;
const FLOOR = 0.41;
const EYE = FLOOR + 2.67;
const LEMARI = [1.9, FLOOR, -0.54];
const DESK_LAMP = [0.29, 2.11, -2.24];
const BG_NIGHT_IN = { preset: '#0b1020', fogDensity: 0.002 };
const BG_DAY = { preset: 'day', fogDensity: 0.004 };
const ATMOS_IN = { sun: false, motes: 0, groundMist: false, seed: 13 };
const NIGHT_IN = (target) => ({
  preset: 'practical_night', exposure: 1.0,
  key: { intensity: 1.05, pos: [1.9, 3.8, 1.2], target },
  fill: { intensity: 0.4, pos: [6, 4, 9], target },
  rim: { intensity: 0.8, pos: [-7, 6, -9], target },
  practicals: [{ pos: DESK_LAMP, color: '#ffb45c', intensity: 1.2, distance: 5, decay: 2, flicker: 0.04, rate: 7, phase: 1.1 }],
});
const DAY_IN = (target) => ({
  preset: 'window_day', exposure: 1.03,
  key: { intensity: 1.5, pos: [7, 11, 11], target: [-0.4, 1.6, 0.6] },
  rim: { target },
});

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
const KFR = (time, pos, rotY, rotZ, scale = [1.7, 1.7, 1.7]) => ({ time, pos, rot: [0, rotY, rotZ], scale });
const TR = (time, animation, expression) => ({ time, animation, expression });
const ch = (config, keyframes, tracks, vibe = 'normal') => ({ config, vibe, keyframes, tracks });
const rawFace = (from, to) => Math.round(Math.atan2(to[0] - from[0], to[2] - from[2]) * 1000) / 1000;
const cheatFace = (from, to, cam, k = 0.35) => {
  const a = Math.atan2(to[0] - from[0], to[2] - from[2]);
  const b = Math.atan2(cam[0] - from[0], cam[2] - from[2]);
  const dx = Math.sin(a) * (1 - k) + Math.sin(b) * k;
  const dz = Math.cos(a) * (1 - k) + Math.cos(b) * k;
  return Math.round(Math.atan2(dx, dz) * 1000) / 1000;
};
const obj = (assetId, pos, rotY = 0, scale = [1.7, 1.7, 1.7], rotZ = 0) => ({
  assetId,
  keyframes: [{ time: 0, pos, rot: [0, rotY, rotZ], scale }],
});
const objKF = (assetId, keyframes) => ({ assetId, keyframes });
const cue = (t, character, onScreen, text) => ({ t, character, onScreen, text });

const DIKA = (expression = 'happy') => ({
  name: 'Dika',
  gender: 'laki', age: 'dewasa', bodyType: 'kurus',
  skinColor: '#e0ac69', hairColor: '#27272a', hairStyle: 'neat',
  expression, shirtStyle: 'tshirt', shirtColor: '#1c1f26',
  pantsColor: '#0f172a', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});
const LASTRI = (expression = 'suspicious') => ({
  name: 'Bu Lastri',
  gender: 'perempuan', age: 'dewasa', bodyType: 'gemuk',
  skinColor: '#f1c27d', hairColor: '#1e1b18', hairStyle: 'bun',
  expression, shirtStyle: 'dress', shirtColor: '#9d174d',
  pantsColor: '#500724', shoeColor: '#111827',
  hasEyelashes: true, hasGlasses: false, hasCane: false, customHairOverride: true,
});

const scene = (duration, characters, shots, extra = {}) => {
  const s = {
    version: '1.0-ext', width: W, height: H, fps: FPS,
    duration, location: 'kos-melati',
    renderer: { toneMapping: 'aces', exposure: 1.05, outlineThickness: 0.032 },
    lighting: extra.lighting || 'night_moody',
    narrationCues: extra.narrationCues || [],
    objects: extra.objects || [],
    characters, shots,
  };
  if (extra.grade !== undefined) s.grade = extra.grade;
  if (extra.background !== undefined) s.background = extra.background;
  if (extra.atmosphere !== undefined) s.atmosphere = extra.atmosphere;
  if (extra.wardrobeShake !== undefined) s.wardrobeShake = extra.wardrobeShake;
  if (extra.wardrobeDoor !== undefined) s.wardrobeDoor = extra.wardrobeDoor;
  if (extra.posterPanel !== undefined) s.posterPanel = extra.posterPanel;
  return s;
};

// ---------- konstanta staging bersama ----------
// Poster band di dinding selatan (x=1,35), panel rahasia di baliknya.
const POSTER = [0.35, 2.9, 2.9];
const POSTER_ROTY = Math.PI; // poster menghadap utara (-Z) ke dalam kamar
const D_POSTER = [-0.75, FLOOR, 2.15]; // Dika barat poster menghadap tenggara ke sudut poster
const MEJA_TOP = 1.72;
const FOTOKOPI = [0.0, MEJA_TOP + 0.01, -2.05];
const L_LASTRI = [-1.15, FLOOR, 2.5]; // Bu Lastri di dalam dekat pintu
const D_TAMU = [0.35, FLOOR, 1.15];     // Dika menerima tamu (jarak dialog 1,7 m dari Lastri)

// ---------- S01 hook: ECU poster, panel kecil terbuka, 3 s (sunyi) ----------
const s01 = scene(3, [
  ch(DIKA('surprised'), [
    KF(0, D_POSTER, rawFace(D_POSTER, POSTER)), KF(3, D_POSTER, rawFace(D_POSTER, POSTER)),
  ], [TR(0, 'idle', 'surprised')]),
], [
  shot('k13e4-s01-poster', 0, 3, 'push_in',
    [-1.9, 3.9, -1.2], [-1.75, 3.82, -1.05], [0.4, 2.75, 2.9], { fov: 52 }),
], {
  lighting: DAY_IN([0.5, 1.8, -0.5]),
  background: BG_DAY, atmosphere: ATMOS_IN,
  posterPanel: { t0: 1.2, dur: 0.9 },
  objects: [obj('poster_panel_rahasia', POSTER, POSTER_ROTY)],
});

// ---------- S02 montage: poster selalu miring tiap pagi, 19 s ----------
const s02 = scene(19, [
  ch(DIKA('suspicious'), [
    KF(0, [-0.9, FLOOR, 1.6], rawFace([-0.9, FLOOR, 1.6], POSTER)),
    KF(3.5, [-0.75, FLOOR, 2.15], rawFace([-0.75, FLOOR, 2.15], POSTER)),
    KF(7, [-0.75, FLOOR, 2.15], rawFace([-0.75, FLOOR, 2.15], POSTER)),
    KF(10, [-0.9, FLOOR, 1.6], rawFace([-0.9, FLOOR, 1.6], POSTER)),
    KF(14, [-0.75, FLOOR, 2.15], rawFace([-0.75, FLOOR, 2.15], POSTER)),
    // Jeda VO (habis ~7,7 dtk): menoleh ke kamera/penonton — ajak berpikir
    // soal misteri poster (sudut kamera S02 di barat laut).
    KF(15.2, [-0.75, FLOOR, 2.15], rawFace([-0.75, FLOOR, 2.15], [-1.9, FLOOR, -0.9]) + Math.PI * 2),
    KF(17.2, [-0.75, FLOOR, 2.15], rawFace([-0.75, FLOOR, 2.15], [-1.9, FLOOR, -0.9]) + Math.PI * 2),
    KF(18.4, [-0.75, FLOOR, 2.15], rawFace([-0.75, FLOOR, 2.15], POSTER)),
    KF(19, [-0.9, FLOOR, 1.6], rawFace([-0.9, FLOOR, 1.6], POSTER)),
  ], [
    TR(0, 'idle', 'suspicious'),
    TR(0.3, 'talk', 'suspicious'),              // P1 (lokal 0-6,1)
    TR(6.5, 'idle', 'suspicious'),
    TR(7.8, 'touch_board', 'suspicious'),       // jeda: memeriksa/meluruskan poster
    TR(10.2, 'scratch_head', 'confused'),       // jeda: mikir — kok miring terus?
    TR(13.8, 'idle', 'confused'),
    TR(15.2, 'hope_clasp', 'sad'),              // jeda: tatap penonton, ajak berpikir + sedih
    TR(17.2, 'idle', 'sad'),
  ]),
], [
  shot('k13e4-s02-wide', 0, 19, 'orbit_arc',
    [-1.9, 3.7, -0.9], [-1.75, 3.62, -0.75], [0.4, 2.3, 2.9], { fov: 58, params: { degrees: 6 } }),
], {
  lighting: DAY_IN([0.5, 1.8, 0.5]),
  background: BG_DAY, atmosphere: ATMOS_IN,
  narrationCues: [
    cue(0.3, 'Dika', true, 'Poster di kamar gue selalu miring tiap pagi. Pas iseng gue pencet... ternyata nyimpen rahasia lima ratus ribu.'),
  ],
  objects: [
    { assetId: 'poster_miring', keyframes: [
      KFR(0, POSTER, POSTER_ROTY, 0),
      KFR(4, POSTER, POSTER_ROTY, 0.314),   // diluruskan (total tegak)
      KFR(9, POSTER, POSTER_ROTY, 0),       // pagi: miring lagi
      KFR(14, POSTER, POSTER_ROTY, 0.314),
      KFR(19, POSTER, POSTER_ROTY, 0),
    ] },
  ],
});

// ---------- S03 panel terbuka: amplop di balik poster, 18 s ----------
const s03 = scene(18, [
  ch(DIKA('suspicious'), [
    KF(0, D_POSTER, rawFace(D_POSTER, POSTER)), KF(18, D_POSTER, rawFace(D_POSTER, POSTER)),
  ], [
    TR(0, 'idle', 'suspicious'),
    TR(0.3, 'talk', 'suspicious'),
    TR(11.7, 'idle', 'surprised'),              // panel kebuka
  ]),
], [
  shot('k13e4-s03-panel', 0, 18, 'push_in',
    [-1.7, 3.6, -0.7], [-1.55, 3.52, -0.55], [0.4, 2.8, 2.9], { fov: 50 }),
], {
  lighting: DAY_IN([0.8, 1.8, 0.5]),
  background: BG_DAY, atmosphere: ATMOS_IN,
  posterPanel: { t0: 11.5, dur: 1.2 },
  narrationCues: [
    cue(0.5, 'Dika', true, 'Sejak hari pertama masuk, ada poster band di dinding yang posisinya nanggung. Tiap kali gue lurusin sebelum tidur, besok paginya udah miring lagi. Awalnya gue kira temboknya geter kena kereta. Tapi malem itu, pas gue neken sudut posternya, panel kecil di baliknya malah kebuka.'),
  ],
  objects: [obj('poster_panel_rahasia', POSTER, POSTER_ROTY)],
});

// ---------- S04 ECU fotokopi kuitansi di meja, 16,7 s ----------
const s04 = scene(14, [
  // ECU insert kuitansi: Dika POV di belakang kamera (z=-0,10; kamera z=-0,75)
  // menghadap utara, pose show_paper menahan kertas; badan/kepala di luar
  // frustum sehingga frame tetap murni kuitansi di meja. Rig tetap dicatat
  // (checker CAST) dan cue onScreen:false memang disengaja.
  ch(DIKA('suspicious'), [
    KF(0, [0, FLOOR, -0.10], Math.PI), KF(14, [0, FLOOR, -0.10], Math.PI),
  ], [TR(0, 'show_paper', 'suspicious')]),
], [
  shot('k13e4-s04-fotokopi', 0, 14, 'push_in',
    [0.1, 3.0, -0.75], [0.16, 2.93, -0.88], [0.0, 1.8, -2.05], { fov: 46 }),
], {
  lighting: DAY_IN([0.5, 1.8, -2.0]),
  background: BG_DAY, atmosphere: ATMOS_IN,
  wardrobeDoor: { mode: 'closed' }, // daun lemari terbuka menutupi ECU meja
  narrationCues: [
    cue(0.34, 'Dika', false, 'Di dalemnya ada amplop cokelat. Gue tarik isinya: selembar fotokopi kuitansi Deposit Rp500.000 atas nama Raka. Fotokopi, bukan asli. Tanda tangan Ibu Kos di bawahnya sama. Ini bukti, tapi belum lengkap.'),
  ],
  objects: [
    obj('fotokopi_kuitansi_raka', FOTOKOPI, -0.25, [1.6, 1.6, 1.6]),
    obj('amplop_kuitansi', [-0.55, MEJA_TOP, -2.2], 0.2, [0.6, 0.6, 0.6]),
  ],
});

// ---------- S05 Ibu Kos mengetuk: kunci cadangan + senyum manis, 20,6 s ----------
const CAM5W = [-0.9, 3.3, -1.9];
const s05 = scene(16, [
  ch(DIKA('suspicious'), [
    KF(0, D_TAMU, cheatFace(D_TAMU, L_LASTRI, CAM5W)), KF(16, D_TAMU, cheatFace(D_TAMU, L_LASTRI, CAM5W)),
  ], [
    TR(0, 'idle', 'suspicious'),
    TR(0.62, 'idle', 'surprised'),               // ketukan pintu
    TR(4.66, 'idle', 'suspicious'),
    TR(14.91, 'idle', 'scared'),                 // "Dia melihatnya."
  ]),
  ch(LASTRI('happy'), [
    KF(0, L_LASTRI, rawFace(L_LASTRI, D_TAMU)), KF(16, L_LASTRI, rawFace(L_LASTRI, D_TAMU)),
  ], [
    TR(0, 'idle', 'happy'),                     // senyum terlalu manis
    TR(8.7, 'talk', 'happy'),                   // "Cocok ya kamarnya, Dik? ... gratis."
    TR(13.1, 'idle', 'suspicious'),             // kilat HP memantul di kunci — dia melihatnya
  ]),
], [
  shot('k13e4-s05-wide', 0, 8.54, 'push_in',
    CAM5W, [-0.82, 3.24, -1.78], [-0.35, 2.0, 1.95], { fov: 58 }),
  shot('k13e4-s05-lastri', 8.54, 16, 'push_in',
    [2.25, 3.25, 2.85], [2.15, 3.18, 2.75], [-1.15, 2.95, 2.5], { fov: 62 }),
], {
  lighting: DAY_IN([-0.5, 1.6, 1.5]),
  background: BG_DAY, atmosphere: ATMOS_IN,
  wardrobeDoor: { mode: 'closed' }, // daun lemari terbuka menutupi wide dari timur-laut
  narrationCues: [
    cue(0.31, 'Dika', true, 'Belum sempet gue dalami, pintu diketuk. Ibu Kos berdiri bawa kunci cadangan, senyumnya manis banget—terlalu manis buat ukuran Ibu Kos.'),
    cue(8.84, 'Bu Lastri', true, '"Cocok ya kamarnya, Dik? Kalau mau pindah minggu depan, bulan pertamamu gratis."'),
  ],
});

// ---------- S06 senyum tipis: fotokopi diselipkan, 6,8 s ----------
const s06 = scene(16, [
  ch(DIKA('suspicious'), [
    KF(0, [-0.1, FLOOR, 1.15], cheatFace([-0.1, FLOOR, 1.15], L_LASTRI, [1.35, 3.2, 2.85])),
    KF(10.5, [-0.1, FLOOR, 1.15], cheatFace([-0.1, FLOOR, 1.15], L_LASTRI, [1.35, 3.2, 2.85])),
    // Jeda VO (habis lokal ~10,5 dtk): menoleh ke kamera/penonton, mikir soal misteri.
    KF(11.5, [-0.1, FLOOR, 1.15], rawFace([-0.1, FLOOR, 1.15], [1.35, 3.2, 2.85])),
    KF(14.5, [-0.1, FLOOR, 1.15], rawFace([-0.1, FLOOR, 1.15], [1.35, 3.2, 2.85])),
    KF(15.5, [-0.1, FLOOR, 1.15], cheatFace([-0.1, FLOOR, 1.15], L_LASTRI, [1.35, 3.2, 2.85])),
    KF(16, [-0.1, FLOOR, 1.15], cheatFace([-0.1, FLOOR, 1.15], L_LASTRI, [1.35, 3.2, 2.85])),
  ], [
    TR(0, 'idle', 'playful'),                   // senyum tipis
    TR(0.71, 'talk', 'playful'),                 // "Tawaran yang sangat mendadak ya, Bu."
    TR(8.94, 'idle', 'suspicious'),              // selipkan fotokopi ke buku catatan
    TR(10.6, 'hope_clasp', 'sad'),              // jeda: genggam buku, cemas/sedih tatap penonton
    TR(14.5, 'idle', 'suspicious'),             // kembali tatap Bu Lastri
  ]),
  ch(LASTRI('suspicious'), [
    KF(0, [-1.15, FLOOR, 1.9], rawFace([-1.15, FLOOR, 1.9], [-0.1, FLOOR, 1.15])), KF(16, [-1.15, FLOOR, 1.9], rawFace([-1.15, FLOOR, 1.9], [-0.1, FLOOR, 1.15])),
  ], [
    TR(0, 'idle', 'suspicious'),
    TR(10.6, 'idle', 'angry'),                  // jeda: kilat HP ketahuan — senyum manis retak
  ]),
], [
  shot('k13e4-s06-cu', 0, 16, 'handheld',
    [1.35, 3.2, 2.85], [1.26, 3.16, 2.76], [-0.1, 2.9, 1.15], { fov: 55, shake: 0.006 }),
], {
  lighting: DAY_IN([-0.5, 1.6, 1.5]),
  background: BG_DAY, atmosphere: ATMOS_IN,
  narrationCues: [
    cue(0.71, 'Dika', true, 'Kilat HP gue memantul di kunci di tangannya. Dia melihatnya. Gue senyum tipis. "Tawaran yang sangat mendadak ya, Bu." Fotokopinya sudah gue selipkan ke buku catatan.'),
  ],
});

// ---------- S07 Ibu Kos pergi, poster goyang sendiri, 5 s ----------
// Storyboard: "Bu Lastri leaves" — ia berjalan keluar melewati pintu ke
// koridor selatan. Lintasan dihitung dari kecepatan langkah walk dewasa
// 2,23 m/s (§14): hypot(0,14; 2,35) = 2,35 m / 1,06 dtk = 2,22 m/s, hadap =
// arah gerak ke pintu/koridor. Setelah keluar frame ia berdiri di koridor.
const L7_OUT = [-1.29, FLOOR, 4.85];
const s07 = scene(14, [
  ch(DIKA('suspicious'), [
    KF(0, [-0.7, FLOOR, 1.7], rawFace([-0.7, FLOOR, 1.7], POSTER)),
    KF(1.2, [-0.7, FLOOR, 1.7], rawFace([-0.7, FLOOR, 1.7], L7_OUT)),
    KF(3.4, [-0.7, FLOOR, 1.7], rawFace([-0.7, FLOOR, 1.7], [0.1, FLOOR, 2.35])),
    KF(3.86, [0.1, FLOOR, 2.35], rawFace([0.1, FLOOR, 2.35], POSTER)),
    KF(6.5, [0.1, FLOOR, 2.35], rawFace([0.1, FLOOR, 2.35], POSTER)),
    // Jeda senyap S07 (suara kosong sejak awal): mendekati poster yang goyang
    // sendiri, menyentuhnya, lalu menoleh ke penonton — berpikir + ajak berpikir.
    KF(7.5, [0.1, FLOOR, 2.35], rawFace([0.1, FLOOR, 2.35], [0.55, FLOOR, -1.95])),
    KF(11.5, [0.1, FLOOR, 2.35], rawFace([0.1, FLOOR, 2.35], [0.55, FLOOR, -1.95])),
    KF(12.5, [0.1, FLOOR, 2.35], rawFace([0.1, FLOOR, 2.35], POSTER)),
    KF(14, [0.1, FLOOR, 2.35], rawFace([0.1, FLOOR, 2.35], POSTER)),
  ], [
    TR(0, 'idle', 'suspicious'),
    TR(3.4, 'walk', 'surprised'),                // mendekati poster (1,03 m / 0,46 dtk = 2,24 m/s)
    TR(3.86, 'touch_board', 'surprised'),        // menyentuh poster yang bergerak sendiri
    TR(6.5, 'scratch_head', 'confused'),         // mikir: poster ini goyang sendiri?!
    TR(7.5, 'hope_clasp', 'sad'),                // menoleh ke penonton: ajak berpikir, sedih/cemas
    TR(11.5, 'idle', 'sad'),
    TR(12.5, 'idle', 'suspicious'),
  ]),
  ch(LASTRI('suspicious'), [
    KF(0, L_LASTRI, rawFace(L_LASTRI, L7_OUT)),
    KF(1.06, L7_OUT, rawFace(L_LASTRI, L7_OUT)),
    KF(14, L7_OUT, rawFace(L_LASTRI, L7_OUT)),
  ], [
    TR(0, 'walk', 'suspicious'),                // pergi keluar pintu ke koridor
    TR(1.06, 'idle', 'suspicious'),
  ]),
], [
  // Kamera tengah-utara lensa lebar (uji 10 Des 2026): poster utuh + Dika
  // sebadan masuk frame; sudut orbit_arc lama memotong poster.
  shot('k13e4-s07-wide', 0, 14, 'push_in',
    [0.55, 3.45, -1.95], [0.45, 3.38, -1.82], [0, 2.3, 2.75], { fov: 72 }),
], {
  lighting: NIGHT_IN([-0.5, 1.6, 1.5]),
  background: BG_NIGHT_IN, atmosphere: ATMOS_IN,
  narrationCues: [], // S07 senyap storyboard — VO penutup tidak dipakai (10 Des 2026)
  objects: [
    { assetId: 'poster_miring', keyframes: [
      KFR(0, POSTER, POSTER_ROTY, 0),
      KFR(1.5, POSTER, POSTER_ROTY, 0.05),
      KFR(3, POSTER, POSTER_ROTY, -0.05),
      KFR(3.86, POSTER, POSTER_ROTY, 0.12),    // tersentuh Dika: goyang lebih besar
      KFR(5, POSTER, POSTER_ROTY, -0.08),
      KFR(7, POSTER, POSTER_ROTY, 0.04),
      KFR(9, POSTER, POSTER_ROTY, -0.025),
      KFR(11, POSTER, POSTER_ROTY, 0.012),
      KFR(14, POSTER, POSTER_ROTY, 0),
    ] },
  ],
});

// ---------- S08 ECU kaca berembun "ASLINYA DI BUKU BESAR", 11,9 s ----------
const KACA = [-2.4, 2.9, 1.55];
const s08 = scene(8, [], [
  shot('k13e4-s08-mirror', 0, 3.03, 'push_in',
    [-0.1, 3.15, 1.55], [-0.35, 3.1, 1.55], [-2.4, 2.92, 1.55], { fov: 48 }),
  shot('k13e4-s08-ecu', 3.03, 8, 'push_in',
    [-0.35, 3.02, 1.55], [-0.55, 2.98, 1.55], [-2.4, 2.95, 1.55], { fov: 48 }),
], {
  lighting: {
    preset: 'horror', exposure: 0.98, flicker: 0.12,
    key: { intensity: 1.15, color: '#93b4d8', pos: [0.5, 4.5, 1.5], target: [-2.0, 2.4, 1.2] },
  },
  grade: [
    { time: 0, preset: 'horror_sick', intensity: 0.45, saturation: 0.7 },
    { time: 4.71, preset: 'horror_sick', intensity: 0.68, saturation: 0.7 },
    { time: 8, preset: 'horror_sick', intensity: 0.78, saturation: 0.7 },
  ],
  background: BG_NIGHT_IN, atmosphere: ATMOS_IN,
  narrationCues: [], // S08 senyap storyboard; teks kaca = overlay edit (10 Des 2026)
  objects: [
    obj('kaca_berembun_buku', KACA, Math.PI / 2, [1.7, 1.7, 1.7]),
    obj('genangan_basah', [-2.05, FLOOR + 0.01, 1.55], 0, [1.7, 1.7, 1.7]),
  ],
});

// ---------- tulis scene + kamera (pola generate-kamar13-ep03.mjs) ----------
const scenes = [s01, s02, s03, s04, s05, s06, s07, s08];
const names = ['s01-poster-hook', 's02-poster-montage', 's03-panel-open', 's04-fotokopi-receipt',
  's05-bu-lastri-knock', 's06-hide-photocopy', 's07-poster-sways', 's08-mirror-warning'];
scenes.forEach((s, i) => {
  writeFileSync(join(outDir, names[i] + '.json'), JSON.stringify(s, null, 2) + '\n');
  console.log(names[i] + '.json  dur=' + s.duration + 's  shots=' + s.shots.length);
});

for (const { name, shot: s } of CAMERA_FILES) {
  writeFileSync(join(camerasDir, name + '.js'),
    `// Sudut kamera "${name}" - Kamar 13 EP04 (satu sudut = satu file).\nexport const shot = ${JSON.stringify(s, null, 2)};\nexport default shot;\n`);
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
const total = scenes.reduce((a, s) => a + s.duration, 0);
console.log('total EP04: ' + total + ' s = ' + total * FPS + ' frame @30fps');
