// Renderer deterministik Beny Animasi Style.
// Membaca project JSON (format studio v1.0 + entri characters khusus skill ini),
// lalu setiap panggilan window.__setTime(t) menempatkan kamera, objek (+animFn-nya),
// dan karakter cast (pose 14 mode dari pose.js) pada waktu t yang sama, kemudian render.
// Urutan frame harus monoton naik dari 0 agar simulasi pose/animFn deterministik.
import * as THREE from 'three';
import {
  createToonGradientTexture, createCartoonOutlineMaterial,
  buildCharacterRig, createSharedGeometries,
} from './character.js';
import { AssetFactories, setSharedToonMaterials, applyInvertedOutlines } from './assets.js';
import { CASTS } from './cast.js';
import { CharacterPose } from './pose.js';
import { evaluateTrack, activeStepTrack } from './timeline.js';

const params = new URLSearchParams(location.search);
const scenePath = params.get('scene') || 'scenes/sample.json';

function fail(err) {
  console.error(err);
  window.__error = String(err && err.stack || err);
  document.getElementById('app').textContent = 'Error: ' + window.__error;
}

async function loadScene() {
  const res = await fetch(scenePath, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Gagal memuat scene ${scenePath}: HTTP ${res.status}`);
  return res.json();
}

function disposeGroup(group, { disposeGeometry }) {
  group.traverse((child) => {
    if (child.isMesh) {
      if (disposeGeometry) child.geometry.dispose();
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const m of mats) {
        if (m && m !== sharedOutlineMat) m.dispose();
      }
    }
  });
}

let sceneJson, renderer, threeScene, camera;
let gradientMap, sharedOutlineMat, geometries;
let lights = {};
let objectStates = [];
let charStates = [];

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
  };
  const p = presets[preset];
  if (!p) throw new Error('Preset backdrop tidak dikenal: ' + preset);
  threeScene.background = new THREE.Color(p.bg);
  setFog(p.fog, fogDensity * p.fogMul);
  lights.hemi.color.set(p.hemi[0]); lights.hemi.intensity = p.hemi[1];
  lights.dir.color.set(p.dir[0]); lights.dir.intensity = p.dir[1];
  lights.rim.color.set(p.rim);
  return null;
}

function buildObjectState(entry) {
  const factory = AssetFactories[entry.assetId];
  if (!factory) throw new Error('Asset tidak ditemukan: ' + entry.assetId);
  const holder = new THREE.Group();
  const group = factory(entry.color, entry.accentColor);
  applyInvertedOutlines(group, sharedOutlineMat);
  group.traverse((child) => {
    if (child.isMesh && !child.userData.isOutline) {
      child.castShadow = !(child.material && child.material.transparent);
      child.receiveShadow = true;
    }
  });
  holder.add(group);
  threeScene.add(holder);
  return {
    entry, holder, group,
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

function poseCharacter(state, t) {
  const track = activeStepTrack(state.tracks, t);
  const anim = track?.animation || 'idle';
  const expr = track?.expression || state.config.expression || (state.vibe === 'horror' ? 'creepy' : 'happy');
  if (expr !== state.currentExpression) rebuildCharacterRig(state, expr);
  state.pose.setTime(t, state.config, anim, state.vibe);
  const st = evaluateTrack(state.keyframes, t);
  if (st) {
    if (st.pos) state.holder.position.set(...st.pos);
    if (st.rot) state.holder.rotation.set(...st.rot);
    if (st.scale) state.holder.scale.set(...st.scale);
  }
}

async function init() {
  sceneJson = await loadScene();
  const width = sceneJson.width || 1080;
  const height = sceneJson.height || 1920;
  window.__sceneInfo = {
    width, height,
    fps: sceneJson.fps || 30,
    duration: sceneJson.duration || 8,
  };

  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const tm = sceneJson.renderer?.toneMapping || 'aces';
  renderer.toneMapping = tm === 'aces' ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
  renderer.toneMappingExposure = sceneJson.renderer?.exposure ?? 1.08;
  renderer.domElement.style.width = width + 'px';
  renderer.domElement.style.height = height + 'px';
  document.getElementById('app').appendChild(renderer.domElement);

  threeScene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(sceneJson.camera?.fov || 45, width / height, 0.1, 300);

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

  const groundOverride = applyBackdrop(sceneJson.background);

  if (sceneJson.ground !== false) {
    const g = sceneJson.ground || {};
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(g.radius || 30, 48),
      new THREE.MeshToonMaterial({ color: groundOverride || g.color || '#16a34a', gradientMap: null })
    );
    // gradientMap diisi setelah shared dibuat di bawah (material dibuat ulang warnanya tetap).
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

  const groundMesh = threeScene.getObjectByName('__ground__');
  if (groundMesh) groundMesh.material.gradientMap = gradientMap, groundMesh.material.needsUpdate = true;

  objectStates = (sceneJson.objects || []).map(buildObjectState);
  charStates = (sceneJson.characters || []).map(buildCharacterState);

  window.__setTime = (t) => {
    const dur = window.__sceneInfo.duration;
    const tt = Math.min(Math.max(0, t), dur);
    for (const o of objectStates) poseObject(o, tt);
    for (const c of charStates) poseCharacter(c, tt);
    const camState = evaluateTrack(sceneJson.cameraKeyframes, tt);
    if (camState?.pos) camera.position.set(...camState.pos);
    else if (sceneJson.camera?.pos) camera.position.set(...sceneJson.camera.pos);
    const target = camState?.target || sceneJson.camera?.target || [0, 1.3, 0];
    camera.lookAt(target[0], target[1], target[2]);
    renderer.render(threeScene, camera);
  };

  window.__setTime(0);
  window.__ready = true;
}

init().catch(fail);
