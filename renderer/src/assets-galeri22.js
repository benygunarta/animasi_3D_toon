// Factory galeri 22 aset Kamar 13 P0/P1/P2 (porting dari
// kamar_kos_13_galeri_22_aset_3d_p0_p1_p2_toon_shader.html — sumber verbatim
// disimpan di references skill). Adaptasi: material memakai gradientMap + outlineMat
// BERSAMA karakter (bukan gradient 4-langkah + OutlineEffect sumber);
// penempatan diorama sumber dibuang sehingga tiap factory ber-origin di
// propertinya sendiri; klik/raycast UI sumber tidak ikut. Animasi tertentu
// (lemari bergetar, siluet hantu melayang, kunci berayun, nyala kompor)
// diteruskan sebagai userData.animFn(dt) deterministik via stepping
// controller. Monitor live/CCTV digambar sekali pada t=2,5 dtk (UI live
// dinamis penuh tetap overlay Remotion); partikel asap section 12 sumber
// tidak diporting.
import * as THREE from 'three';
import { createMat } from './assets.js';

function hexOf(c) { return '#' + Number(c).toString(16).padStart(6, '0'); }
function toonMat(params = {}) {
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

function makeTex(w, h, drawFn) {
  if (typeof document === 'undefined') return new THREE.Texture();
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  drawFn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

// Asset 1 & 21: Retro Poster Texture
const posterTex = makeTex(360, 512, (ctx, w, h) => {
  ctx.fillStyle = '#f4e4c1';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(18, 18, w - 36, 290);
  // Sunburst circle
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(w / 2, 165, 88, 0, Math.PI * 2);
  ctx.fill();
  // Silhouette guitar / rock band motif
  ctx.fillStyle = '#1e1b18';
  ctx.fillRect(w / 2 - 8, 70, 16, 180);
  ctx.beginPath();
  ctx.ellipse(w / 2, 205, 42, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  // Retro typography
  ctx.fillStyle = '#1e1b18';
  ctx.font = '900 34px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText("SENJA ROCK '98", w / 2, 355);
  ctx.font = 'bold 17px monospace';
  ctx.fillStyle = '#7f1d1d';
  ctx.fillText('TUR MALAM - KAMAR 13', w / 2, 392);
  ctx.font = '13px monospace';
  ctx.fillStyle = '#44403c';
  ctx.fillText('GEDUNG KESENIAN - TIKET Rp 5.000', w / 2, 430);
  ctx.strokeStyle = '#1e1b18';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, w - 24, h - 24);
});

// Asset 2: High-Detail Close-up Receipt Texture
const receiptCloseUpTex = makeTex(512, 320, (ctx, w, h) => {
  ctx.fillStyle = '#fcf6e6';
  ctx.fillRect(0, 0, w, h);
  // Paper fibers
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = 'rgba(146, 118, 78, 0.08)';
    ctx.fillRect(Math.random() * w, Math.random() * h, 4, 1);
  }
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, w - 28, h - 28);
  ctx.fillStyle = '#ede2c8';
  ctx.fillRect(16, 16, 112, h - 32);
  ctx.beginPath(); ctx.moveTo(128, 14); ctx.lineTo(128, h - 14); ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('KUITANSI', 26, 48);
  ctx.font = '12px monospace';
  ctx.fillText('NO: 013/K13', 24, 74);
  ctx.fillText('TGL: 13-09-19', 24, 96);

  ctx.font = 'bold 18px monospace';
  ctx.fillText('BUKTI PEMBAYARAN SEWA KOS', 146, 46);
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Sudah terima dari : Raka Pratama', 146, 86);
  ctx.fillText('Banyaknya uang    : Satu Juta Lima Ratus Ribu', 146, 116);
  ctx.fillText('Untuk pembayaran  : Sewa Kamar 13 (Lunas)', 146, 146);

  ctx.strokeRect(146, 182, 185, 44);
  ctx.font = 'bold 20px monospace';
  ctx.fillText('Rp 1.500.000,-', 158, 211);

  // Red LUNAS stamp
  ctx.save();
  ctx.translate(390, 225);
  ctx.rotate(-0.18);
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(-54, -22, 108, 44);
  ctx.fillStyle = '#dc2626';
  ctx.font = '900 20px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('LUNAS', 0, 7);
  ctx.restore();

  // Blue wet signature
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(350, 265);
  ctx.bezierCurveTo(372, 225, 392, 275, 420, 232);
  ctx.bezierCurveTo(435, 215, 448, 262, 470, 245);
  ctx.stroke();
});

