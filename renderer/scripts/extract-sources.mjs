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
// Mata dinamis fauna (dari dynamic_expression_motion_export_code_sync.html):
// ekspresi aktif di-set controller per objek lewat setFaunaExpression sebelum factory dipanggil.
let faunaExpression = 'happy';
export function setFaunaExpression(expr) {
  faunaExpression = expr || 'happy';
}
export function addEyes(parent, xOff, y, z, size = 0.08, pupilColor = '#09090f') {
  const whiteMat = createMat('#ffffff');
  const pupilMat = createMat(pupilColor);
  const browMat = createMat('#09090f');
  const expr = faunaExpression;
  const isAngry = expr === 'angry';
  const isSad = expr === 'sad';
  const isScaredOrScream = expr === 'scared' || expr === 'scream' || expr === 'surprised';
  const isLove = expr === 'love';
  const isDizzy = expr === 'dizzy';
  const isLaugh = expr === 'laugh';
  const isPlayful = expr === 'playful';
  [-1, 1].forEach((side, idx) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * xOff, y, z);
    if (isLove) {
      const heartMat = createMat('#f43f5e');
      const h1 = makeMesh(new THREE.SphereGeometry(size * 0.65, 10, 10), heartMat, [-size * 0.35, size * 0.2, size * 0.5]);
      const h2 = makeMesh(new THREE.SphereGeometry(size * 0.65, 10, 10), heartMat, [size * 0.35, size * 0.2, size * 0.5]);
      const tip = makeMesh(new THREE.ConeGeometry(size * 0.95, size * 1.25, 8), heartMat, [0, -size * 0.35, size * 0.5], [Math.PI, 0, 0]);
      eyeGroup.add(h1, h2, tip);
    } else if (isDizzy) {
      const xMat = createMat('#ef4444');
      const b1 = makeMesh(new THREE.BoxGeometry(size * 1.8, size * 0.35, size * 0.35), xMat, [0, 0, size * 0.5], [0, 0, Math.PI / 4]);
      const b2 = makeMesh(new THREE.BoxGeometry(size * 1.8, size * 0.35, size * 0.35), xMat, [0, 0, size * 0.5], [0, 0, -Math.PI / 4]);
      eyeGroup.add(b1, b2);
    } else if (isLaugh || (isPlayful && idx === 1)) {
      const arch = makeMesh(new THREE.TorusGeometry(size * 0.85, size * 0.26, 8, 16, Math.PI), pupilMat, [0, -size * 0.1, size * 0.45]);
      eyeGroup.add(arch);
    } else {
      const sVal = isScaredOrScream ? size * 1.28 : size;
      const eye = makeMesh(new THREE.SphereGeometry(sVal, 10, 10), whiteMat, [0, 0, 0]);
      const pScale = isScaredOrScream ? 0.38 : 0.56;
      const pColor = isAngry ? '#dc2626' : pupilColor;
      const pupil = makeMesh(new THREE.SphereGeometry(sVal * pScale, 8, 8), createMat(pColor), [0, 0, sVal * 0.65]);
      const glint = makeMesh(new THREE.SphereGeometry(sVal * 0.22, 6, 6), whiteMat, [sVal * 0.25, sVal * 0.25, sVal * 0.95]);
      eyeGroup.add(eye, pupil, glint);
    }
    const browTilt = isAngry ? -side * 0.42 : isSad ? side * 0.36 : isScaredOrScream ? side * 0.25 : 0;
    const browY = y + size * 1.45 + (isScaredOrScream || isSad ? size * 0.25 : 0);
    const brow = makeMesh(
      new THREE.BoxGeometry(size * 1.75, size * 0.28, size * 0.28),
      browMat,
      [side * xOff, browY, z + size * 0.25],
      [0, 0, browTilt]
    );
    parent.add(eyeGroup, brow);
  });
}
// Mulut ekspresi fauna (dari fragmen yang sama): smile default, laugh/scream terbuka + lidah,
// angry frown, sad/scared wavy, surprised O, playful smile + lidah menjulur.
export function addExpressionMouth(parent, x, y, z, width = 0.24) {
  const mouthMat = createMat('#881337');
  const tongueMat = createMat('#fb7185');
  const mGroup = new THREE.Group();
  mGroup.position.set(x, y, z);
  if (faunaExpression === 'laugh' || faunaExpression === 'scream') {
    const openH = faunaExpression === 'scream' ? width * 0.95 : width * 0.65;
    const cavity = makeMesh(new THREE.SphereGeometry(width * 0.55, 12, 10), mouthMat, [0, 0, 0]);
    cavity.scale.set(1.15, openH / width, 0.55);
    const tongue = makeMesh(new THREE.SphereGeometry(width * 0.35, 10, 8), tongueMat, [0, -openH * 0.28, width * 0.14]);
    tongue.scale.set(1.0, 0.55, 0.45);
    mGroup.add(cavity, tongue);
  } else if (faunaExpression === 'angry') {
    const frown = makeMesh(new THREE.TorusGeometry(width * 0.5, width * 0.14, 8, 16, Math.PI), mouthMat, [0, -width * 0.22, 0], [Math.PI, 0, 0]);
    mGroup.add(frown);
  } else if (faunaExpression === 'sad' || faunaExpression === 'scared') {
    const wavy = makeMesh(new THREE.TorusGeometry(width * 0.48, width * 0.12, 8, 16, Math.PI), mouthMat, [0, -width * 0.25, 0], [Math.PI, 0, 0]);
    mGroup.add(wavy);
  } else if (faunaExpression === 'surprised') {
    const oMouth = makeMesh(new THREE.SphereGeometry(width * 0.28, 12, 12), mouthMat, [0, 0, 0]);
    oMouth.scale.set(0.95, 1.3, 0.5);
    mGroup.add(oMouth);
  } else if (faunaExpression === 'playful') {
    const smile = makeMesh(new THREE.TorusGeometry(width * 0.5, width * 0.13, 8, 16, Math.PI), mouthMat, [0, 0, 0], [0, 0, Math.PI]);
    const tongue = makeMesh(new THREE.CapsuleGeometry(width * 0.16, width * 0.22, 6, 8), tongueMat, [width * 0.1, -width * 0.22, width * 0.08], [0.3, 0, -0.2]);
    mGroup.add(smile, tongue);
  } else {
    const smile = makeMesh(new THREE.TorusGeometry(width * 0.5, width * 0.12, 8, 16, Math.PI), mouthMat, [0, 0, 0], [0, 0, Math.PI]);
    mGroup.add(smile);
  }
  parent.add(mGroup);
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

// ---------- assets-room.js (set ruang tamu-kerja minimalis) ----------
const roomText = readFileSync(join(refsDir, 'ruang_tamu_kerja_minimalis_3d.html'), 'utf8');
const roomStart = roomText.indexOf('function createParquetTexture()');
const roomEnd = roomText.indexOf('function buildLighting()');
if (roomStart < 0 || roomEnd < 0) throw new Error('Penanda bagian set ruang kerja tidak ditemukan');
const roomSegment = roomText.slice(roomStart, roomEnd).trim();
const roomJs = `// GENERATED oleh scripts/extract-sources.mjs dari references/ruang_tamu_kerja_minimalis_3d.html.
// Set tunggal ruang tamu + ruang kerja minimalis: tekstur prosedural kanvas dan builder per bagian
// (arsitektur, sofa, meja, lampu, tanaman, rak) disalin apa adanya; helper material/outline diadaptasi
// ke sistem bersama skill (satu gradientMap 3-langkah dan satu outlineMat hull untuk semua aset).
// Lampu titik bawaan builder (floor/desk) dipertahankan pada intensitas bawaannya; mode lighting
// siang/senja/malam file sumber tidak ikut (pengaturan cahaya adegan lewat rig lighting controller).
import * as THREE from 'three';

let scene = null;
let sharedGradientMap = null;
let sharedOutlineMat = null;
let toonGradientMap = null;
const stylizedMaterials = [];
const outlineMeshes = [];
const animatedLeaves = [];
let isToonEnabled = true;
let floorLampLight, deskLampLight, windowGlowLight;
let floorLampBulbMat, deskLampBulbMat, monitorScreenMat;
let sunShaftMesh, sunShaftMat;
let frontWallGroup, rightWallGroup, backWallGroup, leftWallGroup;

export function setRoomMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  toonGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
}

function createStylizedMaterial(options) {
  const toonMat = new THREE.MeshToonMaterial({
    color: options.color,
    map: options.map || null,
    gradientMap: sharedGradientMap,
    side: options.side || THREE.FrontSide,
    transparent: options.transparent || false,
    opacity: options.opacity !== undefined ? options.opacity : 1,
  });
  const entry = { toonMat, meshes: [] };
  stylizedMaterials.push(entry);
  return {
    get active() { return toonMat; },
    register(mesh) {
      entry.meshes.push(mesh);
      mesh.material = toonMat;
      return mesh;
    },
  };
}

function addToonOutline(mesh, thickness = 0.018, colorHex = 0x231d19) {
  if (!mesh || !mesh.geometry) return null;
  const outline = new THREE.Mesh(mesh.geometry, sharedOutlineMat);
  outline.userData.isOutline = true;
  outline.userData.noOutline = true;
  outline.visible = isToonEnabled;
  mesh.add(outline);
  outlineMeshes.push(outline);
  return outline;
}

` + roomSegment + `

export function buildRuangTamuKerja() {
  const root = new THREE.Group();
  scene = root;
  buildPlatformAndArchitecture();
  buildSofaAndLounge();
  buildTables();
  buildLamps();
  buildPlants();
  buildShelfAndArtwork();
  // Mode cutaway permanen untuk renderer: dinding depan & kanan disembunyikan
  // (di file sumbernya ini toggle UI applyWallVisibility) agar kamera bisa melihat interior.
  if (frontWallGroup) frontWallGroup.visible = false;
  if (rightWallGroup) rightWallGroup.visible = false;
  return root;
}

export function getAnimatedLeaves() {
  return animatedLeaves;
}
`;
writeFileSync(join(srcDir, 'assets-room.js'), roomJs);
console.log('src/assets-room.js ditulis (' + roomJs.length + ' karakter)');

// ---------- assets-gubuk.js (gubuk tua diorama) ----------
const gubukText = readFileSync(join(refsDir, 'gubuk_tua_3d_toon_shader.html'), 'utf8');
const gubukSlice = (startMarker, endMarker, inclusive = true) => {
  const s = gubukText.indexOf(startMarker);
  if (s < 0) throw new Error('Penanda gubuk tidak ditemukan: ' + startMarker);
  const e = gubukText.indexOf(endMarker, s);
  if (e < 0) throw new Error('Penanda akhir gubuk tidak ditemukan: ' + endMarker);
  return gubukText.slice(s, inclusive ? e + endMarker.length : e).trim();
};
const gubukRng = gubukSlice('function createRNG(seed = 2026)', "const container = document.getElementById('canvas-container');", false)
  .replace('const rand = createRNG(1337);', 'let rand = createRNG(1337);');
const gubukGrain = gubukSlice('function createStylizedGrainTexture()', 'const grainMap = createStylizedGrainTexture();')
  .replace('const grainMap = createStylizedGrainTexture();', 'grainMap = createStylizedGrainTexture();');
const gubukPalette = gubukSlice('// Color Palette Helpers (Weathered Wood, Rust, Moss, Stone)', '// 4. LIGHTING RIG & ATMOSPHERIC MOODS', false);
let gubukMain = gubukSlice('// 5. BUILD THE DIORAMA BASE & TERRAIN (Mossy Earth, Rocks, Steps)', 'scene.add(fireflies);');
gubukMain = gubukMain
  .replace('scene.add(worldGroup);', 'root.add(worldGroup);')
  .replace('scene.add(puff);', 'root.add(puff);')
  .replace('scene.add(fireflies);', 'root.add(fireflies);');
const gubukJs = `// GENERATED oleh scripts/extract-sources.mjs dari references/gubuk_tua_3d_toon_shader.html.
// Set tunggal diorama gubuk tua di atas pulau tanah: platform panggung, dinding papan miring
// dengan pintu ajar & jendela rusak, atap seng patchwork, lentera minyak (PointLight), tempayan,
// pagar, pohon bengkok, asap cerobong, dan kunang-kunang — builder disalin apa adanya;
// helper material diadaptasi ke sistem bersama skill (gradientMap 3-langkah + outlineMat controller).
// Mode mood sore/malam/pagi dan orbit kamera file sumber tidak ikut — suasana adegan lewat rig
// lighting controller; animasi lentera/asap/kunang diterapkan ulang sebagai fungsi t murni di controller.
import * as THREE from 'three';

let sharedGradientMap = null;
let sharedOutlineMat = null;
let grainMap = null;
let gubukRefs = null;
const lanternLight = new THREE.PointLight(0xff922b, 3.4, 7.5, 1.6);

export function setGubukMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
  if (!grainMap) grainMap = createStylizedGrainTexture();
}

function createToonMesh(geometry, colorHex, options = {}) {
  const {
    useGrain = false,
    emissive = 0x000000,
    emissiveIntensity = 0,
    castShadow = true,
    receiveShadow = true,
    transparent = false,
    opacity = 1.0,
    side = THREE.FrontSide,
  } = options;
  const mesh = new THREE.Mesh(geometry, new THREE.MeshToonMaterial({
    color: colorHex,
    gradientMap: sharedGradientMap,
    map: useGrain ? grainMap : null,
    emissive,
    emissiveIntensity,
    transparent,
    opacity,
    side,
  }));
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

${gubukRng}

${gubukGrain}

${gubukPalette}

export function buildGubukTua() {
  rand = createRNG(1337);
  const root = new THREE.Group();

${gubukMain}

  gubukRefs = { lanternBodyGroup, lanternGlass: lGlass, lanternLight, swayingFoliage, smokePuffs, fireflySeeds, fireflyGeo, fireflyMat };
  return root;
}

export function getGubukAnimated() {
  return gubukRefs;
}
`;
writeFileSync(join(srcDir, 'assets-gubuk.js'), gubukJs);
console.log('src/assets-gubuk.js ditulis (' + gubukJs.length + ' karakter)');

// ---------- assets-book.js (buku tua antik di atas meja pedestal) ----------
const bookText = readFileSync(join(refsDir, 'buku_tua_antik_3d_toon_shader.html'), 'utf8');
const bookSlice = (startMarker, endMarker, inclusive = true) => {
  const s = bookText.indexOf(startMarker);
  if (s < 0) throw new Error('Penanda buku tidak ditemukan: ' + startMarker);
  const e = bookText.indexOf(endMarker, s);
  if (e < 0) throw new Error('Penanda akhir buku tidak ditemukan: ' + endMarker);
  return bookText.slice(s, inclusive ? e + endMarker.length : e).trim();
};
const bookRng = bookSlice('function createRNG(seed = 4096)', "const container = document.getElementById('canvas-container');", false)
  .replace('const rand = createRNG(777);', 'let rand = createRNG(777);');
const bookTextures = bookSlice('function createLeatherTexture()', '// 4. STYLIZED TOON MATERIAL & INK OUTLINE FACTORY', false);
let bookMain = bookSlice('// 6. WOODEN DESK PEDESTAL & SUPPORTING STUDY PROPS (INKWELL, QUILL, CANDLE)', 'scene.add(dustParticles);');
bookMain = bookMain
  .replace('scene.add(worldGroup);', 'root.add(worldGroup);')
  .replace('scene.add(dustParticles);', 'root.add(dustParticles);');
bookMain = bookMain
  .replace(/const btnToggleBook = document\.getElementById\('btn-toggle-book'\);\n    const bookActionLabel = document\.getElementById\('book-action-label'\);\n    const btnFlipPage = document\.getElementById\('btn-flip-page'\);\n    const pageIndicator = document\.getElementById\('page-indicator'\);/, '// (DOM HUD buku dibuang dalam porting renderer — interaksi via bookTimeline di controller)')
  .replace(/function updateBookUI\(\) \{[\s\S]*?\n    \}/, 'function updateBookUI() {}')
  .replace("btnToggleBook.addEventListener('click', toggleBookOpen);\n    btnFlipPage.addEventListener('click', triggerPageFlip);", '');
{
  const rayStart = bookMain.indexOf('// Raycaster to allow clicking');
  const rayEnd = bookMain.indexOf('// =========================================================================\n    // 9. FLOATING GOLDEN DUST MOTES');
  if (rayStart < 0 || rayEnd < 0 || rayEnd <= rayStart) throw new Error('Blok raycaster buku tidak ditemukan');
  bookMain = bookMain.slice(0, rayStart) + bookMain.slice(rayEnd);
}
const bookJs = `// GENERATED oleh scripts/extract-sources.mjs dari references/buku_tua_antik_3d_toon_shader.html.
// Buku tua antik berartikulasi di atas meja pedestal (+ lilin, tinta bulu, dust motes):
// sampul depan berengsel, blok halaman, halaman membalik dengan lengkung prosedural,
// dan tekstur perkamen kanvas (3 desain spread) disalin apa adanya; helper material
// diadaptasi ke sistem bersama skill. Interaksi HUD/klik file sumber dibuang —
// buka/tutup/balik halaman dikendalikan controller lewat field bookTimeline pada entri objek
// (animasi deterministik sebagai fungsi t). Mode mood file sumber tidak ikut (rig controller).
import * as THREE from 'three';

let sharedGradientMap = null;
let sharedOutlineMat = null;
let toonGradientMap = null;
let bookRefs = null;
const candleLight = new THREE.PointLight(0xff9429, 3.8, 8.5, 1.5);

export function setBukuMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  toonGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
}

function createToonMesh(geometry, colorHex, options = {}) {
  const {
    map = null,
    emissive = 0x000000,
    emissiveIntensity = 0,
    castShadow = true,
    receiveShadow = true,
    side = THREE.FrontSide,
  } = options;
  const mesh = new THREE.Mesh(geometry, new THREE.MeshToonMaterial({
    color: colorHex,
    gradientMap: sharedGradientMap,
    map,
    emissive,
    emissiveIntensity,
    side,
  }));
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

${bookRng}

${bookTextures}

export function buildBukuTua() {
  rand = createRNG(777);
  const root = new THREE.Group();
  candleLight.position.set(-1.65, 1.15, -1.05);
  root.add(candleLight);

${bookMain}

  bookRefs = { frontCoverPivot, upperPagePivot, claspPivot, flipPagePivot, flipGeo, flipBasePos, pageBlockW, rightPageMat, leftPageMat, flipMat, pageTextures, flameMesh, candleLight, dustSeeds, dustGeo, dustMat };
  return root;
}

export function getBukuAnimated() {
  return bookRefs;
}
`;
writeFileSync(join(srcDir, 'assets-book.js'), bookJs);
console.log('src/assets-book.js ditulis (' + bookJs.length + ' karakter)');

// ---------- assets-interior.js (interior gubuk tua) ----------
const intText = readFileSync(join(refsDir, 'interior_gubuk_tua_3d_toon_shader.html'), 'utf8');
const intSlice = (startMarker, endMarker, inclusive = true) => {
  const s = intText.indexOf(startMarker);
  if (s < 0) throw new Error('Penanda interior tidak ditemukan: ' + startMarker);
  const e = intText.indexOf(endMarker, s);
  if (e < 0) throw new Error('Penanda akhir interior tidak ditemukan: ' + endMarker);
  return intText.slice(s, inclusive ? e + endMarker.length : e).trim();
};
const intRng = intSlice('function createRNG(seed = 2026)', "const container = document.getElementById('canvas-container');", false)
  .replace(/const rand = createRNG\(\d+\);/, 'let rand = createRNG(2026);');
const intTextures = intSlice('function createWoodGrainTexture()', '// 4. STYLIZED TOON MATERIAL & INK OUTLINE FACTORY', false);
const intPalette = intSlice('const WOOD_PALETTE', 'const pickMossColor = () => MOSS_PALETTE[Math.floor(rand() * MOSS_PALETTE.length)];');
let intMain = intSlice('// 6. INTERIOR CABIN ARCHITECTURE (FLOOR, WALLS, CUTAWAY, WINDOW, DOOR, RAFTERS)', 'scene.add(dustParticles);');
intMain = intMain
  .replaceAll('scene.add(cabinGroup);', 'root.add(cabinGroup);')
  .replaceAll('scene.add(puff);', 'root.add(puff);')
  .replaceAll('scene.add(dustParticles);', 'root.add(dustParticles);');
const intJs = `// GENERATED oleh scripts/extract-sources.mjs dari references/interior_gubuk_tua_3d_toon_shader.html.
// Interior gubuk tua satu ruangan (4,4 x 3,8): dinding papan miring, tungku batu dengan bara menyala,
// meja kerja (buku, surat bersegel, lentera minyak), ranjang, rak, poros cahaya jendela, asap, dan debu
// melayang — builder disalin apa adanya; material diadaptasi ke sistem bersama skill.
// Dinding depan+kanan (cutawayWallsGroup sumbernya) selalu disembunyikan agar kamera luar bisa melihat
// interior. Mode mood sore/malam/pagi tidak ikut — suasana lewat rig lighting controller; flicker
// lentera/tungku, nyala api, asap tungku, dan debu diterapkan ulang sebagai fungsi t di controller.
import * as THREE from 'three';

let sharedGradientMap = null;
let sharedOutlineMat = null;
let toonGradientMap = null;
let interiorRefs = null;
let isFireLit = true;
const inkOutlineObjects = [];
const showOutlines = true;
const inkLineMaterial = new THREE.LineBasicMaterial({ color: 0x14100e, transparent: true, opacity: 0.88 });
const currentMood = { shaftColor: new THREE.Color(0xffe0b3), shaftOpacity: 0.14, dustOpacity: 0.6, lanternBase: 3.6, hearthBase: 4.2 };
const deskLanternLight = new THREE.PointLight(0xff9429, 3.6, 6.8, 1.5);
const hearthFireLight = new THREE.PointLight(0xff6b1a, 4.2, 7.5, 1.5);

export function setInteriorMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  toonGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
}

function createToonMesh(geometry, colorHex, options = {}) {
  const {
    map = null,
    useGrain = false,
    emissive = 0x000000,
    emissiveIntensity = 0,
    castShadow = true,
    receiveShadow = true,
    transparent = false,
    opacity = 1.0,
    side = THREE.FrontSide,
  } = options;
  const mesh = new THREE.Mesh(geometry, new THREE.MeshToonMaterial({
    color: colorHex,
    gradientMap: sharedGradientMap,
    map: map || (useGrain ? woodGrainMap : null),
    emissive,
    emissiveIntensity,
    transparent,
    opacity,
    side,
  }));
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

${intRng}

${intTextures}

${intPalette}

export function buildInteriorGubuk() {
  rand = createRNG(2026);
  const root = new THREE.Group();
  deskLanternLight.position.set(-1.12, 1.15, -0.35);
  root.add(deskLanternLight);
  hearthFireLight.position.set(1.38, 0.55, -1.25);
  root.add(hearthFireLight);

${intMain}

  cutawayWallsGroup.visible = false;
  interiorRefs = { deskLanternLight, hearthFireLight, lGlass, hearthFlames, hearthSmokePuffs, dustSeeds, dustGeo };
  return root;
}

export function getInteriorAnimated() {
  return interiorRefs;
}
`;
writeFileSync(join(srcDir, 'assets-interior.js'), intJs);
console.log('src/assets-interior.js ditulis (' + intJs.length + ' karakter)');

// ---------- assets-surat.js (surat kuno & amplop perkamen) ----------
const suratText = readFileSync(join(refsDir, 'surat_kuno_amplop_perkamen_3d.html'), 'utf8');
const suratSlice = (startMarker, endMarker, inclusive = true) => {
  const s = suratText.indexOf(startMarker);
  if (s < 0) throw new Error('Penanda surat tidak ditemukan: ' + startMarker);
  const e = suratText.indexOf(endMarker, s);
  if (e < 0) throw new Error('Penanda akhir surat tidak ditemukan: ' + endMarker);
  return suratText.slice(s, inclusive ? e + endMarker.length : e).trim();
};
const suratRng = suratSlice('function createRNG(seed = 8080)', "const container = document.getElementById('canvas-container');", false)
  .replace(/const rand = createRNG\(\d+\);/, 'let rand = createRNG(8080);');
const suratTextures = suratSlice('function createWoodDeskTexture()', '// 4. STYLIZED TOON MATERIAL & INK OUTLINE FACTORY', false);
let suratMain = suratSlice('// 6. WOODEN DESK SURFACE PEDESTAL', 'scene.add(dustParticles);');
suratMain = suratMain
  .replaceAll('scene.add(worldGroup);', 'root.add(worldGroup);')
  .replaceAll('scene.add(dustParticles);', 'root.add(dustParticles);');
suratMain = suratMain
  .replace(/const btnToggleFold = document\.getElementById\('btn-toggle-fold'\);\n    const foldActionLabel = document\.getElementById\('fold-action-label'\);\n    const letterStatusLabel = document\.getElementById\('letter-status-label'\);\n    const btnFocusSeal = document\.getElementById\('btn-focus-seal'\);/, '// (DOM HUD surat dibuang dalam porting renderer — lipat/buka via letterTimeline di controller)')
  .replace(/function updateLetterUI\(\) \{[\s\S]*?\n    \}/, 'function updateLetterUI() {}')
  .replace("btnToggleFold.addEventListener('click', toggleLetterFold);", '')
  .replace(/btnFocusSeal\.addEventListener\('click', \(\) => \{[\s\S]*?\}\);\n/, '');
{
  const rayStart = suratMain.indexOf('// Click directly on the 3D letter');
  const rayEnd = suratMain.indexOf('// =========================================================================\n    // 10. FLOATING GOLDEN DUST PARTICLES');
  if (rayStart < 0 || rayEnd < 0 || rayEnd <= rayStart) throw new Error('Blok raycaster surat tidak ditemukan');
  const rayBlock = suratMain.slice(rayStart, rayEnd);
  const keepFrom = rayBlock.indexOf('const raycaster');
  suratMain = suratMain.slice(0, rayStart) + rayBlock.slice(0, keepFrom) + suratMain.slice(rayEnd);
}
const suratJs = `// GENERATED oleh scripts/extract-sources.mjs dari references/surat_kuno_amplop_perkamen_3d.html.
// Surat kuno perkamen tiga lipatan berartikulasi di atas meja pedestal (+ lilin, tinta bulu, segel lilin
// merah timbul, dust motes): panel perkamen bertekstur kanvas penuh (tulisan tangan, stempel, tanda
// tangan) disalin apa adanya; material memakai gradient/outline bersama skill.
// Interaksi HUD/klik/editor file sumber dibuang — lipat/buka surat dikendalikan controller lewat field
// letterTimeline pada entri objek (fungsi t murni). Mode mood tidak ikut (rig controller).
import * as THREE from 'three';

let sharedGradientMap = null;
let sharedOutlineMat = null;
let toonGradientMap = null;
let suratRefs = null;
const managedMeshes = [];
const inkOutlineObjects = [];
const isToonMode = true;
const showOutlines = true;
const inkLineMaterial = new THREE.LineBasicMaterial({ color: 0x14100e, transparent: true, opacity: 0.88 });
const candleLight = new THREE.PointLight(0xff9429, 3.8, 8.5, 1.5);

export function setSuratMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  toonGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
}

function createToonMesh(geometry, colorHex, options = {}) {
  const {
    map = null,
    emissive = 0x000000,
    emissiveIntensity = 0,
    castShadow = true,
    receiveShadow = true,
    side = THREE.FrontSide,
  } = options;
  const mesh = new THREE.Mesh(geometry, new THREE.MeshToonMaterial({
    color: colorHex,
    gradientMap: sharedGradientMap,
    map,
    emissive,
    emissiveIntensity,
    side,
  }));
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

${suratRng}

${suratTextures}

export function buildSuratKuno() {
  rand = createRNG(8080);
  const root = new THREE.Group();
  candleLight.position.set(-1.65, 1.12, -1.15);
  root.add(candleLight);

${suratMain}

  suratRefs = { topFoldPivot, bottomFoldPivot, flameMesh, candleLight, dustSeeds, dustGeo };
  return root;
}

export function getSuratAnimated() {
  return suratRefs;
}
`;
writeFileSync(join(srcDir, 'assets-surat.js'), suratJs);
console.log('src/assets-surat.js ditulis (' + suratJs.length + ' karakter)');

// ---------- assets-altar.js (altar pemujaan & sesajen) ----------
const altarText = readFileSync(join(refsDir, 'altar_pemujaan_sesajen_3d_toon_shader.html'), 'utf8');
const altarSlice = (startMarker, endMarker, inclusive = true) => {
  const s = altarText.indexOf(startMarker);
  if (s < 0) throw new Error('Penanda altar tidak ditemukan: ' + startMarker);
  const e = altarText.indexOf(endMarker, s);
  if (e < 0) throw new Error('Penanda akhir altar tidak ditemukan: ' + endMarker);
  return altarText.slice(s, inclusive ? e + endMarker.length : e).trim();
};
const altarPalette = altarSlice('// 3. COLOR PALETTE & REUSABLE GEOMETRIES', '// 4. SCENE ASSEMBLY: PAVILION ENVIRONMENT (BALE & FLOOR)', false);
let altarMain = altarSlice('// 4. SCENE ASSEMBLY: PAVILION ENVIRONMENT (BALE & FLOOR)', '// 10. CINEMATIC CAMERA PRESETS & SMOOTH DAMPED TRANSITIONS', false);
altarMain = altarMain
  .replaceAll('scene.add(worldGroup);', 'root.add(worldGroup);')
  .replaceAll('Math.random', 'rand');
const altarJs = `// GENERATED oleh scripts/extract-sources.mjs dari references/altar_pemujaan_sesajen_3d_toon_shader.html.
// Altar pemujaan Bali (pelinggih) lengkap di paviliun bale: ukiran batu bertingkat, janur sampian,
// canang sari & sesajen, jaja Bali, lilin pilar berkelip, pembakar dupa berasap, rak sanggar, dan
// tiga pengrajin duduk menganyam janur — builder disalin apa adanya.
// Adaptasi: shader GLSL kustom sumber diganti MeshToonMaterial bersama skill (gradientMap 3-langkah
// + outlineMat controller; opsi grain shader diabaikan, emissiveBoost dipetakan ke emissive warna dasar);
// Math.random sumber diganti RNG ber-seed agar hasil deterministik. Animasi nyala lilin & asap dupa
// diterapkan ulang sebagai fungsi t di controller.
import * as THREE from 'three';

let sharedGradientMap = null;
let sharedOutlineMat = null;
let altarRefs = null;
let outlineMaterial = null;
const outlineMeshes = [];

export function setAltarMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
  outlineMaterial = outlineMat;
}

function createRNG(seed = 2026) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let rand = createRNG(2026);

function getToonMaterial(hexColor, options = {}) {
  const { emissiveBoost = 0.0, emissive = 0x000000, side = THREE.FrontSide } = options;
  const boost = emissiveBoost > 0 ? new THREE.Color(hexColor).multiplyScalar(Math.min(1, emissiveBoost)) : null;
  return new THREE.MeshToonMaterial({
    color: hexColor,
    gradientMap: sharedGradientMap,
    emissive: boost ? boost.getHex() : emissive,
    emissiveIntensity: 1,
    side,
  });
}

function createToonMesh(geometry, colorHex, options = {}) {
  const {
    emissiveBoost = 0.0,
    emissive = 0x000000,
    side = THREE.FrontSide,
  } = options;
  const boost = emissiveBoost > 0 ? new THREE.Color(colorHex).multiplyScalar(Math.min(1, emissiveBoost)) : null;
  const mesh = new THREE.Mesh(geometry, new THREE.MeshToonMaterial({
    color: colorHex,
    gradientMap: sharedGradientMap,
    emissive: boost ? boost.getHex() : emissive,
    emissiveIntensity: boost ? 1 : 1,
    side,
  }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

${altarPalette}

export function buildAltarPemujaan() {
  rand = createRNG(2026);
  const root = new THREE.Group();

${altarMain}

  altarRefs = { candleFlames, smokeWisps };
  return root;
}

export function getAltarAnimated() {
  return altarRefs;
}
`;
writeFileSync(join(srcDir, 'assets-altar.js'), altarJs);
console.log('src/assets-altar.js ditulis (' + altarJs.length + ' karakter)');
