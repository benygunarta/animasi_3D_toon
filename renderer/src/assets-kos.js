// Factory set tunggal: Bangunan Kos 5 Kamar — versi (1) terbaru (lemari
// interaktif 2 pintu + poster kamar). Sumber verbatim:
// references/bangunan_kos_5_kamar_3d_anime_cel_shaded_v2.html
// Adaptasi ke renderer ini: material memakai gradientMap + outlineMat BERSAMA
// karakter (bukan gradient 4-langkah + OutlineEffect sumber); raycast/UI
// dibuang — pintu/jendela/lemari diposisikan statis per varian; animasi kipas
// diteruskan sebagai userData.animFn(t) deterministik via stepping controller.
// Varian: kos_5_kamar (atap tertutup) dan kos_5_kamar_terbuka (atap terangkat
// & tak terlihat, pintu+jendela+lemari kamar tengah — Kamar 13 — terbuka).
// Skala asli v2: lebar 14,5 m, kedalaman kamar 3,5 m, dinding 2,75 m.
// Karakter Beny tingginya ±3,26 m — tempatkan objek dengan scale ±1,7 di
// lokasi pemakai agar pintu muat untuk kepala karakter.
import * as THREE from 'three';
import { createMat, makeMesh as createMesh } from './assets.js';

// Material toon bersama skill + dukungan texture kanvas sumber.
function mat(color, opts = {}) {
    const m = createMat(color, {
        emissive: opts.emissive, emissiveIntensity: opts.emissiveIntensity,
        transparent: opts.transparent, opacity: opts.opacity, doubleSide: opts.doubleSide,
    });
    if (opts.map) { m.map = opts.map; m.needsUpdate = true; }
    return m;
}
const NUM_ROOMS = 5;
const ROOM_W = 2.9;     // Lebar tiap kamar (total 5 kamar = 14.5m)
const ROOM_D = 3.5;     // Kedalaman kamar (-1.75 .. +1.75)
const WALL_H = 2.75;    // Tinggi dinding kamar
const TOTAL_W = NUM_ROOMS * ROOM_W;

const state = {
    roofOpen: false,
    allDoorsOpen: false,
    allWardrobesOpen: false,
    isNight: false,
    outlineOn: true,
    isTransitioning: false,
    activeCam: 'establishing'
};

function getRoomCenterX(i) {
    return (i - (NUM_ROOMS - 1) / 2) * ROOM_W;
}

function createFloorTileTex(c1 = '#FAF7F0', c2 = '#EFECE2') {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = c1; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = c2;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillRect(128, 128, 128, 128);
    ctx.strokeStyle = '#D4CEC0'; ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 128, 128);
    ctx.strokeRect(128, 0, 128, 128);
    ctx.strokeRect(0, 128, 128, 128);
    ctx.strokeRect(128, 128, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 4);
    return t;
}

// Tekstur Keramik Teras Terakota
function createTerraceTileTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#E08E6D'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#D47D5B';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillRect(128, 128, 128, 128);
    ctx.strokeStyle = '#9C5236'; ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, 128, 128);
    ctx.strokeRect(128, 0, 128, 128);
    ctx.strokeRect(0, 128, 128, 128);
    ctx.strokeRect(128, 128, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(16, 2);
    return t;
}

// Tekstur Paving Halaman Depan
function createPavingTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#CBD5E1'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 3;
    for (let y = 0; y < 256; y += 32) {
        const offset = (y / 32) % 2 === 0 ? 0 : 32;
        for (let x = -32; x < 256; x += 64) {
            ctx.fillStyle = ((x + y) % 64 === 0) ? '#CBD5E1' : '#B8C4D4';
            ctx.fillRect(x + offset, y, 64, 32);
            ctx.strokeRect(x + offset, y, 64, 32);
        }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(14, 8);
    return t;
}

// Tekstur Genteng Terakota
function createRoofTileTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#E86A33'; ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
        ctx.fillStyle = (y / 32) % 2 === 0 ? '#D95B26' : '#F27844';
        ctx.fillRect(0, y, 256, 28);
        ctx.fillStyle = '#8C3311';
        ctx.fillRect(0, y + 28, 256, 4);
        for (let x = 0; x < 256; x += 32) {
            ctx.fillRect(x, y, 3, 32);
        }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(12, 4);
    return t;
}

// Tekstur Plat Nomor Kamar ("01" - "05")
function createRoomSignTex(numStr) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1E293B'; ctx.fillRect(0, 0, 128, 64);
    ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 120, 56);
    ctx.fillStyle = '#FDE047';
    ctx.font = 'bold 34px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(numStr, 64, 34);
    return new THREE.CanvasTexture(c);
}

// Tekstur Papan Gapura Kos
function createGateSignTex() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1E293B'; ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#FF7E67'; ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 500, 116);
    ctx.fillStyle = '#FFFBEB';
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KOS PUTRA-PUTRI BERKAH', 256, 56);
    ctx.fillStyle = '#FDE047';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('TERIMA KOST HARIAN / BULANAN â€¢ WIFI', 256, 94);
    return new THREE.CanvasTexture(c);
}

// Tekstur Poster Anime per Kamar
function createMiniPosterTex(accentHex, title) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 180;
    const ctx = c.getContext('2d');
    ctx.fillStyle = accentHex; ctx.fillRect(0, 0, 128, 180);
    ctx.fillStyle = '#FFFBEB';
    ctx.beginPath(); ctx.arc(64, 78, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(0, 130, 128, 50);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(title, 64, 158);
    return new THREE.CanvasTexture(c);
}

