// Generate EP01 "Kembali ke Dusun Senja" — 8 scene JSON terpisah (1 panel = 1 scene).
// Mengikuti skill Beny Animasi Style terbaru (sinematografi §8):
// - Latar dari library lokasi (kuburan / rumah-senja), bukan objek inline duplikat.
// - Setiap sudut kamera adalah file sendiri di src/cameras/ep01-*.js; scene hanya menyebut namanya.
// - Dialog saling berhadapan: rotY = atan2(dx,dz) ke pasangan, cheat maks 35% ke kamera (faceTo).
// - Giliran bicara tidak tumpang-tindih (turn-taking) agar eyeline natural.
// Semua transisi 'cut' — perpindahan antar-scene/panel adalah hard cut di Remotion (<Sequence>).
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'scenes', 'ep01');
const camerasDir = join(root, 'src', 'cameras');
mkdirSync(outDir, { recursive: true });
mkdirSync(camerasDir, { recursive: true });

const W = 1080, H = 1920, FPS = 30, DUR = 15;

// Sudut kamera: daftarkan file-nya, kembalikan NAMANYA untuk ditulis ke scene JSON.
const CAMERA_FILES = [];
const shot = (name, time, end, p0, p1, target) => {
  const s = {
    time, end, preset: 'push_in', transition: 'cut',
    cameraKeyframes: [
      { time, pos: p0, target },
      { time: end, pos: p1, target },
    ],
  };
  CAMERA_FILES.push({ name, shot: s });
  return name;
};
const KF = (time, pos, rotY) => ({ time, pos, rot: [0, rotY, 0], scale: [1, 1, 1] });
const ch = (castId, config, vibe, keyframes, tracks) => ({ castId, config, vibe, keyframes, tracks });
const TR = (time, animation, expression) => ({ time, animation, expression });

// Arah hadap ke pasangan dari posisi from -> to (sudut Three.js: depan = +Z).
// atan2(dx,dz) penuh lalu cheat 35% kembali ke arah kamera (sudut 0 = +Z selatan),
// sesuai sinematografi §8.1 — wajah tetap terbaca kamera, garis pandang tetap ke lawan bicara.
const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const faceTo = (from, to) => {
  const want = norm(Math.atan2(to[0] - from[0], to[2] - from[2]));
  return Math.round(want * 0.65 * 1000) / 1000;
};
const dirTo = (from, to) => Math.round(norm(Math.atan2(to[0] - from[0], to[2] - from[2])) * 1000) / 1000;

const YUDA = (expr = 'sad') => ({
  gender: 'laki', age: 'dewasa', bodyType: 'kurus',
  skinColor: '#e0ac69', hairColor: '#27272a', hairStyle: 'neat',
  expression: expr, shirtStyle: 'jacket',
  shirtColor: '#1e3a8a', pantsColor: '#0f172a', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});
const BAYU = (expr = 'suspicious') => ({
  gender: 'laki', age: 'dewasa', bodyType: 'kurus',
  skinColor: '#ffdbac', hairColor: '#1e1b18', hairStyle: 'messy',
  expression: expr, shirtStyle: 'tshirt',
  shirtColor: '#ef4444', pantsColor: '#1e3a8a', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});
const IBU = (expr = 'sad') => ({
  gender: 'perempuan', age: 'dewasa', bodyType: 'normal',
  skinColor: '#f1c27d', hairColor: '#1e1b18', hairStyle: 'long',
  expression: expr, shirtStyle: 'shirt',
  shirtColor: '#0d9488', pantsColor: '#115e59', shoeColor: '#1e293b',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});
