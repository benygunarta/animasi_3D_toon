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
  'scenes/sample-warkop.json', 'scenes/pesugihan-3d.json', 'scenes/sample-ride.json',
  'scenes/sample-flashback.json', 'scenes/sample-sumur-diam.json', 'scenes/sample-run.json',
  'scenes/sample-sebut.json', 'scenes/sample-kaki.json',
  'scenes/sample-gubuk.json', 'scenes/sample-buku.json',
  'scenes/sample-gubuk-dalam.json', 'scenes/sample-surat.json', 'scenes/sample-altar.json',
];

const BACKDROPS = new Set(['day', 'sunset', 'night', 'mist', 'greenscreen']);
const LENS_FOV = { wide: 62, normal: 42, tele: 26 };
const FAUNA_EXPRESSIONS = new Set(['happy', 'laugh', 'scream', 'angry', 'sad', 'scared', 'surprised', 'playful', 'love', 'dizzy', 'suspicious', 'sleepy', 'disgusted']);
const PARTICLE_MODES = new Set(['auto', 'sparkles', 'confetti', 'anger', 'tears', 'sweat', 'shock', 'hearts', 'stars']);
const CHAR_EXPRESSIONS = new Set(['happy', 'surprised', 'angry', 'sad', 'creepy', 'laugh', 'love', 'playful', 'scared', 'suspicious', 'sleepy', 'dizzy', 'disgusted']);
const RIGS = new Set(['studio_clean', 'day_soft', 'golden_hour', 'night_moody', 'horror', 'noir', 'neon', 'greenscreen_even']);
const normAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// Titik duduk kendaraan (koordinat lokal factory) — HARUS sama dengan SEAT_MOUNTS di src/controller.js.
const SEAT_MOUNTS = {
  motor: {
    driver: { seatTopY: 1.32, pos: [0, 0, 0.02] },
    passenger: { seatTopY: 1.32, pos: [0, 0, -0.7] },
  },
};
// Kabin factory-nya padat tanpa interior: karakter "di dalam" akan menembus atap/kaca.
const OPAQUE_CABIN = new Set(['sedan', 'suv', 'bus', 'truk', 'helikopter', 'pesawat']);
const SEATED_ANIMS = new Set(['sit', 'ride', 'ride_talk']);
const CONTACT_ANIMS = new Set(['hold_hand', 'hold_hand_l', 'hold_hand_r']);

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
    if (o.assetId !== 'ruang_tamu_kerja' && o.assetId !== 'gubuk_tua' && o.assetId !== 'buku_tua' && o.assetId !== 'interior_gubuk' && o.assetId !== 'surat_kuno' && o.assetId !== 'altar_pemujaan' && !ExtraFactories[o.assetId] && !resolveFactory(o.assetId, o.source)) errors.push(`aset tidak ditemukan: ${o.assetId}${o.source ? ' (source: ' + o.source + ')' : ''}`);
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

  // Pose objek pada t (untuk mount & cek jok).
  const objPoseAt = (o, t) => {
    const st = evaluateTrack(o.keyframes?.length ? o.keyframes : [{ time: 0, pos: o.pos || [0, 0, 0], rot: o.rot || [0, 0, 0], scale: o.scale || [1, 1, 1] }], t);
    return { pos: st?.pos || [0, 0, 0], rotY: st?.rot ? st.rot[1] : 0, scale: st?.scale || [1, 1, 1] };
  };
  const proportionsOf = (c) => {
    const cfg = { ...(CASTS[c.castId]?.config || {}), ...(c.config || {}) };
    return computeProportions({ gender: cfg.gender || 'laki', age: cfg.age || 'dewasa', bodyType: cfg.bodyType || 'normal' });
  };
  // Posisi dunia karakter bermount pada t — meniru perhitungan controller (SEAT_MOUNTS).
  const mountPoseAt = (c, t) => {
    const m = c.mount;
    if (!m) return null;
    const matches = merged.objects.filter((o) => o.assetId === m.assetId);
    const target = matches[m.index || 0];
    if (!target) return null;
    const op = objPoseAt(target, t);
    let local = null;
    if (Array.isArray(m.offset)) {
      local = m.offset;
    } else {
      const preset = SEAT_MOUNTS[m.assetId]?.[m.seat || 'driver'];
      if (preset) {
        const pr = proportionsOf(c);
        const sitOffset = pr.heightScale * (pr.legLength * 0.54 + 0.12);
        local = [preset.pos[0], preset.seatTopY + (0.04 - sitOffset) / (op.scale[1] || 1), preset.pos[2]];
      }
    }
    if (!local) return null;
    const [lx, ly, lz] = [local[0] * op.scale[0], local[1] * op.scale[1], local[2] * op.scale[2]];
    const cos = Math.cos(op.rotY), sin = Math.sin(op.rotY);
    return {
      xz: [op.pos[0] + lx * cos + lz * sin, op.pos[2] - lx * sin + lz * cos],
      y: op.pos[1] + ly,
      rotY: op.rotY + (m.rotY || 0),
    };
  };

  // Arah hadap dialog: pada saat dua karakter sama-sama 'talk', selisih rotY terhadap arah ke pasangan.
  const poseAt = (c, t) => {
    const mp = mountPoseAt(c, t);
    if (mp) return { pos: [mp.xz[0], mp.y, mp.xz[1]], rotY: mp.rotY };
    const st = evaluateTrack(c.keyframes?.length ? c.keyframes : [{ time: 0, pos: c.pos || [0, 0, 0], rot: c.rot || [0, 0, 0], scale: [1, 1, 1] }], t);
    return { pos: st?.pos || [0, 0, 0], rotY: st?.rot ? st.rot[1] : 0 };
  };
  const animAt = (c, t) => activeStepTrack((c.tracks || []).slice().sort((a, b) => a.time - b.time), t)?.animation || 'idle';

  // Staging kendaraan: mount harus menunjuk kendaraan yang ada; preset jok harus dikenal;
  // kabin opaque tidak boleh dipakai interior; pose duduk manual harus tepat di jok motor.
  for (const c of chars) {
    const label = c.castId || 'karakter';
    if (c.mount) {
      const matches = merged.objects.filter((o) => o.assetId === c.mount.assetId);
      if (!matches.length) errors.push(`${label}: mount assetId tidak ada di scene: ${c.mount.assetId}`);
      else if (!Array.isArray(c.mount.offset) && !SEAT_MOUNTS[c.mount.assetId]?.[c.mount.seat || 'driver']) {
        warnings.push(`${label}: preset jok tidak dikenal untuk ${c.mount.assetId} — pakai "offset" lokal manual`);
      }
      if (OPAQUE_CABIN.has(c.mount.assetId)) {
        warnings.push(`${label}: mount ke kabin opaque (${c.mount.assetId}) — factory tanpa interior, karakter menembus atap/kaca; pakai motor atau staging eksterior`);
      }
    }
    const seatTimes = [...new Set((c.tracks || []).map((tr) => tr.time))].sort((a, b) => a - b);
    for (const t of seatTimes) {
      const anim = animAt(c, t);
      if (!SEATED_ANIMS.has(anim)) continue;
      const pose = poseAt(c, t);
      if (!c.mount) {
        let best = null;
        for (const o of merged.objects.filter((x) => x.assetId === 'motor')) {
          const op = objPoseAt(o, t);
          const pr = proportionsOf(c);
          const sitOffset = pr.heightScale * (pr.legLength * 0.54 + 0.12);
          for (const preset of Object.values(SEAT_MOUNTS.motor)) {
            const ly = preset.seatTopY + (0.04 - sitOffset) / (op.scale[1] || 1);
            const lx = preset.pos[0] * op.scale[0], lz = preset.pos[2] * op.scale[2], wy = ly * op.scale[1];
            const cos = Math.cos(op.rotY), sin = Math.sin(op.rotY);
            const exp = [op.pos[0] + lx * cos + lz * sin, op.pos[1] + wy, op.pos[2] - lx * sin + lz * cos];
            const d = Math.hypot(pose.pos[0] - exp[0], pose.pos[2] - exp[2]);
            if (!best || d < best.d) best = { d, dy: Math.abs(pose.pos[1] - exp[1]) };
          }
        }
        if (best && (best.d > 0.45 || best.dy > 0.22)) {
          warnings.push(`t=${t}s: ${label} pose ${anim} tanpa mount dan tidak tepat di jok motor (jarak ${best.d.toFixed(2)}m, selisih tinggi ${best.dy.toFixed(2)}m) — pakai "mount" agar ikut kendaraan`);
        }
      }
      for (const o of merged.objects.filter((x) => OPAQUE_CABIN.has(x.assetId))) {
        const op = objPoseAt(o, t);
        const d = Math.hypot(pose.pos[0] - op.pos[0], pose.pos[2] - op.pos[2]);
        if (d < 2.2) warnings.push(`t=${t}s: ${label} duduk di dekat kabin opaque (${o.assetId}) — karakter akan menembus atap/kaca; pindah ke motor/eksterior`);
      }
    }
  }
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

  // Jarak dialog: saat salah satu bicara (talk/ride_talk), jarak antar-origin harus masuk akal.
  // Normal 1,4–2,4m; <0,65 badan menembus; >3,4 terlalu jauh untuk dialog biasa (harus wide/teriak).
  // Pasangan yang sama-sama menumpang kendaraan yang sama dikecualikan (jarak duduk tandem).
  for (let i = 0; i < chars.length; i++) {
    for (let j = i + 1; j < chars.length; j++) {
      const a = chars[i], b = chars[j];
      if (a.mount && b.mount && a.mount.assetId === b.mount.assetId) continue;
      const times = new Set();
      for (const c of [a, b]) for (const tr of c.tracks || []) times.add(tr.time);
      for (const t of [...times].sort((x, y) => x - y)) {
        const talking = ['talk', 'ride_talk'].includes(animAt(a, t)) || ['talk', 'ride_talk'].includes(animAt(b, t));
        if (!talking) continue;
        const pa = poseAt(a, t), pb = poseAt(b, t);
        const d = Math.hypot(pa.pos[0] - pb.pos[0], pa.pos[2] - pb.pos[2]);
        const la = a.castId || 'karakter', lb = b.castId || 'karakter';
        if (d < 0.65) warnings.push(`t=${t}s: ${la}–${lb} terlalu dekat untuk dialog (${d.toFixed(2)}m) — badan akan menembus; renggangkan ke ≥0,7m (normal 1,4–2,4m)`);
        else if (d > 3.4) warnings.push(`t=${t}s: ${la}–${lb} terlalu jauh untuk dialog biasa (${d.toFixed(2)}m) — pakai shot wide/teriak atau rapatkan ke ≤3,4m`);
      }
    }
  }

  // Kontak tangan: hold_hand berhadapan (dewasa–dewasa ±1,0m) atau hold_hand_l/r berdampingan
  // searah (nenek–cucu ±0,8–0,95m). Di luar rentang tangan tidak bertemu atau badan menembus.
  for (let i = 0; i < chars.length; i++) {
    for (let j = i + 1; j < chars.length; j++) {
      const a = chars[i], b = chars[j];
      const times = new Set();
      for (const c of [a, b]) for (const tr of c.tracks || []) times.add(tr.time);
      for (const t of [...times].sort((x, y) => x - y)) {
        const aa = animAt(a, t), ab = animAt(b, t);
        let range = null;
        if (aa === 'hold_hand' && ab === 'hold_hand') range = [0.45, 1.25];
        else if (new Set([aa, ab]).size === 2 && aa.startsWith('hold_hand_') && ab.startsWith('hold_hand_')) range = [0.55, 1.05];
        if (!range) continue;
        const pa = poseAt(a, t), pb = poseAt(b, t);
        const d = Math.hypot(pa.pos[0] - pb.pos[0], pa.pos[2] - pb.pos[2]);
        const la = a.castId || 'karakter', lb = b.castId || 'karakter';
        if (d < range[0]) warnings.push(`t=${t}s: ${la}–${lb} kontak tangan terlalu dekat (${d.toFixed(2)}m) — badan menembus; renggangkan sampai tangan bertemu (±0,85–1,0m)`);
        else if (d > range[1]) warnings.push(`t=${t}s: ${la}–${lb} kontak tangan terlalu jauh (${d.toFixed(2)}m) — tangan tidak bertemu; rapatkan sampai ±0,85–1,0m`);
      }
    }
  }

  // Lokomosi: kecepatan lintasan keyframe harus cocok dengan kecepatan langkah pose
  // (walk/run) dan arah gerak harus searah hadap — kalau tidak, kaki selip (skating)
  // atau moonwalk. Parameter penghitung meniru pose.js persis.
  const locomotionSpeed = (c, anim) => {
    const cfg = { ...(CASTS[c.castId]?.config || {}), ...(c.config || {}) };
    const age = cfg.age || 'dewasa';
    const p = proportionsOf(c);
    const L = (p.legLength + 0.12) * p.heightScale;
    const params = anim === 'run'
      ? { rad: age === 'tua' ? 6.4 : age === 'anak' ? 10.5 : 9.2, swing: age === 'tua' ? 0.62 : 0.95 }
      : { rad: age === 'tua' ? 4.2 : age === 'anak' ? 7.2 : 5.8, swing: age === 'tua' ? 0.38 : 0.62 };
    return 4 * L * Math.sin(params.swing) * (params.rad / (2 * Math.PI));
  };
  for (const c of chars) {
    if (c.mount) continue;
    const label = c.castId || 'karakter';
    const kfs = (c.keyframes || []).slice().sort((a, b) => a.time - b.time);
    for (let k = 0; k < kfs.length - 1; k++) {
      const t0 = kfs[k].time, t1 = kfs[k + 1].time, dt = t1 - t0;
      if (dt < 0.3) continue;
      const anim = animAt(c, (t0 + t1) / 2);
      const p0 = poseAt(c, t0), p1 = poseAt(c, t1);
      const dx = p1.pos[0] - p0.pos[0], dz = p1.pos[2] - p0.pos[2];
      const dist = Math.hypot(dx, dz);
      if (dist < 0.8) continue; // langkah merayap/geser kecil dikecualikan
      const speed = dist / dt;
      if (anim === 'walk' || anim === 'run') {
        const exp = locomotionSpeed(c, anim);
        const ratio = speed / exp;
        if (ratio < 0.55 || ratio > 1.55) {
          warnings.push(`t=${t0}s: ${label} ${anim} kecepatan lintasan ${speed.toFixed(2)} m/s vs langkah ${exp.toFixed(2)} m/s (rasio ${ratio.toFixed(2)}) — kaki selip; samakan jarak/Δt segmen ini dengan kecepatan langkahnya`);
        }
        const velDir = Math.atan2(dx, dz);
        const faceDiff = Math.abs(normAngle(poseAt(c, t0 + 0.01).rotY - velDir));
        if (faceDiff > 0.65) warnings.push(`t=${t0}s: ${label} ${anim} arah gerak ≠ arah hadap (selisih ${Math.round(faceDiff * 57.3)}°) — hadapkan rotY ke arah lintasan`);
      } else if (anim === 'talk' && speed > 1.0) {
        warnings.push(`t=${t0}s: ${label} bicara (talk) sambil bergerak ${speed.toFixed(2)} m/s — pose talk berkaki diam akan selip; pakai walk/run atau berhenti dulu untuk bicara`);
      }
    }
  }

  // Framing visual: proyeksikan kepala karakter ke frame kamera pada sampel tiap shot.
  // Pembicara/pelaku (talk/eat/fight/cry) harus di dalam frame; kepala tidak boleh terpotong di tengah shot.
  const frameShots = shots.length ? shots : (scene.cameraKeyframes ? [{ time: 0, end: scene.duration || 8, cameraKeyframes: scene.cameraKeyframes, follow: scene.follow, framing: scene.framing, subject: scene.subject }] : []);
  const aspect = (scene.width || 1080) / (scene.height || 1920);
  const heightOf = (c) => {
    const p = proportionsOf(c);
    return p.heightScale * ((p.legLength + 0.12) + 0.05 + p.torsoHeight * 0.96 + (0.56 + 0.58) * p.headScale);
  };
  // Tinggi di atas origin saat duduk/berkendara (pinggul turun -legLength×0,46×heightScale).
  const seatedTopOf = (c) => {
    const p = proportionsOf(c);
    return p.heightScale * (p.legLength * 0.54 + 0.12) + p.heightScale * (p.torsoHeight * 0.96 + (0.56 + 0.58) * p.headScale);
  };
  // Follow kamera: pos/target keyframe adalah offset dari karakter yang diikuti
  // (meniru controller). Terapkan sebelum proyeksi framing & cue.
  const resolveFollowChar = (followDef) => {
    if (!followDef) return null;
    return typeof followDef.character === 'number'
      ? chars[followDef.character]
      : chars.find((x) => x.castId === followDef.character);
  };
  const applyFollow = (st, followDef, t) => {
    if (!st?.pos || !followDef) return st;
    const c = resolveFollowChar(followDef);
    if (!c) return st;
    const fp = poseAt(c, Math.max(0, t - (followDef.lag || 0))).pos;
    return {
      ...st,
      pos: [st.pos[0] + fp[0], st.pos[1] + fp[1], st.pos[2] + fp[2]],
      target: st.target ? [st.target[0] + fp[0], st.target[1] + fp[1], st.target[2] + fp[2]] : st.target,
    };
  };
  for (const shot of frameShots) {
    const fd = shot.follow || scene.follow;
    if (fd && !resolveFollowChar(fd)) warnings.push(`shot t=${shot.time ?? 0}s: follow karakter "${fd.character}" tidak ditemukan di characters`);
  }

  for (const shot of frameShots) {
    const t0 = shot.time ?? 0;
    const t1 = shot.end ?? (scene.duration || 8);
    const samples = t1 - t0 > 0.5 ? [t0 + 0.05, (t0 + t1) / 2, t1 - 0.05] : [(t0 + t1) / 2];
    for (const t of samples) {
      const camState = applyFollow(evaluateTrack(shot.cameraKeyframes, t), shot.follow || scene.follow, t);
      if (!camState?.pos) continue;
      const fov = camState.fov ?? (camState.lens ? LENS_FOV[camState.lens] : undefined) ?? shot.fov ?? (shot.lens ? LENS_FOV[shot.lens] : undefined) ?? 45;
      const cam = new THREE.PerspectiveCamera(fov, aspect, 0.1, 300);
      cam.position.set(...camState.pos);
      cam.lookAt(...(camState.target || [0, 1.3, 0]));
      cam.updateMatrixWorld();
      // Anti-reveal sumur: kamera tinggi & dekat ke mulut sumur = mengintip ke dalam (dilarang
      // kecuali POV yang disengaja untuk beat itu). Lihat sinematografi.md §13.
      for (const o of merged.objects.filter((x) => x.assetId === 'sumur_jago')) {
        const op = objPoseAt(o, t);
        const dh = Math.hypot(camState.pos[0] - op.pos[0], camState.pos[2] - op.pos[2]);
        if (dh < 1.8 && camState.pos[1] > op.pos[1] + 0.9 * (op.scale[1] || 1)) {
          warnings.push(`t=${t.toFixed(1)}s: kamera mengintip ke mulut sumur (anti-reveal) — turunkan kamera ke setinggi mata atau jauhkan; hanya POV disengaja yang boleh`);
        }
      }
      const isMid = Math.abs(t - (t0 + t1) / 2) < 0.01;
      for (const c of chars) {
        const pose = poseAt(c, t);
        const anim = animAt(c, t);
        const seated = SEATED_ANIMS.has(anim);
        const h = seated ? seatedTopOf(c) : heightOf(c);
        const label = c.castId || 'karakter';
        const headC = new THREE.Vector3(pose.pos[0], pose.pos[1] + h * (seated ? 0.94 : 0.82), pose.pos[2]).project(cam);
        const headT = new THREE.Vector3(pose.pos[0], pose.pos[1] + h, pose.pos[2]).project(cam);
        if (isMid && Math.abs(headC.x) <= 1.1 && Math.abs(headC.y) <= 1.1 && headT.y > 1.02) warnings.push(`t=${t.toFixed(1)}s: kepala ${label} terpotong di tengah shot`);
        // Tag framing eksplisit (sinematografi §17): shot.framing = "full-body" | "feet"
        // (+ shot.subject = castId/indeks subjek; default karakter pertama).
        if (isMid && shot.framing) {
          const isSubject = shot.subject === undefined
            ? chars.indexOf(c) === 0
            : (typeof shot.subject === 'number' ? chars.indexOf(c) === shot.subject : c.castId === shot.subject);
          if (isSubject) {
            const footP = new THREE.Vector3(pose.pos[0], pose.pos[1] + 0.05, pose.pos[2]).project(cam);
            if (shot.framing === 'full-body' && (headT.y > 1.02 || footP.y < -1.02)) {
              warnings.push(`t=${t.toFixed(1)}s: framing full-body tapi ${label} tidak utuh di frame (kepala/kaki keluar) — mundurkan kamera atau ganti tag framing`);
            }
            if (shot.framing === 'feet' && (Math.abs(footP.x) > 1.05 || Math.abs(footP.y) > 1.05 || footP.z > 1)) {
              warnings.push(`t=${t.toFixed(1)}s: framing feet tapi kaki ${label} di luar frame — dekatkan/ikuti kamera ke kaki atau ganti tag`);
            }
          }
        }
        if (['talk', 'eat', 'fight', 'cry', 'ride_talk', 'run'].includes(anim) && (Math.abs(headC.x) > 1.12 || Math.abs(headC.y) > 1.12 || headC.z > 1)) {
          warnings.push(`t=${t.toFixed(1)}s: ${label} sedang ${anim} tapi di luar frame`);
        }
      }
    }
  }

  // Cue narasi: penyebutan karakter di narasi tidak otomatis berarti tampil di frame.
  // Scene boleh mendeklarasikan narrationCues: [{t, character, onScreen, text?}]
  // onScreen:true  -> karakter wajib di dalam frame pada t itu.
  // onScreen:false -> off-screen yang disengaja (sudah established / ditahan / masa lalu).
  // tanpa onScreen -> keputusan belum dibuat, ditandai. (sinematografi.md §15)
  if (Array.isArray(scene.narrationCues)) {
    const sortedShots = [...shots].sort((a, b) => a.time - b.time);
    const camAt = (t) => {
      if (sortedShots.length) {
        let shot = sortedShots[0];
        for (const s of sortedShots) { if (t >= s.time) shot = s; else break; }
        const st = applyFollow(evaluateTrack(shot.cameraKeyframes, t), shot.follow || scene.follow, t);
        return { st, fov: st?.fov ?? (st?.lens ? LENS_FOV[st.lens] : undefined) ?? shot.fov ?? (shot.lens ? LENS_FOV[shot.lens] : 45) };
      }
      const st = applyFollow(evaluateTrack(scene.cameraKeyframes, t), scene.follow, t);
      return { st, fov: st?.fov ?? (st?.lens ? LENS_FOV[st.lens] : 45) };
    };
    for (const cue of scene.narrationCues) {
      if (typeof cue?.t !== 'number') { warnings.push('cue narasi tanpa field t'); continue; }
      if (!cue.character) continue;
      const c = chars.find((x) => x.castId === cue.character || x.config?.name === cue.character);
      if (!c) { warnings.push(`cue t=${cue.t}s: narasi menyebut "${cue.character}" tapi karakter itu tidak ada di scene.characters`); continue; }
      if (cue.onScreen === undefined) {
        warnings.push(`cue t=${cue.t}s: penyebutan ${cue.character} belum diputuskan onScreen true/false (sinematografi §15)`);
        continue;
      }
      if (!cue.onScreen) continue; // off-screen disengaja: bukan kesalahan
      const { st, fov } = camAt(cue.t);
      if (!st?.pos) continue;
      const cam = new THREE.PerspectiveCamera(fov, aspect, 0.1, 300);
      cam.position.set(...st.pos);
      cam.lookAt(...(st.target || [0, 1.3, 0]));
      cam.updateMatrixWorld();
      const anim = animAt(c, cue.t);
      const seated = SEATED_ANIMS.has(anim);
      const h = seated ? seatedTopOf(c) : heightOf(c);
      const pose = poseAt(c, cue.t);
      const headC = new THREE.Vector3(pose.pos[0], pose.pos[1] + h * (seated ? 0.94 : 0.82), pose.pos[2]).project(cam);
      if (Math.abs(headC.x) > 1.12 || Math.abs(headC.y) > 1.12 || headC.z > 1) {
        warnings.push(`cue t=${cue.t}s: narasi menyebut ${cue.character} (onScreen) tapi karakter di luar frame — tampilkan sekarang atau tandai off-screen disengaja`);
      }
    }
  }

  if (errors.length) anyFail = true;
  console.log(`${errors.length ? 'FAIL' : warnings.length ? 'WARN' : 'PASS'} ${file}`);
  for (const e of errors) console.log('  ✘ ' + e);
  for (const w of warnings) console.log('  ! ' + w);
}

process.exit(anyFail ? 1 : 0);