function buildKos(roofOpen) {
const g = new THREE.Group();


// --- A. TANAH HALAMAN, PAVING & RUMPUT ANIME ---
// Base tanah luas
g.add(createMesh(
    new THREE.BoxGeometry(22, 0.3, 15),
    mat('#65A30D'),
    [0, -0.25, 2.2], [0, 0, 0], false, true
));
// Halaman Paving Depan
g.add(createMesh(
    new THREE.BoxGeometry(17.5, 0.12, 6.2),
    mat('#FFFFFF', { map: createPavingTex() }),
    [0, -0.06, 5.2], [0, 0, 0], false, true
));

// --- B. PONDASI BANGUNAN, TERAS & ANAK TANGGA ---
const plinthH = 0.24;
// Lantai Utama 5 Kamar
g.add(createMesh(
    new THREE.BoxGeometry(TOTAL_W + 0.3, plinthH, ROOM_D + 0.25),
    mat('#94A3B8'),
    [0, plinthH / 2, 0], [0, 0, 0], true, true
));
// Lantai Teras Depan (Z: +1.75 .. +3.25)
const terraceD = 1.5;
const terraceZ = ROOM_D / 2 + terraceD / 2;
const terraceFloor = createMesh(
    new THREE.BoxGeometry(TOTAL_W + 0.3, plinthH, terraceD),
    mat('#FFFFFF', { map: createTerraceTileTex() }),
    [0, plinthH / 2, terraceZ], [0, 0, 0], true, true
);
g.add(terraceFloor);

// Anak Tangga Naik ke Teras (di tengah depan)
g.add(createMesh(
    new THREE.BoxGeometry(2.6, 0.12, 0.38),
    mat('#E08E6D'),
    [0, 0.06, terraceZ + terraceD / 2 + 0.19]
));

// Group utama di atas pondasi (Y = plinthH)
const buildingGroup = new THREE.Group();
buildingGroup.position.y = plinthH;
g.add(buildingGroup);

// --- C. DINDING BELAKANG, SEKAT KAMAR, TIANG TERAS & 5 KAMAR INTERAKTIF ---
const creamWallMat = mat('#FFF6E5');
const lowerTrimMat = mat('#D97706');
const pillarMat = mat('#FDE68A');
const woodFrameMat = mat('#78350F');
const doorWoodMat = mat('#B45309');

// Dinding Belakang Memanjang (-Z)
buildingGroup.add(createMesh(
    new THREE.BoxGeometry(TOTAL_W + 0.24, WALL_H, 0.16),
    creamWallMat,
    [0, WALL_H / 2, -ROOM_D / 2]
));
// Lis Bawah Dinding Belakang
buildingGroup.add(createMesh(
    new THREE.BoxGeometry(TOTAL_W + 0.28, 0.32, 0.20),
    lowerTrimMat,
    [0, 0.16, -ROOM_D / 2]
));

// Dinding Samping Kiri, Kanan & 4 Sekat Pemisah Antar Kamar
for (let i = 0; i <= NUM_ROOMS; i++) {
    const wallX = -TOTAL_W / 2 + i * ROOM_W;
    const isOuter = (i === 0 || i === NUM_ROOMS);
    const thick = isOuter ? 0.16 : 0.11;
    buildingGroup.add(createMesh(
        new THREE.BoxGeometry(thick, WALL_H, ROOM_D),
        creamWallMat,
        [wallX, WALL_H / 2, 0]
    ));
    if (isOuter) {
        buildingGroup.add(createMesh(
            new THREE.BoxGeometry(thick + 0.04, 0.32, ROOM_D + 0.04),
            lowerTrimMat,
            [wallX, 0.16, 0]
        ));
    }

    // Tiang Penyangga Teras Depan di setiap batas kamar
    const pillarZ = ROOM_D / 2 + terraceD - 0.14;
    buildingGroup.add(createMesh(
        new THREE.BoxGeometry(0.16, WALL_H + 0.05, 0.16),
        pillarMat,
        [wallX, (WALL_H + 0.05) / 2, pillarZ]
    ));
    buildingGroup.add(createMesh(
        new THREE.BoxGeometry(0.22, 0.26, 0.22),
        lowerTrimMat,
        [wallX, 0.13, pillarZ]
    ));
}

// Balok Lintel Atap Teras Depan
buildingGroup.add(createMesh(
    new THREE.BoxGeometry(TOTAL_W + 0.3, 0.22, 0.18),
    creamWallMat,
    [0, WALL_H - 0.06, ROOM_D / 2 + terraceD - 0.14]
));

// Tema Warna Unik per Kamar (Kamar 1 - 5)
const roomThemes = [
    { sheet: '#93C5FD', blanket: '#3B82F6', accent: '#FF7E67', rug: '#FEF08A', title: 'KODING' },
    { sheet: '#F9A8D4', blanket: '#EC4899', accent: '#A855F7', rug: '#FDE68A', title: 'SENJA' },
    { sheet: '#6EE7B7', blanket: '#10B981', accent: '#F59E0B', rug: '#E0F2FE', title: 'MUSIK' },
    { sheet: '#FDE047', blanket: '#F97316', accent: '#06B6D4', rug: '#FCE7F3', title: 'SKETSA' },
    { sheet: '#C4B5FD', blanket: '#8B5CF6', accent: '#F43F5E', rug: '#DCFCE7', title: 'KOPI' }
];

// Koleksi Objek Interaktif & Animasi
const interactiveObjects = [];
const roomDoors = [];
const roomWindows = [];
const roomWardrobes = [];
const fanBladesList = [];
const fanHeadsList = [];
const roomLightsList = [];
const roomLampBulbs = [];
const windowGlassMats = [];

const floorTileTex = createFloorTileTex();
const frontZ = ROOM_D / 2;

for (let i = 0; i < NUM_ROOMS; i++) {
    const rx = getRoomCenterX(i);
    const theme = roomThemes[i];

    // Lantai Keramik Kamar
    buildingGroup.add(createMesh(
        new THREE.BoxGeometry(ROOM_W - 0.11, 0.02, ROOM_D - 0.12),
        mat('#FFFFFF', { map: floorTileTex }),
        [rx, 0.01, 0], [0, 0, 0], false, true
    ));

    // --- DINDING DEPAN KAMAR (Dengan Lubang Pintu di Kiri & Jendela di Kanan) ---
    // Lebar kamar = 2.9m (-1.45 .. +1.45 relatif terhadap rx)
    // Pintu berada pada lokal X: [-1.18 .. -0.34] (lebar 0.84, tinggi 2.02)
    // Jendela berada pada lokal X: [0.08 .. 1.08] (lebar 1.00, Y: 0.90 .. 1.95)
    const frontWallGroup = new THREE.Group();
    frontWallGroup.position.set(rx, 0, frontZ);
    buildingGroup.add(frontWallGroup);

    // Bagian dinding depan di sekitar bukaan
    // 1. Tiang kiri pintu (-1.45 .. -1.18 -> w=0.27)
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(0.27, WALL_H, 0.14), creamWallMat, [-1.315, WALL_H / 2, 0]));
    // 2. Atas pintu (-1.18 .. -0.34 -> w=0.84, Y: 2.02 .. 2.75)
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(0.84, WALL_H - 2.02, 0.14), creamWallMat, [-0.76, 2.02 + (WALL_H - 2.02) / 2, 0]));
    // 3. Pilar tengah antara pintu & jendela (-0.34 .. 0.08 -> w=0.42)
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(0.42, WALL_H, 0.14), creamWallMat, [-0.13, WALL_H / 2, 0]));
    // 4. Bawah jendela (0.08 .. 1.08 -> w=1.00, Y: 0 .. 0.90)
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(1.00, 0.90, 0.14), creamWallMat, [0.58, 0.45, 0]));
    // 5. Atas jendela (0.08 .. 1.08 -> w=1.00, Y: 1.95 .. 2.75)
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(1.00, WALL_H - 1.95, 0.14), creamWallMat, [0.58, 1.95 + (WALL_H - 1.95) / 2, 0]));
    // 6. Tiang kanan jendela (1.08 .. 1.45 -> w=0.37)
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(0.37, WALL_H, 0.14), creamWallMat, [1.265, WALL_H / 2, 0]));

    // Lis Bawah Dinding Depan (kecuali bukaan pintu)
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(0.27, 0.30, 0.17), lowerTrimMat, [-1.315, 0.15, 0]));
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(1.79, 0.30, 0.17), lowerTrimMat, [0.555, 0.15, 0]));

    // Kusen & Daun Pintu Kayu Interaktif
    const doorW = 0.82;
    const doorH = 2.00;
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(doorW + 0.06, 0.05, 0.16), woodFrameMat, [-0.76, doorH + 0.01, 0]));
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-1.17, 0, 0.04); // Engsel di sisi kiri pintu
    const doorLeaf = createMesh(new THREE.BoxGeometry(doorW, doorH, 0.045), doorWoodMat, [doorW / 2, doorH / 2, 0]);
    // Panel variasi pada daun pintu & gagang
    doorLeaf.add(createMesh(new THREE.BoxGeometry(0.58, 0.72, 0.055), mat('#92400E'), [0, 0.42, 0]));
    doorLeaf.add(createMesh(new THREE.BoxGeometry(0.58, 0.65, 0.055), mat('#92400E'), [0, -0.45, 0]));
    doorLeaf.add(createMesh(new THREE.SphereGeometry(0.032, 10, 10), mat('#FBBF24'), [doorW / 2 - 0.10, -0.05, 0.045]));
    // Plat Nomor Kamar "01" - "05"
    const signMesh = createMesh(
        new THREE.PlaneGeometry(0.24, 0.12),
        new THREE.MeshBasicMaterial({ map: createRoomSignTex(['11', '12', '13', '14', '15'][i]) }),
        [0, 0.58, 0.032], [0, 0, 0], false
    );
    doorLeaf.add(signMesh);
    doorPivot.add(doorLeaf);
    frontWallGroup.add(doorPivot);

    const doorData = {
        type: 'door',
        roomIndex: i,
        pivot: doorPivot,
        isOpen: false,
        label: `Pintu Kamar 0${i + 1}`
    };
    doorLeaf.userData = doorData;
    interactiveObjects.push(doorLeaf);
    roomDoors.push(doorData);

    // Kusen & Jendela Kaca Biru Anime Interaktif
    const winW = 0.98;
    const winH = 1.03;
    const winCenterY = 1.425;
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(winW + 0.08, 0.05, 0.17), woodFrameMat, [0.58, 0.90, 0]));
    frontWallGroup.add(createMesh(new THREE.BoxGeometry(winW + 0.08, 0.05, 0.17), woodFrameMat, [0.58, 1.95, 0]));

    const winPivot = new THREE.Group();
    winPivot.position.set(1.07, winCenterY, 0.04); // Engsel di sisi kanan jendela
    const winFrame = createMesh(new THREE.BoxGeometry(winW, winH, 0.04), woodFrameMat, [-winW / 2, 0, 0]);
    const winGlassMat = new THREE.MeshBasicMaterial({
        color: '#38BDF8',
        transparent: true,
        opacity: 0.48
    });
    windowGlassMats.push(winGlassMat);
    const winGlass = createMesh(new THREE.BoxGeometry(winW - 0.12, winH - 0.12, 0.015), winGlassMat, [0, 0, 0], [0, 0, 0], false);
    winFrame.add(winGlass);
    // Palang tengah jendela
    winFrame.add(createMesh(new THREE.BoxGeometry(0.035, winH - 0.08, 0.048), woodFrameMat, [0, 0, 0]));
    winPivot.add(winFrame);
    frontWallGroup.add(winPivot);

    const winData = {
        type: 'window',
        roomIndex: i,
        pivot: winPivot,
        isOpen: false,
        label: `Jendela Kamar 0${i + 1}`
    };
    winFrame.userData = winData;
    winGlass.userData = winData;
    interactiveObjects.push(winFrame, winGlass);
    roomWindows.push(winData);

    // --- INTERIOR UNIK TIAP KAMAR ---
    const roomInterior = new THREE.Group();
    roomInterior.position.set(rx, 0, 0);
    buildingGroup.add(roomInterior);

    // 1. Tempat Tidur (Kasur, Bantal, Guling, Selimut) di sisi kiri belakang kamar
    const bedX = -0.82;
    const bedZ = -0.62;
    roomInterior.add(createMesh(new THREE.BoxGeometry(1.02, 0.22, 1.92), mat('#92400E'), [bedX, 0.11, bedZ]));
    roomInterior.add(createMesh(new THREE.BoxGeometry(1.02, 0.68, 0.07), mat('#92400E'), [bedX, 0.34, bedZ - 0.94]));
    roomInterior.add(createMesh(new THREE.BoxGeometry(0.96, 0.18, 1.84), mat(theme.sheet), [bedX, 0.30, bedZ]));
    // Bantal & Guling
    roomInterior.add(createMesh(new THREE.BoxGeometry(0.54, 0.10, 0.34), mat('#FFFBEB'), [bedX, 0.43, bedZ - 0.66], [0.12, 0, 0]));
    roomInterior.add(createMesh(new THREE.CylinderGeometry(0.09, 0.09, 0.76, 12), mat('#FDE047'), [bedX + 0.24, 0.45, bedZ + 0.05], [Math.PI / 2, 0, 0]));
    // Selimut Terlipat
    roomInterior.add(createMesh(new THREE.BoxGeometry(0.98, 0.09, 0.78), mat(theme.blanket), [bedX, 0.42, bedZ + 0.48]));

    // 2. Meja Belajar, Laptop, Lampu Meja & Kursi di sisi kanan belakang
    const deskX = 0.56;
    const deskZ = -1.26;
    roomInterior.add(createMesh(new THREE.BoxGeometry(1.24, 0.06, 0.64), mat('#C68B59'), [deskX, 0.75, deskZ]));
    [[-0.56, -0.26], [0.56, -0.26], [-0.56, 0.26], [0.56, 0.26]].forEach(lp => {
        roomInterior.add(createMesh(new THREE.BoxGeometry(0.045, 0.73, 0.045), mat('#334155'), [deskX + lp[0], 0.365, deskZ + lp[1]]));
    });
    // Laptop
    roomInterior.add(createMesh(new THREE.BoxGeometry(0.38, 0.016, 0.26), mat('#CBD5E1'), [deskX - 0.08, 0.79, deskZ + 0.04]));
    roomInterior.add(createMesh(new THREE.BoxGeometry(0.38, 0.24, 0.014), mat('#1E293B'), [deskX - 0.08, 0.91, deskZ - 0.09], [-0.22, 0, 0]));
    // Lampu Belajar
    roomInterior.add(createMesh(new THREE.CylinderGeometry(0.06, 0.08, 0.025, 12), mat(theme.accent), [deskX - 0.44, 0.79, deskZ - 0.12]));
    roomInterior.add(createMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.26, 8), mat('#475569'), [deskX - 0.44, 0.92, deskZ - 0.12]));
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#FDE047' });
    roomLampBulbs.push(bulbMat);
    roomInterior.add(createMesh(new THREE.ConeGeometry(0.075, 0.11, 12), mat(theme.accent), [deskX - 0.40, 1.04, deskZ - 0.08], [0.5, 0, -0.3]));
    roomInterior.add(createMesh(new THREE.SphereGeometry(0.032, 8, 8), bulbMat, [deskX - 0.39, 1.00, deskZ - 0.06], [0, 0, 0], false));

    // Gelas & Buku di Meja
    roomInterior.add(createMesh(new THREE.CylinderGeometry(0.038, 0.034, 0.09, 12), mat('#FACC15'), [deskX + 0.34, 0.825, deskZ + 0.12]));
    roomInterior.add(createMesh(new THREE.BoxGeometry(0.20, 0.065, 0.26), mat(theme.accent), [deskX + 0.36, 0.815, deskZ - 0.12]));

    // Kursi Belajar
    roomInterior.add(createMesh(new THREE.BoxGeometry(0.40, 0.055, 0.38), mat(theme.accent), [deskX - 0.05, 0.43, deskZ + 0.52]));
    roomInterior.add(createMesh(new THREE.BoxGeometry(0.38, 0.30, 0.045), mat(theme.accent), [deskX - 0.05, 0.62, deskZ + 0.69]));
    roomInterior.add(createMesh(new THREE.CylinderGeometry(0.028, 0.028, 0.40, 8), mat('#334155'), [deskX - 0.05, 0.20, deskZ + 0.52]));

    // Poster Anime di Dinding Belakang
    roomInterior.add(createMesh(
        new THREE.PlaneGeometry(0.46, 0.64),
        new THREE.MeshBasicMaterial({ map: createMiniPosterTex(theme.accent, theme.title) }),
        [deskX - 0.1, 1.56, -ROOM_D / 2 + 0.09], [0, 0, 0], false
    ));

    // 3. LEMARI PAKAIAN INTERAKTIF 2 PINTU + ISI LENGKAP DI DALAMNYA
    const wardrobeGroup = new THREE.Group();
    wardrobeGroup.position.set(1.12, 0, -0.32);
    wardrobeGroup.rotation.y = -Math.PI / 2; // Menghadap ke arah tengah kamar

    const wWidth = 0.92;
    const wHeight = 1.84;
    const wDepth = 0.52;
    const wThick = 0.034;
    const wOuterMat = mat('#DDB892');
    const wInnerMat = mat('#7C4D2B');

    // Rangka Kabinet Berongga
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(wWidth, wHeight, wThick), wInnerMat, [0, wHeight / 2, -wDepth / 2 + wThick / 2]));
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(wWidth, wThick, wDepth), wOuterMat, [0, wHeight - wThick / 2, 0]));
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(wWidth, 0.08, wDepth), wOuterMat, [0, 0.04, 0]));
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(wThick, wHeight, wDepth), wOuterMat, [-wWidth / 2 + wThick / 2, wHeight / 2, 0]));
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(wThick, wHeight, wDepth), wOuterMat, [wWidth / 2 - wThick / 2, wHeight / 2, 0]));

    // Rak Sekat Dalam Lemari
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(wWidth - wThick * 2, 0.025, wDepth - 0.06), wInnerMat, [0, 0.74, -0.01]));
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(wWidth - wThick * 2, 0.025, wDepth - 0.06), wInnerMat, [0, 0.39, -0.01]));

    // Palang Gantungan Chrome
    wardrobeGroup.add(createMesh(
        new THREE.CylinderGeometry(0.012, 0.012, wWidth - wThick * 2, 10),
        mat('#CBD5E1'),
        [0, 1.64, 0.02],
        [0, 0, Math.PI / 2]
    ));

    // 4 Pakaian Gantung Warna-warni + Hanger
    const hangerColors = [theme.accent, '#F8FAFC', '#FBBF24', '#38BDF8'];
    for (let h = 0; h < 4; h++) {
        const hx = -0.27 + h * 0.18;
        const hangerGrp = new THREE.Group();
        hangerGrp.position.set(hx, 1.64, 0.02);
        hangerGrp.add(createMesh(new THREE.TorusGeometry(0.02, 0.005, 6, 12, Math.PI), mat('#94A3B8'), [0, 0.01, 0]));
        hangerGrp.add(createMesh(new THREE.BoxGeometry(0.042, 0.54, 0.32), mat(hangerColors[(h + i) % hangerColors.length]), [0, -0.31, 0]));
        wardrobeGroup.add(hangerGrp);
    }

    // Tumpukan Baju Lipat & Kotak Organizer di Rak Tengah
    const foldColors = ['#FF9AA2', '#9BF6FF', '#FDE047', '#C4B5FD', '#A7F3D0'];
    for (let f = 0; f < 3; f++) {
        wardrobeGroup.add(createMesh(
            new THREE.BoxGeometry(0.30, 0.052, 0.28),
            mat(foldColors[(f + i) % foldColors.length]),
            [-0.21, 0.78 + f * 0.054, 0.02]
        ));
    }
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(0.30, 0.20, 0.30), mat(theme.sheet), [0.21, 0.85, 0.02]));

    // Selimut & Handuk Cadangan di Rak Bawah
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(0.36, 0.10, 0.30), mat('#FFF8F0'), [-0.18, 0.46, 0.02]));
    wardrobeGroup.add(createMesh(new THREE.BoxGeometry(0.32, 0.13, 0.28), mat(theme.rug), [0.20, 0.47, 0.02]));

    // Dua Daun Pintu Lemari Interaktif (Kiri & Kanan)
    const doorLeafW = (wWidth - wThick * 2 - 0.014) / 2;
    const doorLeafH = wHeight - 0.14;
    const doorLeafY = 0.08 + doorLeafH / 2;
    const doorLeafZ = wDepth / 2 - 0.014;
    const wDoorMat = mat('#E6CCB2');
    const handleMat = mat('#475569');

    const wPivotLeft = new THREE.Group();
    wPivotLeft.position.set(-wWidth / 2 + wThick, doorLeafY, doorLeafZ);
    const wDoorLeft = createMesh(new THREE.BoxGeometry(doorLeafW, doorLeafH, 0.026), wDoorMat, [doorLeafW / 2, 0, 0]);
    wDoorLeft.add(createMesh(new THREE.BoxGeometry(doorLeafW - 0.09, doorLeafH - 0.15, 0.034), mat('#DDB892'), [0, 0, 0]));
    wDoorLeft.add(createMesh(new THREE.BoxGeometry(0.02, 0.15, 0.028), handleMat, [doorLeafW / 2 - 0.045, 0, 0.02]));
    wPivotLeft.add(wDoorLeft);
    wardrobeGroup.add(wPivotLeft);

    const wPivotRight = new THREE.Group();
    wPivotRight.position.set(wWidth / 2 - wThick, doorLeafY, doorLeafZ);
    const wDoorRight = createMesh(new THREE.BoxGeometry(doorLeafW, doorLeafH, 0.026), wDoorMat, [-doorLeafW / 2, 0, 0]);
    wDoorRight.add(createMesh(new THREE.BoxGeometry(doorLeafW - 0.09, doorLeafH - 0.15, 0.034), mat('#DDB892'), [0, 0, 0]));
    wDoorRight.add(createMesh(new THREE.BoxGeometry(0.02, 0.15, 0.028), handleMat, [-doorLeafW / 2 + 0.045, 0, 0.02]));
    wPivotRight.add(wDoorRight);
    wardrobeGroup.add(wPivotRight);

    const wardrobeData = {
        type: 'wardrobe',
        roomIndex: i,
        pivotLeft: wPivotLeft,
        pivotRight: wPivotRight,
        isOpen: false,
        label: `Lemari Kamar 0${i + 1}`
    };
    wDoorLeft.userData = wardrobeData;
    wDoorRight.userData = wardrobeData;
    interactiveObjects.push(wDoorLeft, wDoorRight);
    roomWardrobes.push(wardrobeData);
    roomInterior.add(wardrobeGroup);
    if (i === 2) { g.userData.wardrobe13 = wardrobeGroup; g.userData.wardrobe13Pivots = [wPivotLeft, wPivotRight]; }

    // 4. Kipas Angin Berdiri & Karpet Kecil di Tengah Kamar
    roomInterior.add(createMesh(
        new THREE.CylinderGeometry(0.56, 0.56, 0.016, 24),
        mat(theme.rug),
        [-0.12, 0.025, 0.62], [0, 0, 0], false, true
    ));

    const fanGrp = new THREE.Group();
    fanGrp.position.set(0.95, 0, 0.72);
    fanGrp.rotation.y = -0.8;
    fanGrp.add(createMesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 14), mat('#F8FAFC'), [0, 0.015, 0]));
    fanGrp.add(createMesh(new THREE.CylinderGeometry(0.02, 0.025, 0.74, 10), mat('#F8FAFC'), [0, 0.38, 0]));
    const fanHead = new THREE.Group();
    fanHead.position.set(0, 0.77, 0);
    fanHead.add(createMesh(new THREE.TorusGeometry(0.18, 0.01, 8, 20), mat('#F8FAFC'), [0, 0, 0.04]));
    const fanBlades = new THREE.Group();
    fanBlades.position.set(0, 0, 0.035);
    for (let b = 0; b < 3; b++) {
        const p = new THREE.Group();
        p.rotation.z = (b * Math.PI * 2) / 3;
        p.add(createMesh(new THREE.BoxGeometry(0.05, 0.14, 0.008), mat('#38BDF8'), [0, 0.075, 0], [0, 0.3, 0]));
        fanBlades.add(p);
    }
    fanHead.add(fanBlades);
    fanGrp.add(fanHead);
    roomInterior.add(fanGrp);
    fanBladesList.push(fanBlades);
    fanHeadsList.push(fanHead);

    // 5. Rak Sepatu Kecil di Teras Depan Pintu Tiap Kamar
    const shoeRack = new THREE.Group();
    shoeRack.position.set(rx - 0.16, 0, frontZ + 0.24);
    shoeRack.add(createMesh(new THREE.BoxGeometry(0.46, 0.025, 0.22), mat('#92400E'), [0, 0.06, 0]));
    shoeRack.add(createMesh(new THREE.BoxGeometry(0.46, 0.025, 0.22), mat('#92400E'), [0, 0.24, 0]));
    shoeRack.add(createMesh(new THREE.BoxGeometry(0.03, 0.26, 0.22), mat('#78350F'), [-0.21, 0.13, 0]));
    shoeRack.add(createMesh(new THREE.BoxGeometry(0.03, 0.26, 0.22), mat('#78350F'), [0.21, 0.13, 0]));
    // Sepatu / Sandal warna-warni
    shoeRack.add(createMesh(new THREE.BoxGeometry(0.10, 0.05, 0.18), mat(theme.accent), [-0.10, 0.28, 0]));
    shoeRack.add(createMesh(new THREE.BoxGeometry(0.10, 0.05, 0.18), mat('#FFFFFF'), [0.08, 0.28, 0]));
    buildingGroup.add(shoeRack);

    // 6. Lampu Kamar & Lampu Teras (Menyala saat Mode Malam)
    const roomLight = new THREE.PointLight('#FFBE55', 0, 4.2, 1.6);
    roomLight.position.set(rx, plinthH + WALL_H - 0.35, 0);
    g.add(roomLight);
    roomLightsList.push(roomLight);

    // Kap lampu teras
    buildingGroup.add(createMesh(new THREE.SphereGeometry(0.08, 10, 10), bulbMat, [rx, WALL_H - 0.18, frontZ + 0.72], [0, 0, 0], false));
}

