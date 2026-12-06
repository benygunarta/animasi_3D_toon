// Validator scene Beny Animasi Style — periksa sebelum render:
// aset dikenal (studio/fauna), cast dikenal, cakupan shots tanpa celah,
// karakter tidak melayang, dan arah hadap dialog saling berhadapan.
// Pakai: node scripts/validate-scene.mjs [file.json ...]   (tanpa argumen = scene sampel default)
// Exit code 1 bila ada FAIL.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CASTS } from '../src/cast.js';
import { LOCATION_LIBRARY } from '../src/locations/index.js';
import { CAMERA_LIBRARY } from '../src/cameras/index.js';
import { resolveFactory } from '../src/assets.js';
import { ExtraFactories } from '../src/assets-extra.js';
import { evaluateTrack, activeStepTrack } from '../src/timeline.js';
import { computeProportions } from '../src/character.js';
import * as THREE from 'three';

const rendererRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const files = args.length > 0 ? args : [
  'scenes/sample.json', 'scenes/sample-sit.json', 'scenes/sample-fauna.json',
  'scenes/sample-warkop.json', 'scenes/pesugihan-3d.json',
];

const BACKDROPS = new Set(['day', 'sunset', 'night', 'mist', 'greenscreen']);
const LENS_FOV = { wide: 62, normal: 42, tele: 26 };
const FAUNA_EXPRESSIONS = new Set(['happy', 'laugh', 'scream', 'angry', 'sad', 'scared', 'surprised', 'playful', 'love', 'dizzy', 'suspicious', 'sleepy', 'disgusted']);
const PARTICLE_MODES = new Set(['auto', 'sparkles', 'confetti', 'anger', 'tears', 'sweat', 'shock', 'hearts', 'stars']);
const CHAR_EXPRESSIONS = new Set(['happy', 'surprised', 'angry', 'sad', 'creepy', 'laugh', 'love', 'playful', 'scared', 'suspicious', 'sleepy', 'dizzy', 'disgusted']);
const RIGS = new Set(['studio_clean', 'day_soft', 'golden_hour', 'night_moody', 'horror', 'noir', 'neon', 'greenscreen_even']);
const normAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

let anyFail = false;

