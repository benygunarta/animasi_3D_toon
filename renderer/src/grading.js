// Color grading deterministik untuk Beny Animasi Style.
// Lihat references/color-grading.md di skill.
//
// Lapisan ini adalah "look" SETELAH render (display-referred): membaca frame yang
// sudah di-tone-map ACES + sRGB, lalu menerapkan exposure/WB/contrast/saturation/
// split-tone/vignette/grain. Lighting tetap milik lampu & rig — grading tidak
// menggantikan motivasi cahaya, hanya menyatukan warna antar-shot.
//
// Semua parameter adalah fungsi murni dari `t` (track keyframe di-interpolasi
// smoothStep), sehingga render PNG per frame dan Remotion paralel menghasilkan
// frame yang sama. Grain memakai hash dari uv + indeks frame (bukan Math.random).
import * as THREE from 'three';
import { smoothStep } from './timeline.js';

// Nilai netral: grade yang tidak mengubah gambar. `preset: "neutral"` = bypass.
export const NEUTRAL_GRADE = {
  intensity: 1,
  exposure: 0,       // stop (display gain): -1..1
  temperature: 0,    // -1 dingin .. +1 hangat
  tint: 0,           // -1 hijau .. +1 magenta
  contrast: 1,       // 0.5..1.8 (pivot 0.5)
  saturation: 1,     // 0..2 (luma Rec.709)
  gamma: 1,          // 0.5..2 (power per kanal)
  lift: [0, 0, 0],   // offset shadow -0.15..0.15 per kanal
  gain: [1, 1, 1],   // skala highlight 0.6..1.5 per kanal
  shadows: 0,        // -1..1 (angkat/turun shadow lewat luma)
  highlights: 0,     // -1..1
  shadowTint: [0, 0, 0],    // split tone shadow, -0.25..0.25 per kanal
  highlightTint: [0, 0, 0], // split tone highlight
  monochrome: 0,     // 0..1 campuran ke luma
  sepia: 0,          // 0..1
  fade: 0,           // 0..0.3 matte film (angkat black, outline dilindungi)
  vignette: 0,       // 0..1
  grain: 0,          // 0..1
  skinProtect: 0,    // 0..1 kurangi grade pada hue kulit hangat
  outlineProtect: 0, // 0..1 lindungi garis outline #09090f dari lift/fade
};