// --- D. ATAP GENTENG TERAKOTA BERTINGKAT (BISA DIBUKA / TUTUP) ---
const roofGroup = new THREE.Group();
roofGroup.position.set(0, WALL_H, 0.65);
buildingGroup.add(roofGroup);

const roofTileMat = mat('#FFFFFF', { map: createRoofTileTex() });
const roofUnderMat = mat('#78350F');
const roofW = TOTAL_W + 1.05;
const roofD = ROOM_D + terraceD + 0.85;
const roofH = 1.55;

// Prisma Limas/Pelana Atap Utama
const roofGeo = new THREE.ConeGeometry(1, 1, 4);
// Bangun atap pelana custom agar presisi menutupi 5 kamar + teras
const halfW = roofW / 2;
const halfD = roofD / 2;
const ridgeW = halfW - 1.1;

// Sisi depan & belakang atap
const slopeLen = Math.hypot(halfD, roofH);
const slopeAngle = Math.atan2(roofH, halfD);

const frontSlope = createMesh(
    new THREE.BoxGeometry(roofW, 0.12, slopeLen + 0.15),
    [roofUnderMat, roofUnderMat, roofTileMat, roofUnderMat, roofUnderMat, roofUnderMat],
    [0, roofH / 2, halfD / 2],
    [slopeAngle, 0, 0]
);
const backSlope = createMesh(
    new THREE.BoxGeometry(roofW, 0.12, slopeLen + 0.15),
    [roofUnderMat, roofUnderMat, roofTileMat, roofUnderMat, roofUnderMat, roofUnderMat],
    [0, roofH / 2, -halfD / 2],
    [-slopeAngle, 0, 0]
);
// Bubungan nok atas
const ridgeCap = createMesh(
    new THREE.CylinderGeometry(0.11, 0.11, roofW + 0.08, 8, 1, false, 0, Math.PI),
    mat('#C2410C'),
    [0, roofH + 0.04, 0],
    [0, 0, Math.PI / 2]
);
// Segitiga gunungan samping kiri & kanan atap
const gableShape = new THREE.Shape();
gableShape.moveTo(-halfD, 0);
gableShape.lineTo(halfD, 0);
gableShape.lineTo(0, roofH);
gableShape.closePath();
const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.14, bevelEnabled: false });
const leftGable = createMesh(gableGeo, creamWallMat, [-halfW + 0.35, 0, 0], [0, Math.PI / 2, 0]);
const rightGable = createMesh(gableGeo, creamWallMat, [halfW - 0.49, 0, 0], [0, Math.PI / 2, 0]);