// Asset 3: Foggy Mirror with Finger Writing Texture
const foggyMirrorTex = makeTex(512, 640, (ctx, w, h) => {
  // Base reflective silver-blue mirror
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#94a3b8');
  grad.addColorStop(0.5, '#cbd5e1');
  grad.addColorStop(1, '#64748b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Heavy steam/condensation layer
  ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
  ctx.fillRect(0, 0, w, h);

  // Condensation droplets
  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Finger-wiped dark reveal strokes ("JANGAN BUKA LEMARI" + "13")
  ctx.save();
  ctx.strokeStyle = '#1e293b';
  ctx.fillStyle = '#1e293b';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.font = 'bold 42px "Comic Sans MS", cursive, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('JANGAN', w / 2, 185);
  ctx.fillText('BUKA', w / 2, 250);
  ctx.fillText('LEMARI', w / 2, 315);

  ctx.font = '900 96px Georgia, serif';
  ctx.fillStyle = '#0f172a';
  ctx.fillText('13', w / 2, 455);

  // Drip trails below letters
  ctx.lineWidth = 4;
  [175, 245, 315, 260].forEach((dx, idx) => {
    ctx.beginPath();
    ctx.moveTo(dx, 325 + idx * 32);
    ctx.lineTo(dx, 385 + idx * 35);
    ctx.stroke();
  });
  ctx.restore();
});

// Asset 3b: Foggy Mirror "BANTU AKU" (EP02 S08) — tulisan jari terbalik
// seperti ditulis dari sisi dalam kaca; teks terbaca tetap ditambah saat
// edit (§ storyboard EP02). Varian terpisah dari kaca_berembun bawaan.
const bantuAkuMirrorTex = makeTex(512, 640, (ctx, w, h) => {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#94a3b8');
  grad.addColorStop(0.5, '#cbd5e1');
  grad.addColorStop(1, '#64748b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Drip trails below the wiped letters
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  [200, 256, 312].forEach((dx, idx) => {
    ctx.beginPath();
    ctx.moveTo(dx, 335 + idx * 22);
    ctx.lineTo(dx, 395 + idx * 26);
    ctx.stroke();
  });
  // Mirrored finger-wiped letters (written from inside the glass)
  ctx.save();
  ctx.translate(w, 0);
  ctx.scale(-1, 1);
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 92px "Comic Sans MS", cursive, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BANTU', w / 2, 245);
  ctx.fillText('AKU', w / 2, 340);
  ctx.restore();
});

// Kartu kode ketukan EP02 (prop lock seri: 1=TIDAK · 2=YA · 3=KESAL)
const kartuKodeTex = makeTex(512, 384, (ctx, w, h) => {
  ctx.fillStyle = '#fef9c3';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(28, 26, w - 56, 64);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('KODE KETUKAN', w / 2, 70);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1c1917';
  ctx.font = 'bold 56px monospace';
  ctx.fillText('1 = TIDAK', 96, 168);
  ctx.fillText('2 = YA', 96, 244);
  ctx.fillText('3 = KESAL', 96, 320);
});

// Asset 7: Door Nameplate Two States (Crossed-Out Black Marker vs Restored Clean)
function createNameplateTexture(isCrossedOut) {
  return makeTex(512, 192, (ctx, w, h) => {
    // Brass/wood plaque
    ctx.fillStyle = isCrossedOut ? '#d6c7a9' : '#f5e6c4';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('KAMAR NO. 13', w / 2, 58);

    ctx.fillStyle = '#1c1917';
    ctx.font = '900 54px Georgia, serif';
    ctx.fillText('RAKA', w / 2, 134);

    if (isCrossedOut) {
      // Violent black permanent marker scribbles
      ctx.strokeStyle = '#09090b';
      ctx.lineCap = 'round';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(95, 112); ctx.lineTo(420, 118);
      ctx.moveTo(105, 132); ctx.lineTo(410, 102);
      ctx.moveTo(120, 92);  ctx.lineTo(395, 144);
      ctx.moveTo(140, 145); ctx.lineTo(380, 88);
      ctx.stroke();
    } else {
      // Clean subtle gold underline
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(145, 152); ctx.lineTo(367, 152);
      ctx.stroke();
    }
  });
}
const nameplateCrossedTex = createNameplateTexture(true);
const nameplateCleanTex = createNameplateTexture(false);

// Asset 10: Raka Framed Portrait Texture
export const rakaPhotoTex = makeTex(320, 400, (ctx, w, h) => {
  // Sky & coastal road background
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(0, 0, w, 250);
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 250, w, 150);
  // Sun
  ctx.fillStyle = '#fde047';
  ctx.beginPath(); ctx.arc(255, 65, 32, 0, Math.PI * 2); ctx.fill();

  // Classic motorcycle silhouette beside Raka
  ctx.fillStyle = '#0f172a';
  ctx.beginPath(); ctx.arc(95, 295, 36, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(215, 295, 36, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(105, 235, 95, 34);

  // Stylized anime Raka character smiling
  // Torso (2019 touring tee)
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(145, 195, 84, 105, 16);
  ctx.fill();
  // Head
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(187, 152, 34, 0, Math.PI * 2);
  ctx.fill();
  // Hair
  ctx.fillStyle = '#09090b';
  ctx.beginPath();
  ctx.arc(187, 142, 36, Math.PI, Math.PI * 2);
  ctx.fill();
  // Smile & eyes
  ctx.fillStyle = '#09090b';
  ctx.beginPath(); ctx.arc(176, 150, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(198, 150, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#9a3412';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(187, 160, 11, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();

  // Polaroid / photo caption
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 345, w, 55);
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('RAKA - TOURING 2019', w / 2, 378);
});

// Asset 11: T-Shirt "TOURING 2019 - BALI" Texture
const tshirtTex = makeTex(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#1c1f26';
  ctx.fillRect(0, 0, w, h);

  // Vintage cream & orange graphic print
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(w / 2, 235, 130, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#fbbf24';
  ctx.font = '900 42px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TOURING 2019', w / 2, 185);

  // Classic motorbike graphic
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath(); ctx.arc(195, 255, 26, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(317, 255, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(205, 215, 98, 22);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 28px monospace';
  ctx.fillText('- BALI -', w / 2, 322);
});

// Asset 13: Dynamic Live-Stream UI Canvas (Updated in animation loop)
const liveCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
if (liveCanvas) { liveCanvas.width = 512; liveCanvas.height = 320; }
const liveCtx = liveCanvas ? liveCanvas.getContext('2d') : null;
const liveStreamTex = liveCanvas ? new THREE.CanvasTexture(liveCanvas) : new THREE.Texture();

function updateLiveStreamCanvas(t) {
  const ctx = liveCtx;
  if (!ctx) return;
  ctx.fillStyle = '#07120e';
  ctx.fillRect(0, 0, 512, 320);

  // Night-vision corridor feed silhouette
  ctx.fillStyle = '#0f2922';
  ctx.fillRect(40, 35, 240, 250);
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.25)';
  ctx.strokeRect(40, 35, 240, 250);

  // Top LIVE badge
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(16, 16, 118, 30);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('* 14.2K LIVE', 24, 36);

  // REC indicator
  if (Math.sin(t * 6) > 0) {
    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('REC 00:47:13', 150, 36);
  }

  // EMF meter bar
  const emf = 0.45 + 0.5 * Math.abs(Math.sin(t * 3.7));
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(20, 275, 240, 18);
  ctx.fillStyle = emf > 0.75 ? '#ef4444' : '#10b981';
  ctx.fillRect(20, 275, 240 * emf, 18);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px monospace';
  ctx.fillText(`EMF: ${(emf * 5.0).toFixed(1)} mG`, 26, 288);

  // Scrolling chat panel
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.fillRect(292, 16, 204, 288);
  const msgs = [
    ['@dimas_gh:', 'Pintu lemari gerak!'],
    ['@sari_kos:', 'Jangan masuk kamar 13!'],
    ['@nina_live:', 'Ada bayangan biru!!'],
    ['@hendra99:', 'Cek kaca kamar mandi'],
    ['@raka_19:', 'JANGAN BUKA...'],
    ['@viewer77:', '14.2K penonton merinding']
  ];
  const offset = Math.floor(t * 1.4) % msgs.length;
  ctx.font = '12px monospace';
  for (let i = 0; i < 6; i++) {
    const [user, text] = msgs[(i + offset) % msgs.length];
    const y = 48 + i * 42;
    ctx.fillStyle = user === '@raka_19:' ? '#f87171' : '#38bdf8';
    ctx.fillText(user, 302, y);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(text, 302, y + 17);
  }
  liveStreamTex.needsUpdate = true;
}

// Asset 14: Dynamic CCTV Overlay Canvas
const cctvCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
if (cctvCanvas) { cctvCanvas.width = 512; cctvCanvas.height = 320; }
const cctvCtx = cctvCanvas ? cctvCanvas.getContext('2d') : null;
const cctvTex = cctvCanvas ? new THREE.CanvasTexture(cctvCanvas) : new THREE.Texture();

function updateCctvCanvas(t) {
  const ctx = cctvCtx;
  if (!ctx) return;
  ctx.fillStyle = '#09140c';
  ctx.fillRect(0, 0, 512, 320);

  // Perspective corridor lines
  ctx.strokeStyle = 'rgba(74, 222, 128, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(130, 65, 252, 175);
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(130, 65);
  ctx.moveTo(512, 0); ctx.lineTo(382, 65);
  ctx.moveTo(0, 320); ctx.lineTo(130, 240);
  ctx.moveTo(512, 320); ctx.lineTo(382, 240);
  ctx.stroke();

  // Horizontal CRT scanlines
  ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
  for (let y = 0; y < 320; y += 4) {
    ctx.fillRect(0, y, 512, 2);
  }

  // Static snow specks
  ctx.fillStyle = 'rgba(187, 247, 208, 0.25)';
  for (let i = 0; i < 65; i++) {
    ctx.fillRect(Math.random() * 512, Math.random() * 320, 3, 2);
  }

  // Timestamp HUD
  const sec = String(13 + (Math.floor(t) % 45)).padStart(2, '0');
  ctx.fillStyle = '#4ade80';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(`CAM-02 KORIDOR  02:13:${sec}`, 22, 34);
  ctx.fillText('IR NIGHT MODE [ON]', 22, 298);
  cctvTex.needsUpdate = true;
}

// Asset 15: Multi-Screen Smartphone Close-Up (0: Transfer, 1: Group Chat, 2: 5-Star Review)
let phoneScreenMode = 0;
const phoneTextures = [0, 1, 2].map(mode => makeTex(320, 580, (ctx, w, h) => {
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);

  // Status bar
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('02:13', 16, 22);
  ctx.fillText('5G 98%', 238, 22);

  if (mode === 0) {
    // Screen 1: Bank Transfer Proof Rp 1.500.000
    ctx.fillStyle = '#059669';
    ctx.fillRect(0, 34, w, 130);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TRANSFER BERHASIL ', w / 2, 86);
    ctx.font = '900 30px monospace';
    ctx.fillText('Rp 1.500.000', w / 2, 130);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('Penerima : IBU KOS MELATI', 24, 210);
    ctx.fillText('Pengirim : RAKA PRATAMA', 24, 248);
    ctx.fillText('Berita   : Sewa Kamar 13', 24, 286);
    ctx.fillText('Ref ID   : TRF-20190913', 24, 324);
  } else if (mode === 1) {
    // Screen 2: Group Chat Penghuni Kos
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(0, 34, w, 54);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('GRUP PENGHUNI KOS (12)', 18, 67);

    const chats = [
      { from: 'Dimas (K.02)', msg: 'Ada yg denger suara ketukan?', me: false },
      { from: 'Sari (K.04)', msg: 'Dari arah Kamar 13 kan?!', me: false },
      { from: 'Anda', msg: 'Kamar 13 bukannya kosong?', me: true },
      { from: 'Ibu Kos', msg: 'Jangan bahas kamar 13 malam2!', me: false }
    ];
    chats.forEach((c, idx) => {
      const y = 115 + idx * 102;
      ctx.fillStyle = c.me ? '#dcfce7' : '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(c.me ? 56 : 16, y, 248, 76, 12);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(c.from, c.me ? 68 : 28, y + 24);
      ctx.font = '13px sans-serif';
      ctx.fillText(c.msg, c.me ? 68 : 28, y + 50);
    });
  } else {
    // Screen 3: 5-Star Suspicious Boarding House Review
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 34, w, 64);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('ULASAN KOS MELATI', 18, 72);

    ctx.fillStyle = '#f59e0b';
    ctx.font = '32px sans-serif';
    ctx.fillText('***** 5.0', 22, 148);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('Akun Anonim - Baru saja', 22, 190);
    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = '#334155';
    ctx.fillText('"Kamar 13 sangat tenang dan', 22, 232);
    ctx.fillText('sejuk. Penghuni sebelumnya', 22, 258);
    ctx.fillText('tidak pernah mau keluar lagi."', 22, 284);
  }
}));

// Asset 18: Boarding House Rules Board Texture
const rulesBoardTex = makeTex(420, 560, (ctx, w, h) => {
  ctx.fillStyle = '#fef9c3';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 12;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.fillStyle = '#991b1b';
  ctx.fillRect(24, 24, w - 48, 72);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 21px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TATA TERTIB & INFO KOS', w / 2, 67);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#1c1917';
  ctx.font = 'bold 16px sans-serif';
  const rules = [
    '1. Jam malam gerbang 23.00 WITA.',
    '2. Tamu dilarang menginap.',
    '3. Matikan kompor dapur umum.',
    '4. DILARANG MEMBUKA KAMAR 13.',
    '5. Sewa: Rp 850rb - 1,5jt / bln.'
  ];
  rules.forEach((r, idx) => {
    ctx.fillStyle = idx === 3 ? '#b91c1c' : '#1c1917';
    ctx.fillText(r, 34, 148 + idx * 58);
  });

  ctx.fillStyle = '#44403c';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('TTD, Pengelola Kos Melati', 34, 485);
});

// Asset 19: Rice Sack "BERAS PULEN 5KG" Texture
const riceSackTex = makeTex(320, 380, (ctx, w, h) => {
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#16a34a';
  ctx.fillRect(0, 40, w, 75);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 260, w, 55);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 32px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BERAS PULEN', w / 2, 88);

  ctx.fillStyle = '#15803d';
  ctx.font = '900 54px monospace';
  ctx.fillText('5 KG', w / 2, 200);

  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('KUALITAS SUPER', w / 2, 294);
});



function buildPosterPanel() {
const asset1Group = new THREE.Group();
// Recessed secret compartment box
const recessBox = new THREE.Mesh(
  new THREE.BoxGeometry(0.54, 0.72, 0.14),
  toonMat({ color: 0x1e1b18 })
);
asset1Group.add(recessBox);

// Hidden folder + brass key inside compartment
const secretFolder = new THREE.Mesh(
  new THREE.BoxGeometry(0.36, 0.48, 0.04),
  toonMat({ color: 0xd97706 })
);
secretFolder.position.set(-0.04, -0.04, 0.02);
asset1Group.add(secretFolder);

const secretKey = new THREE.Mesh(
  new THREE.CylinderGeometry(0.02, 0.02, 0.16, 10),
  toonMat({ color: 0xfacc15 })
);
secretKey.position.set(0.16, -0.1, 0.03);
asset1Group.add(secretKey);

// Hinged Poster Pivot on Left Edge
const posterHingePivot = new THREE.Group();
posterHingePivot.position.set(-0.29, 0, 0.075);
asset1Group.add(posterHingePivot);

const hingedPosterMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.58, 0.78, 0.02),
  toonMat({ map: posterTex })
);
hingedPosterMesh.position.set(0.29, 0, 0);
hingedPosterMesh.castShadow = true;
posterHingePivot.add(hingedPosterMesh);
// --- ASSET 02: Amplop Cokelat + Lembar Kuitansi Close-Up Terpisah ---
    posterHingePivot.rotation.y = -1.15;
    asset1Group.userData.posterPivot = posterHingePivot;
    return asset1Group;
}


