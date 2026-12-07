// Factory properti Kamar 13 seri P1 (porting dari
// kamar_13_koleksi_properti_3d_p1_toon_shader.html — sumber verbatim disimpan
// di references skill). Adaptasi: material memakai gradientMap + outlineMat
// BERSAMA karakter (bukan gradient 4-langkah + EdgesGeometry sumber —
// addToonOutline di sini no-op karena controller yang menerapkan outline
// inverted-hull); posisi penempatan diorama sumber dibuang sehingga tiap
// factory ber-origin di properti itu sendiri. Animasi berkedip/berayun
// diteruskan sebagai userData.animFn(dt) deterministik (stepping controller).
// Belum termasuk: partikel asap/bara section 12 sumber (meteran & toolbox).
import * as THREE from 'three';
import { createMat } from './assets.js';

function hexOf(c) { return '#' + Number(c).toString(16).padStart(6, '0'); }
function createToonMaterial(params = {}) {
    const m = createMat(params.color !== undefined ? hexOf(params.color) : '#ffffff', {
        emissive: params.emissive !== undefined ? hexOf(params.emissive) : undefined,
        emissiveIntensity: params.emissiveIntensity,
        transparent: params.transparent, opacity: params.opacity,
        doubleSide: params.side === THREE.DoubleSide,
    });
    if (params.map) { m.map = params.map; m.needsUpdate = true; }
    if (params.side !== undefined) m.side = params.side;
    return m;
}
const addToonOutline = () => {};
function createLedgerPageTexture(isRightPage = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Aged cream ledger paper
  ctx.fillStyle = '#f3ead3';
  ctx.fillRect(0, 0, 512, 640);

  // Subtle paper grain / age stain
  ctx.fillStyle = 'rgba(165, 132, 84, 0.10)';
  ctx.fillRect(isRightPage ? 440 : 0, 0, 72, 640);
  ctx.fillRect(0, 590, 512, 50);

  // Header block
  ctx.fillStyle = '#243447';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(isRightPage ? 'BUKU KAS KOS â€” HAL. 42' : 'CATATAN PEMBAYARAN SEWA', 32, 46);

  ctx.strokeStyle = '#8b2635';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(28, 58);
  ctx.lineTo(484, 58);
  ctx.moveTo(28, 63);
  ctx.lineTo(484, 63);
  ctx.stroke();

  // Column lines (Accounting Ledger)
  ctx.strokeStyle = 'rgba(56, 98, 130, 0.45)';
  ctx.lineWidth = 1.5;
  const cols = [95, 315, 405];
  cols.forEach(x => {
    ctx.beginPath();
    ctx.moveTo(x, 65);
    ctx.lineTo(x, 610);
    ctx.stroke();
  });

  // Horizontal ruled lines & handwritten-style entries
  const entriesLeft = [
    ['02/09', 'Kamar 01 - Budi', '850.000', 'LUNAS'],
    ['03/09', 'Kamar 02 - Dimas', '850.000', 'LUNAS'],
    ['04/09', 'Kamar 04 - Sari', '900.000', 'LUNAS'],
    ['05/09', 'Kamar 05 - Raka', '850.000', 'LUNAS'],
    ['07/09', 'Token Listrik Koridor', '-200.000', 'KAS'],
    ['09/09', 'Kamar 08 - Hendra', '850.000', 'LUNAS'],
    ['11/09', 'Perbaikan MCB Lt.1', '-150.000', 'KAS'],
    ['14/09', 'Kamar 11 - Maya', '900.000', 'LUNAS'],
    ['15/09', 'Kamar 13 - [DICORET]', '---', 'KOSONG']
  ];

  const entriesRight = [
    ['01/10', 'Kamar 01 - Budi', '850.000', 'LUNAS'],
    ['02/10', 'Kamar 02 - Dimas', '850.000', 'LUNAS'],
    ['04/10', 'Kamar 05 - (Sisa Barang)', '0', 'TUTUP'],
    ['06/10', 'Kunci Cadangan Baru', '-75.000', 'KAS'],
    ['08/10', 'Kamar 09 - Tari', '850.000', 'LUNAS'],
    ['10/10', 'Kamar 13 - PENYEWA BARU', '1.000.000', 'DP'],
    ['12/10', 'Servis Meteran PLN', '-350.000', 'URGENT']
  ];

  const rows = isRightPage ? entriesRight : entriesLeft;

  for (let i = 0; i < 18; i++) {
    const y = 92 + i * 28;
    ctx.strokeStyle = 'rgba(70, 110, 145, 0.32)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(484, y);
    ctx.stroke();

    if (rows[i]) {
      const [tgl, ket, nom, st] = rows[i];
      ctx.fillStyle = st === 'KOSONG' || st === 'TUTUP' ? '#8b1e24' : '#1b263b';
      ctx.font = 'italic 15px Georgia, serif';
      ctx.fillText(tgl, 34, y - 7);
      ctx.fillText(ket, 104, y - 7);
      ctx.fillText(nom, 322, y - 7);
      ctx.font = 'bold 13px monospace';
      ctx.fillText(st, 414, y - 7);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// B. Receipt Texture (Photocopy EP04 vs Signed Original EP07-08)
function createReceiptTexture(isPhotocopy = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');

  if (isPhotocopy) {
    // Slightly grayish photocopy paper with toner noise & scan lines
    ctx.fillStyle = '#dcdedf';
    ctx.fillRect(0, 0, 512, 300);
    // Toner streak
    ctx.fillStyle = 'rgba(40, 42, 46, 0.08)';
    ctx.fillRect(0, 0, 26, 300);
    ctx.fillRect(486, 0, 26, 300);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.09)' : 'rgba(255,255,255,0.12)';
      ctx.fillRect(Math.random() * 512, Math.random() * 300, 2, 2);
    }
  } else {
    // Warm crisp original paper
    ctx.fillStyle = '#fbf7ec';
    ctx.fillRect(0, 0, 512, 300);
  }

  const inkColor = isPhotocopy ? '#2f3237' : '#162447';
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, 484, 272);

  // Left stub
  ctx.fillStyle = isPhotocopy ? '#cfd2d4' : '#ede4cf';
  ctx.fillRect(16, 16, 110, 268);
  ctx.beginPath();
  ctx.moveTo(126, 14);
  ctx.lineTo(126, 286);
  ctx.stroke();

  ctx.fillStyle = inkColor;
  ctx.font = 'bold 16px monospace';
  ctx.fillText('KUITANSI', 28, 48);
  ctx.font = '12px monospace';
  ctx.fillText(isPhotocopy ? 'NO: 041/EP04' : 'NO: 078/EP08', 24, 72);
  ctx.fillText(isPhotocopy ? '[FOTOKOPI]' : '[ASLI]', 24, 94);

  // Main body
  ctx.font = 'bold 18px monospace';
  ctx.fillText('BUKTI PEMBAYARAN KOS MELATI', 142, 46);
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Telah terima dari : Raka Pratama (Kamar 05)', 142, 84);
  ctx.fillText('Sejumlah uang     : Rp 850.000,-', 142, 114);
  ctx.fillText('Untuk pembayaran  : Sewa Bulanan + Listrik', 142, 144);

  // Amount box
  ctx.strokeRect(142, 175, 175, 42);
  ctx.font = 'bold 18px monospace';
  ctx.fillText('Rp 850.000,-', 156, 202);

  // Signature & Stamp
  ctx.font = '12px monospace';
  ctx.fillText('Penerima (Ibu Kos),', 345, 175);

  if (isPhotocopy) {
    // Dark washed-out monochrome stamp & signature
    ctx.strokeStyle = 'rgba(40,40,40,0.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(375, 222, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = 'rgba(40,40,40,0.65)';
    ctx.fillText('LUNAS', 358, 225);

    // Signature scribble
    ctx.beginPath();
    ctx.moveTo(355, 240);
    ctx.bezierCurveTo(375, 205, 395, 250, 445, 218);
    ctx.stroke();
  } else {
    // Vivid red ink stamp + blue fountain pen wet signature
    ctx.strokeStyle = '#c81d25';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(375, 222, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = '#c81d25';
    ctx.fillText('LUNAS â€¢ ASLI', 343, 226);

    // Blue ink signature
    ctx.strokeStyle = '#0b3d91';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(352, 242);
    ctx.bezierCurveTo(375, 198, 392, 255, 422, 212);
    ctx.bezierCurveTo(432, 200, 442, 238, 462, 224);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// C. Toolbox Texture with Stencil "R" + Scorched Corner
function createToolboxFrontTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Industrial faded red-oxide toolbox paint
  ctx.fillStyle = '#9e2a2b';
  ctx.fillRect(0, 0, 512, 256);

  // Scratches & rust spots
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(65, 32, 24, 0.35)' : 'rgba(215, 185, 175, 0.18)';
    ctx.fillRect(Math.random() * 512, Math.random() * 256, 6 + Math.random() * 24, 3 + Math.random() * 8);
  }

  // Bold white spray-painted stencil "R"
  ctx.save();
  ctx.translate(155, 138);
  ctx.rotate(-0.04);
  ctx.fillStyle = 'rgba(244, 241, 234, 0.9)';
  ctx.font = '900 135px Impact, Arial Black, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('R', 0, 0);
  // Stencil cut bridge line
  ctx.fillStyle = '#9e2a2b';
  ctx.fillRect(-14, -75, 6, 150);
  ctx.restore();

  // Heavy charred/scorched right corner gradient (Clue kematian Raka)
  const grad = ctx.createRadialGradient(475, 220, 15, 460, 205, 195);
  grad.addColorStop(0, 'rgba(10, 10, 12, 0.98)');
  grad.addColorStop(0.45, 'rgba(24, 20, 19, 0.92)');
  grad.addColorStop(0.75, 'rgba(58, 34, 24, 0.55)');
  grad.addColorStop(1, 'rgba(158, 42, 43, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// D. Electrical kWh Meter Dial Texture
function createMeterDialTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#111827';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('METER kWh â€¢ KORIDOR', 28, 36);

  // Digital/roller kWh counter box
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(36, 54, 184, 42);
  ctx.fillStyle = '#f9fafb';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('0 4 8 9 2', 52, 83);
  ctx.fillStyle = '#ef4444';
  ctx.fillText('7', 194, 83);

  // Rotating disc slot
  ctx.fillStyle = '#374151';
  ctx.fillRect(46, 122, 164, 16);
  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(54, 127, 148, 6);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(118, 127, 14, 6);

  // Warning label + scorch smudge
  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('BAHAYA TEGANGAN TINGGI', 34, 175);

  const soot = ctx.createRadialGradient(210, 215, 10, 195, 200, 130);
  soot.addColorStop(0, 'rgba(12, 12, 14, 0.95)');
  soot.addColorStop(0.6, 'rgba(28, 25, 23, 0.65)');
  soot.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = soot;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// E. Wooden Key Rack Sign ("KUNCI CADANGAN")
function createKeyRackTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  // Warm varnished wood grain
  ctx.fillStyle = '#7c4d2b';
  ctx.fillRect(0, 0, 640, 384);

  ctx.fillStyle = 'rgba(48, 26, 12, 0.22)';
  for (let y = 0; y < 384; y += 14) {
    ctx.fillRect(0, y, 640, 4 + Math.sin(y) * 2);
  }

  // Border frame
  ctx.strokeStyle = '#3e210d';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 616, 360);

  // Header plaque
  ctx.fillStyle = '#f4e8c1';
  ctx.fillRect(115, 26, 410, 52);
  ctx.strokeStyle = '#2b1708';
  ctx.lineWidth = 3;
  ctx.strokeRect(115, 26, 410, 52);

  ctx.fillStyle = '#1f1209';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('KUNCI CADANGAN', 320, 61);

  // Numbered labels under hook positions (2 rows: 01-07 and 08-13)
  ctx.font = 'bold 16px monospace';
  for (let i = 0; i < 7; i++) {
    const x = 75 + i * 82;
    ctx.fillStyle = '#f4e8c1';
    ctx.fillText(`0${i + 1}`, x, 118);
  }
  for (let i = 0; i < 6; i++) {
    const num = i + 8;
    const x = 115 + i * 82;
    ctx.fillStyle = num === 13 ? '#ff4d4d' : '#f4e8c1';
    ctx.fillText(num < 10 ? `0${num}` : `${num}`, x, 246);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// F. Remotion Live Overlay UI Screen (Tablet / Phone)
function createRemotionLiveTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  // Night-vision camera feed background
  ctx.fillStyle = '#091512';
  ctx.fillRect(0, 0, 512, 320);

  // Subtle night-vision grid
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 320); ctx.stroke();
  }
  for (let y = 0; y < 320; y += 32) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  }

  // LIVE REC pill
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(18, 18, 86, 28);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('â— LIVE', 28, 37);

  // Viewer counter
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(114, 18, 128, 28);
  ctx.fillStyle = '#34d399';
  ctx.fillText('ðŸ‘ 14.8K', 126, 37);

  // Remotion HUD overlay tag
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('REMOTION HUD v2.4 â€¢ CAM-02', 295, 36);

  // EMF / Audio waveform bars
  ctx.fillStyle = '#10b981';
  for (let i = 0; i < 18; i++) {
    const h = 12 + ((i * 19) % 42);
    ctx.fillRect(22 + i * 10, 288 - h, 6, h);
  }

  // Live chat overlay on right
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.fillRect(275, 165, 218, 135);
  ctx.font = '12px monospace';
  ctx.fillStyle = '#fbbf24';
  ctx.fillText('@dimas_live: Cek meteran!', 285, 190);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText('@nina99: Suara apa itu?!', 285, 216);
  ctx.fillStyle = '#f87171';
  ctx.fillText('@ghosthunter: EMF NAIK!', 285, 242);
  ctx.fillStyle = '#34d399';
  ctx.fillText('@raka_memorial: Kamar 13...', 285, 268);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// G. Ceramic Kitchen Wall Tiles Texture
function createTileWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#e7ece8';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#9aa5a0';
  ctx.lineWidth = 3;
  const step = 64;
  for (let x = 0; x <= 256; x += step) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke();
  }
  for (let y = 0; y <= 256; y += step) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.needsUpdate = true;
  return tex;
}


function buildLedger() {
const ledgerGroup = new THREE.Group();
// Hardcover dark maroon administrative binder
const coverMat = createToonMaterial({ color: 0x4a1c24 });
const spineMat = createToonMaterial({ color: 0x2b1015 });

const leftCover = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.015, 0.42), coverMat);
leftCover.position.set(-0.165, 0.008, 0);
leftCover.castShadow = true;
addToonOutline(leftCover);
ledgerGroup.add(leftCover);

const rightCover = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.015, 0.42), coverMat);
rightCover.position.set(0.165, 0.008, 0);
rightCover.castShadow = true;
addToonOutline(rightCover);
ledgerGroup.add(rightCover);

const spine = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.022, 0.425), spineMat);
spine.position.set(0, 0.011, 0);
addToonOutline(spine);
ledgerGroup.add(spine);

// Open pages with procedural accounting textures
const leftPageMat = createToonMaterial({ map: createLedgerPageTexture(false) });
const rightPageMat = createToonMaterial({ map: createLedgerPageTexture(true) });