roofGroup.add(frontSlope, backSlope, ridgeCap, leftGable, rightGable);

// --- E. AREA HALAMAN DEPAN (GAPURA KOS, 2 MOTOR MATIC, JEMURAN, POHON ANIME) ---
// 1. Gapura / Papan Nama Kos di Sisi Kiri Depan
const gateGroup = new THREE.Group();
gateGroup.position.set(-6.8, 0, 6.8);
gateGroup.rotation.y = 0.22;
gateGroup.add(createMesh(new THREE.BoxGeometry(0.16, 2.5, 0.16), mat('#334155'), [-1.25, 1.25, 0]));
gateGroup.add(createMesh(new THREE.BoxGeometry(0.16, 2.5, 0.16), mat('#334155'), [1.25, 1.25, 0]));
gateGroup.add(createMesh(new THREE.BoxGeometry(2.85, 0.72, 0.12), mat('#1E293B'), [0, 2.25, 0]));
gateGroup.add(createMesh(
    new THREE.PlaneGeometry(2.72, 0.64),
    new THREE.MeshBasicMaterial({ map: createGateSignTex() }),
    [0, 2.25, 0.065], [0, 0, 0], false
));
// Lampu sorot gapura
const gateLampBulb = new THREE.MeshBasicMaterial({ color: '#FDE047' });
roomLampBulbs.push(gateLampBulb);
gateGroup.add(createMesh(new THREE.SphereGeometry(0.09, 10, 10), gateLampBulb, [0, 2.68, 0.12], [0, 0, 0], false));
const gateLight = new THREE.PointLight('#FDE047', 0, 7, 1.5);
gateLight.position.set(-6.8, 2.75, 7.1);
g.add(gateLight);
roomLightsList.push(gateLight);
g.add(gateGroup);