function buildAmplopKuitansi() {
const asset2Group = new THREE.Group();
// Display pedestal table for P0 close-up evidence
const p0Table = new THREE.Mesh(
  new THREE.BoxGeometry(0.95, 0.84, 0.65),
  toonMat({ color: 0x475569 })
);
p0Table.position.set(0, 0.42, 0);
p0Table.castShadow = true;
p0Table.receiveShadow = true;
asset2Group.add(p0Table);

// Brown Manila Envelope
const envelopeMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.42, 0.02, 0.28),
  toonMat({ color: 0xb47b44 })
);
envelopeMesh.position.set(-0.14, 0.855, -0.05);
envelopeMesh.rotation.y = 0.24;
envelopeMesh.castShadow = true;
asset2Group.add(envelopeMesh);

// Red wax seal on envelope
const waxSeal = new THREE.Mesh(
  new THREE.CylinderGeometry(0.035, 0.035, 0.008, 16),
  toonMat({ color: 0xb91c1c })
);
waxSeal.position.set(-0.14, 0.868, -0.05);
asset2Group.add(waxSeal);

// Separate High-Detail Close-Up Receipt Sheet
const closeUpReceipt = new THREE.Mesh(
  new THREE.BoxGeometry(0.42, 0.006, 0.26),
  toonMat({ map: receiptCloseUpTex })
);
closeUpReceipt.position.set(0.16, 0.875, 0.09);
closeUpReceipt.rotation.y = -0.18;
closeUpReceipt.rotation.x = 0.08;
closeUpReceipt.castShadow = true;
asset2Group.add(closeUpReceipt);
// --- ASSET 04: Set Kamar Mandi Dalam Kamar 13 ---
    return asset2Group;
}


function buildKamarMandi() {
const asset4Group = new THREE.Group();
// Bathroom tiled back & left walls
const bathWallMat = toonMat({ color: 0x94a39e });
const bathBack = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.55, 0.14), bathWallMat);
bathBack.position.set(0, 1.275, -0.78);
bathBack.receiveShadow = true;
asset4Group.add(bathBack);

const bathSide = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.55, 1.55), bathWallMat);
bathSide.position.set(-0.68, 1.275, -0.05);
bathSide.receiveShadow = true;
asset4Group.add(bathSide);

// Water Basin (Bak Mandi) with murky green water + red plastic dipper (gayung)
const tubOuter = new THREE.Mesh(
  new THREE.BoxGeometry(0.62, 0.68, 0.65),
  toonMat({ color: 0x64748b })
);
tubOuter.position.set(-0.32, 0.34, -0.38);
tubOuter.castShadow = true;
asset4Group.add(tubOuter);

const murkyWater = new THREE.Mesh(
  new THREE.BoxGeometry(0.50, 0.04, 0.52),
  toonMat({ color: 0x3f6212 })
);
murkyWater.position.set(-0.32, 0.64, -0.38);
asset4Group.add(murkyWater);

// Red plastic gayung floating on water
const gayungCup = new THREE.Mesh(
  new THREE.CylinderGeometry(0.085, 0.07, 0.11, 14),
  toonMat({ color: 0xdc2626 })
);
gayungCup.position.set(-0.28, 0.68, -0.34);
asset4Group.add(gayungCup);

// Dripping Faucet & Animated Water Drop
const faucetPipe = new THREE.Mesh(
  new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10),
  toonMat({ color: 0xcbd5e1 })
);
faucetPipe.rotation.x = Math.PI / 2;
faucetPipe.position.set(-0.32, 0.92, -0.64);
asset4Group.add(faucetPipe);

const waterDrop = new THREE.Mesh(
  new THREE.SphereGeometry(0.018, 10, 10),
  toonMat({ color: 0x38bdf8 })
);
waterDrop.position.set(-0.32, 0.88, -0.54);
asset4Group.add(waterDrop);

// Toilet (Kloset)
const toiletBase = new THREE.Mesh(
  new THREE.CylinderGeometry(0.18, 0.15, 0.38, 14),
  toonMat({ color: 0xe2e8f0 })
);
toiletBase.position.set(0.32, 0.19, -0.46);
toiletBase.castShadow = true;
asset4Group.add(toiletBase);

const toiletTank = new THREE.Mesh(
  new THREE.BoxGeometry(0.34, 0.36, 0.16),
  toonMat({ color: 0xe2e8f0 })
);
toiletTank.position.set(0.32, 0.52, -0.62);
asset4Group.add(toiletTank);

// Shower Curtain
const curtain = new THREE.Mesh(
  new THREE.BoxGeometry(0.03, 1.95, 0.65),
  toonMat({ color: 0xbae6fd, transparent: true, opacity: 0.72 })
);
curtain.position.set(0.62, 1.15, -0.35);
asset4Group.add(curtain);
// --- ASSET 03: Kaca Berembun Bertulis ---
    return asset4Group;
}


function buildKacaBerembun() {
const asset3Group = new THREE.Group();
const mirrorFrame = new THREE.Mesh(
  new THREE.BoxGeometry(0.56, 0.72, 0.04),
  toonMat({ color: 0x334155 })
);
asset3Group.add(mirrorFrame);

const mirrorGlass = new THREE.Mesh(
  new THREE.PlaneGeometry(0.49, 0.65),
  toonMat({ map: foggyMirrorTex })
);
mirrorGlass.position.set(0, 0, 0.023);
asset3Group.add(mirrorGlass);
// --- ASSET 05: Jejak Kaki Basah Manusia ---
    return asset3Group;
}

function buildKacaBerembunBantu() {
const g = new THREE.Group();
const frame = new THREE.Mesh(
  new THREE.BoxGeometry(0.56, 0.72, 0.04),
  toonMat({ color: 0x334155 })
);
g.add(frame);
const glass = new THREE.Mesh(
  new THREE.PlaneGeometry(0.49, 0.65),
  toonMat({ map: bantuAkuMirrorTex })
);
glass.position.set(0, 0, 0.023);
g.add(glass);
    return g;
}

