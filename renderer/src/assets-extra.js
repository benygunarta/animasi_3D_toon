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

  // Panci jatuh EP05 — panci dapur terbaring miring di lantai + tutupnya
  // terlepas bersandar + centong di samping (beat "panci masih tergeletak
  // di lantai dapur"). Titik 0 = lantai; badan panci miring ±75° seperti
  // baru jatuh. Dibuat dengan helper toon yang sama.
  panci_jatuh: (color = '#8f9aa6', accent = '#4b5563') => {
    const g = new THREE.Group();
    const metal = createMat(color);
    const metalDark = createMat(accent);

    // Badan panci terbaring miring (rotZ besar), bibir atas menghadap kamera +Z.
    const body = makeMesh(new THREE.CylinderGeometry(0.27, 0.22, 0.2, 20, 1, true), metal, [0, 0.24, 0], [0.25, 0, 1.32]);
    const bottom = makeMesh(new THREE.CylinderGeometry(0.22, 0.22, 0.03, 20), metalDark, [0.17, 0.13, -0.05], [0.25, 0, 1.32]);
    g.add(body, bottom);
    // Pegangan panci menunjuk ke kiri-bawah.
    g.add(makeMesh(new THREE.BoxGeometry(0.34, 0.045, 0.07), metalDark, [-0.3, 0.1, 0.04], [0, 0.15, 0.5]));
    // Tutup terlepas, bersandar miring di sisi kanan badan.
    const lid = makeMesh(new THREE.CylinderGeometry(0.25, 0.27, 0.045, 20), metal, [0.38, 0.13, 0.18], [0.9, 0.3, 0.25]);
    g.add(lid);
    g.add(makeMesh(new THREE.SphereGeometry(0.045, 12, 10), metalDark, [0.4, 0.24, 0.14]));
    // Centong tergeletak di depan (gagang + sendok dangkal).
    g.add(makeMesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 8), metalDark, [-0.08, 0.03, 0.42], [Math.PI / 2, 0, 0.35]));
    const scoop = makeMesh(new THREE.SphereGeometry(0.075, 14, 10), metal, [-0.22, 0.035, 0.58]);
    scoop.scale.set(1, 0.45, 1.25);
    g.add(scoop);
    return g;
  },

  // Jejak kaki basah EP05/EP06 — satu tapak telanjang (pola jejak_babi:
  // tapak gelap + bibir tanah terang) supaya terbaca dari kamera insert
  // terhadap tanah basah. Satu instance = satu langkah; arah jalan = +Z
  // lokal (jari di depan). Pasang bergantian kiri/kanan di scene.
  jejak_kaki: (color = '#241a12', accent = '#9a825f') => {
    const g = new THREE.Group();
    const mat = createMat(color);
    const rimMat = createMat(accent);

    // Bibir lumpur terang (seluruh tapak) + telapak gelap memanjang.
    const rim = makeMesh(new THREE.SphereGeometry(0.17, 16, 10), rimMat, [0, 0.012, 0], [0, 0, 0], false, true);
    rim.scale.set(0.72, 0.1, 1.7);
    g.add(rim);
    const sole = makeMesh(new THREE.SphereGeometry(0.145, 14, 10), mat, [0, 0.045, 0.02], [0, 0, 0], false, true);
    sole.scale.set(0.62, 0.14, 1.55);
    g.add(sole);
    // Bantalan jari di depan (+Z) dan tumit di belakang.
    const toes = makeMesh(new THREE.SphereGeometry(0.085, 12, 8), mat, [0, 0.05, 0.19], [0, 0, 0], false, true);
    toes.scale.set(0.85, 0.28, 0.9);
    g.add(toes);
    const heel = makeMesh(new THREE.SphereGeometry(0.08, 12, 8), mat, [0, 0.045, -0.19], [0, 0, 0], false, true);
    heel.scale.set(0.8, 0.3, 1.0);
    g.add(heel);
    return g;
  },

  // Kertas daftar korban EP06 — selembar kertas usang dari celah batu
  // Sumur Jago: deretan nama + tahun kabur dan satu kata stempel berulang.
  // Teks kanvas adalah lapisan teks publik (terlihat penonton), jadi kata
  // sensitif ditulis tersensor TUMB4L sesuai aturan skill (sensor teks
  // publik) — teks kanonis di naskah tetap kata utuh. Titik 0 = permukaan
  // kertas (plane sedikit miring ditangani rotasi entri objek).
  kertas_daftar: () => {
    const g = new THREE.Group();
    const canvas = document.createElement('canvas');
    canvas.width = 640; canvas.height = 460;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#c9b183';
    ctx.fillRect(0, 0, 640, 460);
    // Noda usia (deterministik: fungsi sinus dari indeks sel, tanpa acak).
    for (let i = 0; i < 26; i++) {
      const x = (Math.sin(i * 37.7) * 0.5 + 0.5) * 640;
      const y = (Math.sin(i * 91.3 + 2) * 0.5 + 0.5) * 460;
      const r = 18 + (Math.sin(i * 53.1) * 0.5 + 0.5) * 46;
      ctx.fillStyle = `rgba(122, 90, 48, ${0.05 + (i % 4) * 0.02})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(74, 52, 28, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 612, 432);
    ctx.fillStyle = '#3d2c17';
    ctx.font = 'bold 40px Arial, sans-serif';
    ctx.textAlign = 'left';
    const rows = [
      'S. WIJAYA  ·  1968',
      'M. RAHARJA  ·  1974',
      'R. DEMIANTI  ·  1981',
      'H. SANTOSO  ·  1989',
      '— — — — —',
      't a n p a   n a m a',
    ];
    rows.forEach((t, i) => ctx.fillText(t, 48, 92 + i * 58));
    // Stempel merah miring berulang (tersensor untuk teks publik).
    ctx.save();
    ctx.translate(400, 368);
    ctx.rotate(-0.16);
    ctx.font = 'bold 62px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(148, 28, 28, 0.72)';
    ctx.fillText('TUMB4L', 0, 0);
    ctx.strokeStyle = 'rgba(148, 28, 28, 0.55)';
    ctx.lineWidth = 5;
    ctx.strokeRect(-158, -52, 316, 76);
    ctx.restore();
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.42), mat);
    paper.rotation.x = -Math.PI / 2;
    paper.userData.noOutline = true;
    paper.userData.noShadow = true;
    g.add(paper);
    return g;
  },

  // Kabut bibir sumur EP05 — gumpalan kabut pucat transparan yang naik
  // dari bibir Sumur Jago ("mengembuskan kabut seperti napas"). MeshBasic
  // transparan tanpa outline (elemen atmosfer, bukan properti padat);
  // gerak naik/tumbuh lewat keyframe scale/pos entri objek.
  kabut_sumur: () => {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: '#cbd5e1', transparent: true, opacity: 0.32, depthWrite: false });
    const blobs = [
      [0, 0.14, 0, 0.55], [-0.4, 0.2, 0.15, 0.42], [0.42, 0.18, -0.1, 0.46],
      [-0.15, 0.34, -0.3, 0.38], [0.25, 0.3, 0.3, 0.34], [0, 0.48, 0, 0.4],
    ];
    for (const [x, y, z, r] of blobs) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat);
      m.position.set(x, y, z);
      m.scale.set(1.25, 0.5, 1.1);
      m.userData.noOutline = true;
      m.userData.noShadow = true;
      g.add(m);
    }
    return g;
  },

  // Bayangan besar EP06 — massa gelap tak utuh di balik bibir sumur dalam
  // kabut ("bayangan besar bergerak, tidak utuh, tidak jelas"). Sengaja
  // BUKAN sosok bermata/makhluk: gumpalan gelap transparan tanpa fitur,
  // selalu di balik bibir sumur dan kabut, kamera tidak pernah menatap
  // turun ke lubang (anti-reveal §13). Merayap lewat keyframe entri objek.
  bayangan_sumur: () => {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: '#05050a', transparent: true, opacity: 0.52, depthWrite: false });
    const blobs = [
      [0, 0.7, 0, 0.85, 1.15], [-0.7, 0.45, 0.1, 0.55, 0.8],
      [0.7, 0.5, -0.05, 0.6, 0.9], [0.15, 1.5, -0.1, 0.5, 0.85], [-0.25, 0.25, 0.25, 0.45, 0.55],
    ];
    for (const [x, y, z, r, sy] of blobs) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
      m.position.set(x, y, z);
      m.scale.set(1, sy, 1);
      m.userData.noOutline = true;
      m.userData.noShadow = true;
      g.add(m);
    }
    return g;
  },

  // Mata merah samar EP07 — dua titik merah redup di dalam kabut di balik
  // massa bayangan ("mata merah redup" pada narasi). Sengaja hanya dua
  // titik cahaya tanpa wajah/badan: wujudnya tetap tidak gambang (§13).
  mata_bayangan: () => {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: '#e01e14', transparent: true, opacity: 0.8 });
    for (const x of [-0.19, 0.19]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), mat);
      m.position.set(x, 0, 0);
      m.scale.set(1, 1.35, 0.6);
      m.userData.noOutline = true;
      m.userData.noShadow = true;
      g.add(m);
    }
    return g;
  },

  // Lukisan keluarga roboh EP07/EP08 — bingkai kayu tergeletak miring di
  // lantai dengan satu sudut terlipat + lukisan keluarga tergambar kanvas
  // (siluet sederhana: dua dewasa, satu anak, satu lansia) + kertas-kertas
  // berhamburan di sekelilingnya. Teks tidak ada pada lukisan (gambar murni).
  lukisan_roboh: (color = '#6b4632', accent = '#2a1e15') => {
    const g = new THREE.Group();
    const frameMat = createMat(color);
    const darkMat = createMat(accent);
    const canvasEl = document.createElement('canvas');
    canvasEl.width = 512; canvasEl.height = 380;
    const ctx = canvasEl.getContext('2d');
    ctx.fillStyle = '#8a7a5c';
    ctx.fillRect(0, 0, 512, 380);
    ctx.fillStyle = '#a08b64';
    ctx.fillRect(0, 240, 512, 140);
    // Empat sosok keluarga (kepala + badan) berdiri berurutan.
    const figures = [
      [118, 150, 34, '#5b3413'], [196, 162, 30, '#14532d'],
      [268, 196, 22, '#7f1d1d'], [344, 142, 32, '#3f3f46'],
    ];
    for (const [x, y, r, c] of figures) {
      ctx.fillStyle = '#e8dcc0';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c;
      ctx.fillRect(x - r * 0.85, y + r * 0.9, r * 1.7, 150);
    }
    const tex = new THREE.CanvasTexture(canvasEl);
    tex.anisotropy = 4;
    const picMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    const tilt = new THREE.Group();
    tilt.rotation.x = -1.18;
    tilt.position.set(0, 0.3, 0);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.78), picMat);
    pic.userData.noOutline = true;
    pic.userData.noShadow = true;
    tilt.add(pic);
    // Bingkai: empat batang kayu mengelilingi lukisan.
    tilt.add(makeMesh(new THREE.BoxGeometry(1.18, 0.07, 0.04), frameMat, [0, 0.425, 0.005]));
    tilt.add(makeMesh(new THREE.BoxGeometry(1.18, 0.07, 0.04), frameMat, [0, -0.425, 0.005]));
    tilt.add(makeMesh(new THREE.BoxGeometry(0.07, 0.9, 0.04), frameMat, [-0.565, 0, 0.005]));
    tilt.add(makeMesh(new THREE.BoxGeometry(0.07, 0.9, 0.04), frameMat, [0.565, 0, 0.005]));
    // Sudut kanan bawah terlipat menonjol ke depan (beat "satu sudut tertarik").
    const fold = makeMesh(new THREE.BoxGeometry(0.2, 0.16, 0.03), darkMat, [0.5, -0.36, 0.09], [0.5, 0, -0.3]);
    tilt.add(fold);
    g.add(tilt);
    // Kertas berhamburan di lantai sekeliling bingkai (polos bergoresan).
    const paperMat = createMat('#d9c9a3');
    const paperSpots = [[-0.85, 0.35, 0.4], [0.75, 0.5, -0.3], [-0.6, -0.45, 1.1], [0.95, -0.35, 0.8], [0.1, 0.75, 0.2]];
    for (const [x, z, r] of paperSpots) {
      g.add(makeMesh(new THREE.BoxGeometry(0.3, 0.012, 0.22), paperMat, [x, 0.015, z], [0, r, 0], false, true));
    }
    return g;
  },

  // Kertas berjatuhan EP08 — empat lembar kertas melayang/jatuh perlahan
  // di dalam rumah ("kertas berjatuhan" tanpa sebab). Gerak jatuh & putar
  // lewat keyframe entri objek (satu grup bergerak bersama).
  kertas_jatuh: (color = '#d9c9a3') => {
    const g = new THREE.Group();
    const paperMat = createMat(color);
    const spots = [[-0.4, 0, 0.1, 0.3], [0.25, 0.35, -0.2, -0.2], [0.6, -0.25, 0.3, 0.9], [-0.15, -0.4, -0.35, 1.4]];
    for (const [x, y, z, r] of spots) {
      g.add(makeMesh(new THREE.BoxGeometry(0.28, 0.01, 0.2), paperMat, [x, y, z], [0.4 + r * 0.15, r, 0.2], false, true));
    }
    return g;
  },

  // Kunci kecil EP08–EP10 — kunci kuningan tua kecil dengan kepala cincin:
  // "kunci kecil aneh yang mungkin milik Sumur Jago" yang disimpan Yuda
  // bukan untuk membuka, melainkan untuk memutus ikatan. Arah +X lokal.
  kunci_kecil: (color = '#a16207', accent = '#713f12') => {
    const g = new THREE.Group();
    const brass = createMat(color);
    const brassDark = createMat(accent);
    // Kepala kunci: cincin gantungan.
    g.add(makeMesh(new THREE.TorusGeometry(0.045, 0.012, 8, 20), brass, [0, 0, 0], [0, Math.PI / 2, 0]));
    // Batang kunci sepanjang +X.
    g.add(makeMesh(new THREE.CylinderGeometry(0.014, 0.014, 0.15, 10), brass, [0.11, 0, 0], [0, 0, Math.PI / 2]));
    // Kalung penguat dekat kepala.
    g.add(makeMesh(new THREE.TorusGeometry(0.024, 0.009, 8, 16), brassDark, [0.055, 0, 0], [0, Math.PI / 2, 0]));
    // Gigi kunci di ujung (dua tonjolan ke bawah).
    g.add(makeMesh(new THREE.BoxGeometry(0.03, 0.045, 0.012), brassDark, [0.16, -0.028, 0]));
    g.add(makeMesh(new THREE.BoxGeometry(0.022, 0.032, 0.012), brassDark, [0.195, -0.022, 0]));
    return g;
  },

  // Separuh simbol lantai EP09 — setengah lingkaran goresan + jari-jari di
  // lantai (pola tanda_ladang). Dua instance sebagai pasangan cermin yang
  // terpisah di beat "simbol retak": posisi entri objek digeser berlawanan
  // arah sumbu lokalnya, bukan factory yang retak.
  simbol_lantai: (color = '#241a12', accent = '#9a825f') => {
    const g = new THREE.Group();
    const mat = createMat(color);
    const rimMat = createMat(accent);
    // Bibir terang separuh lingkaran (tonjolan tanah pipih).
    const rimGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.02, 24, 1, false, 0, Math.PI);
    const rim = makeMesh(rimGeo, rimMat, [0, 0.012, 0], [0, 0, 0], false, true);
    g.add(rim);
    const discGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.03, 24, 1, false, 0, Math.PI);
    g.add(makeMesh(discGeo, mat, [0, 0.045, 0], [0, 0, 0], false, true));
    // Setengah cincin goresan + tiga jari radial.
    const ring = makeMesh(new THREE.TorusGeometry(0.38, 0.028, 8, 24, Math.PI), rimMat, [0, 0.055, 0], [Math.PI / 2, 0, 0], false, true);
    ring.scale.set(1, 1, 0.5);
    g.add(ring);
    for (const a of [0.5, 1.05, 1.6]) {
      g.add(makeMesh(new THREE.BoxGeometry(0.3, 0.03, 0.055), mat,
        [Math.cos(a) * 0.2, 0.055, -Math.sin(a) * 0.2], [0, a, 0], false, true));
    }
    return g;
  },

  // Efek ketukan pintu (Kamar 13 S04): ring kejut + debu + partikel teks
  // "TOK" yang berkumpul sesaat + sorot sangat samar yang
  // berdenyut pada tiga ketukan narasi (t≈2,35/2,75/3,15 dtk lokal scene),
  // digerakkan userData.animFn dari waktu internal terakumulasi controller.
  // Titik 0 = titik ketukan pada daun pintu (mirror sisi dalam kamar:
  // putar grup rotY π lewat entri objek). Ukuran dalam meter dunia.
  efek_ketukan: () => {
    const g = new THREE.Group();
    const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const rng = mulberry32(1313);

    const glowMat = new THREE.MeshBasicMaterial({ color: '#ffcf8a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const glow = new THREE.Mesh(new THREE.CircleGeometry(0.22, 32), glowMat);
    glow.userData.noOutline = true;
    g.add(glow);

    const ringMat = new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.006, 8, 40), ringMat);
    ring.userData.noOutline = true;
    g.add(ring);

    const N = 70;
    const seeds = [];
    const posArr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const ang = rng() * Math.PI * 2;
      const rad = 0.02 + rng() * 0.3;
      seeds.push([Math.cos(ang) * rad, Math.sin(ang) * rad, rng() * 0.1]);
    }
    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    const pmat = new THREE.PointsMaterial({ color: '#d9c9a3', size: 0.028, transparent: true, opacity: 0, depthWrite: false });
    const pts = new THREE.Points(pgeo, pmat);
    pts.frustumCulled = false;
    g.add(pts);

    // Partikel teks "TOK": bitmap 5x7 T-O-K, tiap sel berisi 3 partikel.
    // Partikel berhambur dari titik ketuk lalu berkumpul membentuk huruf
    // selama denyut berlangsung, kemudian buyar (animFn di bawah).
    const GLYPHS = {
      T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
      O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
      K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
    };
    const CELL = 0.038;
    const textTargets = [];
    const textStarts = [];
    "TOK".split("").forEach((ch, li) => {
      GLYPHS[ch].forEach((rowStr, r) => {
        [...rowStr].forEach((bit, c) => {
          if (bit !== "1") return;
          for (let k = 0; k < 3; k++) {
            textTargets.push([(li * 6 + c - 8) * CELL + (rng() - 0.5) * 0.016, (3 - r) * CELL + (rng() - 0.5) * 0.016, rng() * 0.02]);
            const a2 = rng() * Math.PI * 2, r2 = 0.02 + rng() * 0.06;
            textStarts.push([Math.cos(a2) * r2, Math.sin(a2) * r2, rng() * 0.05]);
          }
        });
      });
    });
    const NT = textTargets.length;
    const tgeo = new THREE.BufferGeometry();
    tgeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NT * 3), 3));
    const tmat = new THREE.PointsMaterial({ color: '#ffedbe', size: 0.03, transparent: true, opacity: 0, depthWrite: false });
    const tpts = new THREE.Points(tgeo, tmat);
    tpts.frustumCulled = false;
    g.add(tpts);

    const lamp = new THREE.PointLight('#ffb45c', 0, 4.5, 2);
    lamp.position.set(0, 0, 0.55);
    g.add(lamp);

    const bursts = [2.35, 2.75, 3.15];
    let tAcc = 0;
    g.userData.animFn = (dt) => {
      tAcc += dt;
      let glowO = 0, ringO = 0, ringS = 1, dustO = 0, inten = 0;
      for (const b of bursts) {
        const u = (tAcc - b) / 0.55;
        if (u >= 0 && u < 1) {
          const e = Math.sin(u * Math.PI);
          glowO = Math.max(glowO, e);
          ringO = Math.max(ringO, (1 - u) * 0.55);
          ringS = Math.max(ringS, 1 + u * 1.4);
          dustO = Math.max(dustO, Math.sin(Math.min(1, u * 1.4) * Math.PI * 0.5) * (1 - u * 0.4));
          inten = Math.max(inten, e * 0.35);
        }
      }
      glowMat.opacity = glowO * 0.04;
      ringMat.opacity = ringO;
      ring.scale.setScalar(ringS);
      pmat.opacity = dustO * 0.9;
      lamp.intensity = inten;
      // Getaran kecil di titik ketuk (bukan portal): grup berdenyut halus
      // mengikuti envelope ketukan yang sedang aktif.
      const j = inten / 0.35;
      g.position.set(Math.sin(tAcc * 85) * 0.006 * j, Math.cos(tAcc * 71) * 0.005 * j, 0);
      const pos = pgeo.attributes.position;
      const spread = 0.25 + dustO * 2.3;
      for (let i = 0; i < N; i++) {
        pos.setXYZ(i, seeds[i][0] * spread, seeds[i][1] * spread, seeds[i][2] * dustO);
      }
      pos.needsUpdate = true;
      // Partikel teks "TOK": berkumpul dari hamburan titik ketuk membentuk
      // huruf mengikuti denyut terakhir, lalu buyar seiring envelope turun.
      let tu = -1;
      for (const b of bursts) { const u = (tAcc - b) / 0.55; if (u >= 0 && u < 1) tu = u; }
      const tpos = tgeo.attributes.position;
      if (tu >= 0) {
        const ease = 1 - Math.pow(1 - Math.min(1, tu * 1.7), 3);
        const drift = 1 + Math.max(0, tu - 0.6) * 0.35;
        for (let i = 0; i < NT; i++) {
          const sx = textStarts[i][0], sy = textStarts[i][1], sz = textStarts[i][2];
          const tx = textTargets[i][0] * drift, ty = textTargets[i][1] * drift, tz = textTargets[i][2];
          tpos.setXYZ(i, sx + (tx - sx) * ease, sy + (ty - sy) * ease, sz + (tz - sz) * ease);
        }
        tmat.opacity = Math.sin(Math.min(1, tu) * Math.PI) * 0.95;
      } else tmat.opacity = 0;
      tpos.needsUpdate = true;
    };
    return g;
  },
};

export default ExtraFactories;
