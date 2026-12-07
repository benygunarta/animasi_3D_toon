// Controller scene deterministik Beny Animasi Style — dipakai dua jalur:
// 1) renderer browser biasa (src/main.js + scripts/render.mjs -> PNG -> ffmpeg)
// 2) Remotion (remotion/src/BenyScene.tsx: setTime(frame/fps) lalu canvas disalin ke tekstur komposisi)
// Satu-satunya kontrak: setTime(t) monoton dari 0 (pose & animFn adalah simulasi langkah tetap).
import * as THREE from 'three';
import {
  createToonGradientTexture, createCartoonOutlineMaterial,
  buildCharacterRig, createSharedGeometries, computeProportions,
} from './character.js';
import { resolveFactory, setSharedToonMaterials, applyInvertedOutlines, setFaunaExpression } from './assets.js';
import { ExtraFactories } from './assets-extra.js';
import { buildRuangTamuKerja, setRoomMaterials, getAnimatedLeaves } from './assets-room.js';
import { buildGubukTua, setGubukMaterials, getGubukAnimated } from './assets-gubuk.js';
import { buildBukuTua, setBukuMaterials, getBukuAnimated } from './assets-book.js';
import { buildInteriorGubuk, setInteriorMaterials, getInteriorAnimated } from './assets-interior.js';
import { buildSuratKuno, setSuratMaterials, getSuratAnimated } from './assets-surat.js';
import { buildAltarPemujaan, setAltarMaterials, getAltarAnimated } from './assets-altar.js';
import { CASTS } from './cast.js';
import { CharacterPose } from './pose.js';
import { evaluateTrack, activeStepTrack } from './timeline.js';
import { CAMERA_LIBRARY } from './cameras/index.js';
import { LOCATION_LIBRARY } from './locations/index.js';

// Tempat latar per file: scene menyebut "location": "<nama>" (atau {ref, ...override}).
// Field scene selalu menang atas lokasi; objek scene ditambahkan di atas objek lokasi.
function resolveLocation(sceneJson) {
  const locRef = typeof sceneJson.location === 'string' ? sceneJson.location : sceneJson.location?.ref;
  if (!locRef) return sceneJson;
  const base = LOCATION_LIBRARY[locRef];
  if (!base) throw new Error('Tempat latar tidak ditemukan di registry: ' + locRef);
  const overrides = (sceneJson.location && typeof sceneJson.location === 'object') ? sceneJson.location : {};
  const { ref, ...rest } = overrides;
  const merged = { ...base, ...rest, ...sceneJson };
  merged.objects = [...(base.objects || []), ...(sceneJson.objects || [])];
  if (sceneJson.shots === undefined && base.shots) merged.shots = base.shots;
  delete merged.location;
  return merged;
}

// Sudut kamera per file: scene menyebut nama (string) atau { ref, ...override };
// shot inline lama tetap diterima apa adanya.
function resolveSceneShots(shots) {
  if (!Array.isArray(shots)) return shots;
  return shots.map((entry) => {
    if (typeof entry === 'string') {
      const shot = CAMERA_LIBRARY[entry];
      if (!shot) throw new Error('Sudut kamera tidak ditemukan di registry: ' + entry);
      return { ...shot };
    }
    if (entry && typeof entry === 'object' && entry.ref) {
      const base = CAMERA_LIBRARY[entry.ref];
      if (!base) throw new Error('Sudut kamera tidak ditemukan di registry: ' + entry.ref);
      const { ref, ...overrides } = entry;
      return { ...base, ...overrides };
    }
    return entry;
  });
}

const LENS_FOV = { wide: 62, normal: 42, tele: 26 };

// Titik duduk kendaraan (koordinat lokal factory, sebelum scale penempatan).
// seatTopY = permukaan jok; pos = [x, dihitung, z] posisi origin karakter (bukan pinggul).
// Y origin dihitung di poseCharacter: seatTopY + (0.04 − sitOffset) / scaleY kendaraan,
// dengan sitOffset = heightScale×(legLength×0,54 + 0,12) — tinggi pinggul pose duduk
// di atas origin karakter. offset pinggul +0,04 supaya pinggul tidak menembus jok.
// Motor (factory studio): jok box y=1,24±0,08 (atas 1,32) menjangkau z −0,725..0,225;
// stang di z=0,65. Driver duduk agak ke depan, penumpang di belakangnya.
// JANGAN tambah sedan/suv/bus/truk di sini: kabin factory-nya padat tanpa interior
// (karakter di dalamnya menembus atap/kaca) — mobil hanya properti eksterior (lihat sinematografi.md §10.2).
const SEAT_MOUNTS = {
  motor: {
    driver: { seatTopY: 1.32, pos: [0, 0, 0.02] },
    passenger: { seatTopY: 1.32, pos: [0, 0, -0.7] },
  },
};

// Palet partikel fauna (dari dynamic_expression_motion_export_code_sync.html):
// mode -> warna/ukuran/kecepatan vertikal/sebaran. `auto` memetakan dari ekspresi objek.
const PARTICLE_PALETTES = {
  sparkles: { color: '#fde047', size: 0.14, speedY: 0.55, spread: 0.35 },
  confetti: { color: '#38bdf8', size: 0.17, speedY: 0.85, spread: 0.75 },
  anger:    { color: '#ef4444', size: 0.18, speedY: 1.15, spread: 0.55 },
  tears:    { color: '#60a5fa', size: 0.13, speedY: -0.95, spread: 0.25 },
  sweat:    { color: '#bae6fd', size: 0.13, speedY: -0.75, spread: 0.35 },
  shock:    { color: '#fb923c', size: 0.19, speedY: 1.35, spread: 0.95 },
  hearts:   { color: '#f472b6', size: 0.17, speedY: 0.75, spread: 0.45 },
  stars:    { color: '#c084fc', size: 0.16, speedY: 0.45, spread: 0.65 },
};
const EXPRESSION_PARTICLE = {
  happy: 'sparkles', laugh: 'confetti', playful: 'confetti', love: 'hearts',
  angry: 'anger', disgusted: 'anger', sad: 'tears', scared: 'shock',
  scream: 'shock', surprised: 'shock', dizzy: 'stars', sleepy: 'stars', suspicious: 'sparkles',
};

// Partikel fauna deterministik: posisi adalah fungsi murni t (posisi dasar seeded),
// bukan akumulasi dt seperti loop studio asalnya.
function createParticles(mode, seed) {
  const cfg = PARTICLE_PALETTES[mode];
  const count = 90;
  const rng = mulberry32(seed);
  const base = new Float32Array(count * 3);
  for (let n = 0; n < count; n++) {
    const angle = rng() * Math.PI * 2;
    const radius = 0.6 + rng() * 2.4;
    base[n * 3] = Math.cos(angle) * radius;
    base[n * 3 + 1] = 0.4 + rng() * 3.2;
    base[n * 3 + 2] = Math.sin(angle) * radius;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3));
  const mat = new THREE.PointsMaterial({ color: cfg.color, size: cfg.size, transparent: true, opacity: 0.9, depthWrite: false });
  const points = new THREE.Points(geo, mat);
  points.userData = { cfg, base, mode };
  points.frustumCulled = false;
  return points;
}