const leftPage = new THREE.Mesh(new THREE.BoxGeometry(0.295, 0.018, 0.395), leftPageMat);
leftPage.position.set(-0.155, 0.022, 0);
leftPage.rotation.z = -0.025;
leftPage.castShadow = true;
addToonOutline(leftPage);
ledgerGroup.add(leftPage);

const rightPage = new THREE.Mesh(new THREE.BoxGeometry(0.295, 0.018, 0.395), rightPageMat);
rightPage.position.set(0.155, 0.022, 0);
rightPage.rotation.z = 0.025;
rightPage.castShadow = true;
addToonOutline(rightPage);
ledgerGroup.add(rightPage);

// Receipt 1: Photocopy version (EP04) slightly angled on left front
const receiptCopyMat = createToonMaterial({ map: createReceiptTexture(true) });
const receiptCopy = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.004, 0.14), receiptCopyMat);
receiptCopy.position.set(-0.26, 0.012, 0.27);
receiptCopy.rotation.y = 0.18;
receiptCopy.castShadow = true;
addToonOutline(receiptCopy);
ledgerGroup.add(receiptCopy);

// Receipt 2: Signed original with red stamp (EP07-08) on right front
const receiptOrigMat = createToonMaterial({ map: createReceiptTexture(false) });
const receiptOrig = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.004, 0.14), receiptOrigMat);
receiptOrig.position.set(0.14, 0.036, 0.16);
receiptOrig.rotation.y = -0.14;
receiptOrig.castShadow = true;
addToonOutline(receiptOrig);
ledgerGroup.add(receiptOrig);

