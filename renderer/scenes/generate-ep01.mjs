// Generate 8 separate 15 s scene JSONs for EP01 (one storyboard panel = one scene).
// All shots use transition:'cut' — no whip, no cross-scene camera track.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'scenes', 'ep01');
mkdirSync(outDir, { recursive: true });

const W = 1080, H = 1920, FPS = 30, DUR = 15;
const obj = (assetId, pos, scale = 1, color = '#365314', accent = '#94a3b8') => ({
  assetId, color, accentColor: accent, pos, rot: [0, 0, 0], scale: [scale, scale, scale],
  keyframes: [{ time: 0, pos, rot: [0, 0, 0], scale: [scale, scale, scale] }],
});
const shot = (time, end, p0, p1, t) => ({
  time, end, preset: 'push_in', transition: 'cut',
  cameraKeyframes: [
    { time, pos: p0, target: t },
    { time: end, pos: p1, target: t },
  ],
});
const ch = (castId, config, vibe, keyframes, tracks) => ({ castId, config, vibe, keyframes, tracks });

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
  expression: expr, shirtStyle: 'dress',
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
const WONGA = (i) => ({
  gender: i % 2 ? 'perempuan' : 'laki', age: 'dewasa', bodyType: 'normal',
  skinColor: '#e0ac69', hairColor: '#1e1b18', hairStyle: 'neat',
  expression: 'suspicious', shirtStyle: 'tshirt',
  shirtColor: ['#2a3f8f', '#2f63c9', '#e0392f'][i % 3],
  pantsColor: '#1e293b', shoeColor: '#111827',
  hasGlasses: false, hasCane: false, customHairOverride: true,
});

const scene = (name, lighting, objects, characters, shots, extra = {}) => ({
  version: '1.0-ext', width: W, height: H, fps: FPS, duration: DUR,
  background: { preset: '#090412', fogDensity: 0.018 },
  ground: { color: '#1c1917', radius: 30 },
  renderer: { toneMapping: 'aces', exposure: 0.9, outlineThickness: 0.032 },
  objects, characters, shots, lighting,
  atmosphere: { sun: false, motes: 40, groundMist: true, seed: 42 },
  ...extra,
});

const tree = (x, z, s = 1) => obj('pohon_beringin', [x, 0, z], s, '#14532d', '#166534');

// Cool, dim key + red rim — the rig that kept skin natural in the earlier test.
const LIGHT = {
  preset: 'horror',
  ambient: { color: '#64748b', intensity: 0.28 },
  hemi: { sky: '#334155', ground: '#090412', intensity: 0.3 },
  key: { color: '#e2e8f0', intensity: 0.95, pos: [6, 7, 5] },
  rim: { color: '#dc2626', intensity: 0.9, pos: [-8, 5, -10] },
  exposure: 0.9,
  flicker: 0.15,
};

// S01 — arrival, foggy village road
const s01 = scene('Kembali ke Dusun Senja', LIGHT,
  [tree(-6, -9, 1.1), tree(6.5, -10, 0.9)],
  [ch('dito', YUDA('suspicious'), 'normal',
    [{ time: 0, pos: [2.4, 0.2, 4.2], rot: [0, 0.5, 0], scale: [1, 1, 1] },
     { time: 15, pos: [0.9, 0.2, 0.9], rot: [0, 0.2, 0], scale: [1, 1, 1] }],
    [{ time: 0, animation: 'walk', expression: 'suspicious' },
     { time: 9, animation: 'idle', expression: 'scared' }]),],
  [shot(0, 7, [1.8, 2.6, 10], [1.2, 2.3, 8.4], [0.8, 1.3, -2]),
   shot(7, 15, [1.4, 2.0, 4.8], [1.2, 1.9, 4.1], [1.4, 1.35, 1.1])]);

