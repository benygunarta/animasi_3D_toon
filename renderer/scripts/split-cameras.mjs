// Pecah kamera per-sudut: mengubah array `shots` inline di scene JSON menjadi
// satu file per shot di src/cameras/<nama>.js, dan scene cukup menyebut namanya:
//   "shots": ["sample-wide", "sample-closeup-dito", ...]
// Controller menyelesaikan nama lewat registry src/cameras/index.js.
// Untuk memakai pada scene baru: tambahkan mapping di bawah, lalu jalankan:
//   node scripts/split-cameras.mjs
// Aman dijalankan ulang: shot yang sudah berupa string nama dilewati.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rendererRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const scenesDir = join(rendererRoot, 'scenes');
const camerasDir = join(rendererRoot, 'src', 'cameras');
mkdirSync(camerasDir, { recursive: true });

// Nama file kamera untuk tiap shot (berurutan sesuai array shots di scenenya).
const PLAN = {
  'sample.json': ['sample-wide', 'sample-closeup-dito', 'sample-orbit-duo'],
  'sample-sit.json': ['sit-medium', 'sit-closeup-dito'],
  'sample-fauna.json': ['fauna-wide', 'fauna-orbit-singa'],
  'pesugihan-3d.json': ['pesugihan-wide', 'pesugihan-kuntilanak', 'pesugihan-orbit-kneel'],
};

const allNames = [];
for (const [file, names] of Object.entries(PLAN)) {
  const scenePath = join(scenesDir, file);
  const scene = JSON.parse(readFileSync(scenePath, 'utf8'));
  if (!Array.isArray(scene.shots)) { console.log(file + ': tidak ada shots, dilewati'); continue; }
  const resolved = scene.shots.map((shot, idx) => {
    if (typeof shot === 'string') { allNames.push(shot); return shot; }
    const name = names[idx];
    if (!name) throw new Error(`${file} shot[${idx}] tidak punya nama di PLAN`);
    const body = `// Sudut kamera "${name}" — dipakai oleh scenes/${file} (shot ${idx}).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = ${JSON.stringify(shot, null, 2)};
export default shot;
`;
    writeFileSync(join(camerasDir, name + '.js'), body);
    console.log(`${file} shot[${idx}] -> src/cameras/${name}.js`);
    allNames.push(name);
    return name;
  });
  scene.shots = resolved;
  writeFileSync(scenePath, JSON.stringify(scene, null, 2) + '\n');
  console.log(file + ' diperbarui: ' + resolved.join(', '));
}

const unique = [...new Set(allNames)];
const imports = unique.map((n) => `import shot_${n.replaceAll('-', '_')} from './${n}.js';`).join('\n');
const entries = unique.map((n) => `  '${n}': shot_${n.replaceAll('-', '_')},`).join('\n');
const indexJs = `// Registry sudut kamera — satu file per sudut di folder ini.
// Tambah sudut baru: buat file <nama>.js (export const shot), impor di sini, daftarkan namanya.
// Scene menyebut nama ini di array "shots" (string) atau { "ref": "<nama>", ...override }.
${imports}

export const CAMERA_LIBRARY = {
${entries}
};
`;
writeFileSync(join(camerasDir, 'index.js'), indexJs);
console.log('src/cameras/index.js ditulis (' + unique.length + ' sudut)');