// Ballpoint pen resting beside ledger
const penBody = new THREE.Mesh(
  new THREE.CylinderGeometry(0.007, 0.007, 0.19, 10),
  createToonMaterial({ color: 0x1e3a8a })
);
penBody.rotation.z = Math.PI / 2;
penBody.rotation.y = 0.45;
penBody.position.set(0.37, 0.012, 0.06);
addToonOutline(penBody);
ledgerGroup.add(penBody);

    return ledgerGroup;
}

function buildToolbox() {
const toolboxGroup = new THREE.Group();
const toolboxTex = createToolboxFrontTexture();
const boxRedMat = createToonMaterial({ color: 0x9e2a2b });
const boxFrontMat = createToonMaterial({ map: toolboxTex });
const charMat = createToonMaterial({ color: 0x141314 });

// Multi-material toolbox body so front face displays "R" + scorch gradient
const boxMaterials = [
  charMat,       // right side (scorched!)
  boxRedMat,     // left side
  boxRedMat,     // top
  boxRedMat,     // bottom
  boxFrontMat,   // front ("R" + scorched right corner)
  boxRedMat      // back
];
const toolboxBody = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.22, 0.25), boxMaterials);
toolboxBody.position.set(0, 0.11, 0);
toolboxBody.castShadow = true;
toolboxBody.receiveShadow = true;
addToonOutline(toolboxBody);
toolboxGroup.add(toolboxBody);

// Gable / hip lid
const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(0.535, 0.065, 0.265), boxRedMat);
lidMesh.position.set(0, 0.245, 0);
lidMesh.castShadow = true;
addToonOutline(lidMesh);
toolboxGroup.add(lidMesh);

// Scorched / melted corner chunk overlay on right-front corner
const scorchChunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.075, 0), charMat);
scorchChunk.scale.set(1.2, 1.4, 1.1);
scorchChunk.position.set(0.24, 0.12, 0.10);
addToonOutline(scorchChunk);
toolboxGroup.add(scorchChunk);

// Metal handle brackets & bar
const metalMat = createToonMaterial({ color: 0x94a3b8 });
[-0.14, 0.14].forEach(hx => {
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.055, 0.025), metalMat);
  bracket.position.set(hx, 0.30, 0);
  addToonOutline(bracket);
  toolboxGroup.add(bracket);
});
const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.30, 10), metalMat);
handleBar.rotation.z = Math.PI / 2;
handleBar.position.set(0, 0.325, 0);
addToonOutline(handleBar);
toolboxGroup.add(handleBar);

// Metal front latch
const latch = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.065, 0.02), metalMat);
latch.position.set(0, 0.21, 0.135);
addToonOutline(latch);
toolboxGroup.add(latch);

// Scattered tools beside toolbox (wrench + screwdriver)
const wrench = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.012, 0.026), metalMat);
wrench.position.set(0.18, 0.008, 0.24);
wrench.rotation.y = 0.52;
addToonOutline(wrench);
toolboxGroup.add(wrench);

const driverHandle = new THREE.Mesh(
  new THREE.CylinderGeometry(0.016, 0.014, 0.09, 10),
  createToonMaterial({ color: 0xd97706 })
);
driverHandle.rotation.z = Math.PI / 2;
driverHandle.rotation.y = -0.35;
driverHandle.position.set(-0.18, 0.016, 0.25);
addToonOutline(driverHandle);
toolboxGroup.add(driverHandle);

    return toolboxGroup;
}