// Kaca berembun EP04 S08: tulisan jari terbalik "ASLINYA DI BUKU BESAR"
// (varian dari bantuAkuMirrorTex EP02; teks terbaca tetap dari narasi).
const bukuBesarMirrorTex = makeTex(512, 640, (ctx, w, h) => {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#94a3b8');
  grad.addColorStop(0.5, '#cbd5e1');
  grad.addColorStop(1, '#64748b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  [200, 256, 312].forEach((dx, idx) => {
    ctx.beginPath();
    ctx.moveTo(dx, 335 + idx * 22);
    ctx.lineTo(dx, 395 + idx * 26);
    ctx.stroke();
  });
  ctx.save();
  ctx.translate(w, 0);
  ctx.scale(-1, 1);
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 76px "Comic Sans MS", cursive, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ASLINYA DI', w / 2, 245);
  ctx.fillText('BUKU BESAR', w / 2, 340);
  ctx.restore();
});

// Kaca berembun EP07: jari tak kasatmata menulis "500RB" huruf demi huruf.
const limaRatusMirrorTex = makeTex(512, 640, (ctx, w, h) => {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#94a3b8');
  grad.addColorStop(0.5, '#cbd5e1');
  grad.addColorStop(1, '#64748b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // tetesan embun mengalir ke bawah
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  [150, 256, 360].forEach((dx, idx) => {
    ctx.beginPath();
    ctx.moveTo(dx, 400 + idx * 18);
    ctx.lineTo(dx + 6, 520 + idx * 26);
    ctx.stroke();
  });
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 150px "Comic Sans MS", cursive, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('500RB', w / 2, 330);
});

// Varian awalan digit kaca EP07 S01 (pass QC): latar embun IDENTIK dengan
// limaRatusMirrorTex, teks hanya awalan "5"/"50"/"500"/"500R" (dan ""
// untuk kaca kosong awal), digambar left-aligned mulai dari x huruf
// pertama "500RB" (measureText string penuh) — kelima varian bertumpuk
// di posisi objek yang sama dan pergantian scale antar-keyframe di
// scene terbaca sebagai jari tak terlihat menulis huruf demi huruf.
function limaRatusPrefixTex(prefix) {
  return makeTex(512, 640, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#94a3b8');
    grad.addColorStop(0.5, '#cbd5e1');
    grad.addColorStop(1, '#64748b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 450; i++) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    [150, 256, 360].forEach((dx, idx) => {
      ctx.beginPath();
      ctx.moveTo(dx, 400 + idx * 18);
      ctx.lineTo(dx + 6, 520 + idx * 26);
      ctx.stroke();
    });
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 150px "Comic Sans MS", cursive, sans-serif';
    const totalW = ctx.measureText('500RB').width;
    ctx.textAlign = 'left';
    ctx.fillText(prefix, w / 2 - totalW / 2, 330);
  });
}
const limaMirrorKosongTex = limaRatusPrefixTex('');
const limaMirror5Tex = limaRatusPrefixTex('5');
const limaMirror50Tex = limaRatusPrefixTex('50');
const limaMirror500Tex = limaRatusPrefixTex('500');
const limaMirror500rTex = limaRatusPrefixTex('500R');

// Kaca berembun EP08 S08: tulisan baru "NAMA. KU." setelah poster jatuh.
const namaKuMirrorTex = makeTex(512, 640, (ctx, w, h) => {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#94a3b8');
  grad.addColorStop(0.5, '#cbd5e1');
  grad.addColorStop(1, '#64748b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(241, 245, 249, 0.78)';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  [170, 340].forEach((dx, idx) => {
    ctx.beginPath();
    ctx.moveTo(dx, 410 + idx * 20);
    ctx.lineTo(dx + 6, 530 + idx * 24);
    ctx.stroke();
  });
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 118px "Comic Sans MS", cursive, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NAMA. KU.', w / 2, 330);
});

// Layar HP bukti transfer EP08 S05: Rp500.000 terkirim (bukan Rp1,5jt di phoneTextures[0]).
const transfer500Tex = makeTex(320, 580, (ctx, w, h) => {
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('02:13', 16, 22);
  ctx.fillText('5G 98%', 238, 22);
  ctx.fillStyle = '#059669';
  ctx.fillRect(0, 34, w, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 19px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TRANSFER BERHASIL', w / 2, 88);
  ctx.font = '900 32px monospace';
  ctx.fillText('Rp500.000', w / 2, 134);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('Penerima : IBU RAKA', 24, 232);
  ctx.fillText('Pengirim : DIKA', 24, 270);
  ctx.fillText('Berita : Deposit Raka 2019', 24, 308);
  ctx.fillStyle = '#64748b';
  ctx.font = '13px sans-serif';
  ctx.fillText('Ref: TRF-20190913-500', 24, 346);
});

function buildKartuKodeKetukan() {
const g = new THREE.Group();
const card = new THREE.Mesh(
  new THREE.BoxGeometry(0.36, 0.27, 0.008),
  toonMat({ map: kartuKodeTex })
);
card.castShadow = true;
g.add(card);
//isolasi perekat kuning di dua sudut atas (kartu ditempel saat dibuat)
const tapeMat = toonMat({ color: 0xfde68a, transparent: true, opacity: 0.85 });
[-0.14, 0.14].forEach((tx) => {
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.004), tapeMat);
  tape.position.set(tx, 0.125, 0.007);
  tape.rotation.z = tx < 0 ? 0.5 : -0.5;
  g.add(tape);
});
    return g;
}

// Kuitansi deposit Mbak Sinta (EP03 S04) — lembar lepas close-up dengan
// baris potongan Rp200.000 dicoret spidol. Tekstur kuitansi bawaan
// amplop_kuitansi tertulis nama/jumlah yang salah untuk adegan ini,
// jadi EP03 memakai factory khusus ini (preseden EP02: kartu_kode_ketukan).
const kuitansiSintaTex = makeTex(512, 340, (ctx, w, h) => {
  ctx.fillStyle = '#fcf6e6';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.strokeRect(16, 16, w - 32, h - 32);
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'left';
  ctx.font = 'bold 30px monospace';
  ctx.fillText('KUITANSI DEPOSIT', 36, 66);
  ctx.font = '17px monospace';
  ctx.fillText('KOS MELATI', 36, 96);
  ctx.font = '20px monospace';
  ctx.fillText('Nama penyewa : SINTA', 36, 146);
  ctx.fillText('Untuk         : Deposit kamar', 36, 180);
  ctx.font = 'bold 29px monospace';
  ctx.fillText('DIPOTONG Rp200.000', 36, 248);
  ctx.font = '17px monospace';
  ctx.fillText('Alasan potongan: kerusakan kamar', 36, 278);
  // Coretan spidol hitam menembus baris potongan (tanda koreksi kasar Ibu Kos)
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(30, 228);
  ctx.bezierCurveTo(180, 218, 340, 240, 482, 224);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(44, 238);
  ctx.lineTo(430, 226);
  ctx.stroke();
  // Stempel merah DIPOTONG
  ctx.save();
  ctx.translate(392, 290);
  ctx.rotate(-0.14);
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 4;
  ctx.strokeRect(-86, -24, 172, 48);
  ctx.fillStyle = '#dc2626';
  ctx.font = '900 27px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('DIPOTONG', 0, 9);
  ctx.restore();
});

function buildKuitansiSinta() {
const g = new THREE.Group();
const sheet = new THREE.Mesh(
  new THREE.PlaneGeometry(0.5, 0.33),
  toonMat({ map: kuitansiSintaTex, side: THREE.DoubleSide })
);
sheet.rotation.x = -Math.PI / 2; // rata di meja; teks terbaca dari sisi selatan kamera
sheet.position.set(0, 0.004, 0);
sheet.castShadow = true;
g.add(sheet);
const backing = new THREE.Mesh(
  new THREE.BoxGeometry(0.49, 0.004, 0.32),
  toonMat({ color: 0xe8dcc0 })
);
backing.position.set(0, 0, 0);
g.add(backing);
    return g;
}