// Preset look. Angka sengaja konservatif: identitas toon (kulit, putih mata,
// outline 0.032) harus tetap terbaca. Dikalibrasi lewat stills, bukan dikarang
// dari ingatan — lihat references/color-grading.md §4.
export const GRADE_PRESETS = {
  neutral: {},

  toon_vivid: {
    saturation: 1.14,
    contrast: 1.05,
    exposure: 0.02,
    highlightTint: [0.02, 0.012, -0.01],
    skinProtect: 0.25,
  },

  warm_memory: {
    temperature: 0.18,
    tint: 0.03,
    saturation: 1.06,
    contrast: 0.96,
    exposure: 0.04,
    lift: [0.02, 0.012, 0.0],
    gain: [1.04, 1.01, 0.97],
    highlightTint: [0.045, 0.02, -0.02],
    shadowTint: [0.02, 0.008, -0.008],
    vignette: 0.18,
    grain: 0.05,
    fade: 0.035,
    skinProtect: 0.4,
    outlineProtect: 0.3,
  },

  golden_memory: {
    temperature: 0.24,
    tint: 0.05,
    saturation: 1.1,
    contrast: 1.0,
    exposure: 0.06,
    gain: [1.07, 1.02, 0.9],
    highlightTint: [0.07, 0.03, -0.03],
    shadowTint: [0.025, 0.012, -0.01],
    vignette: 0.2,
    grain: 0.045,
    fade: 0.03,
    skinProtect: 0.45,
    outlineProtect: 0.3,
  },

  cold_memory: {
    temperature: -0.2,
    tint: -0.02,
    saturation: 0.82,
    contrast: 1.02,
    exposure: -0.02,
    lift: [0.0, 0.008, 0.02],
    gain: [0.97, 0.99, 1.04],
    shadowTint: [-0.012, 0.0, 0.035],
    highlightTint: [-0.02, 0.0, 0.03],
    vignette: 0.16,
    grain: 0.05,
    skinProtect: 0.45,
    outlineProtect: 0.25,
  },

  sepia_past: {
    temperature: 0.12,
    saturation: 0.55,
    contrast: 0.95,
    exposure: 0.02,
    sepia: 0.55,
    monochrome: 0.35,
    lift: [0.02, 0.014, 0.006],
    gain: [1.03, 1.0, 0.95],
    vignette: 0.28,
    grain: 0.1,
    fade: 0.07,
    skinProtect: 0.5,
    outlineProtect: 0.35,
  },

  night_blue: {
    temperature: -0.24,
    tint: -0.02,
    saturation: 0.86,
    contrast: 1.08,
    exposure: -0.03,
    lift: [0.0, 0.005, 0.022],
    gain: [0.93, 0.98, 1.06],
    shadowTint: [-0.01, 0.005, 0.04],
    highlightTint: [-0.02, 0.0, 0.03],
    vignette: 0.22,
    grain: 0.04,
    skinProtect: 0.45,
    outlineProtect: 0.3,
  },

  horror_sick: {
    temperature: -0.1,
    tint: 0.14,
    saturation: 0.66,
    contrast: 1.16,
    exposure: -0.04,
    lift: [0.0, 0.018, 0.004],
    gain: [1.02, 1.0, 0.92],
    shadows: -0.05,
    shadowTint: [0.0, 0.03, 0.008],
    highlightTint: [0.03, 0.0, -0.01],
    vignette: 0.42,
    grain: 0.09,
    fade: 0.02,
    skinProtect: 0.3,
    outlineProtect: 0.4,
  },

  noir_mono: {
    monochrome: 1.0,
    contrast: 1.28,
    exposure: -0.05,
    vignette: 0.36,
    grain: 0.08,
    fade: 0.02,
    outlineProtect: 0.45,
  },

  bleach_bypass: {
    saturation: 0.48,
    contrast: 1.32,
    exposure: 0.05,
    lift: [0.03, 0.03, 0.035],
    gain: [1.03, 1.03, 1.02],
    vignette: 0.14,
    grain: 0.06,
    skinProtect: 0.35,
    outlineProtect: 0.35,
  },

  teal_orange: {
    temperature: 0.02,
    saturation: 1.06,
    contrast: 1.08,
    shadowTint: [-0.02, 0.008, 0.05],
    highlightTint: [0.06, 0.02, -0.025],
    gain: [1.03, 1.0, 0.98],
    vignette: 0.14,
    grain: 0.02,
    skinProtect: 0.4,
    outlineProtect: 0.25,
  },

  vintage_film: {
    temperature: 0.06,
    tint: 0.02,
    saturation: 0.9,
    contrast: 1.1,
    exposure: 0.02,
    sepia: 0.12,
    lift: [0.015, 0.012, 0.008],
    gain: [1.02, 1.0, 0.96],
    vignette: 0.3,
    grain: 0.1,
    fade: 0.06,
    skinProtect: 0.4,
    outlineProtect: 0.35,
  },

  desaturated_grief: {
    temperature: -0.06,
    saturation: 0.55,
    contrast: 0.95,
    exposure: -0.06,
    lift: [0.008, 0.012, 0.022],
    vignette: 0.24,
    grain: 0.03,
    fade: 0.025,
    skinProtect: 0.4,
    outlineProtect: 0.3,
  },

  dream_haze: {
    temperature: 0.05,
    tint: 0.02,
    saturation: 1.04,
    contrast: 0.9,
    exposure: 0.05,
    lift: [0.04, 0.04, 0.045],
    gain: [1.02, 1.02, 1.03],
    vignette: 0.18,
    grain: 0.02,
    fade: 0.08,
    skinProtect: 0.45,
    outlineProtect: 0.2,
  },

  cursed_glow: {
    temperature: -0.12,
    tint: 0.08,
    saturation: 0.78,
    contrast: 1.12,
    exposure: 0.0,
    lift: [0.006, 0.02, 0.014],
    shadowTint: [0.0, 0.04, 0.02],
    highlightTint: [0.06, 0.01, 0.02],
    vignette: 0.34,
    grain: 0.06,
    skinProtect: 0.3,
    outlineProtect: 0.4,
  },
};

