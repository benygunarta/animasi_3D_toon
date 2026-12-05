// Ekstrak modul renderer dari file kanonis skill:
// - src/character.js  <- fungsi rig dari references/kode-asal.tsx (v3):
//     createToonGradientTexture, createCartoonOutlineMaterial, createToonPart,
//     computeProportions, buildCharacterRig (bagian sebelum viewport React).
// - src/assets.js     <- objek AssetFactories dari references/studio_animasi_3d_video_renderer.html
//     (versi (1): 57 aset termasuk set ruangan), dibungkus helper createMat/makeMesh
//     yang memakai gradientMap & outlineMat yang sama dengan karakter.
//   + objek AnimalFactories dari references/pustaka_templet_hewan_fauna_dunia_3d.html
//     (41 spesies; dipilih lewat resolveFactory(id, source) — default studio).
// Jalankan ulang setelah file kanonis berubah:  npm run extract
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rendererRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const refsDir = join(rendererRoot, '..', '.opencode', 'skills', 'beny-animasi-style', 'references');
const srcDir = join(rendererRoot, 'src');
mkdirSync(srcDir, { recursive: true });

// ---------- character.js ----------
const kode = readFileSync(join(refsDir, 'kode-asal.tsx'), 'utf8');
const charStart = kode.indexOf('function createToonGradientTexture()');
const charEnd = kode.indexOf('// 3. KOMPONEN VIEWPORT');
if (charStart < 0 || charEnd < 0) throw new Error('Penanda bagian karakter tidak ditemukan di kode-asal.tsx');
let charSegment = kode.slice(charStart, charEnd);
charSegment = charSegment.replace(/\n\/\/ ={10,}[\s\S]*$/, '\n'); // buang separator penutup seksi berikutnya
charSegment = charSegment.replace(/^function /gm, 'export function ');
const characterJs = `// GENERATED oleh scripts/extract-sources.mjs dari references/kode-asal.tsx (karakter v3).
// Jangan edit manual — ubah kode kanonisnya lalu jalankan: npm run extract
import * as THREE from 'three';

${charSegment.trim()}

export function createSharedGeometries() {
  return {
    sphere: new THREE.SphereGeometry(1, 32, 32),
    sphereSmall: new THREE.SphereGeometry(1, 16, 16),
    sphereTiny: new THREE.SphereGeometry(1, 12, 12),
    capsule: new THREE.CapsuleGeometry(0.5, 1, 16, 24),
    cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 24),
    torus: new THREE.TorusGeometry(0.5, 0.14, 16, 32),
    cone: new THREE.ConeGeometry(0.6, 1, 24),
  };
}
`;
writeFileSync(join(srcDir, 'character.js'), characterJs);
console.log('src/character.js ditulis (' + characterJs.length + ' karakter)');

// ---------- assets.js (brace-matching agar aman terhadap isi factory) ----------
const studio = readFileSync(join(refsDir, 'studio_animasi_3d_video_renderer.html'), 'utf8');
const aStart = studio.indexOf('const AssetFactories = {');
if (aStart < 0) throw new Error('AssetFactories tidak ditemukan di studio html');
let i = studio.indexOf('{', aStart);
const objStart = i;
let depth = 0;
let inLineComment = false, inBlockComment = false, inStr = null;
for (; i < studio.length; i++) {
  const c = studio[i], n = studio[i + 1] || '';
  if (inLineComment) { if (c === '\n') inLineComment = false; continue; }
  if (inBlockComment) { if (c === '*' && n === '/') { inBlockComment = false; i++; } continue; }
  if (inStr) {
    if (c === '\\') { i++; continue; }
    if (c === inStr) inStr = null;
    continue;
  }
  if (c === '/' && n === '/') { inLineComment = true; i++; continue; }
  if (c === '/' && n === '*') { inBlockComment = true; i++; continue; }
  if (c === "'" || c === '"' || c === '`') { inStr = c; continue; }
  if (c === '{') depth++;
  else if (c === '}') { depth--; if (depth === 0) break; }
}
if (depth !== 0) throw new Error('Brace-matching AssetFactories gagal');
const factorySegment = studio.slice(objStart, i + 1);