// Fotokopi kuitansi deposit Raka (EP04 S04) — lembar lepas close-up;
// fotokopi hitam-putih dengan stempel FOTOKOPI (bukan asli).
const fotokopiRakaTex = makeTex(512, 340, (ctx, w, h) => {
  ctx.fillStyle = '#e9e9e9';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 4;
  ctx.strokeRect(16, 16, w - 32, h - 32);
  ctx.fillStyle = '#1f2937';
  ctx.textAlign = 'left';
  ctx.font = 'bold 30px monospace';
  ctx.fillText('KUITANSI DEPOSIT', 36, 66);
  ctx.font = '17px monospace';
  ctx.fillText('KOS MELATI', 36, 96);
  ctx.font = '20px monospace';
  ctx.fillText('Nama penyewa : RAKA', 36, 146);
  ctx.fillText('Untuk         : Deposit kamar', 36, 180);
  ctx.font = 'bold 29px monospace';
  ctx.fillText('Rp500.000', 36, 248);
  ctx.font = '17px monospace';
  ctx.fillText('Tanda tangan Ibu Kos:', 36, 286);
  // Coretan tanda tangan
  ctx.strokeStyle = '#1f2937';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(330, 282);
  ctx.bezierCurveTo(370, 246, 400, 300, 440, 262);
  ctx.bezierCurveTo(462, 240, 478, 282, 496, 266);
  ctx.stroke();
  // Stempel FOTOKOPI pudar khas fotokopi
  ctx.save();
  ctx.translate(392, 140);
  ctx.rotate(-0.14);
  ctx.strokeStyle = 'rgba(100,116,139,0.85)';
  ctx.lineWidth = 4;
  ctx.strokeRect(-92, -24, 184, 48);
  ctx.fillStyle = 'rgba(100,116,139,0.85)';
  ctx.font = '900 27px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('FOTOKOPI', 0, 9);
  ctx.restore();
});

// Celah cahaya bawah pintu (EP05 S07/S08) — strip terang tipis di kaki pintu.
function buildCelahCahayaPintu() {
const g = new THREE.Group();
const strip = new THREE.Mesh(
  new THREE.BoxGeometry(0.92, 0.025, 0.05),
  new THREE.MeshBasicMaterial({ color: 0xffe9b0 })
);
strip.position.set(0, 0.013, 0);
g.add(strip);
    return g;
}

// Rak camilan sudut kamar (EP06) — dua tingkat: toples + kotak snack di
// tingkat bawah, permukaan atas (y=0.9175 unscaled) buat dupa berpindah.
function buildRakCamilan() {
const g = new THREE.Group();
const woodMat = toonMat({ color: 0x92400e });
const woodDark = toonMat({ color: 0x78350f });
[-0.40, 0.40].forEach((sx) => {
  const side = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.92, 0.32), woodDark);
  side.position.set(sx, 0.46, 0);
  side.castShadow = true;
  g.add(side);
});
[0.30, 0.90].forEach((sy) => {
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.035, 0.32), woodMat);
  shelf.position.set(0, sy, 0);
  shelf.castShadow = true;
  g.add(shelf);
});
const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.55, 0.025), woodDark);
backPanel.position.set(0, 0.30, -0.15);
g.add(backPanel);
// Toples camilan di tingkat bawah (atas papan y=0.3175)
[[-0.24, 0xf59e0b], [-0.08, 0x22c55e], [0.08, 0xef4444]].forEach(([jx, jc]) => {
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 14), toonMat({ color: jc }));
  jar.position.set(jx, 0.40, 0.02);
  jar.castShadow = true;
  g.add(jar);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 14), toonMat({ color: 0xf8fafc }));
  lid.position.set(jx, 0.495, 0.02);
  g.add(lid);
});
// Kotak snack tegak di tingkat bawah
[[0.26, 0x2563eb], [0.38, 0xf97316]].forEach(([bx, bc]) => {
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.19, 0.045), toonMat({ color: bc }));
  box.position.set(bx - 0.06, 0.415, 0.03);
  box.castShadow = true;
  g.add(box);
});
// Atas: satu toples + kotak kecil di kiri (ruang kanan kosong untuk dupa)
const topJar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 14), toonMat({ color: 0x38bdf8 }));
topJar.position.set(-0.26, 0.99, 0.0);
topJar.castShadow = true;
g.add(topJar);
const topBox = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.10, 0.05), toonMat({ color: 0xeab308 }));
topBox.position.set(-0.08, 0.97, 0.02);
g.add(topBox);
    return g;
}

function buildFotokopiKuitansiRaka() {
const g = new THREE.Group();
const sheet = new THREE.Mesh(
  new THREE.PlaneGeometry(0.5, 0.33),
  toonMat({ map: fotokopiRakaTex, side: THREE.DoubleSide })
);
sheet.rotation.x = -Math.PI / 2; // rata di meja; teks terbaca dari sisi selatan kamera
sheet.position.set(0, 0.004, 0);
sheet.castShadow = true;
g.add(sheet);
const backing = new THREE.Mesh(
  new THREE.BoxGeometry(0.49, 0.004, 0.32),
  toonMat({ color: 0xdcdcdc })
);
backing.position.set(0, 0, 0);
g.add(backing);
    return g;
}

function buildKacaBerembunBuku() {
const g = new THREE.Group();
const frame = new THREE.Mesh(
  new THREE.BoxGeometry(0.56, 0.72, 0.04),
  toonMat({ color: 0x334155 })
);
g.add(frame);
const glass = new THREE.Mesh(
  new THREE.PlaneGeometry(0.49, 0.65),
  toonMat({ map: bukuBesarMirrorTex })
);
glass.position.set(0, 0, 0.023);
g.add(glass);
    return g;
}

function buildKacaBerembun500rb() {
const g = new THREE.Group();
const frame = new THREE.Mesh(
  new THREE.BoxGeometry(0.56, 0.72, 0.04),
  toonMat({ color: 0x334155 })
);
g.add(frame);
const glass = new THREE.Mesh(
  new THREE.PlaneGeometry(0.49, 0.65),
  toonMat({ map: limaRatusMirrorTex })
);
glass.position.set(0, 0, 0.023);
g.add(glass);
    return g;
}

function buildKacaBerembunPrefix(tex) {
const g = new THREE.Group();
const frame = new THREE.Mesh(
  new THREE.BoxGeometry(0.56, 0.72, 0.04),
  toonMat({ color: 0x334155 })
);
g.add(frame);
const glass = new THREE.Mesh(
  new THREE.PlaneGeometry(0.49, 0.65),
  toonMat({ map: tex })
);
glass.position.set(0, 0, 0.023);
g.add(glass);
    return g;
}
function buildKacaBerembunKosong() { return buildKacaBerembunPrefix(limaMirrorKosongTex); }
function buildKacaBerembun5() { return buildKacaBerembunPrefix(limaMirror5Tex); }
function buildKacaBerembun50() { return buildKacaBerembunPrefix(limaMirror50Tex); }
function buildKacaBerembun500() { return buildKacaBerembunPrefix(limaMirror500Tex); }
function buildKacaBerembun500r() { return buildKacaBerembunPrefix(limaMirror500rTex); }

function buildKacaBerembunNamaKu() {
const g = new THREE.Group();
const frame = new THREE.Mesh(
  new THREE.BoxGeometry(0.56, 0.72, 0.04),
  toonMat({ color: 0x334155 })
);
g.add(frame);
const glass = new THREE.Mesh(
  new THREE.PlaneGeometry(0.49, 0.65),
  toonMat({ map: namaKuMirrorTex })
);
glass.position.set(0, 0, 0.023);
g.add(glass);
    return g;
}

function buildHpTransfer500() {
const g = new THREE.Group();
const dock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.16), toonMat({ color: 0x334155 }));
dock.position.set(0, 0.01, 0);
g.add(dock);
const body = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.36, 0.018), toonMat({ color: 0x0f172a }));
body.position.set(0, 0.20, 0);
body.rotation.x = -0.22;
body.castShadow = true;
g.add(body);
const screen = new THREE.Mesh(
  new THREE.PlaneGeometry(0.18, 0.33),
  new THREE.MeshBasicMaterial({ map: transfer500Tex })
);
screen.position.set(0, 0, 0.011);
body.add(screen);
    return g;
}

// Senter tangan pemburu hantu (EP09) — badan silinder + ujung menyala.
function buildSenterTangan() {
const g = new THREE.Group();
const body = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.17, 12), toonMat({ color: 0x1e293b }));
body.rotation.x = Math.PI / 2;
body.castShadow = true;
g.add(body);
const head = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.032, 0.05, 12), toonMat({ color: 0x334155 }));
head.rotation.x = Math.PI / 2;
head.position.set(0, 0, 0.11);
g.add(head);
const lamp = new THREE.Mesh(
  new THREE.CylinderGeometry(0.038, 0.038, 0.012, 12),
  new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
);
lamp.rotation.x = Math.PI / 2;
lamp.position.set(0, 0, 0.14);
g.add(lamp);
    return g;
}

// Speaker portable kotak pemburu hantu (EP09 S05/S06).
function buildSpeakerPortable() {
const g = new THREE.Group();
const box = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.46, 0.24), toonMat({ color: 0x111827 }));
box.position.set(0, 0.23, 0);
box.castShadow = true;
g.add(box);
const woofer = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 20), toonMat({ color: 0x334155 }));
woofer.rotation.x = Math.PI / 2;
woofer.position.set(0, 0.30, 0.125);
g.add(woofer);
const tweeter = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16), toonMat({ color: 0x475569 }));
tweeter.rotation.x = Math.PI / 2;
tweeter.position.set(0, 0.44, 0.125);
g.add(tweeter);
// gagang jinjing
const handle = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 8, 18, Math.PI), toonMat({ color: 0x0f172a }));
handle.position.set(0, 0.47, 0);
g.add(handle);
    return g;
}

