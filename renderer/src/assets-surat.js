// GENERATED oleh scripts/extract-sources.mjs dari references/surat_kuno_amplop_perkamen_3d.html.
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

function createRNG(seed = 8080) {
      let a = seed >>> 0;
      return function () {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    let rand = createRNG(8080);
    const randRange = (min, max) => min + rand() * (max - min);

    // =========================================================================
    // 2. SCENE, RENDERER, CAMERA & ORBIT CONTROLS
    // =========================================================================

function createWoodDeskTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#c4a68b';
      ctx.fillRect(0, 0, 256, 256);

      for (let y = 0; y < 256; y += 2) {
        const wave = Math.sin(y * 0.085) * 6;
        ctx.strokeStyle = y % 6 === 0 ? 'rgba(55, 35, 22, 0.16)' : 'rgba(90, 62, 42, 0.08)';
        ctx.lineWidth = randRange(1, 2.5);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(85, y + wave, 170, y - wave, 256, y);
        ctx.stroke();
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    }
    const woodDeskTex = createWoodDeskTexture();

    // High-Resolution (1024x1024) Antique Parchment Letter Texture (Dynamic Live Rendering)
    const letterContent = {
      date: 'Lembah Kabut Utara, Musim Gugur Ke-14',
      salutation: 'Kepada Penjaga Lembah Tua,',
      body: 'Bila surat perkamen ini telah tiba di tanganmu sebelum bulan purnama tenggelam di balik kabut pinus, ketahuilah bahwa kunci perunggu telah kusimpan di bawah papan ketiga beranda gubuk tua di tepi jurang barat.\n\nJangan nyalakan lentera minyak setelah tengah malam, sebab bayangan di balik jendela kayu itu selalu mengawasi siapa pun yang mendekati peti arsip tua di sudut ruangan.\n\nBawalah kompas tua serta catatan ini menuju menara batu saat fajar menyingsing.',
      closing: 'Tertanda dengan hormat,',
      sender: 'Arisena Wiratama',
      stamp: 'ARSIP LEMBAH • TERSEGEL',
      recipient: 'Untuk: Penjaga Gubuk Lembah Barat'
    };

    const STORY_PRESETS = {
      gubuk: {
        date: 'Lembah Kabut Utara, Musim Gugur Ke-14',
        salutation: 'Kepada Penjaga Lembah Tua,',
        body: 'Bila surat perkamen ini telah tiba di tanganmu sebelum bulan purnama tenggelam di balik kabut pinus, ketahuilah bahwa kunci perunggu telah kusimpan di bawah papan ketiga beranda gubuk tua di tepi jurang barat.\n\nJangan nyalakan lentera minyak setelah tengah malam, sebab bayangan di balik jendela kayu itu selalu mengawasi siapa pun yang mendekati peti arsip tua di sudut ruangan.\n\nBawalah kompas tua serta catatan ini menuju menara batu saat fajar menyingsing.',
        closing: 'Tertanda dengan hormat,',
        sender: 'Arisena Wiratama',
        stamp: 'ARSIP LEMBAH • TERSEGEL',
        recipient: 'Untuk: Penjaga Gubuk Lembah Barat'
      },
      harta: {
        date: 'Pelabuhan Karang Tua, Tahun 1894',
        salutation: 'Sahabatku Sang Navigator,',
        body: 'Peta bintang yang kita cari selama tujuh musim akhirnya kutemukan terselip di dalam sampul kulit buku tua di mercusuar selatan.\n\nIkuti garis kompas dua puluh derajat ke arah timur dari batu karang kembar saat air laut surut. Peti kayu ek bersegel kuningan terkubur tepat di bawah akar pohon beringin tua.\n\nPastikan segel lilin merah ini tetap utuh hingga kita bertemu di dermaga.',
        closing: 'Salam pelayaran,',
        sender: 'Kapten Mahesa',
        stamp: 'EKSPEDISI SELATAN • 1894',
        recipient: 'Untuk: Sang Navigator Utama'
      },
      undangan: {
        date: 'Balai Arsip Timur, Malam Purnama',
        salutation: 'Tamu Terhormat Perkumpulan,',
        body: 'Dengan surat bersegel lilin merah ini, kami mengundang kehadiranmu pada pertemuan tertutup di ruang perpustakaan lama tepat pukul dua belas malam.\n\nHarap membawa lentera kecil dan kunci perak yang telah diwariskan kepadamu. Jangan tunjukkan perkamen ini kepada siapa pun di sepanjang jalan setapak hutan.\n\nPintu kayu barat hanya akan terbuka bagi mereka yang membawa tanda ini.',
        closing: 'Menanti kehadiranmu,',
        sender: 'Dewan Penjaga Arsip',
        stamp: 'RAHASIA • PERKUMPULAN',
        recipient: 'Untuk: Tamu Terhormat'
      },
      kosong: {
        date: 'Tanggal & Lokasi...',
        salutation: 'Kepada Penerima,',
        body: 'Tuliskan pesan Anda di panel editor sebelah kiri untuk melihatnya langsung tertulis di atas kertas perkamen kuno ini...',
        closing: 'Salam hangat,',
        sender: 'Nama Anda',
        stamp: 'TERSEGEL • RESMI',
        recipient: 'Untuk: Penerima Surat'
      }
    };

    const letterFrontCanvas = document.createElement('canvas');
    letterFrontCanvas.width = 1024;
    letterFrontCanvas.height = 1024;
    const letterFrontCtx = letterFrontCanvas.getContext('2d');
    const letterFrontTex = new THREE.CanvasTexture(letterFrontCanvas);
    letterFrontTex.anisotropy = 4;

    const letterBackCanvas = document.createElement('canvas');
    letterBackCanvas.width = 512;
    letterBackCanvas.height = 512;
    const letterBackCtx = letterBackCanvas.getContext('2d');
    const letterBackTex = new THREE.CanvasTexture(letterBackCanvas);

    // Helper: Automatic word-wrapping onto the 1024x1024 parchment canvas
    function wrapParchmentParagraphs(ctx, rawText, maxWidth, maxLines = 12) {
      const paragraphs = (rawText || '').split('\n');
      const wrappedLines = [];

      for (let p = 0; p < paragraphs.length; p++) {
        const para = paragraphs[p].trim();
        if (para === '') {
          if (wrappedLines.length > 0 && wrappedLines.length < maxLines) {
            wrappedLines.push('');
          }
          continue;
        }

        const words = para.split(/\s+/);
        let currentLine = '';

        for (let w = 0; w < words.length; w++) {
          const word = words[w];
          const testLine = currentLine ? `${currentLine} ${word}` : word;
          if (ctx.measureText(testLine).width > maxWidth && currentLine !== '') {
            wrappedLines.push(currentLine);
            currentLine = word;
            if (wrappedLines.length >= maxLines) break;
          } else {
            currentLine = testLine;
          }
        }
        if (currentLine && wrappedLines.length < maxLines) {
          wrappedLines.push(currentLine);
        }
        if (wrappedLines.length >= maxLines) break;
      }

      return wrappedLines;
    }

    function renderAncientLetterCanvas() {
      const ctx = letterFrontCtx;

      // 1. Base aged warm parchment background
      ctx.fillStyle = '#ead6ae';
      ctx.fillRect(0, 0, 1024, 1024);

      // 2. Aged vignette & slightly scorched/tanned edges
      const edgeGrad = ctx.createRadialGradient(512, 512, 280, 512, 512, 680);
      edgeGrad.addColorStop(0, 'rgba(234, 214, 174, 0)');
      edgeGrad.addColorStop(0.75, 'rgba(176, 134, 82, 0.28)');
      edgeGrad.addColorStop(1, 'rgba(92, 58, 28, 0.56)');
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(0, 0, 1024, 1024);

      // 3. Coffee / Tea Stain Rings & Age Spots
      function drawStainRing(cx, cy, radius, alpha) {
        ctx.save();
        ctx.strokeStyle = `rgba(115, 74, 38, ${alpha})`;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = `rgba(130, 86, 44, ${alpha * 0.35})`;
        ctx.beginPath();
        ctx.arc(cx, cy, radius - 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      drawStainRing(815, 195, 58, 0.22);
      drawStainRing(190, 820, 44, 0.16);
      drawStainRing(760, 790, 32, 0.14);

      // Subtle horizontal tri-fold crease shadows (at y = 341 and y = 682)
      [341, 682].forEach((foldY) => {
        const creaseGrad = ctx.createLinearGradient(0, foldY - 14, 0, foldY + 14);
        creaseGrad.addColorStop(0, 'rgba(85, 56, 30, 0)');
        creaseGrad.addColorStop(0.5, 'rgba(72, 46, 24, 0.26)');
        creaseGrad.addColorStop(1, 'rgba(85, 56, 30, 0)');
        ctx.fillStyle = creaseGrad;
        ctx.fillRect(0, foldY - 14, 1024, 28);
      });

      // 4. Ornamental Double Border & Corner Flourishes
      ctx.strokeStyle = '#4a301d';
      ctx.lineWidth = 4;
      ctx.strokeRect(56, 56, 912, 912);
      ctx.lineWidth = 1.8;
      ctx.strokeRect(70, 70, 884, 884);

      ctx.fillStyle = '#7a261d';
      [
        [70, 70], [954, 70], [70, 954], [954, 954]
      ].forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#c89b3c';
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // 5. Header Date & Crest Emblem
      ctx.fillStyle = '#5c3c24';
      ctx.font = 'italic 22px Georgia, serif';
      ctx.textAlign = 'right';
      ctx.fillText(letterContent.date || '', 910, 125);

      // Illuminated Drop Cap using first letter of salutation
      const salutationText = (letterContent.salutation || 'Kepada Sahabat,').trim();
      const firstChar = salutationText.charAt(0).toUpperCase() || 'K';
      const restSalutation = salutationText.slice(1);

      ctx.fillStyle = '#7d241c';
      ctx.fillRect(102, 152, 74, 74);
      ctx.strokeStyle = '#c89b3c';
      ctx.lineWidth = 3;
      ctx.strokeRect(102, 152, 74, 74);

      ctx.fillStyle = '#f7e9cb';
      ctx.font = 'bold 52px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(firstChar, 139, 207);

      // 6. Salutation & Custom Word-Wrapped Body Text
      ctx.fillStyle = '#291a10';
      ctx.textAlign = 'left';
      ctx.font = 'italic 28px Georgia, serif';
      ctx.fillText(restSalutation, 190, 198);

      ctx.font = '24px Georgia, serif';
      const wrappedLines = wrapParchmentParagraphs(ctx, letterContent.body, 808, 12);

      // Update UI line counter if present
      const badge = document.getElementById('line-count-badge');
      if (badge) {
        badge.textContent = `Baris: ${wrappedLines.length} / 12`;
      }

      let cursorY = 264;
      wrappedLines.forEach((line) => {
        if (line === '') {
          cursorY += 22;
        } else {
          ctx.fillText(line, 106, cursorY);
          cursorY += 41;
        }
      });

      // 7. Antique Blue Ink Official Stamp Seal (Bottom-Left)
      ctx.save();
      ctx.translate(245, 835);
      ctx.rotate(-0.14);
      ctx.strokeStyle = 'rgba(32, 54, 88, 0.78)';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 14, Math.sin(ang) * 14);
        ctx.lineTo(Math.cos(ang) * 52, Math.sin(ang) * 52);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(32, 54, 88, 0.88)';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.textAlign = 'center';
      const stampParts = (letterContent.stamp || 'ARSIP • TERSEGEL').split('•');
      ctx.fillText((stampParts[0] || '').trim().slice(0, 16), 0, -22);
      ctx.fillText((stampParts[1] || 'TERSEGEL').trim().slice(0, 16), 0, 32);
      ctx.restore();

      // 8. Flourished Calligraphic Signature (Bottom-Right)
      ctx.save();
      ctx.translate(620, 815);
      ctx.fillStyle = '#26170e';
      ctx.textAlign = 'left';
      ctx.font = 'italic 23px Georgia, serif';
      ctx.fillText(letterContent.closing || '', 0, -25);

      // Calligraphic signature loop strokes
      ctx.strokeStyle = '#1f120a';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(10, 22);
      ctx.bezierCurveTo(35, -18, 65, -15, 52, 24);
      ctx.bezierCurveTo(42, 48, 85, 5, 108, 18);
      ctx.bezierCurveTo(125, 28, 145, -5, 175, 16);
      ctx.bezierCurveTo(195, 28, 220, 10, 255, 18);
      ctx.stroke();

      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(15, 38);
      ctx.quadraticCurveTo(135, 26, 245, 42);
      ctx.stroke();

      ctx.font = 'bold 19px Georgia, serif';
      ctx.fillText(`— ${letterContent.sender || ''}`, 24, 68);
      ctx.restore();

      letterFrontTex.needsUpdate = true;
    }

    function renderParchmentBackCanvas() {
      const ctx = letterBackCtx;
      ctx.fillStyle = '#dfc89b';
      ctx.fillRect(0, 0, 512, 512);

      const grad = ctx.createRadialGradient(256, 256, 120, 256, 256, 350);
      grad.addColorStop(0, 'rgba(223, 200, 155, 0)');
      grad.addColorStop(1, 'rgba(110, 74, 38, 0.45)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);

      ctx.strokeStyle = 'rgba(85, 56, 30, 0.25)';
      ctx.lineWidth = 3;
      [170, 341].forEach((fy) => {
        ctx.beginPath();
        ctx.moveTo(0, fy);
        ctx.lineTo(512, fy);
        ctx.stroke();
      });

      ctx.fillStyle = '#332014';
      ctx.font = 'italic 22px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(letterContent.recipient || 'Untuk: Penjaga Gubuk Tua', 256, 242);
      ctx.font = '16px Georgia, serif';
      ctx.fillText('~ Rahasia & Mendesak ~', 256, 274);

      letterBackTex.needsUpdate = true;
    }

    // Initial render of front and back parchment canvases
    renderAncientLetterCanvas();
    renderParchmentBackCanvas();

    // =========================================================================

export function buildSuratKuno() {
  rand = createRNG(8080);
  const root = new THREE.Group();
  candleLight.position.set(-1.65, 1.12, -1.15);
  root.add(candleLight);

// 6. WOODEN DESK SURFACE PEDESTAL
    // =========================================================================
    const worldGroup = new THREE.Group();
    root.add(worldGroup);

    const deskTopGeo = new THREE.CylinderGeometry(3.45, 3.35, 0.22, 32);
    const deskTop = createToonMesh(deskTopGeo, 0x5c3e2b, {
      edgeThreshold: 32,
      map: woodDeskTex
    });
    deskTop.position.y = -0.11;
    worldGroup.add(deskTop);

    const deskRimGeo = new THREE.CylinderGeometry(3.25, 3.05, 0.28, 32);
    const deskTrim = createToonMesh(deskRimGeo, 0x422b1d, {
      edgeThreshold: 32
    });
    deskTrim.position.y = -0.35;
    worldGroup.add(deskTrim);

    // =========================================================================
    // 7. ARTICULATED 3-FOLD PARCHMENT LETTER & EMBOSSED RED WAX SEAL
    // =========================================================================
    const letterRootGroup = new THREE.Group();
    letterRootGroup.position.set(-0.18, 0.015, 0.06);
    letterRootGroup.rotation.y = 0.06;
    worldGroup.add(letterRootGroup);

    const sheetW = 1.68;
    const panelD = 0.72; // 3 panels * 0.72 = 2.16 total unfolded length

    /**
     * Helper to build one panel of the tri-fold parchment with separate UV vertical slices
     * so the full 1024x1024 letter texture maps seamlessly across Top, Center, and Bottom panels!
     */
    function createParchmentPanel(vMin, vMax, includeBackLabel = false) {
      const panelGroup = new THREE.Group();

      // Front face (written letter surface)
      const frontGeo = new THREE.PlaneGeometry(sheetW, panelD, 12, 4);
      frontGeo.rotateX(-Math.PI / 2);

      // Adjust UVs to sample vertical slice [vMin, vMax] of letterFrontTex
      const uv = frontGeo.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        const vOrig = uv.getY(i);
        uv.setY(i, vMin + vOrig * (vMax - vMin));
      }

      // Subtle organic paper ripple
      const pos = frontGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const px = pos.getX(i);
        const pz = pos.getZ(i);
        const ripple = Math.sin(px * 3.2) * 0.008 + Math.cos(pz * 4.5) * 0.005;
        pos.setY(i, ripple);
      }
      frontGeo.computeVertexNormals();

      const frontToonMat = new THREE.MeshToonMaterial({
        map: letterFrontTex,
        gradientMap: toonGradientMap
      });
      const frontStdMat = new THREE.MeshStandardMaterial({
        map: letterFrontTex,
        roughness: 0.85,
        metalness: 0.02
      });
      const frontMesh = new THREE.Mesh(frontGeo, isToonMode ? frontToonMat : frontStdMat);
      frontMesh.castShadow = true;
      frontMesh.receiveShadow = true;
      managedMeshes.push({ mesh: frontMesh, toonMat: frontToonMat, stdMat: frontStdMat });
      panelGroup.add(frontMesh);

      // Crisp dark ink border around parchment panel
      const edgesGeo = new THREE.EdgesGeometry(frontGeo, 20);
      const borderLines = new THREE.LineSegments(edgesGeo, inkLineMaterial);
      borderLines.visible = showOutlines;
      frontMesh.add(borderLines);
      inkOutlineObjects.push(borderLines);

      // Back face (outer parchment surface visible when folded)
      const backGeo = frontGeo.clone();
      backGeo.rotateZ(Math.PI);
      const backUv = backGeo.attributes.uv;
      for (let i = 0; i < backUv.count; i++) {
        backUv.setX(i, 1.0 - backUv.getX(i));
      }

      const backToonMat = new THREE.MeshToonMaterial({
        map: includeBackLabel ? letterBackTex : null,
        color: includeBackLabel ? 0xffffff : 0xdec698,
        gradientMap: toonGradientMap
      });
      const backStdMat = new THREE.MeshStandardMaterial({
        map: includeBackLabel ? letterBackTex : null,
        color: includeBackLabel ? 0xffffff : 0xdec698,
        roughness: 0.85,
        metalness: 0.02
      });
      const backMesh = new THREE.Mesh(backGeo, isToonMode ? backToonMat : backStdMat);
      backMesh.position.y = -0.002;
      backMesh.castShadow = true;
      backMesh.receiveShadow = true;
      managedMeshes.push({ mesh: backMesh, toonMat: backToonMat, stdMat: backStdMat });
      panelGroup.add(backMesh);

      return panelGroup;
    }

    // 7A. Center Panel (stationary base on desk, UV v: 0.333 -> 0.667)
    const centerPanel = createParchmentPanel(1 / 3, 2 / 3, false);
    letterRootGroup.add(centerPanel);

    // 7B. Top Panel (hinged at z = -panelD / 2, UV v: 0.667 -> 1.0)
    const topFoldPivot = new THREE.Group();
    topFoldPivot.position.set(0, 0.004, -panelD * 0.5);
    letterRootGroup.add(topFoldPivot);

    const topPanel = createParchmentPanel(2 / 3, 1.0, false);
    topPanel.position.set(0, 0, -panelD * 0.5);
    topFoldPivot.add(topPanel);

    // 7C. Bottom Panel (hinged at z = +panelD / 2, UV v: 0.0 -> 0.333, displays recipient address when folded)
    const bottomFoldPivot = new THREE.Group();
    bottomFoldPivot.position.set(0, 0.008, panelD * 0.5);
    letterRootGroup.add(bottomFoldPivot);

    const bottomPanel = createParchmentPanel(0.0, 1 / 3, true);
    bottomPanel.position.set(0, 0, panelD * 0.5);
    bottomFoldPivot.add(bottomPanel);

    // -------------------------------------------------------------------------
    // 7D. EMBOSSED RED WAX SEAL WITH GOLD COMPASS EMBLEM (ON BOTTOM FLAP EDGE)
    // -------------------------------------------------------------------------
    const waxSealGroup = new THREE.Group();
    // Mounted on the outer/underside of the bottom panel so when folded up, it sits right on top!
    waxSealGroup.position.set(0, -0.016, panelD * 0.94);
    waxSealGroup.rotation.x = Math.PI; // Faces upward when bottom flap folds 176 degrees over center
    bottomFoldPivot.add(waxSealGroup);

    const waxRedColor = 0x9e1b1b;
    const waxDarkRed = 0x781111;
    const goldEmblemColor = 0xd9a843;

    // Irregular organic melted wax puddle base
    const waxBaseGeo = new THREE.CylinderGeometry(0.175, 0.195, 0.026, 18);
    const wPos = waxBaseGeo.attributes.position;
    for (let i = 0; i < wPos.count; i++) {
      const vx = wPos.getX(i);
      const vz = wPos.getZ(i);
      const ang = Math.atan2(vz, vx);
      const wobble = 1.0 + Math.sin(ang * 5.0) * 0.08 + Math.cos(ang * 3.0) * 0.06;
      wPos.setX(i, vx * wobble);
      wPos.setZ(i, vz * wobble);
    }
    waxBaseGeo.computeVertexNormals();

    const waxBaseMesh = createToonMesh(waxBaseGeo, waxRedColor, {
      edgeThreshold: 34,
      useHullOutline: true,
      hullThickness: 1.045
    });
    waxBaseMesh.position.y = 0.013;
    waxSealGroup.add(waxBaseMesh);

    // Raised outer rim of the wax stamp impression
    const waxRim = createToonMesh(
      new THREE.TorusGeometry(0.125, 0.016, 8, 20).rotateX(Math.PI * 0.5),
      waxDarkRed,
      { edgeThreshold: 32 }
    );
    waxRim.position.y = 0.026;
    waxSealGroup.add(waxRim);

    // Embossed Gold Compass Rose Emblem inside the wax seal
    const compassRing = createToonMesh(
      new THREE.TorusGeometry(0.085, 0.008, 6, 16).rotateX(Math.PI * 0.5),
      goldEmblemColor,
      { noEdge: true }
    );
    compassRing.position.y = 0.028;
    waxSealGroup.add(compassRing);

    for (let i = 0; i < 4; i++) {
      const starRay = createToonMesh(new THREE.BoxGeometry(0.19, 0.01, 0.016), goldEmblemColor, {
        noEdge: true
      });
      starRay.position.y = 0.029;
      starRay.rotation.y = (i * Math.PI) / 4;
      waxSealGroup.add(starRay);
    }

    // =========================================================================
    // 8. SUPPORTING PROPS ON THE DESK
    // =========================================================================

    // 8A. Open Antique Parchment Envelope with Hemp Twine (Right Side)
    const envelopeGroup = new THREE.Group();
    envelopeGroup.position.set(1.42, 0.012, 0.25);
    envelopeGroup.rotation.y = -0.34;
    worldGroup.add(envelopeGroup);

    const envW = 1.15;
    const envD = 0.78;
    const envColor = 0xd6bc8c;
    const envInnerColor = 0xb59867;

    const envBody = createToonMesh(new THREE.BoxGeometry(envW, 0.024, envD), envColor, {
      edgeThreshold: 26
    });
    envBody.position.y = 0.012;
    envelopeGroup.add(envBody);

    // Open triangular top flap of the envelope
    const flapShape = new THREE.Shape();
    flapShape.moveTo(-envW * 0.5, 0);
    flapShape.lineTo(envW * 0.5, 0);
    flapShape.lineTo(0, envD * 0.58);
    flapShape.closePath();

    const flapGeo = new THREE.ShapeGeometry(flapShape);
    flapGeo.rotateX(-Math.PI * 0.5);
    const openFlap = createToonMesh(flapGeo, envInnerColor, {
      edgeThreshold: 24,
      side: THREE.DoubleSide
    });
    openFlap.position.set(0, 0.025, -envD * 0.5);
    openFlap.rotation.x = 0.14; // Slightly lifted open flap
    envelopeGroup.add(openFlap);

    // Hemp twine wrapped around envelope + small wax drop
    const twineV = createToonMesh(new THREE.BoxGeometry(0.018, 0.03, envD + 0.01), 0x7d6242, {
      noEdge: true
    });
    twineV.position.set(-0.22, 0.014, 0);
    envelopeGroup.add(twineV);

    const envSeal = createToonMesh(
      new THREE.CylinderGeometry(0.075, 0.085, 0.016, 12),
      waxRedColor,
      { edgeThreshold: 32 }
    );
    envSeal.position.set(-0.22, 0.03, 0.05);
    envelopeGroup.add(envSeal);

    // 8B. Red Sealing Wax Stick & Brass Wax Stamp (Front-Left)
    const sealingToolsGroup = new THREE.Group();
    sealingToolsGroup.position.set(-1.35, 0.0, 0.78);
    worldGroup.add(sealingToolsGroup);

    // Red Sealing Wax Stick with wick
    const waxStickGroup = new THREE.Group();
    waxStickGroup.position.set(0.05, 0.045, 0.18);
    waxStickGroup.rotation.y = 0.42;
    sealingToolsGroup.add(waxStickGroup);

    const waxStick = createToonMesh(
      new THREE.BoxGeometry(0.68, 0.085, 0.085),
      waxRedColor,
      { edgeThreshold: 26 }
    );
    waxStickGroup.add(waxStick);

    const wick = createToonMesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.07, 6).rotateZ(Math.PI * 0.5),
      0x26211e,
      { noEdge: true }
    );
    wick.position.set(0.36, 0.01, 0);
    waxStickGroup.add(wick);

    // Brass Stamp Matrix & Turned Wooden Handle
    const stampGroup = new THREE.Group();
    stampGroup.position.set(-0.22, 0.0, -0.22);
    sealingToolsGroup.add(stampGroup);

    const brassHead = createToonMesh(
      new THREE.CylinderGeometry(0.145, 0.155, 0.065, 16),
      goldEmblemColor,
      {
        edgeThreshold: 28,
        useHullOutline: true,
        hullThickness: 1.03
      }
    );
    brassHead.position.y = 0.032;
    stampGroup.add(brassHead);

    const brassCollar = createToonMesh(
      new THREE.CylinderGeometry(0.065, 0.11, 0.08, 14),
      goldEmblemColor,
      { edgeThreshold: 28 }
    );
    brassCollar.position.y = 0.10;
    stampGroup.add(brassCollar);

    const handleLathePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.06, 0.0),
      new THREE.Vector2(0.085, 0.12),
      new THREE.Vector2(0.055, 0.24),
      new THREE.Vector2(0.095, 0.36),
      new THREE.Vector2(0.07, 0.44),
      new THREE.Vector2(0.0, 0.46)
    ];
    const woodHandle = createToonMesh(
      new THREE.LatheGeometry(handleLathePts, 14),
      0x4f2c1d,
      {
        edgeThreshold: 34,
        useHullOutline: true,
        hullThickness: 1.035
      }
    );
    woodHandle.position.y = 0.13;
    stampGroup.add(woodHandle);

    // 8C. Flickering Candle in Brass Saucer Holder (Back-Left)
    const candleGroup = new THREE.Group();
    candleGroup.position.set(-1.65, 0.0, -1.15);
    worldGroup.add(candleGroup);

    const saucer = createToonMesh(
      new THREE.CylinderGeometry(0.26, 0.3, 0.04, 14),
      0xb88b3a,
      {
        edgeThreshold: 28,
        useHullOutline: true,
        hullThickness: 1.03
      }
    );
    saucer.position.y = 0.02;
    candleGroup.add(saucer);

    const candleStem = createToonMesh(
      new THREE.CylinderGeometry(0.055, 0.1, 0.2, 10),
      0xb88b3a,
      { edgeThreshold: 28 }
    );
    candleStem.position.y = 0.13;
    candleGroup.add(candleStem);

    const candleWax = createToonMesh(
      new THREE.CylinderGeometry(0.082, 0.088, 0.62, 12),
      0xf2e6cf,
      {
        edgeThreshold: 34,
        useHullOutline: true,
        hullThickness: 1.035
      }
    );
    candleWax.position.y = 0.53;
    candleGroup.add(candleWax);

    const flameMesh = createToonMesh(
      new THREE.ConeGeometry(0.04, 0.13, 8),
      0xffcc4d,
      {
        emissive: 0xff7b00,
        emissiveIntensity: 2.8,
        noEdge: true,
        castShadow: false
      }
    );
    flameMesh.position.y = 0.91;
    candleGroup.add(flameMesh);

    // 8D. Antique Brass & Glass Magnifying Glass (Back-Right)
    const magGroup = new THREE.Group();
    magGroup.position.set(1.22, 0.025, -1.12);
    magGroup.rotation.y = 0.65;
    worldGroup.add(magGroup);

    const magRim = createToonMesh(
      new THREE.TorusGeometry(0.28, 0.024, 8, 22).rotateX(Math.PI * 0.5),
      goldEmblemColor,
      { edgeThreshold: 28 }
    );
    magGroup.add(magRim);

    const magLens = createToonMesh(
      new THREE.CylinderGeometry(0.265, 0.265, 0.014, 20),
      0xd8effa,
      {
        noEdge: true,
        transparent: true,
        opacity: 0.38,
        castShadow: false
      }
    );
    magGroup.add(magLens);

    const magHandle = createToonMesh(
      new THREE.CylinderGeometry(0.024, 0.034, 0.52, 8).rotateZ(Math.PI * 0.5),
      0x3d2418,
      { edgeThreshold: 28 }
    );
    magHandle.position.set(0.54, 0, 0);
    magGroup.add(magHandle);

    // =========================================================================
    // 9. LETTER TRI-FOLD INTERACTION & RAYCASTER CLICK SUPPORT
    // =========================================================================
    const letterState = {
      isFolded: false,
      foldProgress: 0.0, // 0.0 = flat open, 1.0 = tri-folded & sealed
      targetFold: 0.0
    };

    // (DOM HUD surat dibuang dalam porting renderer — lipat/buka via letterTimeline di controller)

    function updateLetterUI() {}

    function toggleLetterFold() {
      letterState.isFolded = !letterState.isFolded;
      letterState.targetFold = letterState.isFolded ? 1.0 : 0.0;
      updateLetterUI();

      if (letterState.isFolded && camState.activePreset === 'reading') {
        applyCameraPreset('waxseal');
      } else if (!letterState.isFolded && camState.activePreset === 'waxseal') {
        applyCameraPreset('reading');
      }
    }

    
    
    // Click directly on the 3D letter to fold/unfold
    // =========================================================================
    // 10. FLOATING GOLDEN DUST PARTICLES
    // =========================================================================
    const dustCount = 38;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustSeeds = [];

    for (let i = 0; i < dustCount; i++) {
      const dx = randRange(-2.6, 2.6);
      const dy = randRange(0.25, 2.2);
      const dz = randRange(-2.4, 2.4);
      dustPositions[i * 3] = dx;
      dustPositions[i * 3 + 1] = dy;
      dustPositions[i * 3 + 2] = dz;
      dustSeeds.push({
        baseX: dx,
        baseY: dy,
        baseZ: dz,
        phase: randRange(0, Math.PI * 2),
        speed: randRange(0.5, 1.15),
        amp: randRange(0.08, 0.22)
      });
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

    const dustMat = new THREE.PointsMaterial({
      color: 0xffdf85,
      size: 0.042,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    root.add(dustParticles);

  suratRefs = { topFoldPivot, bottomFoldPivot, flameMesh, candleLight, dustSeeds, dustGeo };
  return root;
}

export function getSuratAnimated() {
  return suratRefs;
}