function buildMeter() {
const meterGroup = new THREE.Group();
// Black soot halo on the corridor wall behind the meter box
const sootCanvas = document.createElement('canvas');
sootCanvas.width = 256;
sootCanvas.height = 256;
const sCtx = sootCanvas.getContext('2d');
const sGrad = sCtx.createRadialGradient(128, 128, 25, 128, 128, 125);
sGrad.addColorStop(0, 'rgba(10, 10, 12, 0.95)');
sGrad.addColorStop(0.55, 'rgba(20, 20, 22, 0.65)');
sGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
sCtx.fillStyle = sGrad;
sCtx.fillRect(0, 0, 256, 256);
const sootTex = new THREE.CanvasTexture(sootCanvas);

const wallSoot = new THREE.Mesh(
  new THREE.PlaneGeometry(0.95, 1.15),
  new THREE.MeshBasicMaterial({ map: sootTex, transparent: true, depthWrite: false })
);
wallSoot.position.set(0, 0.05, -0.03);
meterGroup.add(wallSoot);

// Main grey steel enclosure
const meterBoxMat = createToonMaterial({ color: 0x64748b });
const meterBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.18), meterBoxMat);
meterBox.position.set(0, 0, 0.07);
meterBox.castShadow = true;
addToonOutline(meterBox);
meterGroup.add(meterBox);

// Meter dial window
const dialPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(0.30, 0.28),
  createToonMaterial({ map: createMeterDialTexture() })
);
dialPlane.position.set(0, 0.08, 0.162);
meterGroup.add(dialPlane);

// Tripped MCB switches at bottom of meter box
const mcbBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.24, 0.12, 0.04),
  createToonMaterial({ color: 0x1e293b })
);
mcbBody.position.set(0, -0.16, 0.165);
addToonOutline(mcbBody);
meterGroup.add(mcbBody);

[-0.06, 0.0, 0.06].forEach((mx, idx) => {
  const toggle = new THREE.Mesh(
    new THREE.BoxGeometry(0.035, 0.04, 0.035),
    createToonMaterial({ color: idx === 2 ? 0xef4444 : 0x38bdf8 })
  );
  toggle.position.set(mx, -0.16, 0.188);
  toggle.rotation.x = idx === 2 ? 0.55 : -0.35; // Switch 3 tripped down!
  addToonOutline(toggle);
  meterGroup.add(toggle);
});

// Conduit pipes & exposed burnt dangling wires
const conduitMat = createToonMaterial({ color: 0x334155 });
const topPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.95, 10), conduitMat);
topPipe.position.set(-0.08, 0.72, 0.04);
addToonOutline(topPipe);
meterGroup.add(topPipe);

const burntWireMat = createToonMaterial({ color: 0x111113 });
const copperWireMat = createToonMaterial({ color: 0xf97316 });
[
  [-0.12, -0.36, 0.12, 0.25],
  [0.09, -0.38, 0.14, -0.32],
  [0.14, -0.33, 0.11, -0.18]
].forEach(([wx, wy, wz, rotZ], i) => {
  const wire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.22, 8),
    i === 1 ? copperWireMat : burntWireMat
  );
  wire.position.set(wx, wy, wz);
  wire.rotation.z = rotZ;
  wire.rotation.x = 0.25;
  addToonOutline(wire);
  meterGroup.add(wire);
});

    const spark = new THREE.PointLight('#ffb36b', 0.25, 3, 2);
    spark.position.set(0, 0.15, 0.35);
    meterGroup.add(spark);
    let mt = 0;
    meterGroup.userData.animFn = (dt) => { mt += dt; spark.intensity = (Math.sin(mt * 23) * Math.sin(mt * 7.3) > 0.72) ? 2.4 : 0.15; };
    return meterGroup;
}

function buildDapurUmum() {
    const g = new THREE.Group();
const kitchenGroup = new THREE.Group();
g.add(kitchenGroup);

// Tiled kitchen corner wall
const tileMat = createToonMaterial({ map: createTileWallTexture() });
const kitchenBackWall = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.55, 0.16), tileMat);
kitchenBackWall.position.set(0, 1.275, -0.52);
kitchenBackWall.receiveShadow = true;
addToonOutline(kitchenBackWall, 30);
kitchenGroup.add(kitchenBackWall);

const kitchenSideWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.55, 1.25), tileMat);
kitchenSideWall.position.set(1.12, 1.275, 0.05);
kitchenSideWall.receiveShadow = true;
addToonOutline(kitchenSideWall, 30);
kitchenGroup.add(kitchenSideWall);

// Communal kitchen counter table
const counterMat = createToonMaterial({ color: 0x94a3b8 });
const counterBaseMat = createToonMaterial({ color: 0x475569 });
const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.07, 0.85), counterMat);
counterTop.position.set(-0.02, 0.84, -0.05);
counterTop.castShadow = true;
counterTop.receiveShadow = true;
addToonOutline(counterTop);
kitchenGroup.add(counterTop);