// ---------- AnimalFactories (pustaka fauna) ----------
const fauna = readFileSync(join(refsDir, 'pustaka_templet_hewan_fauna_dunia_3d.html'), 'utf8');
const faStart = fauna.indexOf('const AnimalFactories = {');
if (faStart < 0) throw new Error('AnimalFactories tidak ditemukan di pustaka fauna');
let j = fauna.indexOf('{', faStart);
const faObjStart = j;
let depth2 = 0;
let lc2 = false, bc2 = false, str2 = null;
for (; j < fauna.length; j++) {
  const c = fauna[j], n = fauna[j + 1] || '';
  if (lc2) { if (c === '\n') lc2 = false; continue; }
  if (bc2) { if (c === '*' && n === '/') { bc2 = false; j++; } continue; }
  if (str2) { if (c === '\\') { j++; continue; } if (c === str2) str2 = null; continue; }
  if (c === '/' && n === '/') { lc2 = true; j++; continue; }
  if (c === '/' && n === '*') { bc2 = true; j++; continue; }
  if (c === "'" || c === '"' || c === '`') { str2 = c; continue; }
  if (c === '{') depth2++;
  else if (c === '}') { depth2--; if (depth2 === 0) break; }
}
if (depth2 !== 0) throw new Error('Brace-matching AnimalFactories gagal');
const faunaSegment = fauna.slice(faObjStart, j + 1);

const assetsJs = `// GENERATED oleh scripts/extract-sources.mjs dari references/studio_animasi_3d_video_renderer.html (versi (1))
// dan references/pustaka_templet_hewan_fauna_dunia_3d.html (AnimalFactories).
// Jangan edit manual — ubah file kanonisnya lalu jalankan: npm run extract
import * as THREE from 'three';

// Material bersama dengan karakter: gradientMap & outlineMat yang SAMA (di-set dari main.js).
let sharedGradientMap = null;
let sharedOutlineMat = null;
export function setSharedToonMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
}
// Versi toon dari createMat studio (mode 'toon' selalu dipakai di renderer ini).
// Opsi roughness/metalness/flatShading dari factory diabaikan seperti mode toon studio;
// emissive/transparent/opacity dipertahankan.
export function createMat(color, opts = {}) {
  if (!sharedGradientMap) throw new Error('setSharedToonMaterials() harus dipanggil sebelum membuat aset');
  return new THREE.MeshToonMaterial({
    color,
    gradientMap: sharedGradientMap,
    emissive: opts.emissive || 0x000000,
    emissiveIntensity: opts.emissiveIntensity || 0,
    transparent: opts.transparent || false,
    opacity: opts.opacity !== undefined ? opts.opacity : 1,
    side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
}
export function makeMesh(geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}
// Helper mata dari pustaka fauna (dipakai banyak factory hewan).
export function addEyes(parent, xOff, y, z, size = 0.08, pupilColor = '#09090f') {
  const whiteMat = createMat('#ffffff');
  const pupilMat = createMat(pupilColor);
  [-1, 1].forEach((side) => {
    const eye = makeMesh(new THREE.SphereGeometry(size, 10, 10), whiteMat, [side * xOff, y, z]);
    const pupil = makeMesh(new THREE.SphereGeometry(size * 0.55, 8, 8), pupilMat, [side * xOff, y, z + size * 0.65]);
    parent.add(eye, pupil);
  });
}
// Inverted-hull outline bersama karakter; mesh transparan tipis dikecualikan (seperti studio).
export function applyInvertedOutlines(group, outlineMat) {
  group.traverse((child) => {
    if (!child.isMesh || child.userData.noOutline || child.userData.isOutline) return;
    const mat = child.material;
    if (mat && mat.transparent && mat.opacity < 0.9) return;
    if (child.children.some((c) => c.userData.isOutline)) return;
    const outline = new THREE.Mesh(child.geometry, outlineMat);
    outline.userData.isOutline = true;
    outline.userData.noOutline = true;
    outline.castShadow = false;
    outline.receiveShadow = false;
    child.add(outline);
  });
}

export const AssetFactories = ${factorySegment};

export const AnimalFactories = ${faunaSegment};

// Pilih factory berdasarkan sumber: 'studio' (default, termasuk 7 id tumpang-tindih),
// 'fauna' (versi pustaka_templet_hewan), atau tanpa sumber = studio dulu lalu fauna.
export function resolveFactory(assetId, source) {
  if (source === 'fauna') return AnimalFactories[assetId];
  if (source === 'studio') return AssetFactories[assetId];
  return AssetFactories[assetId] || AnimalFactories[assetId];
}
`;
writeFileSync(join(srcDir, 'assets.js'), assetsJs);
console.log('src/assets.js ditulis (' + assetsJs.length + ' karakter)');