const NENEK = {
  gender: 'perempuan', age: 'tua', bodyType: 'kurus',
  skinColor: '#cbd5e1', hairColor: '#e2e8f0', hairStyle: 'bun',
  expression: 'creepy', ghostType: 'none', shirtStyle: 'dress',
  shirtColor: '#f1f5f9', pantsColor: '#e2e8f0', shoeColor: '#cbd5e1',
  hasGlasses: true, hasCane: false, customHairOverride: true,
};
const KUNTILANAK = {
  gender: 'perempuan', age: 'dewasa', bodyType: 'kurus',
  skinColor: '#cbd5e1', hairColor: '#09090b', hairStyle: 'long',
  expression: 'creepy', ghostType: 'kuntilanak',
  shirtColor: '#f1f5f9', pantsColor: '#f1f5f9', shoeColor: '#cbd5e1',
  hasEyelashes: true, customHairOverride: true,
};
const POCONG = {
  gender: 'laki', age: 'dewasa', bodyType: 'normal',
  skinColor: '#94a3b8', hairColor: '#f8fafc', hairStyle: 'bald',
  expression: 'creepy', ghostType: 'pocong',
  shirtColor: '#f8fafc', pantsColor: '#f8fafc', shoeColor: '#e2e8f0',
  customHairOverride: true,
};
const WARGA = (i) => ({
  gender: i % 2 ? 'perempuan' : 'laki', age: 'dewasa', bodyType: 'normal',
  skinColor: '#e0ac69', hairColor: '#1e1b18', hairStyle: 'neat',
  expression: 'suspicious', shirtStyle: 'tshirt',
  shirtColor: ['#2a3f8f', '#2f63c9', '#e0392f'][i % 3],
  pantsColor: '#1e293b', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});

// Scene: backdrop/ground/lighting/atmosphere datang dari file lokasi; field scene menang bila ditulis.
const scene = (location, objects, characters, shots, extra = {}) => ({
  version: '1.0-ext', width: W, height: H, fps: FPS, duration: DUR,
  location,
  renderer: { toneMapping: 'aces', exposure: 0.9, outlineThickness: 0.032 },
  objects, characters, shots,
  ...extra,
});

// ---------- S01 kedatangan (kuburan: jalan berkabut di antara beringin) ----------
const Y1A = [2.4, 0.2, 4.2], Y1B = [0.9, 0.2, 0.9];
const s01 = scene('kuburan', [],
  [ch('dito', YUDA('suspicious'), 'normal',
    [KF(0, Y1A, dirTo(Y1A, Y1B)), KF(15, Y1B, -1.9)],
    [TR(0, 'walk', 'suspicious'), TR(9, 'idle', 'scared')])],
  [shot('ep01-s01-wide', 0, 7, [1.8, 2.6, 10], [1.2, 2.3, 8.4], [0.8, 1.3, -2]),
   shot('ep01-s01-medium', 7, 15, [1.4, 2.0, 4.8], [1.2, 1.9, 4.1], [1.4, 1.35, 1.1])]);

// ---------- S02 rumah tua: Ibu <-> Yuda berdialog, Bayu duduk di samping ----------
const IBU2 = [-1.5, 0.2, -2.8], YUDA2 = [1.3, 0.2, -0.6], BAYU2 = [-2.6, 0.2, -3.2];
const s02 = scene('rumah-senja', [],
  [ch('maya', IBU('sad'), 'normal',
      [KF(0, IBU2, faceTo(IBU2, YUDA2))],
      [TR(0, 'idle', 'sad'), TR(2, 'talk', 'sad'), TR(5, 'idle', 'sad')]),
   ch('dito', YUDA('sad'), 'normal',
      [KF(0, YUDA2, faceTo(YUDA2, IBU2))],
      [TR(0, 'idle', 'sad'), TR(5.5, 'talk', 'sad'), TR(9, 'idle', 'sad')]),
   ch('rudi', BAYU('suspicious'), 'normal',
      [KF(0, BAYU2, faceTo(BAYU2, IBU2))],
      [TR(0, 'sit', 'sad'), TR(9.5, 'talk', 'suspicious'), TR(13.5, 'idle', 'suspicious')])],
  [shot('ep01-s02-wide', 0, 7, [0.6, 2.4, 9.6], [0.3, 2.25, 8.6], [-0.4, 1.3, -1.9]),
   shot('ep01-s02-medium', 7, 15, [0.5, 1.8, 6.3], [0.3, 1.75, 5.6], [-0.1, 1.3, -1.7])]);