const counterCabinet = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.80, 0.78), counterBaseMat);
counterCabinet.position.set(-0.02, 0.40, -0.06);
counterCabinet.castShadow = true;
counterCabinet.receiveShadow = true;
addToonOutline(counterCabinet);
kitchenGroup.add(counterCabinet);

// A. Kompor Kecil (Single-burner portable/tabletop gas stove)
const stoveGroup = new THREE.Group();
stoveGroup.position.set(-0.56, 0.875, -0.02);
kitchenGroup.add(stoveGroup);

const stoveBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.44, 0.11, 0.36),
  createToonMaterial({ color: 0xcbd5e1 })
);
stoveBody.position.set(0, 0.055, 0);
stoveBody.castShadow = true;
addToonOutline(stoveBody);
stoveGroup.add(stoveBody);

// Burner ring & pan support
const burner = new THREE.Mesh(
  new THREE.CylinderGeometry(0.085, 0.095, 0.03, 16),
  createToonMaterial({ color: 0x1e293b })
);
burner.position.set(0, 0.12, 0);
addToonOutline(burner);
stoveGroup.add(burner);

// Blue gas flame ring (animated)
const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
const stoveFlame = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.013, 8, 18), flameMat);
stoveFlame.rotation.x = Math.PI / 2;
stoveFlame.position.set(0, 0.136, 0);
stoveGroup.add(stoveFlame);

// Small aluminum kettle/saucepan on stove
const pot = new THREE.Mesh(
  new THREE.CylinderGeometry(0.11, 0.10, 0.11, 16),
  createToonMaterial({ color: 0xe2e8f0 })
);
pot.position.set(0, 0.195, 0);
pot.castShadow = true;
addToonOutline(pot);
stoveGroup.add(pot);

// B. Rak Piring (Dish Rack with plates, bowls, and mugs)
const rackGroup = new THREE.Group();
rackGroup.position.set(0.12, 0.875, -0.06);
kitchenGroup.add(rackGroup);

const rackPlasticMat = createToonMaterial({ color: 0x0d9488 });
const rackTray = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.035, 0.38), rackPlasticMat);
rackTray.position.set(0, 0.018, 0);
rackTray.castShadow = true;
addToonOutline(rackTray);
rackGroup.add(rackTray);

// Side pillars of dish rack
[[-0.26, -0.17], [0.26, -0.17], [-0.26, 0.17], [0.26, 0.17]].forEach(([rx, rz]) => {
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.28, 0.025), rackPlasticMat);
  post.position.set(rx, 0.15, rz);
  addToonOutline(post);
  rackGroup.add(post);
});

// Stacked vertical plates in rack
const plateMat = createToonMaterial({ color: 0xf8fafc });
for (let p = 0; p < 5; p++) {
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.014, 18), plateMat);
  plate.rotation.z = Math.PI / 2 - 0.15;
  plate.position.set(-0.18 + p * 0.045, 0.13, -0.04);
  plate.castShadow = true;
  addToonOutline(plate);
  rackGroup.add(plate);
}

// Mugs & bowls on right side of rack
const mugColors = [0xf59e0b, 0x3b82f6, 0xef4444];
mugColors.forEach((col, idx) => {
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.038, 0.095, 14),
    createToonMaterial({ color: col })
  );
  mug.position.set(0.14 + (idx % 2) * 0.10, 0.08, -0.08 + idx * 0.08);
  mug.castShadow = true;
  addToonOutline(mug);
  rackGroup.add(mug);
});

// C. Galon Air + Dispenser (Inverted Blue Water Gallon)
const galonGroup = new THREE.Group();
galonGroup.position.set(0.76, 0.875, -0.04);
kitchenGroup.add(galonGroup);

const dispBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.34, 0.42, 0.34),
  createToonMaterial({ color: 0xf1f5f9 })
);
dispBody.position.set(0, 0.21, 0);
dispBody.castShadow = true;
addToonOutline(dispBody);
galonGroup.add(dispBody);

// Hot & Cold water taps
const tapRed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.04), createToonMaterial({ color: 0xdc2626 }));
tapRed.position.set(-0.06, 0.28, 0.18);
galonGroup.add(tapRed);

const tapBlue = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.04), createToonMaterial({ color: 0x2563eb }));
tapBlue.position.set(0.06, 0.28, 0.18);
galonGroup.add(tapBlue);

// Translucent cel-shaded blue 19L gallon bottle
const gallonMat = createToonMaterial({
  color: 0x0284c7,
  transparent: true,
  opacity: 0.86
});
const gallonBody = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.36, 18), gallonMat);
gallonBody.position.set(0, 0.64, 0);
gallonBody.castShadow = true;
addToonOutline(gallonBody);
galonGroup.add(gallonBody);

const gallonShoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.06, 0.10, 18), gallonMat);
gallonShoulder.position.set(0, 0.43, 0);
addToonOutline(gallonShoulder);
galonGroup.add(gallonShoulder);

    let dt2 = 0;
    g.userData.animFn = (dt) => { dt2 += dt; const s = 0.94 + Math.sin(dt2 * 18) * 0.06; if (typeof stoveFlame !== 'undefined') stoveFlame.scale.set(s, s, 1); };
    return g;
}

