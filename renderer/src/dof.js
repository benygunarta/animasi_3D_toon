// Depth of field deterministik untuk Beny Animasi Style.
// Lihat references/sinematografi.md §6.2 di skill.
//
// Urutan dalam satu frame:
//   1) scene dirender normal ke canvas (MSAA + tone mapping + sRGB seperti biasa)
//   2) framebuffer canvas disalin ke FramebufferTexture (sama seperti grading.js)
//   3) depth-only prepass ke target dengan DepthTexture (overrideMaterial murah,
//      shadow dimatikan sementara) — warna tidak dipakai, hanya kedalaman
//   4) quad penuh melakukan blur Circle of Confusion di ruang sRGB (tampilan),
//      lalu menulis hasil ke canvas
//   5) color grading (jika ada) membaca canvas seperti sediakala
//
// Dengan begini jalur tanpa DOF dan dengan DOF menghasilkan warna yang IDENTIK
// pada piksel tajam (tidak ada konversi color space tambahan), dan antialias
// canvas tetap terjaga. Semua parameter fungsi murni t; kernel spiral sudut emas
// tetap — tidak ada Math.random — sehingga render PNG per frame dan Remotion
// paralel identik.
import * as THREE from 'three';
import { smoothStep } from './timeline.js';

// Preset nilai kanonis (bisa ditimpa per scene/shot/keyframe).
export const DOF_PRESETS = {
  soft:     { range: 1.2,  bokeh: 5,  highlights: 0 },
  portrait: { range: 0.55, bokeh: 12, highlights: 0.12 },
  tele:     { range: 0.8,  bokeh: 18, highlights: 0.2 },
  wide:     { range: 2.4,  bokeh: 5,  highlights: 0 },
  macro:    { range: 0.25, bokeh: 14, highlights: 0.15 },
  dream:    { range: 1.0,  bokeh: 22, highlights: 0.35 },
};

export const DEFAULT_DOF = {
  focus: 'auto',     // meter dari kamera, 'auto' = jarak ke target kamera, atau focusPoint [x,y,z]
  focusPoint: null,  // titik dunia alternatif (prioritas di atas focus)
  range: 0.7,        // setengah lebar zona tajam (meter)
  bokeh: 8,          // radius blur maksimum (piksel pada frame width×height)
  highlights: 0,     // penguatan bokeh highlight 0..1
  taps: 24,          // jumlah sample spiral (8..48)
};

const NUM_KEYS = ['range', 'bokeh', 'highlights', 'taps'];

function toFocus(v) {
  if (v === 'auto' || v == null) return 'auto';
  if (typeof v === 'number' && Number.isFinite(v) && v > 0) return v;
  throw new Error('DOF focus harus angka > 0 atau "auto": ' + v);
}

function toFocusPoint(v) {
  if (v == null) return null;
  if (!Array.isArray(v) || v.length !== 3 || !v.every((n) => Number.isFinite(n))) {
    throw new Error('DOF focusPoint harus array 3 angka: ' + JSON.stringify(v));
  }
  return v.slice();
}

// Satu spec (string preset / objek / array keyframe) -> parameter lengkap.
export function resolveDofSpec(spec) {
  if (spec == null || spec === false) return null;
  const raw = Array.isArray(spec) ? {}
    : typeof spec === 'string' ? { preset: spec }
      : (spec && typeof spec === 'object' ? spec : {});
  const preset = DOF_PRESETS[raw.preset] || {};
  if (raw.preset && !DOF_PRESETS[raw.preset]) {
    throw new Error('Preset depth of field tidak dikenal: ' + raw.preset);
  }
  const out = { ...DEFAULT_DOF, ...preset };
  if (raw.focus !== undefined) out.focus = toFocus(raw.focus);
  if (raw.focusPoint !== undefined) out.focusPoint = toFocusPoint(raw.focusPoint);
  for (const key of NUM_KEYS) {
    if (raw[key] !== undefined) {
      const n = Number(raw[key]);
      if (!Number.isFinite(n)) throw new Error(`DOF ${key} harus angka: ${raw[key]}`);
      out[key] = n;
    }
  }
  out.range = Math.max(0.05, out.range);
  out.bokeh = Math.max(0, Math.min(64, out.bokeh));
  out.highlights = Math.max(0, Math.min(1, out.highlights));
  out.taps = Math.max(8, Math.min(48, Math.round(out.taps)));
  return out;
}