// ---------- S03 catatan hutang: Ibu <-> Yuda, berjenjang kedalaman ----------
const IBU3 = [-1.5, 0.2, -2.6], YUDA3 = [1.3, 0.2, 0.4];
const s03 = scene('rumah-senja', [],
  [ch('maya', IBU('sad'), 'normal',
      [KF(0, IBU3, faceTo(IBU3, YUDA3))],
      [TR(0, 'idle', 'sad'), TR(7, 'talk', 'sad'), TR(12, 'idle', 'sad')]),
   ch('dito', YUDA('suspicious'), 'normal',
      [KF(0, YUDA3, faceTo(YUDA3, IBU3))],
      [TR(0, 'idle', 'suspicious'), TR(3, 'talk', 'sad'), TR(7, 'idle', 'sad')])],
  [shot('ep01-s03-wide', 0, 7, [0.35, 2.0, 7.2], [0.1, 1.9, 6.4], [-0.1, 1.25, -1.1]),
   shot('ep01-s03-medium', 7, 15, [0.5, 1.8, 6.6], [0.3, 1.75, 5.9], [-0.1, 1.3, -1.1])]);

// ---------- S04 memori Nenek: Yuda menghadap sosok nenek ----------
const NENEK4 = [-1.4, 0.3, -2.6], YUDA4 = [1.4, 0.2, 1.2];
const s04 = scene('kuburan', [],
  [ch('wati', NENEK, 'horror',
      [KF(0, NENEK4, faceTo(NENEK4, YUDA4))],
      [TR(0, 'haunt', 'creepy')]),
   ch('dito', YUDA('sad'), 'normal',
      [KF(0, YUDA4, faceTo(YUDA4, NENEK4))],
      [TR(0, 'idle', 'sad'), TR(10, 'kneel', 'sad')])],
  [shot('ep01-s04-wide', 0, 7, [1.4, 2.4, 9], [0.8, 2.2, 7.6], [0, 1.3, -3]),
   shot('ep01-s04-ghost', 7, 15, [-0.9, 2.1, 4.5], [-0.7, 2.0, 3.9], [-1.3, 1.55, -2.6])]);

// ---------- S05 legenda di gang: tiga warga bergantian bicara, saling menghadap ----------
const WG = [[-2, 0.2, -2.6], [-0.3, 0.2, -3.0], [1.4, 0.2, -3.4]];
const s05 = scene('kuburan', [],
  WG.map((p, i) => {
    const partner = i === 1 ? WG[0] : WG[1];
    const talkAt = 2 + i * 4;
    return ch('dito', WARGA(i), 'normal',
      [KF(0, p, faceTo(p, partner))],
      [TR(0, 'idle', 'suspicious'), TR(talkAt, 'talk', 'suspicious'), TR(talkAt + 3.5, 'idle', 'suspicious')]);
  }),
  [shot('ep01-s05-wide', 0, 7, [0.4, 2.5, 9.4], [0, 2.3, 8], [-0.3, 1.3, -3]),
   shot('ep01-s05-medium', 7, 15, [0.6, 2.1, 5.2], [0.3, 2.0, 4.6], [-0.3, 1.4, -3])]);

// ---------- S06 janji cepat: Bayu <-> Yuda berhadapan ----------
const BAYU6 = [-1.2, 0.2, -1.0], YUDA6 = [1.5, 0.2, -2.4];
const s06 = scene('rumah-senja', [],
  [ch('rudi', BAYU('scared'), 'normal',
      [KF(0, BAYU6, faceTo(BAYU6, YUDA6))],
      [TR(0, 'idle', 'suspicious'), TR(3, 'talk', 'scared'), TR(8, 'idle', 'scared')]),
   ch('dito', YUDA('angry'), 'normal',
      [KF(0, YUDA6, faceTo(YUDA6, BAYU6))],
      [TR(0, 'idle', 'angry'), TR(8.5, 'talk', 'angry')])],
  [shot('ep01-s06-wide', 0, 7, [0.35, 1.95, 6.8], [0.1, 1.9, 6.0], [0.15, 1.35, -1.65]),
   shot('ep01-s06-medium', 7, 15, [0.4, 1.85, 6.7], [0.2, 1.8, 6.1], [-0.05, 1.35, -1.65])]);