for (const file of files) {
  const abs = resolve(rendererRoot, file);
  const errors = [], warnings = [];
  if (!existsSync(abs)) { console.log(`FAIL ${file}: file tidak ditemukan`); anyFail = true; continue; }
  let scene;
  try { scene = JSON.parse(readFileSync(abs, 'utf8')); }
  catch (e) { console.log(`FAIL ${file}: JSON tidak valid (${e.message})`); anyFail = true; continue; }

  // Lokasi
  const locRef = typeof scene.location === 'string' ? scene.location : scene.location?.ref;
  let loc = null;
  if (locRef) {
    loc = LOCATION_LIBRARY[locRef] || null;
    if (!loc) errors.push(`location tidak dikenal: ${locRef}`);
  }
  const merged = { ...(loc || {}), ...scene };
  merged.objects = [...(loc?.objects || []), ...(scene.objects || [])];
  const shotsRaw = scene.shots ?? loc?.shots;

  // Objek
  for (const o of merged.objects) {
    if (o.assetId !== 'ruang_tamu_kerja' && !ExtraFactories[o.assetId] && !resolveFactory(o.assetId, o.source)) errors.push(`aset tidak ditemukan: ${o.assetId}${o.source ? ' (source: ' + o.source + ')' : ''}`);
    if (o.expression !== undefined && !FAUNA_EXPRESSIONS.has(o.expression)) errors.push(`ekspresi fauna tidak dikenal pada ${o.assetId}: ${o.expression}`);
    if (o.particleMode !== undefined && !PARTICLE_MODES.has(o.particleMode)) errors.push(`particleMode tidak dikenal pada ${o.assetId}: ${o.particleMode}`);
  }

  // Kamera / shots
  const resolveShot = (e) => {
    if (typeof e === 'string') return CAMERA_LIBRARY[e] || (errors.push('sudut kamera tidak dikenal: ' + e), null);
    if (e && typeof e === 'object' && e.ref) {
      const base = CAMERA_LIBRARY[e.ref];
      if (!base) { errors.push('sudut kamera tidak ditemukan: ' + e.ref); return null; }
      const { ref, ...over } = e;
      return { ...base, ...over };
    }
    return e;
  };
  const shots = Array.isArray(shotsRaw) ? shotsRaw.map(resolveShot).filter(Boolean) : [];
  if (shots.length === 0 && !scene.cameraKeyframes && !loc?.cameraKeyframes) warnings.push('tidak ada shots/cameraKeyframes — kamera diam di default');
  if (shots.length > 0) {
    const sorted = [...shots].sort((a, b) => a.time - b.time);
    if (sorted[0].time > 0.05) warnings.push(`celah awal: shot pertama mulai t=${sorted[0].time}s`);
    for (let i = 1; i < sorted.length; i++) {
      const prevEnd = sorted[i - 1].end ?? sorted[i].time;
      if (sorted[i].time > prevEnd + 0.05) warnings.push(`celah antar-shot ${prevEnd}s -> ${sorted[i].time}s (kamera terakhir bertahan)`);
      if (sorted[i].time < prevEnd - 0.05) warnings.push(`shot tumpang-tindih di t=${sorted[i].time}s`);
    }
  }

  // Backdrop & lighting
  const bp = typeof merged.background === 'string' ? merged.background : merged.background?.preset;
  if (bp && !bp.startsWith('#') && !BACKDROPS.has(bp)) errors.push('preset backdrop tidak dikenal: ' + bp);
  const rigName = typeof merged.lighting === 'string' ? merged.lighting : merged.lighting?.preset;
  if (rigName && !RIGS.has(rigName)) errors.push('rig lighting tidak dikenal: ' + rigName);

  // Karakter
  const chars = scene.characters || [];
  for (const c of chars) {
    const label = c.castId || c.config?.gender || 'karakter';
    if (c.castId && !CASTS[c.castId]) errors.push(`castId tidak dikenal: ${c.castId}`);
    if (c.config?.expression !== undefined && !CHAR_EXPRESSIONS.has(c.config.expression)) errors.push(`${label}: ekspresi karakter tidak dikenal: ${c.config.expression}`);
    for (const tr of c.tracks || []) {
      if (tr.expression !== undefined && !CHAR_EXPRESSIONS.has(tr.expression)) errors.push(`${label}: ekspresi track tidak dikenal: ${tr.expression}`);
    }
    if (!c.castId && !c.config) warnings.push(`${label}: tanpa castId/config`);
    for (const k of c.keyframes || []) {
      if (k.pos && k.pos[1] > 0.35) warnings.push(`${label}: keyframe t=${k.time} melayang (y=${k.pos[1]}) — abaikan bila memang melayang (haunt/fly)`);
    }
  }

  // Arah hadap dialog: pada saat dua karakter sama-sama 'talk', selisih rotY terhadap arah ke pasangan.
  const poseAt = (c, t) => {
    const st = evaluateTrack(c.keyframes?.length ? c.keyframes : [{ time: 0, pos: c.pos || [0, 0, 0], rot: c.rot || [0, 0, 0], scale: [1, 1, 1] }], t);
    return { pos: st?.pos || [0, 0, 0], rotY: st?.rot ? st.rot[1] : 0 };
  };
  const animAt = (c, t) => activeStepTrack((c.tracks || []).slice().sort((a, b) => a.time - b.time), t)?.animation || 'idle';
  for (let i = 0; i < chars.length; i++) {
    for (let j = i + 1; j < chars.length; j++) {
      const a = chars[i], b = chars[j];
      const times = new Set();
      for (const c of [a, b]) for (const tr of c.tracks || []) times.add(tr.time);
      for (const t of [...times].sort((x, y) => x - y)) {
        if (animAt(a, t) !== 'talk' || animAt(b, t) !== 'talk') continue;
        const pa = poseAt(a, t), pb = poseAt(b, t);
        const wantA = Math.atan2(pb.pos[0] - pa.pos[0], pb.pos[2] - pa.pos[2]);
        const wantB = Math.atan2(pa.pos[0] - pb.pos[0], pa.pos[2] - pb.pos[2]);
        const dA = Math.abs(normAngle(pa.rotY - wantA));
        const dB = Math.abs(normAngle(pb.rotY - wantB));
        const la = a.castId || 'karakter', lb = b.castId || 'karakter';
        if (dA > 1.05) warnings.push(`t=${t}s: ${la} tidak berhadapan dengan ${lb} (selisih ${Math.round(dA * 57.3)}°)`);
        if (dB > 1.05) warnings.push(`t=${t}s: ${lb} tidak berhadapan dengan ${la} (selisih ${Math.round(dB * 57.3)}°)`);
      }
    }
  }

  // Framing visual: proyeksikan kepala karakter ke frame kamera pada sampel tiap shot.
  // Pembicara/pelaku (talk/eat/fight/cry) harus di dalam frame; kepala tidak boleh terpotong di tengah shot.
  const frameShots = shots.length ? shots : (scene.cameraKeyframes ? [{ time: 0, end: scene.duration || 8, cameraKeyframes: scene.cameraKeyframes }] : []);
  const aspect = (scene.width || 1080) / (scene.height || 1920);
  const heightOf = (c) => {
    const cfg = { ...(CASTS[c.castId]?.config || {}), ...(c.config || {}) };
    const p = computeProportions({ gender: cfg.gender || 'laki', age: cfg.age || 'dewasa', bodyType: cfg.bodyType || 'normal' });
    return p.heightScale * ((p.legLength + 0.12) + 0.05 + p.torsoHeight * 0.96 + (0.56 + 0.58) * p.headScale);
  };
  for (const shot of frameShots) {
    const t0 = shot.time ?? 0;
    const t1 = shot.end ?? (scene.duration || 8);
    const samples = t1 - t0 > 0.5 ? [t0 + 0.05, (t0 + t1) / 2, t1 - 0.05] : [(t0 + t1) / 2];
    for (const t of samples) {
      const camState = evaluateTrack(shot.cameraKeyframes, t);
      if (!camState?.pos) continue;
      const fov = camState.fov ?? (camState.lens ? LENS_FOV[camState.lens] : undefined) ?? shot.fov ?? (shot.lens ? LENS_FOV[shot.lens] : undefined) ?? 45;
      const cam = new THREE.PerspectiveCamera(fov, aspect, 0.1, 300);
      cam.position.set(...camState.pos);
      cam.lookAt(...(camState.target || [0, 1.3, 0]));
      cam.updateMatrixWorld();
      const isMid = Math.abs(t - (t0 + t1) / 2) < 0.01;
      for (const c of chars) {
        const pose = poseAt(c, t);
        const h = heightOf(c);
        const label = c.castId || 'karakter';
        const headC = new THREE.Vector3(pose.pos[0], pose.pos[1] + h * 0.82, pose.pos[2]).project(cam);
        const headT = new THREE.Vector3(pose.pos[0], pose.pos[1] + h, pose.pos[2]).project(cam);
        if (isMid && Math.abs(headC.x) <= 1.1 && Math.abs(headC.y) <= 1.1 && headT.y > 1.02) warnings.push(`t=${t.toFixed(1)}s: kepala ${label} terpotong di tengah shot`);
        const anim = animAt(c, t);
        if (['talk', 'eat', 'fight', 'cry'].includes(anim) && (Math.abs(headC.x) > 1.12 || Math.abs(headC.y) > 1.12 || headC.z > 1)) {
          warnings.push(`t=${t.toFixed(1)}s: ${label} sedang ${anim} tapi di luar frame`);
        }
      }
    }
  }

  if (errors.length) anyFail = true;
  console.log(`${errors.length ? 'FAIL' : warnings.length ? 'WARN' : 'PASS'} ${file}`);
  for (const e of errors) console.log('  ✘ ' + e);
  for (const w of warnings) console.log('  ! ' + w);
}

process.exit(anyFail ? 1 : 0);