function lerpDof(a, b, alpha) {
  const out = {};
  // 'auto' tidak bisa di-interpolasi sebagai angka: bila salah satu ujung auto,
  // Ikuti auto pada rentang itu (fokus mengikuti subjek/kamera, bukan jarak beku).
  out.focus = (a.focus === 'auto' || b.focus === 'auto')
    ? 'auto'
    : a.focus + (b.focus - a.focus) * alpha;
  out.focusPoint = (a.focusPoint && b.focusPoint)
    ? a.focusPoint.map((v, i) => v + (b.focusPoint[i] - v) * alpha)
    : null;
  for (const key of NUM_KEYS) out[key] = a[key] + (b[key] - a[key]) * alpha;
  out.taps = Math.max(8, Math.min(48, Math.round(out.taps)));
  out.bokeh = Math.max(0, Math.min(64, out.bokeh));
  out.highlights = Math.max(0, Math.min(1, out.highlights));
  return out;
}

// Evaluasi field scene/shot `dof` pada waktu t:
// - false/null -> null (nonaktif)
// - objek/string -> satu parameter konstan
// - array -> keyframe [{time, preset, focus, ...}] diinterpolasi smoothStep
export function dofAt(spec, t) {
  if (spec == null || spec === false) return null;
  if (!Array.isArray(spec)) return resolveDofSpec(spec);
  if (spec.length === 0) return null;
  const track = [...spec].sort((a, b) => (a.time ?? 0) - (b.time ?? 0));
  if (track.length === 1 || t <= (track[0].time ?? 0)) return resolveDofSpec(track[0]);
  const last = track[track.length - 1];
  if (t >= (last.time ?? 0)) return resolveDofSpec(last);
  for (let i = 1; i < track.length; i++) {
    const a = track[i - 1], b = track[i];
    if (t <= (b.time ?? 0)) {
      const span = Math.max(1e-6, (b.time ?? 0) - (a.time ?? 0));
      const alpha = smoothStep((t - (a.time ?? 0)) / span);
      return lerpDof(resolveDofSpec(a), resolveDofSpec(b), alpha);
    }
  }
  return resolveDofSpec(last);
}

export function isVisibleDofParams(p) {
  return Boolean(p && p.bokeh > 0.05 && p.taps >= 8);
}

const VERTEX_SHADER = /* glsl */`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tFrame;
uniform sampler2D tDepth;
uniform vec2  uResolution;
uniform float uNear;
uniform float uFar;
uniform float uFocus;
uniform float uRange;
uniform float uBokeh;
uniform float uHighlights;
uniform int   uTaps;

float linearDepth(float raw) {
  float z = raw * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}

// Circle of Confusion dalam piksel. Zona ±uRange tetap tajam; transisi naik
// halus sampai ~1 m di luar zona (wajah tidak setengah blur karena hidung
// sedikit lebih dekat). Latar blur lebih kuat dari foreground (faktor 0.65).
float cocPx(float d) {
  float dz = d - uFocus;
  float scale = dz < 0.0 ? 0.65 : 1.0;
  float ramp = clamp((abs(dz) - uRange) / max(uRange, 0.8), 0.0, 1.0);
  return ramp * ramp * (3.0 - 2.0 * ramp) * uBokeh * scale;
}

void main() {
  vec3 center = texture2D(tFrame, vUv).rgb;
  float d0 = linearDepth(texture2D(tDepth, vUv).x);
  float c0 = cocPx(d0);
  if (c0 < 0.35) {
    // Piksel tajam: lewat apa adanya -> warna identik dengan jalur tanpa DOF.
    gl_FragColor = vec4(center, 1.0);
    return;
  }

  vec3 acc = center;
  float wsum = 1.0;
  for (int i = 0; i < 48; i++) {
    if (i >= uTaps) break;
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(uTaps)) * c0;
    float a = fi * 2.399963229728653; // sudut emas -> distribusi disc merata
    vec2 uv = clamp(vUv + vec2(cos(a), sin(a)) * r / uResolution, vec2(0.002), vec2(0.998));
    vec3 s = texture2D(tFrame, uv).rgb;
    float ds = linearDepth(texture2D(tDepth, uv).x);
    float cs = cocPx(ds);
    // Sampel yang masih tajam tidak boleh "bleed" ke subjek blur (dan sebaliknya).
    float w = clamp((cs + 0.6) / (c0 + 0.6), 0.15, 1.0);
    float lum = dot(s, vec3(0.2126, 0.7152, 0.0722));
    s += uHighlights * pow(lum, 4.0) * vec3(1.0, 0.97, 0.9);
    acc += s * w;
    wsum += w;
  }
  gl_FragColor = vec4(clamp(acc / wsum, 0.0, 1.0), 1.0);
}
`;