// ---------- S07 malam mendekat: Yuda berjalan ke arah kuntilanak ----------
const Y7A = [2.8, 0.2, 4.6], Y7B = [1.1, 0.2, 1.2], K7 = [-0.9, 0.3, -2.8];
const s07 = scene('kuburan', [],
  [ch('dito', YUDA('scared'), 'normal',
      [KF(0, Y7A, dirTo(Y7A, Y7B)), KF(15, Y7B, faceTo(Y7B, K7))],
      [TR(0, 'walk', 'scared'), TR(11, 'idle', 'scared')]),
   ch('maya', KUNTILANAK, 'horror',
      [KF(0, K7, faceTo(K7, Y7B))],
      [TR(0, 'haunt', 'creepy')])],
  [shot('ep01-s07-wide', 0, 7, [1.6, 2.5, 10], [1, 2.3, 8.4], [0.6, 1.3, -2]),
   shot('ep01-s07-medium', 7, 15, [1.6, 2.0, 5.2], [1.2, 1.9, 4.4], [0.1, 1.4, -0.8])]);

// ---------- S08 jejak pertama: Yuda menghadap kuntilanak & pocong ----------
const Y8 = [1.3, 0.2, 1.0], K8 = [-1.6, 0.3, -3.0], P8 = [2.6, 0.2, -3.6];
const s08 = scene('kuburan', [],
  [ch('dito', YUDA('scared'), 'normal',
      [KF(0, Y8, faceTo(Y8, K8))],
      [TR(0, 'idle', 'scared'), TR(9, 'kneel', 'sad')]),
   ch('maya', KUNTILANAK, 'horror',
      [KF(0, K8, faceTo(K8, Y8))],
      [TR(0, 'haunt', 'creepy')]),
   ch('rudi', POCONG, 'horror',
      [KF(0, P8, faceTo(P8, Y8))],
      [TR(0, 'pocong_hop', 'creepy')])],
  [shot('ep01-s08-wide', 0, 7, [1.4, 2.4, 9.2], [0.9, 2.2, 7.8], [0, 1.3, -2]),
   shot('ep01-s08-medium', 7, 15, [1.5, 2.0, 5.4], [1.1, 1.9, 4.6], [0.9, 1.4, 0.8])]);

const scenes = [s01, s02, s03, s04, s05, s06, s07, s08];
const names = ['s01-arrival', 's02-family', 's03-debt', 's04-grandma', 's05-legend', 's06-temptation', 's07-night', 's08-footprint'];
scenes.forEach((s, i) => {
  writeFileSync(join(outDir, names[i] + '.json'), JSON.stringify(s, null, 2) + '\n');
  console.log('wrote scenes/ep01/' + names[i] + '.json  (location=' + s.location + ', shots=' + s.shots.join(', ') + ')');
});

// Tulis satu file per sudut kamera, lalu daftarkan yang belum terdaftar di cameras/index.js.
for (const { name, shot: s } of CAMERA_FILES) {
  const body = `// Sudut kamera "${name}" — dipakai scenes/ep01 (satu sudut = satu file).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = ${JSON.stringify(s, null, 2)};
export default shot;
`;
  writeFileSync(join(camerasDir, name + '.js'), body);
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
  const entry = `  '${name}': ${varName},`;
  if (!idx.includes(`'${name}':`)) {
    const close = idx.lastIndexOf('\n};');
    idx = idx.slice(0, close) + '\n' + entry + idx.slice(close);
    changed = true;
  }
}
if (changed) writeFileSync(indexPath, idx);
console.log('camera files: ' + CAMERA_FILES.map((c) => c.name).join(', ') + (changed ? ' (index diperbarui)' : ' (index sudah lengkap)'));