function updateParticles(points, t) {
  const { cfg, base, mode } = points.userData;
  const posAttr = points.geometry.attributes.position;
  const arr = posAttr.array;
  const count = arr.length / 3;
  for (let n = 0; n < count; n++) {
    const idx = n * 3;
    const phase = n * 0.73;
    if (mode === 'stars') {
      const ang = t * 1.4 + phase;
      const rad = 1.15 + (n % 4) * 0.28;
      arr[idx] = Math.cos(ang) * rad;
      arr[idx + 1] = 2.1 + Math.sin(t * 2.2 + phase) * 0.35;
      arr[idx + 2] = Math.sin(ang) * rad;
    } else {
      arr[idx] = base[idx] + Math.sin(t * 2.1 + phase) * cfg.spread * 0.35;
      const yRaw = base[idx + 1] + cfg.speedY * t;
      arr[idx + 1] = 0.25 + (((yRaw - 0.25) % 3.55) + 3.55) % 3.55;
      arr[idx + 2] = base[idx + 2] + Math.cos(t * 1.9 + phase) * cfg.spread * 0.35;
    }
  }
  posAttr.needsUpdate = true;
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeInOut = (u) => { u = clamp01(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
// Noise deterministik halus untuk handheld (fungsi t murni, tanpa Math.random).
function noise1(t) {
  return Math.sin(t * 12.9898) * 0.5 + Math.sin(t * 7.233 + 0.7) * 0.3 + Math.sin(t * 23.17 + 1.7) * 0.2;
}
function rotateAroundY(posArr, targetArr, angleRad) {
  const target = new THREE.Vector3(...targetArr);
  const v = new THREE.Vector3(...posArr).sub(target);
  v.applyAxisAngle(new THREE.Vector3(0, 1, 0), angleRad);
  return target.add(v).toArray();
}

// Rig lighting bernama (lihat references/sinematografi.md §5 di skill).
// Diterapkan SETELAH backdrop (backdrop mengatur bg/fog); override per-lampu di scene menang.
const LIGHTING_RIGS = {
  studio_clean:    { ambient: { color: '#ffffff', intensity: 0.45 }, hemi: { sky: '#e0f2fe', ground: '#1e293b', intensity: 0.55 }, key: { color: '#fffbeb', intensity: 1.25, pos: [18, 28, 16] }, rim: { color: '#38bdf8', intensity: 0.85, pos: [-18, 14, -20] }, exposure: 1.08 },
  day_soft:        { ambient: { color: '#ffffff', intensity: 0.7 },  hemi: { sky: '#e0f2fe', ground: '#475569', intensity: 0.95 }, key: { color: '#ffffff', intensity: 1.15, pos: [10, 26, 14] }, rim: { color: '#bae6fd', intensity: 0.5, pos: [-14, 10, -16] }, exposure: 1.05 },
  golden_hour:     { ambient: { color: '#fdba74', intensity: 0.3 },  hemi: { sky: '#fdba74', ground: '#451a03', intensity: 0.5 },  key: { color: '#fb923c', intensity: 1.5, pos: [-22, 9, 10] },  rim: { color: '#f472b6', intensity: 1.0, pos: [18, 8, -18] },  exposure: 1.12 },
  night_moody:     { ambient: { color: '#93c5fd', intensity: 0.12 }, hemi: { sky: '#1e3a8a', ground: '#050918', intensity: 0.3 },  key: { color: '#93c5fd', intensity: 0.6, pos: [-10, 20, -15] }, rim: { color: '#38bdf8', intensity: 0.9, pos: [14, 6, -16] },  exposure: 0.95 },
  horror:          { ambient: { color: '#c084fc', intensity: 0.35 }, hemi: { sky: '#4c1d95', ground: '#090412', intensity: 0.25 }, key: { color: '#fda4af', intensity: 1.05, pos: [6, 7, 5] },    rim: { color: '#dc2626', intensity: 1.25, pos: [-8, 5, -10] },  exposure: 0.95, flicker: 0.15 },
  noir:            { ambient: { color: '#ffffff', intensity: 0.08 }, hemi: { sky: '#cbd5e1', ground: '#0f172a', intensity: 0.12 }, key: { color: '#ffffff', intensity: 1.7, pos: [-16, 10, 8] },  rim: { color: '#ffffff', intensity: 0.7, pos: [12, 4, -14] },   exposure: 1.0 },
  neon:            { ambient: { color: '#1e1b4b', intensity: 0.5 },  hemi: { sky: '#8b5cf6', ground: '#164e63', intensity: 0.4 },  key: { color: '#22d3ee', intensity: 1.1, pos: [-14, 8, 10] },  rim: { color: '#f472b6', intensity: 1.3, pos: [16, 6, -12] },   exposure: 1.1 },
  greenscreen_even:{ ambient: { color: '#ffffff', intensity: 1.0 },  hemi: { sky: '#ffffff', ground: '#ffffff', intensity: 1.0 },  key: { color: '#ffffff', intensity: 1.0, pos: [0, 20, 10] },    rim: { color: '#ffffff', intensity: 0.3, pos: [-12, 8, -12] },  exposure: 1.0, shadows: false },
};

// RNG seeded (mulberry32) — posisi partikel atmosfer deterministik, tanpa Math.random.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6D2B79F5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createSceneController(sceneJsonIn, canvas) {
  const sceneJson = resolveLocation(sceneJsonIn);
  const width = sceneJson.width || 1080;
  const height = sceneJson.height || 1920;
  const fps = sceneJson.fps || 30;
  const duration = sceneJson.duration || 8;
  const resolvedShots = resolveSceneShots(sceneJson.shots);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const tm = sceneJson.renderer?.toneMapping || 'aces';
  renderer.toneMapping = tm === 'aces' ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
  renderer.toneMappingExposure = sceneJson.renderer?.exposure ?? 1.08;

  const threeScene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(sceneJson.camera?.fov || 45, width / height, 0.1, 300);

  const lights = {};
  let gradientMap, sharedOutlineMat, geometries;
  let activeFlicker = 0;
  let baseKeyIntensity = 1.25;
  const atmosphereRefs = { rays: [], motes: null, mist: [] };

  function disposeGroup(group, { disposeGeometry }) {
    group.traverse((child) => {
      if (child.isPoints) {
        child.geometry.dispose();
        child.material.dispose();
      }
      if (child.isMesh) {
        if (disposeGeometry) child.geometry.dispose();
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of mats) {
          if (m && m !== sharedOutlineMat) m.dispose();
        }
      }
    });
  }

  function applyBackdrop(spec) {
    const preset = typeof spec === 'string' ? spec : spec?.preset;
    const fogDensity = spec?.fogDensity ?? 0.011;
    const setFog = (color, density) => { threeScene.fog = new THREE.FogExp2(color, density); };
    if (!preset || preset.startsWith('#')) {
      const color = preset || '#090d16';
      threeScene.background = new THREE.Color(color);
      setFog(color, spec?.fogDensity ?? 0.015);
      return null;
    }
    if (preset === 'greenscreen') {
      threeScene.background = new THREE.Color('#00b140');
      setFog('#00b140', 0);
      lights.hemi.intensity = 1.0;
      lights.dir.intensity = 1.1;
      return '#00b140';
    }
    const presets = {
      day:    { bg: '#38bdf8', fog: '#bae6fd', fogMul: 1,    hemi: ['#e0f2fe', 0.85], dir: ['#ffffff', 1.3],  rim: '#7dd3fc' },
      sunset: { bg: '#3b1742', fog: '#fb923c', fogMul: 1.25, hemi: ['#fdba74', 0.72], dir: ['#fb923c', 1.6],  rim: '#f472b6' },
      night:  { bg: '#050918', fog: '#0f172a', fogMul: 1.15, hemi: ['#1e3a8a', 0.48], dir: ['#93c5fd', 0.72], rim: '#38bdf8' },
      mist:   { bg: '#cbd5e1', fog: '#e2e8f0', fogMul: 1, density: 0.026, hemi: ['#e2e8f0', 0.8], dir: ['#f8fafc', 1.1], rim: '#cbd5e1' },
    };
    const p = presets[preset];
    if (!p) throw new Error('Preset backdrop tidak dikenal: ' + preset);
    threeScene.background = new THREE.Color(p.bg);
    setFog(p.fog, (spec?.fogDensity ?? p.density ?? fogDensity) * p.fogMul);
    lights.hemi.color.set(p.hemi[0]); lights.hemi.intensity = p.hemi[1];
    lights.dir.color.set(p.dir[0]); lights.dir.intensity = p.dir[1];
    lights.rim.color.set(p.rim);
    return null;
  }

  function applyLightingRig(spec) {
    if (!spec) return;
    const name = typeof spec === 'string' ? spec : spec.preset;
    const rig = name ? LIGHTING_RIGS[name] : null;
    if (name && !rig) throw new Error('Rig lighting tidak dikenal: ' + name);
    const merged = { ...(rig || {}) };
    if (typeof spec === 'object') {
      for (const k of ['ambient', 'hemi', 'key', 'rim']) if (spec[k]) merged[k] = { ...(merged[k] || {}), ...spec[k] };
      if (spec.exposure !== undefined) merged.exposure = spec.exposure;
      if (spec.shadows !== undefined) merged.shadows = spec.shadows;
      if (spec.flicker !== undefined) merged.flicker = spec.flicker;
    }
    if (merged.ambient) { lights.ambient.color.set(merged.ambient.color); lights.ambient.intensity = merged.ambient.intensity; }
    if (merged.hemi) {
      lights.hemi.color.set(merged.hemi.sky || merged.hemi.color);
      lights.hemi.groundColor.set(merged.hemi.ground || merged.hemi.groundColor || '#1e293b');
      lights.hemi.intensity = merged.hemi.intensity;
    }
    if (merged.key) {
      lights.dir.color.set(merged.key.color);
      lights.dir.intensity = merged.key.intensity;
      if (merged.key.pos) lights.dir.position.set(...merged.key.pos);
      baseKeyIntensity = merged.key.intensity;
    }
    if (merged.rim) {
      lights.rim.color.set(merged.rim.color);
      lights.rim.intensity = merged.rim.intensity;
      if (merged.rim.pos) lights.rim.position.set(...merged.rim.pos);
    }
    lights.dir.castShadow = merged.shadows !== false;
    if (merged.exposure !== undefined) renderer.toneMappingExposure = merged.exposure;
    activeFlicker = merged.flicker || 0;
  }

  function buildAtmosphere(spec, backdropPreset) {
    if (!spec) return;
    const group = new THREE.Group();
    const sunCfg = {
      day:    { pos: [28, 32, -34], color: '#fef08a', glow: '#fde047', rayOpacity: 0.085 },
      sunset: { pos: [30, 13, -36], color: '#fb923c', glow: '#fb923c', rayOpacity: 0.13 },
      night:  { pos: [24, 28, -34], color: '#e0f2fe', glow: '#e0f2fe', rayOpacity: 0.06 },
    }[backdropPreset] || { pos: [28, 32, -34], color: '#fef08a', glow: '#fde047', rayOpacity: 0.085 };

    if (spec.sun !== false) {
      const sunPos = (spec.sun && spec.sun.pos) || sunCfg.pos;
      const sun = new THREE.Mesh(new THREE.SphereGeometry(2.8, 24, 24), new THREE.MeshBasicMaterial({ color: sunCfg.color, fog: false }));
      sun.position.set(...sunPos);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(4.8, 24, 24), new THREE.MeshBasicMaterial({ color: sunCfg.glow, transparent: true, opacity: 0.25, fog: false }));
      glow.position.copy(sun.position);
      group.add(sun, glow);
    }
    if (spec.godRays) {
      const rayConfigs = [
        { pos: [14, 16, -16], rot: [0.25, 0.2, 0.42], rTop: 1.4, rBot: 6.5, h: 36 },
        { pos: [6, 15, -10], rot: [0.22, -0.1, 0.38], rTop: 1.1, rBot: 5.2, h: 34 },
        { pos: [20, 17, -22], rot: [0.28, 0.15, 0.45], rTop: 1.8, rBot: 7.5, h: 38 },
      ];
      rayConfigs.forEach((rc, idx) => {
        const mat = new THREE.MeshBasicMaterial({ color: '#fef9c3', transparent: true, opacity: sunCfg.rayOpacity, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
        const ray = new THREE.Mesh(new THREE.CylinderGeometry(rc.rTop, rc.rBot, rc.h, 20, 1, true), mat);
        ray.position.set(...rc.pos);
        ray.rotation.set(...rc.rot);
        ray.userData.baseOpacity = sunCfg.rayOpacity;
        ray.userData.phase = idx * 1.4;
        atmosphereRefs.rays.push(ray);
        group.add(ray);
      });
    }
    if (spec.motes) {
      const count = typeof spec.motes === 'number' ? spec.motes : 140;
      const rng = mulberry32(spec.seed ?? 1337);
      const positions = new Float32Array(count * 3);
      for (let n = 0; n < count; n++) {
        positions[n * 3] = (rng() - 0.5) * 48;
        positions[n * 3 + 1] = 0.6 + rng() * 16;
        positions[n * 3 + 2] = (rng() - 0.5) * 48;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      atmosphereRefs.motes = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#fef08a', size: 0.22, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending }));
      group.add(atmosphereRefs.motes);
    }
    if (spec.groundMist) {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 128;
      const ctx = cv.getContext('2d');
      const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
      grad.addColorStop(0, 'rgba(255,255,255,0.45)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.18)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
      const tex = new THREE.CanvasTexture(cv);
      const density = threeScene.fog?.density || 0;
      const mistOpacity = Math.min(0.65, density * 18);
      for (let n = 0; n < 18; n++) {
        const mat = new THREE.SpriteMaterial({ map: tex, color: '#e0f2fe', transparent: true, opacity: mistOpacity, depthWrite: false });
        const sprite = new THREE.Sprite(mat);
        const ang2 = (n / 18) * Math.PI * 2;
        const rad = 6 + (n % 3) * 6.5;
        sprite.position.set(Math.cos(ang2) * rad, 1.4 + (n % 3) * 0.7, Math.sin(ang2) * rad);
        sprite.scale.set(14 + (n % 4) * 3, 4.5, 1);
        sprite.visible = density > 0.001;
        sprite.userData.baseX = sprite.position.x;
        sprite.userData.phase = n * 0.7;
        atmosphereRefs.mist.push(sprite);
        group.add(sprite);
      }
    }
    threeScene.add(group);
  }

  function animateAtmosphere(tt) {
    if (atmosphereRefs.motes) atmosphereRefs.motes.rotation.y = tt * 0.02;
    for (const ray of atmosphereRefs.rays) {
      ray.material.opacity = ray.userData.baseOpacity * (0.75 + 0.25 * Math.sin(tt * 0.7 + ray.userData.phase));
    }
    for (const s of atmosphereRefs.mist) {
      s.position.x = s.userData.baseX + Math.sin(tt * 0.3 + s.userData.phase) * 0.8;
    }
  }

  let particleSeedTick = 0;

  function buildObjectState(entry) {
    const holder = new THREE.Group();
    setFaunaExpression(entry.expression || 'happy');
    let group;
    if (entry.assetId === 'ruang_tamu_kerja') {
      group = buildRuangTamuKerja();
    } else if (entry.assetId === 'gubuk_tua') {
      group = buildGubukTua();
    } else if (entry.assetId === 'buku_tua') {
      group = buildBukuTua();
    } else if (entry.assetId === 'interior_gubuk') {
      group = buildInteriorGubuk();
    } else if (entry.assetId === 'surat_kuno') {
      group = buildSuratKuno();
    } else if (entry.assetId === 'altar_pemujaan') {
      group = buildAltarPemujaan();
    } else {
      const factory = ExtraFactories[entry.assetId] || resolveFactory(entry.assetId, entry.source);
      if (!factory) throw new Error('Asset tidak ditemukan: ' + entry.assetId + (entry.source ? ' (source: ' + entry.source + ')' : ''));
      group = factory(entry.color, entry.accentColor);
    }
    applyInvertedOutlines(group, sharedOutlineMat);
    group.traverse((child) => {
      if (child.isMesh && !child.userData.isOutline) {
        child.castShadow = child.userData.noShadow ? false : !(child.material && child.material.transparent);
        child.receiveShadow = true;
      }
    });
    holder.add(group);
    threeScene.add(holder);
    let particles = null;
    const particleMode = entry.particleMode && entry.particleMode !== 'auto'
      ? entry.particleMode
      : (entry.expression ? EXPRESSION_PARTICLE[entry.expression] : null);
    if (particleMode && PARTICLE_PALETTES[particleMode]) {
      particles = createParticles(particleMode, 1337 + (particleSeedTick++) * 131);
      holder.add(particles);
    }
    return {
      entry, holder, group, particles,
      animFn: group.userData.animFn || null,
      lastAnimT: 0,
      keyframes: entry.keyframes || [{ time: 0, pos: entry.pos || [0, 0, 0], rot: entry.rot || [0, 0, 0], scale: entry.scale || [1, 1, 1] }],
    };
  }

  function rebuildObject(state) {
    threeScene.remove(state.holder);
    disposeGroup(state.holder, { disposeGeometry: true });
    const fresh = buildObjectState(state.entry);
    Object.assign(state, fresh);
  }

  function poseObject(state, t) {
    const st = evaluateTrack(state.keyframes, t);
    if (!st) return;
    if (st.pos) state.holder.position.set(...st.pos);
    if (st.rot) state.holder.rotation.set(...st.rot);
    if (st.scale) state.holder.scale.set(...st.scale);
    // Reaksi tubuh per ekspresi (dari loop single-mode fauna asalnya, kini fungsi t murni)
    const expr = state.entry.expression;
    if (expr === 'scared' || expr === 'scream') {
      state.holder.position.x += Math.sin(t * 42) * 0.035;
      state.holder.rotation.z += Math.cos(t * 36) * 0.03;
    } else if (expr === 'laugh') {
      state.holder.position.y += Math.abs(Math.sin(t * 9)) * 0.08;
    } else if (expr === 'dizzy') {
      state.holder.rotation.z += Math.sin(t * 4.5) * 0.12;
    }
    if (state.particles) updateParticles(state.particles, t);
    if (state.entry.assetId === 'ruang_tamu_kerja') {
      getAnimatedLeaves().forEach((leafGrp, index) => {
        leafGrp.rotation.z = Math.sin(t * 1.4 + index * 1.7) * 0.025;
        leafGrp.rotation.x = Math.cos(t * 1.1 + index) * 0.018;
      });
    }
    if (state.entry.assetId === 'gubuk_tua') {
      // Animasi set gubuk sebagai fungsi t murni (versi loop asalnya akumulatif per frame):
      // lentera bergoyang + flicker, daun rumput bergoyang, asap cerobong naik berputar (§11A sumber,
      // tip cerobong di (-1.02, 3.92, -1.12)), kunang-kunang melayang (§11B sumber).
      const G = getGubukAnimated();
      if (G) {
        G.lanternBodyGroup.rotation.z = Math.sin(t * 1.9) * 0.065;
        G.lanternBodyGroup.rotation.x = Math.cos(t * 1.45) * 0.04;
        const flicker = Math.sin(t * 14.0) * 0.16 + Math.cos(t * 23.5) * 0.1 + Math.sin(t * 5.2) * 0.18;
        G.lanternLight.intensity = Math.max(0.6, 3.4 + flicker);
        G.lanternGlass.material.emissiveIntensity = 1.8 + flicker * 0.55;
        for (const item of G.swayingFoliage) {
          item.mesh.rotation.z = Math.sin(t * 1.6 + item.phase) * item.amp;
          item.mesh.rotation.x = Math.cos(t * 1.2 + item.phase) * item.amp * 0.7;
        }
        for (const sp of G.smokePuffs) {
          const p = (sp.progress + t * sp.speed) % 1;
          sp.mesh.position.set(
            -1.02 + Math.sin(p * 4.5 + sp.wobbleOffset) * 0.22 + p * 0.65,
            3.92 + p * 2.75,
            -1.12 + Math.cos(p * 3.8 + sp.wobbleOffset) * 0.18 - p * 0.25,
          );
          sp.mesh.scale.setScalar(Math.max(0.05, 0.35 + Math.sin(p * Math.PI) * 1.15));
          sp.mesh.rotation.y = t * 0.8 + sp.wobbleOffset;
          sp.mesh.rotation.x = t * 0.5;
        }
        const ffPos = G.fireflyGeo.attributes.position.array;
        for (let fi = 0; fi < G.fireflySeeds.length; fi++) {
          const s = G.fireflySeeds[fi];
          ffPos[fi * 3] = s.baseX + Math.sin(t * s.speed + s.phase) * s.radius;
          ffPos[fi * 3 + 1] = s.baseY + Math.cos(t * s.speed * 0.8 + s.phase) * (s.radius * 0.75);
          ffPos[fi * 3 + 2] = s.baseZ + Math.sin(t * s.speed * 1.1 + s.phase * 1.5) * s.radius;
        }
        G.fireflyGeo.attributes.position.needsUpdate = true;
      }
    }
    if (state.entry.assetId === 'buku_tua') {
      // Buku berartikulasi sebagai fungsi t murni dari bookTimeline entri objek:
      // [{time, action:'open'|'close'|'flip'}] — buka/tutup mendekati target secara
      // eksponensial (rate 5,2 sama seperti loop sumber), balik halaman 1/1,45 dtk dengan
      // lengkung prosedural dari posisi dasar. Tanpa timeline: buku terbuka statis.
      const Bk = getBukuAnimated();
      if (Bk) {
        const events = (state.entry.bookTimeline?.length ? [...state.entry.bookTimeline] : [{ time: 0, action: 'open' }]).sort((a, b) => a.time - b.time);
        let prog = 0, target = 0, lastT = 0;
        const flips = [];
        for (const ev of events) {
          if (ev.time > t) break;
          prog = target + (prog - target) * Math.exp(-5.2 * (ev.time - lastT));
          lastT = ev.time;
          if (ev.action === 'open') target = 1;
          else if (ev.action === 'close') target = 0;
          else if (ev.action === 'flip') { target = 1; flips.push(ev.time); }
        }
        prog = target + (prog - target) * Math.exp(-5.2 * (t - lastT));
        const openAngle = prog * (Math.PI * 0.96);
        Bk.frontCoverPivot.rotation.z = openAngle;
        Bk.upperPagePivot.rotation.z = openAngle;
        // Perbaikan porting: pivot sampul sumber lebih tinggi dari blok halaman sehingga
        // sampul yang terbuka mendarat DI ATAS halaman kiri. Turunkan pivot sampul sejiring
        // membuka agar sampul mendarat di bawah blok halaman (seperti buku asli).
        Bk.frontCoverPivot.position.y = 0.3825 - prog * 0.2;
        Bk.claspPivot.rotation.z = Math.min(1.0, prog * 4.0) * 0.75;
        const FLIP_DUR = 1 / 1.45;
        const spreadsLen = Bk.pageTextures.length;
        const completedFlips = flips.filter((ft) => t >= ft + FLIP_DUR).length;
        const activeIdx = flips.findIndex((ft) => t >= ft && t < ft + FLIP_DUR);
        const posArr = Bk.flipGeo.attributes.position.array;
        if (activeIdx >= 0) {
          const p = Math.min(1.0, (t - flips[activeIdx]) * 1.45);
          const easeP = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          Bk.flipPagePivot.rotation.z = easeP * (Math.PI * 0.96);
          Bk.flipPagePivot.visible = true;
          const bendStrength = Math.sin(p * Math.PI) * 0.24;
          for (let vi = 0; vi < posArr.length; vi += 3) {
            const normX = Bk.flipBasePos[vi] / (Bk.pageBlockW - 0.03);
            posArr[vi + 1] = Bk.flipBasePos[vi + 1] + Math.sin(normX * Math.PI) * bendStrength;
          }
          Bk.flipGeo.attributes.position.needsUpdate = true;
          Bk.flipGeo.computeVertexNormals();
          const startSpread = activeIdx % spreadsLen;
          Bk.flipMat.map = Bk.pageTextures[startSpread].right;
          Bk.flipMat.needsUpdate = true;
          Bk.rightPageMat.map = Bk.pageTextures[(startSpread + 1) % spreadsLen].right;
          Bk.rightPageMat.needsUpdate = true;
          Bk.leftPageMat.map = Bk.pageTextures[startSpread].left;
          Bk.leftPageMat.needsUpdate = true;
        } else {
          Bk.flipPagePivot.visible = false;
          const spread = completedFlips % spreadsLen;
          Bk.leftPageMat.map = Bk.pageTextures[spread].left;
          Bk.rightPageMat.map = Bk.pageTextures[spread].right;
          Bk.leftPageMat.needsUpdate = true;
          Bk.rightPageMat.needsUpdate = true;
        }
        const flicker = Math.sin(t * 15.0) * 0.18 + Math.cos(t * 24.0) * 0.12 + Math.sin(t * 6.0) * 0.15;
        Bk.candleLight.intensity = Math.max(0.4, 3.8 + flicker);
        Bk.flameMesh.scale.set(
          1.0 + Math.sin(t * 18.0) * 0.08,
          1.0 + Math.cos(t * 14.0) * 0.14,
          1.0 + Math.sin(t * 18.0) * 0.08,
        );
        Bk.flameMesh.rotation.z = Math.sin(t * 9.0) * 0.08;
        const dPos = Bk.dustGeo.attributes.position.array;
        for (let di = 0; di < Bk.dustSeeds.length; di++) {
          const s = Bk.dustSeeds[di];
          dPos[di * 3] = s.baseX + Math.sin(t * s.speed + s.phase) * s.amp;
          dPos[di * 3 + 1] = s.baseY + Math.cos(t * s.speed * 0.8 + s.phase) * (s.amp * 0.75);
          dPos[di * 3 + 2] = s.baseZ + Math.sin(t * s.speed * 1.1 + s.phase) * s.amp;
        }
        Bk.dustGeo.attributes.position.needsUpdate = true;
      }
    }
    if (state.entry.assetId === 'interior_gubuk') {
      // Lentera meja + api tungku berkelip, nyala api tungku naik-turun, asap tungku, debu cabin —
      // semua fungsi t murni mengikuti rumus loop sumbernya (§12).
      const Ix = getInteriorAnimated();
      if (Ix) {
        const flickerLantern = Math.sin(t * 14.5) * 0.16 + Math.cos(t * 22.0) * 0.1;
        Ix.deskLanternLight.intensity = Math.max(0.4, 3.6 + flickerLantern);
        Ix.lGlass.material.emissiveIntensity = 2.1 + flickerLantern * 0.6;
        const flickerHearth = Math.sin(t * 11.5) * 0.25 + Math.cos(t * 19.0) * 0.18;
        Ix.hearthFireLight.intensity = Math.max(0.5, 4.2 + flickerHearth);
        for (const f of Ix.hearthFlames) {
          f.mesh.scale.y = 0.88 + Math.sin(t * 15.0 + f.phase) * 0.22;
          f.mesh.rotation.z = Math.cos(t * 10.0 + f.phase) * 0.12;
        }
        for (const sp of Ix.hearthSmokePuffs) {
          const p = (sp.progress + t * sp.speed) % 1;
          sp.mesh.position.set(
            1.42 + Math.sin(p * 6.0) * 0.06,
            0.38 + p * 0.98,
            -1.28 + Math.cos(p * 5.0) * 0.05,
          );
          sp.mesh.scale.setScalar(0.35 + Math.sin(p * Math.PI) * 0.75);
        }
        const dPos = Ix.dustGeo.attributes.position.array;
        for (let di = 0; di < Ix.dustSeeds.length; di++) {
          const s = Ix.dustSeeds[di];
          dPos[di * 3] = s.baseX + Math.sin(t * s.speed + s.phase) * s.amp;
          dPos[di * 3 + 1] = s.baseY + Math.cos(t * s.speed * 0.8 + s.phase) * (s.amp * 0.75);
          dPos[di * 3 + 2] = s.baseZ + Math.sin(t * s.speed * 1.1 + s.phase) * s.amp;
        }
        Ix.dustGeo.attributes.position.needsUpdate = true;
      }
    }
    if (state.entry.assetId === 'surat_kuno') {
      // Lipatan surat tiga sebagai fungsi t dari letterTimeline ([{time, action:'fold'|'unfold'}],
      // pendekatan eksponensial rate 5,5 seperti loop sumber). Tanpa timeline: surat terbuka.
      const Sx = getSuratAnimated();
      if (Sx) {
        const events = (state.entry.letterTimeline?.length ? [...state.entry.letterTimeline] : [{ time: 0, action: 'unfold' }]).sort((a, b) => a.time - b.time);
        let fold = 0, target = 0, lastT = 0;
        for (const ev of events) {
          if (ev.time > t) break;
          fold = target + (fold - target) * Math.exp(-5.5 * (ev.time - lastT));
          lastT = ev.time;
          target = ev.action === 'fold' ? 1 : 0;
        }
        fold = target + (fold - target) * Math.exp(-5.5 * (t - lastT));
        const topT = Math.min(1, Math.max(0, fold / 0.65));
        const botT = Math.min(1, Math.max(0, (fold - 0.25) / 0.75));
        const easeTop = topT * topT * (3 - 2 * topT);
        const easeBot = botT * botT * (3 - 2 * botT);
        Sx.topFoldPivot.rotation.x = -easeTop * (Math.PI * 0.972);
        Sx.topFoldPivot.position.y = 0.004 + easeTop * 0.016;
        Sx.bottomFoldPivot.rotation.x = easeBot * (Math.PI * 0.978);
        Sx.bottomFoldPivot.position.y = 0.008 + easeBot * 0.032;
        const flicker = Math.sin(t * 15.0) * 0.18 + Math.cos(t * 24.0) * 0.12 + Math.sin(t * 6.0) * 0.15;
        Sx.candleLight.intensity = Math.max(0.4, 3.8 + flicker);
        Sx.flameMesh.scale.set(
          1.0 + Math.sin(t * 18.0) * 0.08,
          1.0 + Math.cos(t * 14.0) * 0.14,
          1.0 + Math.sin(t * 18.0) * 0.08,
        );
        Sx.flameMesh.rotation.z = Math.sin(t * 9.0) * 0.08;
        const dPos = Sx.dustGeo.attributes.position.array;
        for (let di = 0; di < Sx.dustSeeds.length; di++) {
          const s = Sx.dustSeeds[di];
          dPos[di * 3] = s.baseX + Math.sin(t * s.speed + s.phase) * s.amp;
          dPos[di * 3 + 1] = s.baseY + Math.cos(t * s.speed * 0.8 + s.phase) * (s.amp * 0.75);
          dPos[di * 3 + 2] = s.baseZ + Math.sin(t * s.speed * 1.1 + s.phase) * s.amp;
        }
        Sx.dustGeo.attributes.position.needsUpdate = true;
      }
    }
    if (state.entry.assetId === 'altar_pemujaan') {
      // Nyala lilin pilar berkelip + asap dupa naik berputar — fungsi t mengikuti loop sumbernya (§12).
      const Ax = getAltarAnimated();
      if (Ax) {
        for (const f of Ax.candleFlames) {
          const flick = Math.sin(t * f.speed + f.phase) * 0.14 + Math.cos(t * (f.speed * 1.7) + f.phase) * 0.08;
          f.pivot.scale.set(f.baseScale * (1.0 - flick * 0.45), f.baseScale * (1.0 + flick), f.baseScale * (1.0 - flick * 0.45));
          f.pivot.rotation.z = Math.sin(t * 4.0 + f.phase) * 0.08;
        }
        for (const puff of Ax.smokeWisps) {
          const d = puff.userData;
          const p = (d.progress + t * d.speed) % 1;
          const swayX = Math.sin(t * d.swirlFreq + d.phase + p * 5.0) * d.swirlRadius * (0.4 + p * 1.8);
          const swayZ = Math.cos(t * (d.swirlFreq * 0.85) + d.phase + p * 4.2) * d.swirlRadius * (0.4 + p * 1.5);
          puff.position.set(d.origin.x + swayX, d.origin.y + p * d.maxHeight, d.origin.z + swayZ);
          const radius = (0.04 + p * 0.13) * (0.4 + 0.6 * Math.sin(p * Math.PI));
          puff.scale.set(radius, radius * 1.35, radius);
        }
      }
    }
    if (state.animFn) {
      if (t < state.lastAnimT - 1e-9) { rebuildObject(state); poseObject(state, t); return; }
      while (state.lastAnimT < t - 1e-9) {
        const step = Math.min(1 / 60, t - state.lastAnimT);
        state.animFn(step);
        state.lastAnimT += step;
      }
    }
  }

  function buildCharacterRigFor(state, expression) {
    const cfg = { ...state.config, expression };
    return buildCharacterRig(cfg, geometries, gradientMap, sharedOutlineMat, state.vibe);
  }

  function rebuildCharacterRig(state, expression) {
    if (state.holder) {
      threeScene.remove(state.holder);
      disposeGroup(state.holder, { disposeGeometry: false });
    }
    state.holder = new THREE.Group();
    state.rig = buildCharacterRigFor(state, expression);
    state.currentExpression = expression;
    state.holder.add(state.rig.root);
    threeScene.add(state.holder);
    state.pose = new CharacterPose(state.rig);
    // Opasitas karakter (hantu): kumpulkan material rig ini. Outline bersama
    // (`sharedOutlineMat`) TIDAK boleh diubah per karakter — bila karakter ini
    // memakai opasitas <1 atau track opacity, ia mendapat material outline
    // sendiri (ketebalan sama) supaya bisa ikut memudar tanpa mengubah
    // karakter lain. Di luar itu rig tidak disentuh sama sekali.
    state.opacityEntries = null;
    const usesOpacity = typeof state.config.opacity === 'number'
      || typeof state.entry.opacity === 'number'
      || state.tracks.some((tr) => typeof tr.opacity === 'number');
    if (usesOpacity) {
      const ownOutlineMat = createCartoonOutlineMaterial(sceneJson.renderer?.outlineThickness ?? 0.032);
      state.opacityEntries = [];
      state.rig.root.traverse((obj) => {
        if (!obj.isMesh) return;
        if (obj.material === sharedOutlineMat) obj.material = ownOutlineMat;
        if (obj.material) {
          if (obj.userData._castSaved === undefined) obj.userData._castSaved = obj.castShadow;
          state.opacityEntries.push({ mesh: obj, mat: obj.material, cast: obj.userData._castSaved });
        }
      });
    }
  }

  function buildCharacterState(entry) {
    const cast = entry.castId ? CASTS[entry.castId] : null;
    if (entry.castId && !cast) throw new Error('Cast tidak ditemukan: ' + entry.castId);
    const state = {
      entry,
      config: { ...(cast ? cast.config : {}), ...(entry.config || {}) },
      vibe: entry.vibe || (cast ? cast.vibe : 'normal') || 'normal',
      tracks: (entry.tracks || []).slice().sort((a, b) => a.time - b.time),
      keyframes: entry.keyframes || [{ time: 0, pos: entry.pos || [0, 0, 0], rot: entry.rot || [0, 0, 0], scale: entry.scale || [1, 1, 1] }],
      holder: null, rig: null, pose: null, currentExpression: null,
    };
    const firstExpr = state.tracks[0]?.expression || state.config.expression || (state.vibe === 'horror' ? 'creepy' : 'happy');
    rebuildCharacterRig(state, firstExpr);
    return state;
  }

  // Opasitas karakter: nilai dasar dari config.opacity / entry.opacity (0..1,
  // default 1), dimainkan lewat field `opacity` pada track yang diinterpolasi
  // smoothstep antar-keyframe. Hanya aktif bila rig mengumpulkan entries
  // (lihat rebuildCharacterRig). Bayangan dimatikan saat transparan.
  function applyCharacterOpacity(state, t) {
    if (!state.opacityEntries) return;
    let v = typeof state.config.opacity === 'number' ? state.config.opacity
      : (typeof state.entry.opacity === 'number' ? state.entry.opacity : 1);
    const keys = state.tracks.filter((tr) => typeof tr.opacity === 'number');
    if (keys.length) {
      if (t <= keys[0].time) v = keys[0].opacity;
      else if (t >= keys[keys.length - 1].time) v = keys[keys.length - 1].opacity;
      else {
        for (let i = 1; i < keys.length; i++) {
          if (t <= keys[i].time) {
            const a = keys[i - 1], b = keys[i];
            const span = Math.max(1e-6, b.time - a.time);
            const u = Math.min(1, Math.max(0, (t - a.time) / span));
            const s = u * u * (3 - 2 * u);
            v = a.opacity + (b.opacity - a.opacity) * s;
            break;
          }
        }
      }
    }
    v = Math.max(0, Math.min(1, v));
    for (const e of state.opacityEntries) {
      e.mat.transparent = v < 0.999;
      e.mat.opacity = v;
      e.mesh.castShadow = v >= 0.999 ? e.cast : false;
    }
  }

  function poseCharacter(state, t) {
    const track = activeStepTrack(state.tracks, t);
    const anim = track?.animation || 'idle';
    const expr = track?.expression || state.config.expression || (state.vibe === 'horror' ? 'creepy' : 'happy');
    if (expr !== state.currentExpression) rebuildCharacterRig(state, expr);
    state.pose.setTime(t, { ...state.config, expression: expr }, anim, state.vibe);
    applyCharacterOpacity(state, t);
    const st = evaluateTrack(state.keyframes, t);
    if (st) {
      if (st.pos) state.holder.position.set(...st.pos);
      if (st.rot) state.holder.rotation.set(...st.rot);
      if (st.scale) state.holder.scale.set(...st.scale);
    }
    // Mount kendaraan: karakter menempel ke objek — posisinya dihitung dari pose
    // objek PEMILIK pada frame ini (bukan dari keyframe sendiri), jadi pengendara
    // selalu ikut bergerak/berputar bersama kendaraan. Dipakai minimal:
    //   "mount": { "assetId": "motor", "seat": "driver" | "passenger" }
    // atau offset lokal bebas: { "assetId": "motor", "offset": [x, y, z], "rotY": 0 }.
    // "index" memilih kendaraan ke-n bila ada beberapa asetId yang sama.
    // Objek target sudah dipose lebih dulu pada frame ini (loop poseObject sebelum poseCharacter).
    const mount = state.entry.mount;
    if (mount && Array.isArray(objectStates)) {
      const targets = objectStates.filter((o) => o.entry.assetId === mount.assetId);
      const target = targets[mount.index || 0];
      if (target) {
        target.holder.updateMatrixWorld(true);
        let local = null;
        if (Array.isArray(mount.offset)) {
          local = mount.offset;
        } else {
          const preset = SEAT_MOUNTS[mount.assetId]?.[mount.seat || 'driver'];
          if (preset) {
            const pr = computeProportions({
              gender: state.config.gender || 'laki',
              age: state.config.age || 'dewasa',
              bodyType: state.config.bodyType || 'normal',
            });
            const sitOffset = pr.heightScale * (pr.legLength * 0.54 + 0.12);
            const vehScaleY = target.holder.scale.y || 1;
            local = [preset.pos[0], preset.seatTopY + (0.04 - sitOffset) / vehScaleY, preset.pos[2]];
          }
        }
        if (local) {
          state.holder.position.copy(target.holder.localToWorld(new THREE.Vector3(...local)));
          state.holder.rotation.set(0, target.holder.rotation.y + (mount.rotY || 0), 0);
        }
      }
    }
  }

  // Lampu patokan studio (ambient/hemi/key/rim) — preset backdrop menyesuaikan warna & intensitas.
  lights.ambient = new THREE.AmbientLight('#ffffff', 0.45);
  lights.hemi = new THREE.HemisphereLight('#e0f2fe', '#1e293b', 0.55);
  lights.hemi.position.set(0, 30, 0);
  lights.dir = new THREE.DirectionalLight('#fffbeb', 1.25);
  lights.dir.position.set(18, 28, 16);
  lights.dir.castShadow = true;
  lights.dir.shadow.mapSize.set(2048, 2048);
  lights.dir.shadow.camera.near = 2;
  lights.dir.shadow.camera.far = 90;
  lights.dir.shadow.camera.left = -30; lights.dir.shadow.camera.right = 30;
  lights.dir.shadow.camera.top = 30; lights.dir.shadow.camera.bottom = -30;
  lights.dir.shadow.bias = -0.0005;
  lights.rim = new THREE.DirectionalLight('#38bdf8', 0.85);
  lights.rim.position.set(-18, 14, -20);
  threeScene.add(lights.ambient, lights.hemi, lights.dir, lights.rim);

  const backdropPresetName = typeof sceneJson.background === 'string'
    ? (sceneJson.background.startsWith('#') ? null : sceneJson.background)
    : sceneJson.background?.preset;
  const groundOverride = applyBackdrop(sceneJson.background);
  applyLightingRig(sceneJson.lighting);
  buildAtmosphere(sceneJson.atmosphere, backdropPresetName);

  if (sceneJson.ground !== false) {
    const g = sceneJson.ground || {};
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(g.radius || 30, 48),
      new THREE.MeshToonMaterial({ color: groundOverride || g.color || '#16a34a', gradientMap: null })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = g.y ?? -0.01;
    ground.receiveShadow = true;
    ground.name = '__ground__';
    threeScene.add(ground);
  }

  gradientMap = createToonGradientTexture();
  sharedOutlineMat = createCartoonOutlineMaterial(sceneJson.renderer?.outlineThickness ?? 0.032);
  geometries = createSharedGeometries();
  setSharedToonMaterials(gradientMap, sharedOutlineMat);
  setRoomMaterials(gradientMap, sharedOutlineMat);
  setGubukMaterials(gradientMap, sharedOutlineMat);
  setBukuMaterials(gradientMap, sharedOutlineMat);
  setInteriorMaterials(gradientMap, sharedOutlineMat);
  setSuratMaterials(gradientMap, sharedOutlineMat);
  setAltarMaterials(gradientMap, sharedOutlineMat);

  const groundMesh = threeScene.getObjectByName('__ground__');
  if (groundMesh) groundMesh.material.gradientMap = gradientMap, groundMesh.material.needsUpdate = true;

  const objectStates = (sceneJson.objects || []).map(buildObjectState);
  const charStates = (sceneJson.characters || []).map(buildCharacterState);

  // Kamera: track tunggal (cameraKeyframes) ATAU multi-shot (shots[]) dengan
  // preset gerakan (orbit_arc/crane/dolly_zoom/handheld/push_in),
  // transisi cut/whip, fov per keyframe (dolly-zoom), dan shake deterministik.
  // FOLLOW: field shot.follow = { character: <castId|indeks>, lag?: detik } membuat
  // pos/target keyframe ditafsirkan sebagai OFFSET dari posisi karakter itu pada
  // frame berjalan — kamera mengikuti karakter bergerak (lari, berkendara bermount,
  // dsb) tanpa keyframe kamera manual per titik. lag menunda titik ikutnya (trailing).
  function followWorldPos(followDef, tt) {
    if (!followDef) return null;
    const target = typeof followDef.character === 'number'
      ? charStates[followDef.character]
      : charStates.find((c) => c.entry.castId === followDef.character);
    if (!target) return null;
    const lag = followDef.lag || 0;
    if (lag > 0 && !target.entry.mount) {
      const st = evaluateTrack(target.keyframes, Math.max(0, tt - lag));
      if (st?.pos) return [...st.pos];
    }
    return [target.holder.position.x, target.holder.position.y, target.holder.position.z];
  }

  function applyCamera(tt) {
    let camState = null;
    let fov = camera.fov;
    let shake = 0;
    let whipRoll = 0;

    const copyState = (st) => st ? { ...st, pos: st.pos ? [...st.pos] : st.pos, target: st.target ? [...st.target] : st.target } : st;

    if (Array.isArray(resolvedShots) && resolvedShots.length > 0) {
      const shots = [...resolvedShots].sort((a, b) => a.time - b.time);
      let shot = shots[0];
      for (const s of shots) { if (tt >= s.time) shot = s; else break; }
      const dur = Math.max(0.0001, (shot.end ?? tt + 1) - shot.time);
      const u = clamp01((tt - shot.time) / dur);
      const localT = tt - shot.time;
      camState = copyState(evaluateTrack(shot.cameraKeyframes, tt));
      fov = camState?.fov ?? (camState?.lens ? LENS_FOV[camState.lens] : undefined) ?? shot.fov ?? (shot.lens ? LENS_FOV[shot.lens] : undefined) ?? fov;
      shake = camState?.shake ?? shot.shake ?? 0;
      const prm = shot.params || {};
      if (camState?.pos) {
        const targetPos = camState.target || sceneJson.camera?.target || [0, 1.3, 0];
        if (shot.preset === 'orbit_arc') {
          const ang = THREE.MathUtils.degToRad(prm.degrees ?? 30) * (easeInOut(u) - 0.5);
          camState.pos = rotateAroundY(camState.pos, targetPos, ang);
        } else if (shot.preset === 'crane') {
          const e = easeInOut(u);
          camState.pos[1] += (prm.rise ?? 1.2) * e;
          if (camState.target) camState.target[1] += (prm.targetRise ?? 0) * e;
        } else if (shot.preset === 'dolly_zoom') {
          if (camState.fov === undefined) {
            const f0 = prm.fovStart ?? 60, f1 = prm.fovEnd ?? 28;
            fov = f0 + (f1 - f0) * easeInOut(u);
          }
        } else if (shot.preset === 'handheld') {
          shake = prm.shake ?? (shake || 0.04);
        }
        if (shot.transition === 'whip' && localT < 0.22) {
          const p = localT / 0.22;
          const ang = (1 - p) * (1 - p) * 1.15;
          camState.pos = rotateAroundY(camState.pos, targetPos, ang);
          whipRoll = (1 - p) * 0.22;
        }
      }
      // Follow diterapkan terakhir: preset bekerja pada offset, lalu keduanya
      // diterjemahkan oleh posisi karakter pada frame ini.
      const fp = followWorldPos(shot.follow || sceneJson.follow, tt);
      if (fp && camState?.pos) {
        camState.pos = [camState.pos[0] + fp[0], camState.pos[1] + fp[1], camState.pos[2] + fp[2]];
        if (camState.target) camState.target = [camState.target[0] + fp[0], camState.target[1] + fp[1], camState.target[2] + fp[2]];
      }
    } else {
      camState = copyState(evaluateTrack(sceneJson.cameraKeyframes, tt));
      if (camState) {
        fov = camState.fov ?? (camState.lens ? LENS_FOV[camState.lens] : undefined) ?? fov;
        shake = camState.shake ?? 0;
        const fp = followWorldPos(sceneJson.follow, tt);
        if (fp && camState.pos) {
          camState.pos = [camState.pos[0] + fp[0], camState.pos[1] + fp[1], camState.pos[2] + fp[2]];
          if (camState.target) camState.target = [camState.target[0] + fp[0], camState.target[1] + fp[1], camState.target[2] + fp[2]];
        }
      }
    }

    if (camState?.pos) camera.position.set(...camState.pos);
    else if (sceneJson.camera?.pos) camera.position.set(...sceneJson.camera.pos);
    const target = [...(camState?.target || sceneJson.camera?.target || [0, 1.3, 0])];
    if (shake > 0) {
      camera.position.x += noise1(tt * 1.7) * shake;
      camera.position.y += noise1(tt * 1.7 + 31.7) * shake * 0.7;
      target[0] += noise1(tt * 1.3 + 57.3) * shake * 0.5;
    }
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.lookAt(target[0], target[1], target[2]);
    if (whipRoll) camera.rotateZ(whipRoll);
  }

  function setTime(t) {
    const tt = Math.min(Math.max(0, t), duration);
    for (const o of objectStates) poseObject(o, tt);
    for (const c of charStates) poseCharacter(c, tt);
    applyCamera(tt);
    if (activeFlicker > 0) {
      // Kontinu (tanpa tangga floor): noise1 adalah jumlah sinus halus, jadi
      // intensitas key berosilasi mulus — versi tangga sebelumnya melonjak
      // acak ±flicker tiap 1/12 dtk dan terbaca sebagai perubahan cahaya mendadak.
      const flickerNoise = noise1(tt * 1.35);
      lights.dir.intensity = baseKeyIntensity * (1 - activeFlicker * (0.5 + 0.5 * flickerNoise) * 2 * 0.5);
    }
    animateAtmosphere(tt);
    renderer.render(threeScene, camera);
  }

  function dispose() {
    threeScene.traverse((child) => {
      if (child.isMesh) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of mats) if (m && m !== sharedOutlineMat) m.dispose();
      }
    });
    gradientMap?.dispose();
    sharedOutlineMat?.dispose();
    if (geometries) Object.values(geometries).forEach((g) => g.dispose());
    renderer.dispose();
    renderer.forceContextLoss?.();
  }

  setTime(0);
  return { renderer, canvas: renderer.domElement, width, height, fps, duration, setTime, dispose };
}