function buildLiveKit() {
const liveGroup = new THREE.Group();
const darkGearMat = createToonMaterial({ color: 0x1e242b });
const matteGreyMat = createToonMaterial({ color: 0x475569 });

// A. Action Camera on 3-Legged Tripod with Blinking Red REC LED
const tripodGroup = new THREE.Group();
tripodGroup.position.set(-0.26, 0, -0.14);
liveGroup.add(tripodGroup);

// 3 Tripod legs
[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach(ang => {
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.34, 8), darkGearMat);
  leg.position.set(Math.sin(ang) * 0.075, 0.15, Math.cos(ang) * 0.075);
  leg.rotation.z = -Math.sin(ang) * 0.42;
  leg.rotation.x = Math.cos(ang) * 0.42;
  addToonOutline(leg);
  tripodGroup.add(leg);
});

const centerPole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 10), matteGreyMat);
centerPole.position.set(0, 0.33, 0);
addToonOutline(centerPole);
tripodGroup.add(centerPole);

// Action Cam Body
const actionCam = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.068, 0.048), darkGearMat);
actionCam.position.set(0, 0.44, 0);
actionCam.rotation.y = 0.28;
actionCam.castShadow = true;
addToonOutline(actionCam);
tripodGroup.add(actionCam);

const actionLens = new THREE.Mesh(
  new THREE.CylinderGeometry(0.022, 0.024, 0.025, 16),
  createToonMaterial({ color: 0x0f172a })
);
actionLens.rotation.x = Math.PI / 2;
actionLens.position.set(0, 0, 0.03);
actionCam.add(actionLens);

// Blinking REC LED
const recLedMat = new THREE.MeshBasicMaterial({ color: 0xff1e1e });
const recLed = new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 10), recLedMat);
recLed.position.set(0.032, 0.02, 0.026);
actionCam.add(recLed);

// B. Mini CCTV Camera (Dome/Bullet unit)
const cctvGroup = new THREE.Group();
cctvGroup.position.set(-0.36, 0, 0.22);
cctvGroup.rotation.y = 0.45;
liveGroup.add(cctvGroup);

const cctvBase = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.035, 16), createToonMaterial({ color: 0xe2e8f0 }));
cctvBase.position.set(0, 0.018, 0);
addToonOutline(cctvBase);
cctvGroup.add(cctvBase);

const cctvDome = new THREE.Mesh(
  new THREE.SphereGeometry(0.05, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
  createToonMaterial({ color: 0x0f172a })
);
cctvDome.position.set(0, 0.035, 0);
addToonOutline(cctvDome);
cctvGroup.add(cctvDome);

// C. Tablet / Phone Stand with Remotion Live UI Overlay
const tabletGroup = new THREE.Group();
tabletGroup.position.set(0.03, 0, 0.06);
tabletGroup.rotation.y = -0.18;
liveGroup.add(tabletGroup);

const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.015, 0.14), matteGreyMat);
standBase.position.set(0, 0.008, 0);
addToonOutline(standBase);
tabletGroup.add(standBase);

const tabletBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.21, 0.016), darkGearMat);
tabletBody.position.set(0, 0.135, 0);
tabletBody.rotation.x = -0.24;
tabletBody.castShadow = true;
addToonOutline(tabletBody);
tabletGroup.add(tabletBody);

const tabletScreen = new THREE.Mesh(
  new THREE.PlaneGeometry(0.295, 0.188),
  new THREE.MeshBasicMaterial({ map: createRemotionLiveTexture() })
);
tabletScreen.position.set(0, 0, 0.009);
tabletBody.add(tabletScreen);

// D. Portable Bluetooth Speaker
const speaker = new THREE.Mesh(
  new THREE.CylinderGeometry(0.052, 0.052, 0.21, 16),
  createToonMaterial({ color: 0x2563eb })
);
speaker.rotation.z = Math.PI / 2;
speaker.rotation.y = 0.22;
speaker.position.set(0.34, 0.052, 0.14);
speaker.castShadow = true;
addToonOutline(speaker);
liveGroup.add(speaker);

// E. Wi-Fi Router with Antennas & Blinking Status LEDs
const routerGroup = new THREE.Group();
routerGroup.position.set(0.35, 0, -0.18);
routerGroup.rotation.y = -0.35;
liveGroup.add(routerGroup);

const routerBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.042, 0.15), darkGearMat);
routerBox.position.set(0, 0.021, 0);
routerBox.castShadow = true;
addToonOutline(routerBox);
routerGroup.add(routerBox);

[-0.08, 0.08].forEach(ax => {
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.007, 0.18, 8), darkGearMat);
  ant.position.set(ax, 0.11, -0.05);
  ant.rotation.x = -0.15;
  addToonOutline(ant);
  routerGroup.add(ant);
});

const wifiLeds = [];
for (let l = 0; l < 4; l++) {
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(0.012, 0.008, 0.006),
    new THREE.MeshBasicMaterial({ color: l === 2 ? 0xf59e0b : 0x22c55e })
  );
  led.position.set(-0.06 + l * 0.04, 0.024, 0.076);
  routerGroup.add(led);
  wifiLeds.push(led);
}