// HP layar grup warga (EP10 S03) — mode 1 phoneTextures.
function buildHpGrupWarga() {
const g = new THREE.Group();
const dock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.16), toonMat({ color: 0x334155 }));
dock.position.set(0, 0.01, 0);
g.add(dock);
const body = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.36, 0.018), toonMat({ color: 0x0f172a }));
body.position.set(0, 0.20, 0);
body.rotation.x = -0.22;
body.castShadow = true;
g.add(body);
const screen = new THREE.Mesh(
  new THREE.PlaneGeometry(0.18, 0.33),
  new THREE.MeshBasicMaterial({ map: phoneTextures[1] })
);
screen.position.set(0, 0, 0.011);
body.add(screen);
    return g;
}

// HP layar ulasan bintang lima Raka (EP10 S07) — mode 2 phoneTextures.
function buildHpUlasanRaka() {
const g = new THREE.Group();
const dock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.16), toonMat({ color: 0x334155 }));
dock.position.set(0, 0.01, 0);
g.add(dock);
const body = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.36, 0.018), toonMat({ color: 0x0f172a }));
body.position.set(0, 0.20, 0);
body.rotation.x = -0.22;
body.castShadow = true;
g.add(body);
const screen = new THREE.Mesh(
  new THREE.PlaneGeometry(0.18, 0.33),
  new THREE.MeshBasicMaterial({ map: phoneTextures[2] })
);
screen.position.set(0, 0, 0.011);
body.add(screen);
    return g;
}

function buildMugKopi() {
const g = new THREE.Group();
const mugMat = toonMat({ color: 0x0d9488 });
const body = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.09, 20), mugMat);
body.position.set(0, 0.045, 0);
body.castShadow = true;
g.add(body);
const coffee = new THREE.Mesh(
  new THREE.CylinderGeometry(0.047, 0.047, 0.006, 20),
  toonMat({ color: 0x2b1608 })
);
coffee.position.set(0, 0.088, 0);
g.add(coffee);
const handle = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 10, 20), mugMat);
handle.position.set(0.062, 0.045, 0);
handle.rotation.y = Math.PI / 2;
g.add(handle);
    return g;
}

function buildMejaTeras() {
const g = new THREE.Group();
const woodMat = toonMat({ color: 0x8a5a33 });
const top = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 24), woodMat);
top.position.set(0, 0.45, 0);
top.castShadow = true;
top.receiveShadow = true;
g.add(top);
const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 12), woodMat);
leg.position.set(0, 0.22, 0);
leg.castShadow = true;
g.add(leg);
const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.025, 24), woodMat);
base.position.set(0, 0.013, 0);
base.castShadow = true;
g.add(base);
    return g;
}

function buildTumpukanPiring() {
const g = new THREE.Group();
const plateMat = toonMat({ color: 0xf8fafc });
for (let i = 0; i < 4; i++) {
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.105, 0.022, 20), plateMat);
  plate.position.set((i % 2 ? 0.006 : -0.006), 0.012 + i * 0.024, 0);
  plate.castShadow = true;
  g.add(plate);
}
    return g;
}


function buildJejakKakiBasah() {
const asset5Group = new THREE.Group();
const wetFootMat = new THREE.MeshPhongMaterial({
  color: 0x38bdf8,
  shininess: 140,
  specular: 0xffffff,
  transparent: true,
  opacity: 0.68
});

const stepsCoords = [
  [-2.75, -0.75, -0.1],
  [-2.58, -0.42, -0.22],
  [-2.68, -0.08, -0.25],
  [-2.42,  0.25, -0.35],
  [-2.35,  0.58, -0.45],
  [-2.08,  0.88, -0.55]
];
stepsCoords.forEach(([fx, fz, rot]) => {
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.006, 12), wetFootMat);
  foot.scale.set(0.72, 1, 1.85);
  foot.position.set(fx, 0.008, fz);
  foot.rotation.y = rot;
  asset5Group.add(foot);
});
// --- ASSET 06: Lingkaran / Tumpahan Garam Perlindungan ---
    return asset5Group;
}


function buildLingkaranGaram() {
const asset6Group = new THREE.Group();
// Butiran garam seeded (deterministik antar-frame/render paralel) —
// pola yang sama dengan efek_ketukan di assets-extra.js.
const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rng = mulberry32(1302);
const rand = () => rng();
const saltMat = toonMat({ color: 0xf8fafc });
const saltRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.026, 8, 36), saltMat);
saltRing.rotation.x = Math.PI / 2;
saltRing.scale.set(1, 1, 0.45);
asset6Group.add(saltRing);

// Instanced coarse salt grains scattered around circle & spill pile
const grainCount = 240;
const grainInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.012, 0), saltMat, grainCount);
const dummy = new THREE.Object3D();
for (let i = 0; i < grainCount; i++) {
  if (i < 160) {
    const a = (i / 160) * Math.PI * 2;
    const r = 0.68 + (rand() - 0.5) * 0.14;
    dummy.position.set(Math.cos(a) * r, 0.008, Math.sin(a) * r);
  } else {
    // Spilled pile on side
    dummy.position.set(0.45 + (rand() - 0.5) * 0.35, 0.008, 0.45 + (rand() - 0.5) * 0.35);
  }
  dummy.rotation.set(rand() * 3, rand() * 3, 0);
  const s = 0.6 + rand() * 1.1;
  dummy.scale.set(s, s * 0.6, s);
  dummy.updateMatrix();
  grainInst.setMatrixAt(i, dummy.matrix);
}
asset6Group.add(grainInst);

    return asset6Group;
}


function buildLemariKamar13() {
const asset8Group = new THREE.Group();
const woodDarkMat = toonMat({ color: 0x4a2c18 });
const closetCarcass = new THREE.Mesh(new THREE.BoxGeometry(1.05, 2.15, 0.58), woodDarkMat);
closetCarcass.position.set(0, 1.075, 0);
closetCarcass.castShadow = true;
closetCarcass.receiveShadow = true;
asset8Group.add(closetCarcass);

// Mystical cyan interior glow slit
const closetInnerGlow = new THREE.Mesh(
  new THREE.PlaneGeometry(0.92, 1.98),
  new THREE.MeshBasicMaterial({ color: 0x22d3ee })
);
closetInnerGlow.position.set(0, 1.075, 0.292);
asset8Group.add(closetInnerGlow);

// Left & Right Hinged Closet Doors
const leftDoorPivot = new THREE.Group();
leftDoorPivot.position.set(-0.50, 1.075, 0.30);
asset8Group.add(leftDoorPivot);

const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(0.49, 2.02, 0.035), toonMat({ color: 0x6b3e21 }));
leftDoor.position.set(0.245, 0, 0);
leftDoor.castShadow = true;
leftDoorPivot.add(leftDoor);

const rightDoorPivot = new THREE.Group();
rightDoorPivot.position.set(0.50, 1.075, 0.30);
asset8Group.add(rightDoorPivot);

const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(0.49, 2.02, 0.035), toonMat({ color: 0x6b3e21 }));
rightDoor.position.set(-0.245, 0, 0);
rightDoor.castShadow = true;
rightDoorPivot.add(rightDoor);

    const glow = new THREE.PointLight('#22d3ee', 0.4, 3, 1.8);
    glow.position.set(0, 1.35, 0.55);
    asset8Group.add(glow);
    let wt = 0;
    asset8Group.userData.animFn = (dt) => { wt += dt; const ang = 0.08 + Math.max(0, Math.sin(wt * 0.9)) * 0.16 + Math.sin(wt * 23) * 0.008; leftDoorPivot.rotation.y = -ang; rightDoorPivot.rotation.y = ang; glow.intensity = 0.4 + ang * 2.2; };
    return asset8Group;
}


function buildSiluetHantu() {
const asset9Group = new THREE.Group();
const ghostMat = toonMat({
  color: 0x38bdf8,
  emissive: 0x0284c7,
  emissiveIntensity: 0.65,
  transparent: true,
  opacity: 0.56
});

const ghostHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), ghostMat);
ghostHead.position.set(0, 1.56, 0);
asset9Group.add(ghostHead);

const ghostTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.68, 16), ghostMat);
ghostTorso.position.set(0, 1.05, 0);
asset9Group.add(ghostTorso);

[-0.25, 0.25].forEach((ax, i) => {
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.56, 10), ghostMat);
  arm.position.set(ax, 1.08, 0.06);
  arm.rotation.z = i === 0 ? 0.18 : -0.18;
  arm.rotation.x = -0.25;
  asset9Group.add(arm);
});