// 2. Fungsi Pembuat Sepeda Motor Matic Gaya Anime
function createScooter(x, z, rotY, bodyColor) {
    const moto = new THREE.Group();
    moto.position.set(x, 0, z);
    moto.rotation.y = rotY;
    const tireMat = mat('#1E293B');
    const rimMat = mat('#CBD5E1');
    const bodyMat = mat(bodyColor);

    // Roda depan & belakang
    [0.54, -0.54].forEach(wz => {
        const wheel = createMesh(new THREE.TorusGeometry(0.21, 0.065, 10, 20), tireMat, [0, 0.27, wz], [0, Math.PI / 2, 0]);
        wheel.add(createMesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 12), rimMat, [0, 0, 0], [Math.PI / 2, 0, 0]));
        moto.add(wheel);
    });
    // Dek kaki & Bodi belakang
    moto.add(createMesh(new THREE.BoxGeometry(0.36, 0.10, 0.56), mat('#334155'), [0, 0.32, 0.02]));
    moto.add(createMesh(new THREE.BoxGeometry(0.42, 0.34, 0.68), bodyMat, [0, 0.52, -0.34]));
    // Jok hitam
    moto.add(createMesh(new THREE.BoxGeometry(0.34, 0.11, 0.62), mat('#1E293B'), [0, 0.72, -0.30]));
    // Tameng depan & Batok Stang
    moto.add(createMesh(new THREE.BoxGeometry(0.38, 0.54, 0.24), bodyMat, [0, 0.62, 0.42], [-0.22, 0, 0]));
    moto.add(createMesh(new THREE.BoxGeometry(0.56, 0.12, 0.18), bodyMat, [0, 0.96, 0.36]));
    // Lampu depan & Spion
    moto.add(createMesh(new THREE.SphereGeometry(0.065, 10, 10), new THREE.MeshBasicMaterial({ color: '#FEF08A' }), [0, 0.95, 0.46], [0, 0, 0], false));
    moto.add(createMesh(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 6), rimMat, [-0.24, 1.08, 0.36], [0, 0, 0.25]));
    moto.add(createMesh(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 6), rimMat, [0.24, 1.08, 0.36], [0, 0, -0.25]));
    // Standar samping (sedikit miring)
    moto.rotation.z = 0.09;
    g.add(moto);
}
createScooter(-3.2, 5.1, 0.32, '#EF4444');
createScooter(-1.9, 5.2, 0.25, '#38BDF8');

