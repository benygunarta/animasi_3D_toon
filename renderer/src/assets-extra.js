// Aset tambahan project-local (di luar katalog 34 + 57 + 41 aset skill).
// Dipakai bila set ruangan cutaway butuh penutup atas agar background tidak
// terlihat sebagai "langit-langit hitam". Dibuat dengan helper toon yang sama
// (createMat/makeMesh + outline bersama dari controller), bukan gaya baru.
import * as THREE from 'three';
import { createMat, makeMesh } from './assets.js';

export const ExtraFactories = {
  // Plafon ruangan: slab 8.6 x 16.4 (menutup dari dinding belakang sampai
  // melewati kamera) + balok melintang + lampu gantung. Titik 0 = permukaan bawah.
  // Mesh slab/balok ditandai noShadow agar tidak mematikan key light ruangan.
  plafon_ruangan: (color = '#3a2f27', accent = '#fbbf24') => {
    const g = new THREE.Group();
    const slabMat = createMat('#5b4a3a', { emissive: '#2a1e15', emissiveIntensity: 1 });
    const beamMat = createMat('#2a1e16', { emissive: '#120b07', emissiveIntensity: 0.8 });
    const shadeMat = createMat('#fde68a', { emissive: '#f59e0b', emissiveIntensity: 0.8, doubleSide: true });
    const bulbMat = createMat('#fff7d6', { emissive: accent, emissiveIntensity: 1.5 });

    const slab = makeMesh(new THREE.BoxGeometry(8.6, 0.16, 16.4), slabMat, [0, 0.08, 0], [0, 0, 0], false, true);
    slab.userData.noShadow = true;
    g.add(slab);

    [-6.2, -3.0, 0.2, 3.0].forEach((z) => {
      const beam = makeMesh(new THREE.BoxGeometry(8.6, 0.12, 0.16), beamMat, [0, -0.02, z], [0, 0, 0], false, true);
      beam.userData.noShadow = true;
      g.add(beam);
    });

    // Lampu gantung di atas area tengah ruang (lokal z=-0.5) + cahaya praktis hangat.
    const lamp = new THREE.PointLight('#ffb36b', 8, 9, 2);
    lamp.position.set(1.9, -0.9, -0.5);
    g.add(lamp);
    g.add(
      makeMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.55, 8), beamMat, [1.9, -0.28, -0.5]),
      makeMesh(new THREE.ConeGeometry(0.34, 0.28, 20, 1, true), shadeMat, [1.9, -0.66, -0.5], [0, 0, 0], false, true),
      makeMesh(new THREE.SphereGeometry(0.11, 12, 12), bulbMat, [1.9, -0.74, -0.5], [0, 0, 0], false, true),
    );
    return g;
  },

  // Sumur Jago — properti lokal untuk EP01: cincin batu tua dengan lubang gelap.
  // Dibuat dari helper toon yang sama dengan katalog; bukan gaya baru.
  sumur_jago: (color = '#6b6257', accent = '#2a2522') => {
    const g = new THREE.Group();
    const stone = createMat(color);
    const stoneDark = createMat(accent);
    const voidMat = createMat('#07070b', { doubleSide: true });

    // Dasar gelap (tidak memantulkan cahaya) supaya lubang terbaca dari atas.
    const dark = makeMesh(new THREE.CircleGeometry(0.72, 32), voidMat, [0, 0.06, 0], [-Math.PI / 2, 0, 0], false, true);
    g.add(dark);

    // Cincin batu: 12 balok mengelilingi lubang.
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const block = makeMesh(
        new THREE.BoxGeometry(0.42, 0.3 + (i % 3) * 0.05, 0.3),
        i % 3 === 0 ? stoneDark : stone,
        [Math.cos(a) * 0.86, 0.16, Math.sin(a) * 0.86],
        [0, -a, 0],
      );
      g.add(block);
    }

    // Dua tiang + palang kayu di atas sumur.
    const wood = createMat('#3f2d20');
    for (const x of [-0.95, 0.95]) {
      g.add(makeMesh(new THREE.CylinderGeometry(0.07, 0.08, 1.25, 10), wood, [x, 0.62, 0]));
    }
    g.add(makeMesh(new THREE.BoxGeometry(2.1, 0.1, 0.12), wood, [0, 1.24, 0]));
    return g;
  },

  // Jejak babi di tanah — tapak belah dua dengan bibir lumpur lebih terang
  // supaya terbaca dari kamera insert (kontras terhadap tanah basah).
  jejak_babi: (color = '#15100e', accent = '#9a825f') => {
    const g = new THREE.Group();
    const mat = createMat(color);
    const rimMat = createMat(accent);
    const hoofPositions = [[-0.26, 0, 0], [0.26, 0, -0.5]];
    for (const [x, , z] of hoofPositions) {
      // Bibir lumpur sedikit lebih besar dan lebih terang, jadi bayangan tapak terbaca.
      const rim = makeMesh(new THREE.SphereGeometry(0.24, 14, 10), rimMat,
        [x, 0.012, z], [0, 0, 0], false, true);
      rim.scale.set(0.95, 0.1, 1.3);
      g.add(rim);
      for (const side of [-1, 1]) {
        const toe = makeMesh(new THREE.SphereGeometry(0.16, 12, 8), mat,
          [x + side * 0.105, 0.045, z], [0, 0, 0], false, true);
        toe.scale.set(0.8, 0.2, 1.25);
        g.add(toe);
      }
    }
    return g;
  },
};

export default ExtraFactories;