const ghostTail = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 16), ghostMat);
ghostTail.rotation.x = Math.PI;
ghostTail.position.set(0, 0.40, 0);
asset9Group.add(ghostTail);

    let ht = 0;
    asset9Group.userData.animFn = (dt) => { ht += dt; asset9Group.position.y = Math.sin(ht * 1.5) * 0.04; };
    return asset9Group;
}


function buildNameplate(clean) {
    const g = new THREE.Group();
    const m = toonMat({ map: clean ? nameplateCleanTex : nameplateCrossedTex });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.03), m);
    mesh.castShadow = true;
    g.add(mesh);
    return g;
}


function buildAlbumFoto() {
const asset10Group = new THREE.Group();
// Open old photo album
const albumLeft = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.28), toonMat({ color: 0xfef3c7 }));
albumLeft.position.set(-0.14, 0.01, 0.08);
albumLeft.rotation.y = 0.15;
asset10Group.add(albumLeft);

const albumRight = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.28), toonMat({ color: 0xfde68a }));
albumRight.position.set(0.08, 0.01, 0.08);
albumRight.rotation.y = 0.15;
asset10Group.add(albumRight);

// Standing Framed Photo of Raka
const frameStand = new THREE.Mesh(
  new THREE.BoxGeometry(0.22, 0.28, 0.02),
  toonMat({ color: 0x451a03 })
);
frameStand.position.set(0.02, 0.14, -0.18);
frameStand.rotation.x = -0.18;
frameStand.castShadow = true;
asset10Group.add(frameStand);

const photoPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(0.185, 0.245),
  toonMat({ map: rakaPhotoTex })
);
photoPlane.position.set(0, 0, 0.012);
frameStand.add(photoPlane);
// --- ASSET 11: Kaus Motor 2019 Bermotif ---
    return asset10Group;
}


function buildKausMotif() {
const asset11Group = new THREE.Group();
const foldedShirt = new THREE.Mesh(
  new THREE.BoxGeometry(0.36, 0.055, 0.44),
  toonMat({ map: tshirtTex })
);
foldedShirt.position.set(0, 0.028, 0);
foldedShirt.rotation.y = -0.12;
foldedShirt.castShadow = true;
asset11Group.add(foldedShirt);
// --- ASSET 12: Partikel Asap/Bara Kotak Perkakas & Meteran ---
    return asset11Group;
}


function buildBuktiKorsleting() {
const asset12Group = new THREE.Group();
// Wall Electrical Meter Box (shorted)
const meterBox = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.16), toonMat({ color: 0x475569 }));
meterBox.position.set(-0.22, 0.12, 0.08);
meterBox.castShadow = true;
asset12Group.add(meterBox);

// Scorched Toolbox "R" mounted on utility shelf below meter
const utilityShelf = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.04, 0.34), toonMat({ color: 0x334155 }));
utilityShelf.position.set(0, -0.35, 0.16);
asset12Group.add(utilityShelf);

const miniToolbox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.20, 0.22), toonMat({ color: 0x991b1b }));
miniToolbox.position.set(0.22, -0.23, 0.16);
miniToolbox.castShadow = true;
asset12Group.add(miniToolbox);

const scorchCorner = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 0), toonMat({ color: 0x09090b }));
scorchCorner.position.set(0.40, -0.22, 0.24);
asset12Group.add(scorchCorner);

// Glowing Orange Embers
const emberMeshes = [];
for (let e = 0; e < 6; e++) {
  const emb = new THREE.Mesh(
    new THREE.SphereGeometry(0.015, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xf97316 })
  );
  emb.position.set(
    e < 3 ? -0.18 + (e * 0.05) : 0.38 + ((e - 3) * 0.02),
    e < 3 ? -0.12 : -0.24,
    0.22
  );
  asset12Group.add(emb);
  emberMeshes.push(emb);
}
// --- ASSET 13: UI Overlay Live-Stream Monitor ---
    return asset12Group;
}


function buildMonitorLive() {
const asset13Group = new THREE.Group();
const liveFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.62, 0.05), toonMat({ color: 0x0f172a }));
asset13Group.add(liveFrame);

const liveScreen = new THREE.Mesh(
  new THREE.PlaneGeometry(0.89, 0.55),
  new THREE.MeshBasicMaterial({ map: liveStreamTex })
);
liveScreen.position.set(0, 0, 0.028);
asset13Group.add(liveScreen);
// --- ASSET 14: Overlay CCTV Monitor ---
    if (typeof updateLiveStreamCanvas === 'function') updateLiveStreamCanvas(2.5);
    return asset13Group;
}


function buildMonitorCctv() {
const asset14Group = new THREE.Group();
const cctvFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.62, 0.05), toonMat({ color: 0x1e293b }));
asset14Group.add(cctvFrame);

const cctvScreen = new THREE.Mesh(
  new THREE.PlaneGeometry(0.89, 0.55),
  new THREE.MeshBasicMaterial({ map: cctvTex })
);
cctvScreen.position.set(0, 0, 0.028);
asset14Group.add(cctvScreen);
// --- ASSET 15: Layar HP Close-Up (Transfer, Chat Grup, Ulasan 5 Bintang) ---
    if (typeof updateCctvCanvas === 'function') updateCctvCanvas(2.5);
    return asset14Group;
}


function buildLayarHp() {
const asset15Group = new THREE.Group();
const phoneDock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.16), toonMat({ color: 0x334155 }));
phoneDock.position.set(0, 0.01, 0);
asset15Group.add(phoneDock);

const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.36, 0.018), toonMat({ color: 0x0f172a }));
phoneBody.position.set(0, 0.20, 0);
phoneBody.rotation.x = -0.22;
phoneBody.castShadow = true;
asset15Group.add(phoneBody);

const phoneScreenMat = new THREE.MeshBasicMaterial({ map: phoneTextures[0] });
const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.33), phoneScreenMat);
phoneScreen.position.set(0, 0, 0.011);
phoneBody.add(phoneScreen);
// --- ASSET 16: Mangkuk Mi Instan Terseduh + Sendok + Bungkus Terbuka ---
    return asset15Group;
}


function buildMangkukMi() {
const asset16Group = new THREE.Group();
// Rooster ceramic bowl
const noodleBowl = new THREE.Mesh(
  new THREE.CylinderGeometry(0.135, 0.075, 0.11, 18),
  toonMat({ color: 0xf8fafc })
);
noodleBowl.position.set(-0.05, 0.055, 0);
noodleBowl.castShadow = true;
asset16Group.add(noodleBowl);

// Yellow wavy noodles + fried egg + green bok choy
const noodleDisc = new THREE.Mesh(
  new THREE.CylinderGeometry(0.122, 0.122, 0.015, 16),
  toonMat({ color: 0xfacc15 })
);
noodleDisc.position.set(-0.05, 0.098, 0);
asset16Group.add(noodleDisc);

const eggWhite = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.008, 12), toonMat({ color: 0xffffff }));
eggWhite.position.set(-0.07, 0.108, -0.02);
asset16Group.add(eggWhite);

const eggYolk = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), toonMat({ color: 0xf97316 }));
eggYolk.position.set(-0.07, 0.112, -0.02);
asset16Group.add(eggYolk);

const greenVeg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.035), toonMat({ color: 0x16a34a }));
greenVeg.position.set(-0.01, 0.108, 0.03);
asset16Group.add(greenVeg);

// Metal spoon
const spoonHandle = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.005, 0.018), toonMat({ color: 0xcbd5e1 }));
spoonHandle.position.set(-0.04, 0.116, 0.04);
spoonHandle.rotation.y = 0.45;
spoonHandle.rotation.z = 0.25;
asset16Group.add(spoonHandle);

// Torn open instant noodle wrapper beside bowl
const wrapperMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.16, 0.025, 0.13),
  toonMat({ color: 0xdc2626 })
);
wrapperMesh.position.set(0.16, 0.015, 0.08);
wrapperMesh.rotation.y = -0.35;
asset16Group.add(wrapperMesh);
// --- ASSET 17: Dupa + Wadah Air Suci Semprot ---
    return asset16Group;
}


function buildDupaAirSuci() {
const asset17Group = new THREE.Group();
// Ceramic incense burner (hiolo)
const burnerPot = new THREE.Mesh(
  new THREE.CylinderGeometry(0.075, 0.06, 0.09, 16),
  toonMat({ color: 0x991b1b })
);
burnerPot.position.set(-0.08, 0.045, 0);
burnerPot.castShadow = true;
asset17Group.add(burnerPot);

// 3 Incense sticks with glowing red tips
[-0.02, 0, 0.02].forEach((ix, idx) => {
  const stick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.003, 0.003, 0.22, 6),
    toonMat({ color: 0x92400e })
  );
  stick.position.set(-0.08 + ix, 0.16, 0);
  stick.rotation.z = (idx - 1) * 0.08;
  asset17Group.add(stick);

  const tip = new THREE.Mesh(
    new THREE.SphereGeometry(0.005, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xff2a2a })
  );
  tip.position.set(-0.08 + ix * 1.4, 0.27, 0);
  asset17Group.add(tip);
});