// 3. Jemuran Baju Aluminium Beroda dengan Pakaian Berkibar
const rackGroup = new THREE.Group();
rackGroup.position.set(3.4, 0, 5.3);
rackGroup.rotation.y = -0.18;
const aluMat = mat('#E2E8F0');
// Kaki & Palang Jemuran
[-0.95, 0.95].forEach(rxPos => {
    rackGroup.add(createMesh(new THREE.BoxGeometry(0.04, 1.25, 0.04), aluMat, [rxPos, 0.625, -0.24], [0.18, 0, 0]));
    rackGroup.add(createMesh(new THREE.BoxGeometry(0.04, 1.25, 0.04), aluMat, [rxPos, 0.625, 0.24], [-0.18, 0, 0]));
});
[1.22, 0.98, 0.74].forEach((ry, idx) => {
    const rz = idx === 0 ? 0 : (idx === 1 ? -0.14 : 0.14);
    rackGroup.add(createMesh(new THREE.CylinderGeometry(0.016, 0.016, 2.05, 8), aluMat, [0, ry, rz], [0, 0, Math.PI / 2]));
});

// Pakaian di jemuran (Animasi berkibar)
const hangingClothes = [];
const clothConfigs = [
    { x: -0.62, y: 1.02, z: 0, w: 0.36, h: 0.42, col: '#FF7E67' },
    { x: -0.15, y: 1.00, z: 0, w: 0.40, h: 0.46, col: '#60A5FA' },
    { x: 0.34, y: 1.04, z: 0, w: 0.34, h: 0.38, col: '#FDE047' },
    { x: 0.74, y: 0.82, z: 0.14, w: 0.26, h: 0.32, col: '#A7F3D0' }
];
clothConfigs.forEach(cc => {
    const pivot = new THREE.Group();
    pivot.position.set(cc.x, cc.y + cc.h / 2, cc.z);
    const clothMesh = createMesh(new THREE.BoxGeometry(cc.w, cc.h, 0.02), mat(cc.col), [0, -cc.h / 2, 0]);
    pivot.add(clothMesh);
    rackGroup.add(pivot);
    hangingClothes.push(pivot);
});
g.add(rackGroup);