// Pass DOF: canvas -> FramebufferTexture, depth prepass, lalu quad blur.
export function createDofPass(renderer, width, height) {
  let frameTexture = new THREE.FramebufferTexture(width, height);
  frameTexture.minFilter = THREE.LinearFilter;
  frameTexture.magFilter = THREE.LinearFilter;
  frameTexture.generateMipmaps = false;
  frameTexture.colorSpace = THREE.NoColorSpace;

  function makeDepthTarget(w, h) {
    const depthTexture = new THREE.DepthTexture(w, h);
    depthTexture.minFilter = THREE.NearestFilter;
    depthTexture.magFilter = THREE.NearestFilter;
    depthTexture.generateMipmaps = false;
    const target = new THREE.WebGLRenderTarget(w, h, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: true,
      stencilBuffer: false,
      depthTexture,
      samples: 0,
    });
    return target;
  }
  let depthRT = makeDepthTarget(width, height);
  // overrideMaterial murah untuk prepass kedalaman: tidak memakai lampu,
  // tidak mengubah material asli (termasuk material outline bersama).
  const depthMat = new THREE.MeshBasicMaterial({ color: '#000000' });

  const uniforms = {
    tFrame: { value: frameTexture },
    tDepth: { value: depthRT.depthTexture },
    uResolution: { value: new THREE.Vector2(width, height) },
    uNear: { value: 0.1 },
    uFar: { value: 300 },
    uFocus: { value: 4 },
    uRange: { value: DEFAULT_DOF.range },
    uBokeh: { value: DEFAULT_DOF.bokeh },
    uHighlights: { value: 0 },
    uTaps: { value: DEFAULT_DOF.taps },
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

  function render(scene, camera, params, { focus }) {
    uniforms.uNear.value = camera.near;
    uniforms.uFar.value = camera.far;
    uniforms.uFocus.value = Math.max(0.01, focus);
    uniforms.uRange.value = params.range;
    uniforms.uBokeh.value = params.bokeh;
    uniforms.uHighlights.value = params.highlights;
    uniforms.uTaps.value = params.taps;

    // 1) Render warna seperti biasa ke canvas, lalu simpan salinannya.
    renderer.render(scene, camera);
    renderer.copyFramebufferToTexture(frameTexture);

    // 2) Prepass kedalaman. Shadow map tidak perlu dihitung ulang di sini.
    const shadowWas = renderer.shadowMap.enabled;
    const overrideWas = scene.overrideMaterial;
    renderer.shadowMap.enabled = false;
    scene.overrideMaterial = depthMat;
    renderer.setRenderTarget(depthRT);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    scene.overrideMaterial = overrideWas;
    renderer.shadowMap.enabled = shadowWas;

    // 3) Blur ke canvas (sudah dalam ruang tampilan/sRGB).
    renderer.render(postScene, postCamera);
  }

  function setSize(w, h) {
    frameTexture.image.width = w;
    frameTexture.image.height = h;
    frameTexture.needsUpdate = true;
    const old = depthRT;
    depthRT = makeDepthTarget(w, h);
    uniforms.tDepth.value = depthRT.depthTexture;
    uniforms.uResolution.value.set(w, h);
    old.depthTexture.dispose();
    old.dispose();
  }

  function dispose() {
    frameTexture.dispose();
    depthRT.depthTexture.dispose();
    depthRT.dispose();
    depthMat.dispose();
    material.dispose();
    quad.geometry.dispose();
  }

  return { render, setSize, dispose };
}