// Holy Water Spray Bottle ("AIR SUCI")
const sprayBody = new THREE.Mesh(
  new THREE.CylinderGeometry(0.048, 0.052, 0.18, 16),
  toonMat({ color: 0x38bdf8 })
);
sprayBody.position.set(0.10, 0.09, 0.04);
sprayBody.castShadow = true;
asset17Group.add(sprayBody);

const sprayNozzle = new THREE.Mesh(
  new THREE.BoxGeometry(0.03, 0.045, 0.08),
  toonMat({ color: 0xf8fafc })
);
sprayNozzle.position.set(0.10, 0.20, 0.055);
asset17Group.add(sprayNozzle);
// --- ASSET 18: Papan Aturan / Listing Kos ---
    return asset17Group;
}


function buildPapanAturan() {
const asset18Group = new THREE.Group();
const rulesBoard = new THREE.Mesh(
  new THREE.BoxGeometry(0.68, 0.92, 0.04),
  toonMat({ map: rulesBoardTex })
);
rulesBoard.castShadow = true;
asset18Group.add(rulesBoard);

    return asset18Group;
}


function buildKarungBerasGaram() {
const asset19Group = new THREE.Group();

const riceSack = new THREE.Mesh(
  new THREE.CylinderGeometry(0.22, 0.25, 0.56, 16),
  toonMat({ map: riceSackTex })
);
riceSack.position.set(-0.14, 0.28, 0);
riceSack.castShadow = true;
asset19Group.add(riceSack);

// Visible white rice inside open top
const riceFill = new THREE.Mesh(
  new THREE.CylinderGeometry(0.20, 0.20, 0.03, 16),
  toonMat({ color: 0xf8fafc })
);
riceFill.position.set(-0.14, 0.55, 0);
asset19Group.add(riceFill);

// Salt Jar + Measuring Spoon
const saltJar = new THREE.Mesh(
  new THREE.CylinderGeometry(0.11, 0.11, 0.24, 16),
  toonMat({ color: 0xe0f2fe, transparent: true, opacity: 0.85 })
);
saltJar.position.set(0.24, 0.12, 0.12);
saltJar.castShadow = true;
asset19Group.add(saltJar);

const jarLid = new THREE.Mesh(
  new THREE.CylinderGeometry(0.115, 0.115, 0.035, 16),
  toonMat({ color: 0xdc2626 })
);
jarLid.position.set(0.24, 0.25, 0.12);
asset19Group.add(jarLid);
// --- ASSET 20: Tangga Kecil Lipat (3 Pijakan) ---
    return asset19Group;
}


function buildTanggaLipat() {
const asset20Group = new THREE.Group();

const aluMat = toonMat({ color: 0xcbd5e1 });
// Front & back A-frame rails
[-0.22, 0.22].forEach(rx => {
  const frontRail = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.35, 0.05), aluMat);
  frontRail.position.set(rx, 0.65, 0.18);
  frontRail.rotation.x = -0.24;
  frontRail.castShadow = true;
  asset20Group.add(frontRail);

  const backRail = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.32, 0.04), aluMat);
  backRail.position.set(rx, 0.64, -0.18);
  backRail.rotation.x = 0.24;
  backRail.castShadow = true;
  asset20Group.add(backRail);
});

// 3 Wide Steps + Top Platform
[0.32, 0.64, 0.96].forEach((sy, idx) => {
  const step = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.14), aluMat);
  step.position.set(0, sy, 0.26 - idx * 0.075);
  step.castShadow = true;
  asset20Group.add(step);
});
const topStep = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.035, 0.26), toonMat({ color: 0xf59e0b }));
topStep.position.set(0, 1.26, 0.0);
asset20Group.add(topStep);
// --- ASSET 21: Varian Poster Kamar 13 Miring Permanen (18 derajat) ---
    return asset20Group;
}


function buildPosterMiring() {
const asset21Group = new THREE.Group();
asset21Group.rotation.z = -0.314; // Permanently tilted 18 degrees

const tiltedPoster = new THREE.Mesh(
  new THREE.BoxGeometry(0.56, 0.76, 0.015),
  toonMat({ map: posterTex })
);
tiltedPoster.castShadow = true;
asset21Group.add(tiltedPoster);

// Peeling yellow masking tape corners
const tapeMat = toonMat({ color: 0xfde047 });
const tapeTopLeft = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.02), tapeMat);
tapeTopLeft.position.set(-0.24, 0.36, 0.01);
tapeTopLeft.rotation.z = 0.65;
asset21Group.add(tapeTopLeft);

const tapeBottomRight = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.02), tapeMat);
tapeBottomRight.position.set(0.24, -0.36, 0.015);
tapeBottomRight.rotation.z = 0.45;
tapeBottomRight.rotation.x = 0.35; // Peeling off wall
asset21Group.add(tapeBottomRight);
// --- ASSET 22: Kilau Basah Lantai Sesudah Jejak Kaki ---
    return asset21Group;
}


function buildGenanganBasah() {
const asset22Group = new THREE.Group();

const puddleMat = new THREE.MeshPhongMaterial({
  color: 0x0ea5e9,
  shininess: 180,
  specular: 0xe0f2fe,
  transparent: true,
  opacity: 0.42
});

[
  [0, 0, 0.42, 0.25, 0.2],
  [0.28, 0.35, 0.34, 0.20, -0.3],
  [-0.24, -0.32, 0.30, 0.18, 0.4]
].forEach(([px, pz, sx, sz, rot]) => {
  const puddle = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.004, 24), puddleMat);
  puddle.scale.set(sx, 1, sz);
  puddle.position.set(px, 0, pz);
  puddle.rotation.y = rot;
  asset22Group.add(puddle);
});

    return asset22Group;
}


export const Galeri22Factories = {
    poster_panel_rahasia: () => buildPosterPanel(),
    amplop_kuitansi: () => buildAmplopKuitansi(),
    kaca_berembun: () => buildKacaBerembun(),
    kaca_berembun_bantu: () => buildKacaBerembunBantu(),
    kartu_kode_ketukan: () => buildKartuKodeKetukan(),
    kuitansi_sinta: () => buildKuitansiSinta(),
    fotokopi_kuitansi_raka: () => buildFotokopiKuitansiRaka(),
    celah_cahaya_pintu: () => buildCelahCahayaPintu(),
    rak_camilan: () => buildRakCamilan(),
    kaca_berembun_buku: () => buildKacaBerembunBuku(),
    kaca_berembun_500rb: () => buildKacaBerembun500rb(),
    kaca_berembun_kosong: () => buildKacaBerembunKosong(),
    kaca_berembun_5: () => buildKacaBerembun5(),
    kaca_berembun_50: () => buildKacaBerembun50(),
    kaca_berembun_500: () => buildKacaBerembun500(),
    kaca_berembun_500r: () => buildKacaBerembun500r(),
    kaca_berembun_namaku: () => buildKacaBerembunNamaKu(),
    hp_transfer_500rb: () => buildHpTransfer500(),
    senter_tangan: () => buildSenterTangan(),
    speaker_portable: () => buildSpeakerPortable(),
    hp_grup_warga: () => buildHpGrupWarga(),
    hp_ulasan_raka: () => buildHpUlasanRaka(),
    mug_kopi: () => buildMugKopi(),
    meja_teras_kecil: () => buildMejaTeras(),
    tumpukan_piring: () => buildTumpukanPiring(),
    set_kamar_mandi: () => buildKamarMandi(),
    jejak_kaki_basah: () => buildJejakKakiBasah(),
    lingkaran_garam: () => buildLingkaranGaram(),
    papan_nama_penghuni: () => buildNameplate(false),
    papan_nama_pulih: () => buildNameplate(true),
    lemari_kamar13: () => buildLemariKamar13(),
    siluet_hantu_raka: () => buildSiluetHantu(),
    album_foto_raka: () => buildAlbumFoto(),
    album_foto_kuno: () => buildAlbumFoto(), // placeholder node-safe; versi buku kuno dibangun controller (butuh DOM)
    kaus_motif_2019: () => buildKausMotif(),
    bukti_korsleting: () => buildBuktiKorsleting(),
    monitor_live_stream: () => buildMonitorLive(),
    monitor_cctv: () => buildMonitorCctv(),
    layar_hp: () => buildLayarHp(),
    mangkuk_mi_instan: () => buildMangkukMi(),
    dupa_air_suci: () => buildDupaAirSuci(),
    papan_aturan_kos: () => buildPapanAturan(),
    karung_beras_garam: () => buildKarungBerasGaram(),
    tangga_lipat: () => buildTanggaLipat(),
    poster_miring: () => buildPosterMiring(),
    genangan_basah: () => buildGenanganBasah(),
};
export default Galeri22Factories;