// 4. Pohon Rindang Anime & Pot Tanaman di Sudut Halaman
function createAnimeTree(x, z, scale = 1) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);
    tree.add(createMesh(new THREE.CylinderGeometry(0.16, 0.26, 1.85, 10), mat('#78350F'), [0, 0.92, 0]));
    const leafMat1 = mat('#22C55E');
    const leafMat2 = mat('#4ADE80');
    tree.add(createMesh(new THREE.IcosahedronGeometry(1.15, 1), leafMat1, [0, 2.35, 0]));
    tree.add(createMesh(new THREE.IcosahedronGeometry(0.85, 1), leafMat2, [-0.65, 2.05, 0.45]));
    tree.add(createMesh(new THREE.IcosahedronGeometry(0.85, 1), leafMat2, [0.68, 2.15, -0.35]));
    tree.add(createMesh(new THREE.IcosahedronGeometry(0.75, 1), leafMat1, [0.15, 2.95, 0.15]));
    g.add(tree);
}
createAnimeTree(7.8, 4.8, 1.15);
createAnimeTree(-8.4, 3.6, 0.95);

// Pot Tanaman Hias di Sepanjang Teras
[-6.4, -2.9, 2.9, 6.4].forEach((px, idx) => {
    const pot = new THREE.Group();
    pot.position.set(px, plinthH, ROOM_D / 2 + terraceD - 0.32);
    pot.add(createMesh(new THREE.CylinderGeometry(0.16, 0.12, 0.24, 12), mat('#EA580C'), [0, 0.12, 0]));
    pot.add(createMesh(new THREE.IcosahedronGeometry(0.22, 1), mat(idx % 2 === 0 ? '#16A34A' : '#22C55E'), [0, 0.34, 0]));
    g.add(pot);
});
    // Animasi statis-deterministik pengganti loop interaktif sumber.
    let fanT = 0;
    g.userData.animFn = (dt) => {
        fanT += dt;
        fanBladesList.forEach((b, i) => { b.rotation.z = fanT * (14 + i * 1.4); });
        fanHeadsList.forEach((h, i) => { h.rotation.y = Math.sin(fanT * 1.1 + i) * 0.48; });
    };
    // Lampu bawaan sumber menyala pada mode malamnya; di sini dinyalakan
    // sebagai interior malam default (lokasi kos-melati adalah set malam).
    roomLightsList.forEach((l) => { l.intensity = 1.05; });
    if (roofOpen) {
        roofGroup.position.y += 5.8;
        roofGroup.visible = false;
        // Pintu Kamar 13 TETAP TERTUTUP: plat nomornya menghadap teras dan
        // terbaca kamera (permintaan user — pintu terbuka hanya menyulitkan
        // keterbacaan plat). Jendela + lemari kamar tengah tetap terbuka.
        roomWindows.forEach((w, idx) => { w.pivot.rotation.y = idx === 2 ? Math.PI * 0.45 : 0; });
        if (roomWardrobes[2]) {
            roomWardrobes[2].pivotLeft.rotation.y = -Math.PI * 0.58;
            roomWardrobes[2].pivotRight.rotation.y = Math.PI * 0.58;
        }
    }
    return g;
}