// F. Two Tactical Ghost-Hunting Flashlights (Senter) + Volumetric Light Cones
const beamCones = [];
[
  { x: -0.16, z: 0.28, rotY: 0.42 },
  { x: 0.14, z: 0.29, rotY: -0.28 }
].forEach((fl, idx) => {
  const flGroup = new THREE.Group();
  flGroup.position.set(fl.x, 0.022, fl.z);
  flGroup.rotation.y = fl.rotY;
  liveGroup.add(flGroup);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.16, 12), darkGearMat);
  shaft.rotation.x = Math.PI / 2;
  addToonOutline(shaft);
  flGroup.add(shaft);

  const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.017, 0.045, 12), matteGreyMat);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.set(0, 0, -0.09);
  addToonOutline(bezel);
  flGroup.add(bezel);

  // Subtle cel-shaded light beam cone
  const coneGeo = new THREE.ConeGeometry(0.14, 0.65, 16, 1, true);
  const coneMat = new THREE.MeshBasicMaterial({
    color: idx === 0 ? 0xe0f2fe : 0xbae6fd,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const cone = new THREE.Mesh(coneGeo, coneMat);
  cone.rotation.x = -Math.PI / 2;
  cone.position.set(0, 0, -0.43);
  flGroup.add(cone);
  beamCones.push(cone);
});

    let lt = 0;
    liveGroup.userData.animFn = (dt) => { lt += dt; if (typeof recLedMat !== 'undefined') recLedMat.color.setHex(Math.sin(lt * 6.5) > 0 ? 0xff1e1e : 0x450a0a); if (typeof wifiLeds !== 'undefined') wifiLeds.forEach((led, idx) => { led.visible = Math.sin(lt * (5 + idx * 3.1) + idx) > -0.3; }); };
    return liveGroup;
}

function buildKeyBoard() {
const keyBoardGroup = new THREE.Group();
const boardMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.84, 0.52, 0.04),
  createToonMaterial({ map: createKeyRackTexture() })
);
boardMesh.castShadow = true;
addToonOutline(boardMesh);
keyBoardGroup.add(boardMesh);

const brassMat = createToonMaterial({ color: 0xfbbf24 });
const tagColors = [0x38bdf8, 0x34d399, 0xfbbf24, 0xa78bfa, 0xf472b6, 0xfb923c];
const hangingKeys = [];

// Generate 13 hooks & keys (Rows: 01-07 top, 08-13 bottom)
for (let k = 1; k <= 13; k++) {
  const isTopRow = k <= 7;
  const colIdx = isTopRow ? k - 1 : k - 8;
  const hx = (isTopRow ? -0.32 : -0.268) + colIdx * 0.107;
  const hy = isTopRow ? 0.065 : -0.105;

  // Brass hook pin
  const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.032, 8), brassMat);
  hook.rotation.x = Math.PI / 2;
  hook.position.set(hx, hy, 0.032);
  keyBoardGroup.add(hook);

  // Leave 2 empty hooks (04 and 09) for lived-in realism; keep 13 prominent!
  if (k === 4 || k === 9) continue;

  const keyPivot = new THREE.Group();
  keyPivot.position.set(hx, hy, 0.044);
  keyBoardGroup.add(keyPivot);

  // Key ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0025, 8, 14), brassMat);
  ring.position.set(0, -0.012, 0);
  keyPivot.add(ring);

  // Metal key blade
  const keyBlade = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.055, 0.004), brassMat);
  keyBlade.position.set(-0.005, -0.046, 0.002);
  addToonOutline(keyBlade);
  keyPivot.add(keyBlade);

  // Color-coded plastic key tag (Kamar 13 gets vivid crimson tag)
  const isRoom13 = k === 13;
  const tagColor = isRoom13 ? 0xdc2626 : tagColors[k % tagColors.length];
  const tag = new THREE.Mesh(
    new THREE.BoxGeometry(isRoom13 ? 0.028 : 0.022, isRoom13 ? 0.048 : 0.038, 0.005),
    createToonMaterial({ color: tagColor })
  );
  tag.position.set(0.008, -0.044, -0.002);
  tag.rotation.z = 0.12;
  addToonOutline(tag);
  keyPivot.add(tag);

  hangingKeys.push({ pivot: keyPivot, phase: k * 0.75, isRoom13 });
}

    let kt = 0;
    keyBoardGroup.userData.animFn = (dt) => { kt += dt; if (typeof hangingKeys !== 'undefined') hangingKeys.forEach((item) => { item.pivot.rotation.z = Math.sin(kt * 1.6 + item.phase) * (item.isRoom13 ? 0.045 : 0.022); }); };
    return keyBoardGroup;
}

export const Kamar13Factories = {
    buku_besar_ledger: () => buildLedger(),
    kotak_perkakas_r: () => buildToolbox(),
    meteran_listrik: () => buildMeter(),
    dapur_umum: () => buildDapurUmum(),
    live_kit: () => buildLiveKit(),
    papan_kunci: () => buildKeyBoard(),
};
export default Kamar13Factories;