const ARRAY_KEYS = new Set(['lift', 'gain', 'shadowTint', 'highlightTint']);
const NUMBER_KEYS = new Set(Object.keys(NEUTRAL_GRADE).filter((k) => !ARRAY_KEYS.has(k)));

function toArray3(value, fallback) {
  if (Array.isArray(value) && value.length >= 3) return value.slice(0, 3).map(Number);
  return fallback.slice();
}

// Resolve satu spec (string preset atau objek {preset, ...override}) menjadi
// parameter numerik lengkap. Override menimpa nilai preset; nilai asing diabaikan.
export function resolveGradeSpec(spec) {
  const raw = typeof spec === 'string' ? { preset: spec } : (spec && typeof spec === 'object' ? spec : {});
  const presetName = raw.preset || 'neutral';
  const preset = GRADE_PRESETS[presetName] || {};
  if (raw.preset && !GRADE_PRESETS[raw.preset]) {
    throw new Error('Preset color grading tidak dikenal: ' + raw.preset);
  }
  const merged = { ...NEUTRAL_GRADE, ...preset };
  for (const key of Object.keys(raw)) {
    if (key === 'preset' || key === 'intensity') continue;
    if (ARRAY_KEYS.has(key)) merged[key] = toArray3(raw[key], NEUTRAL_GRADE[key]);
    else if (NUMBER_KEYS.has(key) && Number.isFinite(Number(raw[key]))) merged[key] = Number(raw[key]);
  }
  if (raw.intensity !== undefined && Number.isFinite(Number(raw.intensity))) merged.intensity = Number(raw.intensity);
  return merged;
}

function lerpNumbers(a, b, alpha) {
  const out = { intensity: 1 };
  for (const key of Object.keys(NEUTRAL_GRADE)) {
    const av = a[key] ?? NEUTRAL_GRADE[key];
    const bv = b[key] ?? NEUTRAL_GRADE[key];
    out[key] = ARRAY_KEYS.has(key)
      ? av.map((v, i) => v + (bv[i] - v) * alpha)
      : av + (bv - av) * alpha;
  }
  return out;
}

// Evaluasi field scene/shot `grade` pada waktu t.
// - objek/string  -> satu look konstan
// - array         -> keyframe [{time, preset, ...override}] diinterpolasi smoothStep
export function gradeAt(grade, t) {
  if (grade == null) return null;
  if (!Array.isArray(grade)) return resolveGradeSpec(grade);
  if (grade.length === 0) return null;
  const track = [...grade].sort((a, b) => (a.time ?? 0) - (b.time ?? 0));
  if (track.length === 1 || t <= track[0].time) return resolveGradeSpec(track[0]);
  const last = track[track.length - 1];
  if (t >= last.time) return resolveGradeSpec(last);
  for (let i = 0; i < track.length - 1; i++) {
    const a = track[i], b = track[i + 1];
    if (t >= a.time && t <= b.time) {
      const span = Math.max(0.0001, b.time - a.time);
      const alpha = smoothStep((t - a.time) / span);
      return lerpNumbers(resolveGradeSpec(a), resolveGradeSpec(b), alpha);
    }
  }
  return resolveGradeSpec(last);
}

// Apakah parameter hasil resolve berbeda berarti dari netral?
// Dipakai controller untuk bypass total (tidak ada biaya pass bila tak dipakai).
export function isVisibleGradeParams(g) {
  if (!g || !(g.intensity > 0.0001)) return false;
  for (const key of Object.keys(NEUTRAL_GRADE)) {
    if (key === 'intensity') continue;
    const n = NEUTRAL_GRADE[key];
    const v = g[key];
    if (Array.isArray(n)) {
      if (v.some((x, i) => Math.abs(x - n[i]) > 1e-4)) return true;
    } else if (Math.abs(v - n) > 1e-4) {
      return true;
    }
  }
  return false;
}