// Atap + plafon terpisah untuk dipasang di atas varian terbuka (lokasi
// kos-melati): menutup void di atas dinding kamar tanpa menutup akses kamera
// interior. Geometri atap meniru roofGroup buildKos persis (genteng pelana +
// gunungan), ditambah plafon datar tepat di atas dinding (y=WALL_H) supaya
// interior punya langit-langit yang terbaca. Semua mesh castShadow=false:
// cahaya key luar tetap masuk seperti set terbuka (look yang sudah dikalibrasi
// lewat stills tidak berubah), atap hanya menutup pandangan — bukan cahaya.
function buildKosRoof() {
    const g = new THREE.Group();
    const plinthH = 0.24;
    const terraceD = 1.5;
    const creamWallMat = mat('#FFF6E5');

    // Plafon datar penutup 5 kamar (tepi berimpit dinding luar kamar).
    g.add(createMesh(
        new THREE.BoxGeometry(TOTAL_W + 0.24, 0.08, ROOM_D + 0.16),
        creamWallMat,
        [0, plinthH + WALL_H + 0.04, 0]
    ));

    const roofGroup = new THREE.Group();
    roofGroup.position.set(0, plinthH + WALL_H, 0.65);
    g.add(roofGroup);

    const roofTileMat = mat('#FFFFFF', { map: createRoofTileTex() });
    const roofUnderMat = mat('#78350F');
    const roofW = TOTAL_W + 1.05;
    const roofD = ROOM_D + terraceD + 0.85;
    const roofH = 1.55;
    const halfW = roofW / 2;
    const halfD = roofD / 2;

    const slopeLen = Math.hypot(halfD, roofH);
    const slopeAngle = Math.atan2(roofH, halfD);
    const frontSlope = createMesh(
        new THREE.BoxGeometry(roofW, 0.12, slopeLen + 0.15),
        [roofUnderMat, roofUnderMat, roofTileMat, roofUnderMat, roofUnderMat, roofUnderMat],
        [0, roofH / 2, halfD / 2],
        [slopeAngle, 0, 0]
    );
    const backSlope = createMesh(
        new THREE.BoxGeometry(roofW, 0.12, slopeLen + 0.15),
        [roofUnderMat, roofUnderMat, roofTileMat, roofUnderMat, roofUnderMat, roofUnderMat],
        [0, roofH / 2, -halfD / 2],
        [-slopeAngle, 0, 0]
    );
    const ridgeCap = createMesh(
        new THREE.CylinderGeometry(0.11, 0.11, roofW + 0.08, 8, 1, false, 0, Math.PI),
        mat('#C2410C'),
        [0, roofH + 0.04, 0],
        [0, 0, Math.PI / 2]
    );
    const gableShape = new THREE.Shape();
    gableShape.moveTo(-halfD, 0);
    gableShape.lineTo(halfD, 0);
    gableShape.lineTo(0, roofH);
    gableShape.closePath();
    const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.14, bevelEnabled: false });
    const leftGable = createMesh(gableGeo, creamWallMat, [-halfW + 0.35, 0, 0], [0, Math.PI / 2, 0]);
    const rightGable = createMesh(gableGeo, creamWallMat, [halfW - 0.49, 0, 0], [0, Math.PI / 2, 0]);

    roofGroup.add(frontSlope, backSlope, ridgeCap, leftGable, rightGable);
    // Atap/plafon SENGAJA ikut memblokir bayangan key dari luar (perilaku
    // default controller) supaya cahaya interior terasa di dalam ruangan —
    // karena itu rig interior menaruh key DI DALAM kamar (di bawah plafon),
    // bukan menembus atap. Jangan beri noShadow di sini.
    return g;
}

// Plat nomor kamar tunggal (untuk sisi belakang daun pintu Kamar 13 yang
// terbuka: plat asli factory menempel di sisi depan daun, yang pada staging
// terbuka menghadap barat — dari teras plat itu tidak terbaca. Duplikat ini
// ditaruh scene di sisi belakang daun dengan posisi/rotasi terhitung di
// generator; hanya untuk keterbacaan cerita ("kamar 13"), bukan prop baru.
function buildPlatNomor13() {
    const g = new THREE.Group();
    const plat = new THREE.Mesh(
        new THREE.PlaneGeometry(0.24, 0.12),
        new THREE.MeshBasicMaterial({ map: createRoomSignTex('13') })
    );
    plat.userData.noOutline = true;
    g.add(plat);
    return g;
}

export const KosFactories = {
    kos_5_kamar: () => buildKos(false),
    kos_5_kamar_terbuka: () => buildKos(true),
    atap_kos: () => buildKosRoof(),
    plat_nomor_13: () => buildPlatNomor13(),
};
export default KosFactories;