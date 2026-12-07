// Aset tambahan project-local (di luar katalog 34 + 57 + 41 aset skill).
// Dipakai bila set ruangan cutaway butuh penutup atas agar background tidak
// terlihat sebagai "langit-langit hitam". Dibuat dengan helper toon yang sama
// (createMat/makeMesh + outline bersama dari controller), bukan gaya baru.
import * as THREE from 'three';
import { createMat, makeMesh } from './assets.js';
import { KosFactories } from './assets-kos.js';
import { Kamar13Factories } from './assets-kamar13.js';
import { Galeri22Factories } from './assets-galeri22.js';

export const ExtraFactories = {
  ...KosFactories,
  ...Kamar13Factories,
  ...Galeri22Factories,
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

  // Tanda di tanah ladang kering (EP03) — lingkaran kecil + panah + garis lurus
  // ke -Z (Sumur Jago). Goresan gelap dengan bibir tanah terang, pola sama
  // dengan jejak_babi. Muncul/menyusut lewat keyframe scale/rot entri objek.
  tanda_ladang: (color = '#241a12', accent = '#9a825f') => {
    const g = new THREE.Group();
    const mat = createMat(color);
    const rimMat = createMat(accent);

    // Lingkaran (idon): torus pipih + titik tengah, bibir terang di bawahnya.
    const ringRim = makeMesh(new THREE.SphereGeometry(0.62, 20, 10), rimMat, [0, 0.012, 0], [0, 0, 0], false, true);
    ringRim.scale.set(1, 0.12, 1);
    const ring = makeMesh(new THREE.TorusGeometry(0.5, 0.055, 8, 32), mat, [0, 0.045, 0], [Math.PI / 2, 0, 0], false, true);
    ring.scale.set(1, 1, 0.45);
    const dotRim = makeMesh(new THREE.SphereGeometry(0.2, 14, 10), rimMat, [0, 0.012, 0], [0, 0, 0], false, true);
    dotRim.scale.set(1, 0.12, 1);
    const dot = makeMesh(new THREE.SphereGeometry(0.13, 12, 8), mat, [0, 0.04, 0], [0, 0, 0], false, true);
    dot.scale.set(1, 0.35, 1);
    g.add(ringRim, ring, dotRim, dot);

    // Garis lurus mengarah ke -Z dari lingkaran.
    const lineRim = makeMesh(new THREE.BoxGeometry(0.2, 0.024, 2.4), rimMat, [0, 0.012, -1.55], [0, 0, 0], false, true);
    const line = makeMesh(new THREE.BoxGeometry(0.11, 0.035, 2.3), mat, [0, 0.04, -1.55], [0, 0, 0], false, true);
    g.add(lineRim, line);

    // Mata panah di ujung garis (menunjuk Sumur Jago).
    const headRim = makeMesh(new THREE.SphereGeometry(0.3, 14, 10), rimMat, [0, 0.012, -2.85], [0, 0, 0], false, true);
    headRim.scale.set(1.15, 0.12, 1.5);
    const head = makeMesh(new THREE.ConeGeometry(0.24, 0.62, 4), mat, [0, 0.05, -2.85], [-Math.PI / 2, 0, Math.PI / 4], false, true);
    head.scale.set(1, 1, 0.35);
    g.add(headRim, head);

    // Dua goresan pendek di sisi lingkaran (pola tambahan, bukan tulisan modern).
    for (const sx of [-0.78, 0.78]) {
      const tickRim = makeMesh(new THREE.BoxGeometry(0.09, 0.024, 0.5), rimMat, [sx, 0.012, -0.15], [0, sx > 0 ? -0.35 : 0.35, 0], false, true);
      const tick = makeMesh(new THREE.BoxGeometry(0.055, 0.035, 0.44), mat, [sx, 0.04, -0.15], [0, sx > 0 ? -0.35 : 0.35, 0], false, true);
      g.add(tickRim, tick);
    }
    return g;
  },

  // Tiang tua ladang (EP03) — tiang kayu miring dengan palang, goresan tanda
  // serupa di badan tiang (cincin + tiga sayatan gelap menghadap +Z selatan).
  tiang_tua: (color = '#4a3826', accent = '#241a12') => {
    const g = new THREE.Group();
    const wood = createMat(color);
    const dark = createMat(accent);

    const post = makeMesh(new THREE.CylinderGeometry(0.09, 0.13, 3.3, 10), wood, [0, 1.62, 0], [0, 0, 0.05]);
    const cross = makeMesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 8), wood, [0.02, 2.85, 0], [0, 0, Math.PI / 2 - 0.08]);
    g.add(post, cross);

    // Goresan tanda pada tiang: cincin gelap + tiga sayatan miring.
    const ring = makeMesh(new THREE.TorusGeometry(0.125, 0.028, 8, 18), dark, [-0.03, 1.7, 0], [Math.PI / 2, 0, 0.05], false, false);
    g.add(ring);
    for (let i = 0; i < 3; i++) {
      g.add(makeMesh(new THREE.BoxGeometry(0.045, 0.34, 0.03), dark, [-0.05 + i * 0.07, 1.28, 0.105], [0, 0, 0.5], false, false));
    }

    // Batu pijakan di kaki tiang.
    for (const [x, z, s] of [[-0.28, 0.12, 0.22], [0.3, -0.08, 0.18], [0.05, 0.3, 0.15]]) {
      const stone = makeMesh(new THREE.SphereGeometry(s, 10, 8), dark, [x, s * 0.35, z]);
      stone.scale.set(1, 0.55, 1);
      g.add(stone);
    }
    return g;
  },

  // Label nama mengambang untuk flashback (EP03): papan kecil bertekstur teks
  // kanvas + tangkai tipis ke kepala karakter. Sengaja MeshBasicMaterial
  // (elemen keterangan, bukan properti dunia) supaya terbaca di semua cahaya.
  // Teks dikunci per factory — factory generik tidak bisa membawa teks custom.
  label_nama: (teks) => {
    const g = new THREE.Group();
    const canvas = document.createElement('canvas');
    canvas.width = 640; canvas.height = 160;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 640, 160);
    const r = 34;
    ctx.beginPath();
    ctx.roundRect(8, 18, 624, 124, r);
    ctx.fillStyle = 'rgba(26, 18, 12, 0.88)';
    ctx.fill();
    ctx.strokeStyle = '#f3e5c3';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = '#f7ecd2';
    ctx.font = 'bold 56px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(teks, 320, 84);
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
    const papan = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.39), mat);
    papan.userData.noShadow = true;
    g.add(papan);
    const tangkai = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.5, 6),
      new THREE.MeshBasicMaterial({ color: '#e8d9b0' }),
    );
    tangkai.position.set(0, -0.42, 0);
    tangkai.userData.noShadow = true;
    g.add(tangkai);
    return g;
  },

  label_yuda_kecil: () => ExtraFactories.label_nama('Yuda saat kecil'),
  label_nenek_rukiyah: () => ExtraFactories.label_nama('Nenek Rukiyah'),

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
        const toe = makeMesh(new THREE.SphereGeometry(0.135, 12, 8), mat,
          [x + side * 0.095, 0.05, z], [0, 0, 0], false, true);
        toe.scale.set(0.75, 0.3, 1.3);
        g.add(toe);
      }
    }
    return g;
  },

  // Meja hutang EP01 — meja kayu sederhana + tumpukan catatan kertas di atasnya
  // (beat "catatan hutang menumpuk, tidak langsung disentuh"). Kertas polos
  // tanpa teks terbaca (teks diserahkan ke narasi, bukan gambar). Titik 0 =
  // permukaan lantai; permukaan meja di y≈0.98.
  meja_hutang: (color = '#6b4632', accent = '#e8dcc0') => {
    const g = new THREE.Group();
    const wood = createMat(color);
    const woodDark = createMat('#4a2f20');
    const paperMat = createMat(accent);
    const paperMat2 = createMat('#d9c9a3');

    g.add(makeMesh(new THREE.BoxGeometry(2.3, 0.1, 1.15), wood, [0, 0.93, 0]));
    for (const [lx, lz] of [[1.0, 0.45], [-1.0, 0.45], [1.0, -0.45], [-1.0, -0.45]]) {
      g.add(makeMesh(new THREE.BoxGeometry(0.11, 0.9, 0.11), woodDark, [lx, 0.45, lz]));
    }
    // Tiga tumpukan kertas tidak rata + satu amplop miring di atas meja.
    const stacks = [
      { pos: [-0.62, 0, 0.12], rot: 0.16, layers: 6 },
      { pos: [0.05, 0, -0.18], rot: -0.1, layers: 4 },
      { pos: [0.68, 0, 0.2], rot: 0.34, layers: 7 },
    ];
    for (const s of stacks) {
      for (let i = 0; i < s.layers; i++) {
        g.add(makeMesh(new THREE.BoxGeometry(0.58, 0.022, 0.42), i % 2 ? paperMat : paperMat2,
          [s.pos[0] + (i % 3 - 1) * 0.02, 0.995 + i * 0.024, s.pos[2] + (i % 2) * 0.015], [0, s.rot + (i % 3 - 1) * 0.06, 0]));
      }
    }
    g.add(makeMesh(new THREE.BoxGeometry(0.5, 0.03, 0.36), paperMat, [0.32, 1.02, 0.34], [0, -0.5, 0]));
    // Pensil di samping tumpukan.
    g.add(makeMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 8), createMat('#b91c1c'), [0.28, 1.0, -0.32], [Math.PI / 2, 0, 0.7]));
    return g;
  },

  // Sudut goresan EP01 — potongan dinding rumah tua: panel belakang + panel
  // samping (sudut ruangan) dengan goresan lama berbentuk silang tak rapi di
  // panel belakang. Dipakai sebagai objek match S04→S05→S06 (masa kini ↔
  // flashback memakai framing sudut yang sama). Titik 0 = lantai; panel
  // belakang di z≈0 menghadap +Z, goresan di sekitar [0.55, 2.1, 0.06].
  sudut_goresan: (color = '#8a7a63', accent = '#241a12') => {
    const g = new THREE.Group();
    const wall = createMat(color);
    const scratch = createMat(accent);
    g.add(makeMesh(new THREE.BoxGeometry(3.4, 3.6, 0.18), wall, [0, 1.8, -0.09]));
    g.add(makeMesh(new THREE.BoxGeometry(0.18, 3.6, 2.6), wall, [-1.7, 1.8, 1.2]));
    // Dua goresan menyilang (agak tidak sejajar, seperti dikerok lama) + satu
    // goresan pendek di bawahnya.
    const strokes = [
      { pos: [0.55, 2.12, 0.035], rotZ: 0.72, len: 1.15 },
      { pos: [0.58, 2.08, 0.035], rotZ: -0.68, len: 1.05 },
      { pos: [0.5, 1.74, 0.035], rotZ: 0.25, len: 0.5 },
    ];
    for (const s of strokes) {
      g.add(makeMesh(new THREE.BoxGeometry(s.len, 0.1, 0.03), scratch, s.pos, [0, 0, s.rotZ], false, true));
    }
    return g;
  },

  // Kursi kayu EP04 — Bayu duduk di kursi kayu di dalam gubuk (pose `sit`).
  // Tinggi dudukan (permukaan atas) ≈0,50 m agar pinggul pose sit menapak
  // persis di dudukan dengan origin karakter di lantai. Dudukan menghadap
  // +Z lokal; sandaran di sisi -Z. Samakan rotY entri ini dengan hadap Bayu.
  kursi_kayu: (color = '#6b4632', accent = '#4a2f20') => {
    const g = new THREE.Group();
    const wood = createMat(color);
    const woodDark = createMat(accent);

    // Dudukan: papan tebal, permukaan atas di y=0,50.
    g.add(makeMesh(new THREE.BoxGeometry(0.56, 0.07, 0.5), wood, [0, 0.465, 0]));
    // Empat kaki miring ringan.
    for (const [lx, lz] of [[0.23, 0.19], [-0.23, 0.19], [0.23, -0.19], [-0.23, -0.19]]) {
      g.add(makeMesh(new THREE.BoxGeometry(0.07, 0.44, 0.07), woodDark, [lx, 0.22, lz]));
    }
    // Palang penguat antar-kaki depan & samping.
    g.add(makeMesh(new THREE.BoxGeometry(0.46, 0.05, 0.05), woodDark, [0, 0.16, 0.19]));
    g.add(makeMesh(new THREE.BoxGeometry(0.05, 0.05, 0.38), woodDark, [0.23, 0.16, 0]));
    g.add(makeMesh(new THREE.BoxGeometry(0.05, 0.05, 0.38), woodDark, [-0.23, 0.16, 0]));
    // Sandaran: dua tiang belakang + dua palang horizontal.
    for (const lx of [-0.23, 0.23]) {
      g.add(makeMesh(new THREE.BoxGeometry(0.07, 0.62, 0.06), wood, [lx, 0.8, -0.23], [-0.08, 0, 0]));
    }
    g.add(makeMesh(new THREE.BoxGeometry(0.53, 0.11, 0.045), wood, [0, 1.02, -0.255], [-0.08, 0, 0]));
    g.add(makeMesh(new THREE.BoxGeometry(0.53, 0.09, 0.045), woodDark, [0, 0.76, -0.24], [-0.08, 0, 0]));
    return g;
  },

  // Tambang batu EP04 — tali tambang terpasang di tepi Sumur Jago: batu jangkar
  // di depan (+Z lokal, ke arah sumur), gulungan tali di tanah, dan satu
  // lingkaran tali setinggi pinggang (y≈0,98) tempat Bayu terikat saat kneel.
  // Bukan kekerasan grafis: tali melingkari badan tanpa luka; wajah & ekspresi
  // pasrah yang bercerita. Samakan rotY dengan hadap Bayu (ke sumur).
  tambang_batu: (color = '#8a6d4b', accent = '#6b6257') => {
    const g = new THREE.Group();
    const rope = createMat(color);
    const ropeDark = createMat('#5d4a32');
    const stone = createMat(accent);

    // Batu jangkar di depan (+Z): bongkahan pipih tempat tali ditambatkan.
    const anchor = makeMesh(new THREE.SphereGeometry(0.34, 12, 10), stone, [0.1, 0.14, 0.95]);
    anchor.scale.set(1.15, 0.55, 0.95);
    g.add(anchor);
    // Gulungan tali di tanah (3 cincin bertumpuk) di sisi kanan.
    for (let i = 0; i < 3; i++) {
      const coil = makeMesh(new THREE.TorusGeometry(0.3 - i * 0.03, 0.055, 8, 24), i % 2 ? ropeDark : rope,
        [0.62, 0.055 + i * 0.1, 0.25], [Math.PI / 2, 0, 0], false, true);
      coil.scale.set(1, 1, 0.8);
      g.add(coil);
    }
    // Tali dari gulungan ke batu jangkar (segmen miring di tanah).
    g.add(makeMesh(new THREE.BoxGeometry(0.09, 0.05, 0.85), ropeDark, [0.38, 0.07, 0.62], [0, 0.35, 0], false, true));
    // Lingkaran tali di badan (horizontal, setinggi pinggang saat kneel).
    const ring = makeMesh(new THREE.TorusGeometry(0.46, 0.05, 8, 28), rope, [0, 0.98, 0], [Math.PI / 2, 0, 0], false, true);
    ring.scale.set(1, 1.15, 1);
    g.add(ring);
    // Ujung tali dari lingkaran badan turun ke gulungan.
    g.add(makeMesh(new THREE.BoxGeometry(0.07, 0.95, 0.07), rope, [0.44, 0.48, 0.12], [0, 0, 0.18], false, true));
    return g;
  },
};

export default ExtraFactories;