// S02 — house, Ibu Sari & Bayu
const s02 = scene('Rumah Tua', LIGHT,
  [obj('set_ruang_tamu', [0, 0, -5.5], 1.1, '#fef3c7', '#3b82f6')],
  [ch('dito', YUDA('sad'), 'normal',
      [{ time: 0, pos: [0.8, 0.2, 1.4], rot: [0, -0.3, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'idle', expression: 'sad' }]),
   ch('maya', IBU('sad'), 'normal',
      [{ time: 0, pos: [-1.7, 0.2, -2.4], rot: [0, 0.85, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'idle', expression: 'sad' },
       { time: 6, animation: 'talk', expression: 'sad' }]),
   ch('rudi', BAYU('suspicious'), 'normal',
      [{ time: 0, pos: [1.9, 0.2, -2.6], rot: [0, -0.85, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'sit', expression: 'sad' },
       { time: 8, animation: 'talk', expression: 'suspicious' }])],
  [shot(0, 7, [0.5, 2.4, 9], [0.2, 2.2, 7.6], [0, 1.2, -2.4]),
   shot(7, 15, [0.9, 2.0, 4.8], [0.6, 1.9, 4.2], [0.4, 1.35, -2])]);

// S03 — the debt notes (two-person dialogue, diagonal staging, facing each other)
const s03 = scene('Catatan Hutang', LIGHT,
  [obj('set_ruang_guru', [0, 0, -6], 1.15, '#f1f5f9', '#0284c7')],
  [ch('maya', IBU('sad'), 'normal',
      [{ time: 0, pos: [-1.5, 0.2, -2.6], rot: [0, 1.15, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'idle', expression: 'sad' }]),
   ch('dito', YUDA('suspicious'), 'normal',
      [{ time: 0, pos: [1.3, 0.2, 0.4], rot: [0, -1.15, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'idle', expression: 'suspicious' },
       { time: 7, animation: 'talk', expression: 'sad' }])],
  [shot(0, 7, [0.4, 2.3, 8.6], [0.1, 2.2, 7.4], [-0.1, 1.25, -1.1]),
   shot(7, 15, [0.5, 2.0, 5.4], [0.3, 1.95, 4.7], [-0.1, 1.4, -1.1])]);

// S04 — grandmother's memory
const s04 = scene('Nenek Rukiyah', LIGHT,
  [tree(-6, -10, 1.1), tree(6.5, -11, 0.9)],
  [ch('dito', YUDA('sad'), 'normal',
      [{ time: 0, pos: [1.4, 0.2, 1.2], rot: [0, 0.2, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'idle', expression: 'sad' },
       { time: 10, animation: 'kneel', expression: 'sad' }]),
   ch('wati', NENEK, 'horror',
      [{ time: 0, pos: [-1.4, 0.3, -2.6], rot: [0, 0.1, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'haunt', expression: 'creepy' }])],
  [shot(0, 7, [1.4, 2.4, 9], [0.8, 2.2, 7.6], [0, 1.3, -3]),
   shot(7, 15, [-0.9, 2.1, 4.5], [-0.7, 2.0, 3.9], [-1.3, 1.55, -2.6])]);

// S05 — village legend & the well
const s05 = scene('Pesugihan Babi', LIGHT,
  [tree(-6.5, -9, 1.1), tree(7, -10, 0.9)],
  [0, 1, 2].map((i) => ch('dito', WONGA(i), 'normal',
    [{ time: 0, pos: [-2 + i * 1.7, 0.2, -2.6 - i * 0.4], rot: [0, 0.2, 0], scale: [1, 1, 1] }],
    [{ time: 0, animation: 'idle', expression: 'suspicious' },
     { time: 6 + i, animation: 'talk', expression: 'suspicious' }])),
  [shot(0, 7, [0.4, 2.5, 9.4], [0, 2.3, 8], [0, 1.3, -2.6]),
   shot(7, 15, [0.6, 2.1, 5.2], [0.3, 2.0, 4.6], [0, 1.4, -2.6])]);

// S06 — Bayu is tempted, Yuda refuses (two-person dialogue, facing each other)
const s06 = scene('Janji Cepat', LIGHT,
  [obj('set_ruang_tamu', [0, 0, -5.5], 1.1, '#fef3c7', '#3b82f6')],
  [ch('rudi', BAYU('scared'), 'normal',
      [{ time: 0, pos: [-1.2, 0.2, -1.0], rot: [0, 1.15, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'idle', expression: 'suspicious' },
       { time: 7, animation: 'talk', expression: 'scared' }]),
   ch('dito', YUDA('angry'), 'normal',
      [{ time: 0, pos: [1.5, 0.2, -2.4], rot: [0, -1.15, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'idle', expression: 'angry' }])],
  [shot(0, 7, [0.4, 2.2, 7.4], [0.1, 2.1, 6.4], [0.15, 1.35, -1.65]),
   shot(7, 15, [0.5, 1.95, 5.0], [0.3, 1.9, 4.4], [0.15, 1.4, -1.65])]);

// S07 — night walk toward the well
const s07 = scene('Malam Mendekat', LIGHT,
  [tree(-6, -9, 1), tree(6.5, -10, 0.9)],
  [ch('dito', YUDA('scared'), 'normal',
      [{ time: 0, pos: [2.8, 0.2, 4.6], rot: [0, 0.5, 0], scale: [1, 1, 1] },
       { time: 15, pos: [1.1, 0.2, 1.2], rot: [0, 0.2, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'walk', expression: 'scared' },
       { time: 11, animation: 'idle', expression: 'scared' }]),
   ch('maya', KUNTILANAK, 'horror',
      [{ time: 0, pos: [-0.9, 0.3, -2.8], rot: [0, 0.2, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'haunt', expression: 'creepy' }])],
  [shot(0, 7, [1.6, 2.5, 10], [1, 2.3, 8.4], [0.6, 1.3, -2]),
   shot(7, 15, [1.6, 2.0, 5.2], [1.2, 1.9, 4.4], [0.5, 1.4, 0.2])]);

// S08 — the footprint and the voice
const s08 = scene('Jejak Pertama', LIGHT,
  [tree(-6, -10, 1.1), tree(6.5, -11, 0.9)],
  [ch('dito', YUDA('scared'), 'normal',
      [{ time: 0, pos: [1.3, 0.2, 1], rot: [0, 0.2, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'idle', expression: 'scared' },
       { time: 9, animation: 'kneel', expression: 'sad' }]),
   ch('maya', KUNTILANAK, 'horror',
      [{ time: 0, pos: [-1.6, 0.3, -3], rot: [0, 0.1, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'haunt', expression: 'creepy' }]),
   ch('rudi', POCONG, 'horror',
      [{ time: 0, pos: [2.6, 0.2, -3.6], rot: [0, -0.5, 0], scale: [1, 1, 1] }],
      [{ time: 0, animation: 'pocong_hop', expression: 'creepy' }])],
  [shot(0, 7, [1.4, 2.4, 9.2], [0.9, 2.2, 7.8], [0, 1.3, -2]),
   shot(7, 15, [1.5, 2.0, 5.4], [1.1, 1.9, 4.6], [0.9, 1.4, 0.8])]);

const scenes = [s01, s02, s03, s04, s05, s06, s07, s08];
const names = ['s01-arrival', 's02-family', 's03-debt', 's04-grandma', 's05-legend', 's06-temptation', 's07-night', 's08-footprint'];
scenes.forEach((s, i) => {
  writeFileSync(join(outDir, names[i] + '.json'), JSON.stringify(s, null, 2));
  console.log('wrote', names[i] + '.json');
});