const FRAGMENT_SHADER = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tFrame;
uniform vec2 uResolution;
uniform float uFrame;
uniform float uIntensity;
uniform float uExposure;
uniform float uTemperature;
uniform float uTint;
uniform float uContrast;
uniform float uSaturation;
uniform float uGamma;
uniform vec3  uLift;
uniform vec3  uGain;
uniform float uShadows;
uniform float uHighlights;
uniform vec3  uShadowTint;
uniform vec3  uHighlightTint;
uniform float uMonochrome;
uniform float uSepia;
uniform float uFade;
uniform float uVignette;
uniform float uGrain;
uniform float uSkinProtect;
uniform float uOutlineProtect;

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

// Hue kulit hangat: r>g>b dengan saturasi cukup. Kulit pucat/hijau hantu tidak kena.
float skinMask(vec3 c) {
  float maxC = max(max(c.r, c.g), c.b);
  float minC = min(min(c.r, c.g), c.b);
  float sat = (maxC - minC) / max(maxC, 1e-4);
  float rb = c.r - c.b;
  float rg = c.r - c.g;
  return smoothstep(0.02, 0.15, rb) * smoothstep(0.04, 0.14, rg) * smoothstep(0.08, 0.25, sat);
}

void main() {
  vec3 orig = texture2D(tFrame, vUv).rgb;
  vec3 c = orig;

  // 1) Exposure (display gain) + white balance.
  c *= exp2(uExposure);
  c *= vec3(1.0 + uTemperature * 0.18 + uTint * 0.04,
            1.0 - uTint * 0.08,
            1.0 - uTemperature * 0.18 + uTint * 0.04);

  // 2) Lift / gain / gamma (ASC CDL sederhana).
  c = pow(max(c * uGain + uLift, 0.0), vec3(1.0 / max(uGamma, 0.0001)));

  // 3) Shadow/highlight density berbasis luma.
  float l1 = luma(c);
  float shadowMask = 1.0 - smoothstep(0.0, 0.6, l1);
  float highMask = smoothstep(0.35, 1.0, l1);
  c += uShadows * 0.25 * shadowMask;
  c += uHighlights * 0.25 * highMask;

  // 4) Contrast di pivot 0.5.
  c = (c - 0.5) * uContrast + 0.5;

  // 5) Split toning (shadow/highlight) lalu saturasi.
  float l2 = luma(c);
  float sMask = 1.0 - smoothstep(0.0, 0.55, l2);
  float hMask = smoothstep(0.45, 1.0, l2);
  c += uShadowTint * sMask;
  c += uHighlightTint * hMask;
  float l3 = luma(c);
  c = mix(vec3(l3), c, uSaturation);

  // 6) Monochrome / sepia (luma dipertahankan agar kontras tidak hilang).
  float l4 = luma(c);
  vec3 sepiaC = vec3(l4 * 1.07 + 0.015, l4 * 0.94, l4 * 0.72);
  c = mix(c, vec3(l4), uMonochrome);
  c = mix(c, sepiaC, uSepia);

  // 7) Matte / fade: angkat black, tapi outline mendekati #09090f dilindungi.
  float fadeMask = smoothstep(0.015, 0.12, luma(orig));
  c = mix(c, c * (1.0 - uFade * 0.4) + uFade, fadeMask);

  // 8) Skin + outline protection: tarik hasil kembali ke aslinya.
  c = mix(c, orig, clamp(uSkinProtect * skinMask(orig), 0.0, 1.0));
  float outlineMask = 1.0 - smoothstep(0.02, 0.10, luma(orig));
  c = mix(c, orig, clamp(uOutlineProtect * outlineMask, 0.0, 1.0));

  // 9) Vignette (radial, tepi frame sama kuat di semua sisi).
  vec2 q = vUv - 0.5;
  float d = length(q) / 0.70710678;
  float vig = smoothstep(0.25, 1.0, d) * uVignette;
  c *= (1.0 - vig);

  // 10) Grain deterministik (bukan Math.random): uv + indeks frame.
  vec2 gp = vUv * uResolution + vec2(uFrame * 37.0, uFrame * 17.0);
  float n = hash(floor(gp)) - 0.5;
  c += n * uGrain * 0.11 * (1.0 - 0.45 * luma(c));

  // 11) Intensity: campuran akhir menuju frame asli (0 = bypass).
  c = mix(orig, c, clamp(uIntensity, 0.0, 1.0));

  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`;

const VERTEX_SHADER = /* glsl */`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// Pass grading: salin framebuffer (sudah tone-mapped + sRGB) ke tekstur, lalu
// gambar quad penuh dengan shader di atas. Dipanggil setelah renderer.render(scene).
export function createGradePass(renderer, width, height) {
  const frameTexture = new THREE.FramebufferTexture(width, height);
  frameTexture.minFilter = THREE.LinearFilter;
  frameTexture.magFilter = THREE.LinearFilter;
  frameTexture.generateMipmaps = false;
  frameTexture.colorSpace = THREE.NoColorSpace;

  const uniforms = {
    tFrame: { value: frameTexture },
    uResolution: { value: new THREE.Vector2(width, height) },
    uFrame: { value: 0 },
    uIntensity: { value: 1 },
    uExposure: { value: 0 },
    uTemperature: { value: 0 },
    uTint: { value: 0 },
    uContrast: { value: 1 },
    uSaturation: { value: 1 },
    uGamma: { value: 1 },
    uLift: { value: new THREE.Vector3(0, 0, 0) },
    uGain: { value: new THREE.Vector3(1, 1, 1) },
    uShadows: { value: 0 },
    uHighlights: { value: 0 },
    uShadowTint: { value: new THREE.Vector3(0, 0, 0) },
    uHighlightTint: { value: new THREE.Vector3(0, 0, 0) },
    uMonochrome: { value: 0 },
    uSepia: { value: 0 },
    uFade: { value: 0 },
    uVignette: { value: 0 },
    uGrain: { value: 0 },
    uSkinProtect: { value: 0 },
    uOutlineProtect: { value: 0 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const postScene = new THREE.Scene();
  postScene.add(quad);
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  function apply(params, frameIndex) {
    renderer.copyFramebufferToTexture(frameTexture);
    uniforms.uFrame.value = Math.max(0, Math.round(frameIndex || 0));
    uniforms.uIntensity.value = params.intensity;
    uniforms.uExposure.value = params.exposure;
    uniforms.uTemperature.value = params.temperature;
    uniforms.uTint.value = params.tint;
    uniforms.uContrast.value = params.contrast;
    uniforms.uSaturation.value = params.saturation;
    uniforms.uGamma.value = params.gamma;
    uniforms.uLift.value.fromArray(params.lift);
    uniforms.uGain.value.fromArray(params.gain);
    uniforms.uShadows.value = params.shadows;
    uniforms.uHighlights.value = params.highlights;
    uniforms.uShadowTint.value.fromArray(params.shadowTint);
    uniforms.uHighlightTint.value.fromArray(params.highlightTint);
    uniforms.uMonochrome.value = params.monochrome;
    uniforms.uSepia.value = params.sepia;
    uniforms.uFade.value = params.fade;
    uniforms.uVignette.value = params.vignette;
    uniforms.uGrain.value = params.grain;
    uniforms.uSkinProtect.value = params.skinProtect;
    uniforms.uOutlineProtect.value = params.outlineProtect;
    renderer.render(postScene, postCamera);
  }

  function setSize(w, h) {
    frameTexture.image.width = w;
    frameTexture.image.height = h;
    frameTexture.needsUpdate = true;
    uniforms.uResolution.value.set(w, h);
  }

  function dispose() {
    frameTexture.dispose();
    material.dispose();
    quad.geometry.dispose();
  }

  return { apply, setSize, dispose };
}
