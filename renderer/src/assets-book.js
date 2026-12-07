// GENERATED oleh scripts/extract-sources.mjs dari references/buku_tua_antik_3d_toon_shader.html.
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

function createRNG(seed = 4096) {
      let a = seed >>> 0;
      return function () {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    let rand = createRNG(777);
    const randRange = (min, max) => min + rand() * (max - min);

    // =========================================================================
    // 2. SCENE, RENDERER, CAMERA & ORBIT CONTROLS
    // =========================================================================

function createLeatherTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#c8b8a8';
      ctx.fillRect(0, 0, 256, 256);

      // Subtle mottled leather pores and worn edges
      for (let i = 0; i < 1600; i++) {
        const x = rand() * 256;
        const y = rand() * 256;
        const r = randRange(0.8, 2.8);
        ctx.fillStyle = rand() > 0.5 ? 'rgba(60, 40, 30, 0.08)' : 'rgba(255, 240, 220, 0.07)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vignette wear along border
      const grad = ctx.createRadialGradient(128, 128, 65, 128, 128, 175);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, 'rgba(35, 20, 12, 0.28)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    }
    const leatherTex = createLeatherTexture();

    // Procedural Wood Grain Texture for Desk Pedestal
    function createWoodDeskTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#c4a88e';
      ctx.fillRect(0, 0, 256, 256);

      for (let y = 0; y < 256; y += 2) {
        const wave = Math.sin(y * 0.08) * 6;
        ctx.strokeStyle = y % 6 === 0 ? 'rgba(55, 35, 22, 0.14)' : 'rgba(90, 62, 42, 0.08)';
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

    // Procedural Illuminated Antique Parchment Page Textures (3 distinct spread designs)
    function createParchmentPageTexture(pageVariant = 0, isLeftPage = true) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 680;
      const ctx = canvas.getContext('2d');

      // Base warm aged parchment
      ctx.fillStyle = '#ebd9b5';
      ctx.fillRect(0, 0, 512, 680);

      // Aged tea-stain & edge darkening vignette
      const edgeGrad = ctx.createRadialGradient(256, 340, 140, 256, 340, 410);
      edgeGrad.addColorStop(0, 'rgba(235, 217, 181, 0)');
      edgeGrad.addColorStop(1, 'rgba(138, 102, 62, 0.42)');
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(0, 0, 512, 680);

      // Spine crease shadow on inner margin
      const spineX = isLeftPage ? 512 : 0;
      const creaseGrad = ctx.createLinearGradient(
        isLeftPage ? 445 : 0,
        0,
        isLeftPage ? 512 : 67,
        0
      );
      creaseGrad.addColorStop(0, isLeftPage ? 'rgba(95, 68, 40, 0)' : 'rgba(85, 58, 32, 0.34)');
      creaseGrad.addColorStop(1, isLeftPage ? 'rgba(85, 58, 32, 0.34)' : 'rgba(95, 68, 40, 0)');
      ctx.fillStyle = creaseGrad;
      ctx.fillRect(isLeftPage ? 445 : 0, 0, 67, 680);

      // Decorative double ink border
      ctx.strokeStyle = '#4a3222';
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 36, 440, 608);
      ctx.lineWidth = 1.2;
      ctx.strokeRect(44, 44, 424, 592);

      // Corner flourishes
      ctx.fillStyle = '#8b2e24';
      [
        [44, 44], [468, 44], [44, 636], [468, 636]
      ].forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      // Illuminated Drop Cap on top-left of text block
      ctx.fillStyle = '#8b2e24';
      ctx.fillRect(64, 68, 58, 58);
      ctx.strokeStyle = '#c89b3c';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(64, 68, 58, 58);

      ctx.fillStyle = '#f5e6c4';
      ctx.font = 'bold 40px Georgia, serif';
      const letters = ['A', 'M', 'S', 'E', 'V', 'K'];
      ctx.fillText(letters[(pageVariant * 2 + (isLeftPage ? 0 : 1)) % letters.length], 78, 111);

      // Handwritten antique calligraphy lines (wavy ink strokes)
      ctx.strokeStyle = '#332218';
      ctx.lineCap = 'round';
      for (let line = 0; line < 19; line++) {
        const y = 78 + line * 27;
        // Skip illustration box area in middle-lower section
        if (line >= 8 && line <= 14) continue;

        const startX = line < 3 ? 136 : 66;
        const endX = line === 18 ? 290 : 442;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        let x = startX;
        ctx.moveTo(x, y);
        while (x < endX) {
          const step = randRange(12, 26);
          const nextX = Math.min(endX, x + step);
          const wobble = Math.sin(x * 0.25 + line) * 2.5 + randRange(-1.5, 1.5);
          ctx.quadraticCurveTo((x + nextX) * 0.5, y + wobble, nextX, y);
          // Occasional word space gap
          if (rand() > 0.72 && nextX < endX - 20) {
            x = nextX + 9;
            ctx.moveTo(x, y);
          } else {
            x = nextX;
          }
        }
        ctx.stroke();
      }

      // Central Alchemical / Botanical Diagram Illustration
      const cx = 256;
      const cy = 375;
      ctx.save();
      ctx.translate(cx, cy);

      if (pageVariant === 1 && !isLeftPage) {
        // Spread khusus EP02 Pesugihan: daftar nama perjanjian di halaman kanan.
        // (Diubah hanya di salinan renderer; file referensi skill tidak disentuh —
        //  bila pustaka diekstrak ulang, tambahkan kembali blok ini.)
        ctx.fillStyle = '#2a1608';
        ctx.font = 'italic bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Ibu Sari', 0, -96);
        ctx.fillText('Bayu', 0, -30);
        ctx.fillText('Yuda', 0, 36);
        ctx.strokeStyle = '#4a3222';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-90, 58);
        ctx.lineTo(90, 58);
        ctx.stroke();
        ctx.fillStyle = '#8b2e24';
        ctx.font = 'bold 68px Georgia, serif';
        ctx.fillText('tumbal', 0, 138);
      } else if (pageVariant === 3 && !isLeftPage) {
        // Spread khusus EP03 Pesugihan: buku nenek — nama Yuda di sebelah
        // frasa "calon tumbal" (tulisan tangan). (Diubah hanya di salinan
        // renderer; bila pustaka diekstrak ulang, tambahkan kembali blok ini.)
        ctx.fillStyle = '#4a3222';
        ctx.font = 'italic 30px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('— catatan lama —', 0, -150);
        ctx.fillStyle = '#2a1608';
        ctx.font = 'italic bold 58px Georgia, serif';
        ctx.fillText('Yuda', 0, -62);
        ctx.strokeStyle = '#4a3222';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-110, -38);
        ctx.lineTo(110, -38);
        ctx.stroke();
        ctx.fillStyle = '#8b2e24';
        ctx.font = 'bold 56px Georgia, serif';
        ctx.fillText('calon tumbal', 0, 42);
      } else if (pageVariant % 3 === 0) {
        // Celestial Astrolabe & Sun/Moon Seal
        ctx.strokeStyle = '#3b2518';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 76, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#8b2e24';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, 62, 0, Math.PI * 2);
        ctx.stroke();

        // 8-point star geometry
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22);
          ctx.lineTo(Math.cos(a) * 74, Math.sin(a) * 74);
          ctx.stroke();
        }
        ctx.fillStyle = '#c89b3c';
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (pageVariant % 3 === 1) {
        // Botanical Herb & Fern Sketch
        ctx.strokeStyle = '#2d4728';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(0, 75);
        ctx.quadraticCurveTo(-12, 0, 4, -75);
        ctx.stroke();

        for (let l = -45; l <= 45; l += 22) {
          const dir = l % 44 === 0 ? 1 : -1;
          ctx.fillStyle = 'rgba(65, 102, 52, 0.35)';
          ctx.beginPath();
          ctx.ellipse(dir * 26, l, 24, 9, dir * -0.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else {
        // Compass Rose & Ancient Key Diagram
        ctx.strokeStyle = '#3b2518';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(-72, -62, 144, 124);
        ctx.beginPath();
        ctx.moveTo(-55, 0);
        ctx.lineTo(55, 0);
        ctx.moveTo(0, -48);
        ctx.lineTo(0, 48);
        ctx.stroke();

        ctx.fillStyle = '#8b2e24';
        ctx.beginPath();
        ctx.moveTo(0, -46);
        ctx.lineTo(14, 0);
        ctx.lineTo(0, 46);
        ctx.lineTo(-14, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Page number at bottom
      ctx.fillStyle = '#4a3222';
      ctx.font = 'italic 16px Georgia, serif';
      ctx.textAlign = 'center';
      const pageNum = pageVariant * 2 + (isLeftPage ? 1 : 2);
      ctx.fillText(`— ${pageNum} —`, 256, 616);

      const tex = new THREE.CanvasTexture(canvas);
      tex.anisotropy = 4;
      return tex;
    }

    const pageTextures = [
      { left: createParchmentPageTexture(0, true), right: createParchmentPageTexture(0, false) },
      { left: createParchmentPageTexture(1, true), right: createParchmentPageTexture(1, false) },
      { left: createParchmentPageTexture(2, true), right: createParchmentPageTexture(2, false) },
      // Spread EP03 (buku nenek): dicapai lewat 3x flip; EP02 (1x) & sampel (2x) tidak berubah.
      { left: createParchmentPageTexture(3, true), right: createParchmentPageTexture(3, false) }
    ];

    // =========================================================================

export function buildBukuTua() {
  rand = createRNG(777);
  const root = new THREE.Group();
  candleLight.position.set(-1.65, 1.15, -1.05);
  root.add(candleLight);

// 6. WOODEN DESK PEDESTAL & SUPPORTING STUDY PROPS (INKWELL, QUILL, CANDLE)
    // =========================================================================
    const worldGroup = new THREE.Group();
    root.add(worldGroup);

    // Stylized Circular Wooden Tabletop Pedestal
    const deskTopGeo = new THREE.CylinderGeometry(3.35, 3.25, 0.22, 28);
    const deskTop = createToonMesh(deskTopGeo, 0x593d2b, {
      edgeThreshold: 32,
      map: woodDeskTex
    });
    deskTop.position.y = -0.11;
    worldGroup.add(deskTop);

    const deskTrimGeo = new THREE.CylinderGeometry(3.15, 2.95, 0.28, 28);
    const deskTrim = createToonMesh(deskTrimGeo, 0x422c1e, {
      edgeThreshold: 32
    });
    deskTrim.position.y = -0.35;
    worldGroup.add(deskTrim);

    // Supporting Prop A: Brass Candle Holder & Dripping Wax Candle (Back-Left)
    const candleGroup = new THREE.Group();
    candleGroup.position.set(-1.65, 0.0, -1.05);
    worldGroup.add(candleGroup);

    const saucerGeo = new THREE.CylinderGeometry(0.28, 0.32, 0.045, 14);
    const saucer = createToonMesh(saucerGeo, 0xb88b3a, {
      edgeThreshold: 28,
      useHullOutline: true,
      hullThickness: 1.03
    });
    saucer.position.y = 0.022;
    candleGroup.add(saucer);

    const stemGeo = new THREE.CylinderGeometry(0.055, 0.11, 0.22, 10);
    const stem = createToonMesh(stemGeo, 0xb88b3a, { edgeThreshold: 28 });
    stem.position.y = 0.14;
    candleGroup.add(stem);

    const waxGeo = new THREE.CylinderGeometry(0.085, 0.092, 0.65, 12);
    const wax = createToonMesh(waxGeo, 0xf2e6cf, {
      edgeThreshold: 34,
      useHullOutline: true,
      hullThickness: 1.035
    });
    wax.position.y = 0.56;
    candleGroup.add(wax);

    // Glowing Candle Flame
    const flameGeo = new THREE.ConeGeometry(0.042, 0.14, 8);
    const flameMesh = createToonMesh(flameGeo, 0xffcc4d, {
      emissive: 0xff7b00,
      emissiveIntensity: 2.8,
      noEdge: true,
      castShadow: false
    });
    flameMesh.position.y = 0.96;
    candleGroup.add(flameMesh);

    // Supporting Prop B: Glass Ink Bottle & Feather Quill (Front-Right)
    const inkwellGroup = new THREE.Group();
    inkwellGroup.position.set(1.62, 0.0, -0.78);
    worldGroup.add(inkwellGroup);

    const bottleGeo = new THREE.CylinderGeometry(0.11, 0.17, 0.24, 10);
    const bottle = createToonMesh(bottleGeo, 0x263545, {
      edgeThreshold: 26,
      useHullOutline: true,
      hullThickness: 1.035
    });
    bottle.position.y = 0.12;
    inkwellGroup.add(bottle);

    const bottleNeck = createToonMesh(new THREE.CylinderGeometry(0.065, 0.075, 0.07, 10), 0x3b4d5e, {
      edgeThreshold: 28
    });
    bottleNeck.position.y = 0.27;
    inkwellGroup.add(bottleNeck);

    // Feather Quill resting inside the ink bottle
    const quillPivot = new THREE.Group();
    quillPivot.position.set(0.01, 0.26, 0);
    quillPivot.rotation.set(0.28, 0.4, -0.36);
    inkwellGroup.add(quillPivot);

    const shaftGeo = new THREE.CylinderGeometry(0.008, 0.015, 0.88, 6);
    const shaft = createToonMesh(shaftGeo, 0xf5ebd6, { noEdge: true });
    shaft.position.y = 0.36;
    quillPivot.add(shaft);

    const plumeGeo = new THREE.BoxGeometry(0.14, 0.56, 0.012);
    // Taper plume vertices into a feather silhouette
    const pPos = plumeGeo.attributes.position;
    for (let i = 0; i < pPos.count; i++) {
      const py = pPos.getY(i);
      const t = (py + 0.28) / 0.56;
      const taper = Math.sin(t * Math.PI) * 1.15;
      pPos.setX(i, pPos.getX(i) * taper);
    }
    plumeGeo.computeVertexNormals();
    const plume = createToonMesh(plumeGeo, 0xe8dcc5, { edgeThreshold: 30 });
    plume.position.y = 0.52;
    quillPivot.add(plume);

    // =========================================================================
    // 7. DETAILED 3D VINTAGE BOOK MODEL (BOOKGROUP)
    // =========================================================================
    const bookGroup = new THREE.Group();
    // Slight artistic angle on the desk
    bookGroup.position.set(-0.08, 0.0, 0.18);
    bookGroup.rotation.y = -0.18;
    worldGroup.add(bookGroup);

    // Book Dimensions
    const bookW = 1.56;       // Width of each cover board
    const bookD = 2.08;       // Height/Length of book
    const coverThick = 0.055; // Thickness of hardcover boards
    const spineThick = 0.32;  // Thickness of spine / page block
    const leatherColor = 0x5c231c; // Deep aged burgundy-brown leather
    const leatherDark = 0x421712;
    const brassColor = 0xc99a3e;
    const parchmentEdgeColor = 0xd9c398;

    // -------------------------------------------------------------------------
    // 7A. BACK COVER & CURVED SPINE ASSEMBLY
    // -------------------------------------------------------------------------
    const backCoverGroup = new THREE.Group();
    backCoverGroup.position.set(0, coverThick * 0.5, 0);
    bookGroup.add(backCoverGroup);

    const backBoardGeo = new THREE.BoxGeometry(bookW, coverThick, bookD);
    const backBoard = createToonMesh(backBoardGeo, leatherColor, {
      edgeThreshold: 26,
      map: leatherTex
    });
    backBoard.position.set(bookW * 0.5, 0, 0);
    backCoverGroup.add(backBoard);

    // Brass Corner Protectors on Back Cover
    function addBrassCorners(parentGroup, yOffset) {
      const cornerCoords = [
        [bookW - 0.09, bookD * 0.5 - 0.09],
        [bookW - 0.09, -bookD * 0.5 + 0.09]
      ];
      cornerCoords.forEach(([cx, cz]) => {
        const cGeo = new THREE.BoxGeometry(0.22, coverThick + 0.016, 0.22);
        const corner = createToonMesh(cGeo, brassColor, { edgeThreshold: 25 });
        corner.position.set(cx, yOffset, cz);
        parentGroup.add(corner);

        // Brass stud rivet
        const stud = createToonMesh(new THREE.SphereGeometry(0.022, 8, 6), 0xe3b857, { noEdge: true });
        stud.position.set(cx - 0.04, yOffset + (yOffset >= 0 ? 0.032 : -0.032), cz + (cz > 0 ? -0.04 : 0.04));
        parentGroup.add(stud);
      });
    }
    addBrassCorners(backCoverGroup, 0);

    // Curved Spine Cylinder Segment along Left Edge (x = 0)
    const spineGroup = new THREE.Group();
    spineGroup.position.set(0, spineThick * 0.5 + coverThick * 0.5, 0);
    bookGroup.add(spineGroup);

    const spineRadius = (spineThick + coverThick * 2) * 0.5;
    const spineArcGeo = new THREE.CylinderGeometry(
      spineRadius,
      spineRadius,
      bookD + 0.02,
      14,
      1,
      false,
      Math.PI * 0.5,
      Math.PI
    );
    spineArcGeo.rotateX(Math.PI * 0.5);
    const spineMesh = createToonMesh(spineArcGeo, leatherDark, {
      edgeThreshold: 32,
      map: leatherTex,
      useHullOutline: true,
      hullThickness: 1.028
    });
    spineGroup.add(spineMesh);

    // 5 Raised Horizontal Spine Ribs (Stitched Binding Bands)
    [-0.78, -0.39, 0.0, 0.39, 0.78].forEach((rz) => {
      const ribGeo = new THREE.TorusGeometry(spineRadius + 0.012, 0.022, 7, 14, Math.PI);
      ribGeo.rotateY(Math.PI * 0.5);
      const rib = createToonMesh(ribGeo, 0x38130e, { edgeThreshold: 30 });
      rib.position.set(0, 0, rz);
      spineGroup.add(rib);

      // Gold leaf accent line beside each rib
      const goldBandGeo = new THREE.TorusGeometry(spineRadius + 0.006, 0.008, 6, 14, Math.PI);
      goldBandGeo.rotateY(Math.PI * 0.5);
      const goldBand = createToonMesh(goldBandGeo, brassColor, { noEdge: true });
      goldBand.position.set(0, 0, rz + 0.032);
      spineGroup.add(goldBand);
    });

    // -------------------------------------------------------------------------
    // 7B. PAPER PAGE BLOCK (STACKED PARCHMENT LAYERS & RED RIBBON BOOKMARK)
    // -------------------------------------------------------------------------
    const pageBlockW = bookW - 0.08;
    const pageBlockD = bookD - 0.12;
    const pageBlockH = spineThick - 0.02;

    // Lower Half Page Block (always rests on back cover)
    const lowerPagesGeo = new THREE.BoxGeometry(pageBlockW, pageBlockH * 0.52, pageBlockD);
    const lowerPages = createToonMesh(lowerPagesGeo, parchmentEdgeColor, {
      edgeThreshold: 28
    });
    lowerPages.position.set(pageBlockW * 0.5 + 0.02, coverThick + pageBlockH * 0.26, 0);
    bookGroup.add(lowerPages);

    // Subtle horizontal page striation lines etched onto paper block edges
    for (let s = 1; s <= 4; s++) {
      const sy = coverThick + (pageBlockH * 0.52 * s) / 5;
      const striationGeo = new THREE.BoxGeometry(pageBlockW + 0.004, 0.005, pageBlockD + 0.004);
      const striation = createToonMesh(striationGeo, 0x9c845c, { noEdge: true, castShadow: false });
      striation.position.set(pageBlockW * 0.5 + 0.02, sy, 0);
      bookGroup.add(striation);
    }

    // Upper Half Page Block (pivots open with front cover, or stays down when open)
    const upperPagePivot = new THREE.Group();
    upperPagePivot.position.set(0.02, coverThick + pageBlockH * 0.52, 0);
    bookGroup.add(upperPagePivot);

    const upperPagesGeo = new THREE.BoxGeometry(pageBlockW, pageBlockH * 0.48, pageBlockD);
    const upperPages = createToonMesh(upperPagesGeo, parchmentEdgeColor, {
      edgeThreshold: 28
    });
    upperPages.position.set(pageBlockW * 0.5, pageBlockH * 0.24, 0);
    upperPagePivot.add(upperPages);

    // Illustrated Parchment Surface Sheets (Visible when book is opened!)
    const sheetGeo = new THREE.PlaneGeometry(pageBlockW - 0.02, pageBlockD - 0.02, 16, 4);
    sheetGeo.rotateX(-Math.PI / 2);
    // Subtle natural page curvature rising from the spine
    const sPos = sheetGeo.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const sx = sPos.getX(i) + (pageBlockW - 0.02) * 0.5; // 0 at spine, pageBlockW at edge
      const normX = sx / (pageBlockW - 0.02);
      const arch = Math.sin(normX * Math.PI) * 0.048;
      sPos.setY(i, arch);
    }
    sheetGeo.computeVertexNormals();

    // Right-hand visible page (rests on top of lowerPages)
    const rightPageMat = new THREE.MeshToonMaterial({
      map: pageTextures[0].right,
      gradientMap: toonGradientMap
    });
    const rightPageMesh = new THREE.Mesh(sheetGeo, rightPageMat);
    rightPageMesh.position.set(pageBlockW * 0.5 + 0.02, coverThick + pageBlockH * 0.52 + 0.004, 0);
    rightPageMesh.receiveShadow = true;
    bookGroup.add(rightPageMesh);

    // Left-hand visible page (mounted on underside of upperPagePivot so it faces up when opened 180 deg)
    const leftPageGeo = sheetGeo.clone();
    leftPageGeo.rotateZ(Math.PI);
    const leftPageMat = new THREE.MeshToonMaterial({
      map: pageTextures[0].left,
      gradientMap: toonGradientMap
    });
    const leftPageMesh = new THREE.Mesh(leftPageGeo, leftPageMat);
    leftPageMesh.position.set(pageBlockW * 0.5, -0.004, 0);
    leftPageMesh.receiveShadow = true;
    upperPagePivot.add(leftPageMesh);

    // Woven Crimson & Gold Ribbon Bookmark draped out the bottom edge
    const ribbonGroup = new THREE.Group();
    ribbonGroup.position.set(0.62, coverThick + pageBlockH * 0.5, pageBlockD * 0.5);
    bookGroup.add(ribbonGroup);

    const ribbonGeo = new THREE.BoxGeometry(0.085, 0.42, 0.012);
    const ribbonMesh = createToonMesh(ribbonGeo, 0x9e2424, { edgeThreshold: 26 });
    ribbonMesh.position.set(0, -0.16, 0.06);
    ribbonMesh.rotation.x = -0.35;
    ribbonGroup.add(ribbonMesh);

    const ribbonTip = createToonMesh(new THREE.BoxGeometry(0.085, 0.03, 0.014), brassColor, { noEdge: true });
    ribbonTip.position.set(0, -0.35, 0.13);
    ribbonTip.rotation.x = -0.35;
    ribbonGroup.add(ribbonTip);

    // -------------------------------------------------------------------------
    // 7C. ANIMATED FLIPPING PARCHMENT PAGE (WITH DYNAMIC BEND DEFORMATION)
    // -------------------------------------------------------------------------
    const flipPagePivot = new THREE.Group();
    flipPagePivot.position.set(0.03, coverThick + pageBlockH * 0.53, 0);
    flipPagePivot.visible = false;
    bookGroup.add(flipPagePivot);

    const flipGeo = new THREE.PlaneGeometry(pageBlockW - 0.03, pageBlockD - 0.03, 20, 4);
    flipGeo.rotateX(-Math.PI / 2);
    // Shift origin so x = 0 is at the spine hinge
    flipGeo.translate((pageBlockW - 0.03) * 0.5, 0, 0);

    const flipMat = new THREE.MeshToonMaterial({
      map: pageTextures[1].right,
      gradientMap: toonGradientMap,
      side: THREE.DoubleSide
    });
    const flipMesh = new THREE.Mesh(flipGeo, flipMat);
    flipMesh.castShadow = true;
    flipMesh.receiveShadow = true;
    flipPagePivot.add(flipMesh);

    // Store base vertex coordinates for smooth procedural page-curl wave
    const flipBasePos = new Float32Array(flipGeo.attributes.position.array);

    // -------------------------------------------------------------------------
    // 7D. ARTICULATED FRONT COVER WITH EMBOSSED FRAME, MEDALLION & BRASS CLASP
    // -------------------------------------------------------------------------
    const frontCoverPivot = new THREE.Group();
    frontCoverPivot.position.set(0, coverThick + pageBlockH + coverThick * 0.5, 0);
    bookGroup.add(frontCoverPivot);

    const frontBoard = createToonMesh(
      new THREE.BoxGeometry(bookW, coverThick, bookD),
      leatherColor,
      {
        edgeThreshold: 26,
        map: leatherTex
      }
    );
    frontBoard.position.set(bookW * 0.5, 0, 0);
    frontCoverPivot.add(frontBoard);

    // Brass Corner Protectors on Front Cover
    addBrassCorners(frontCoverPivot, 0);

    // Raised Embossed Leather Border Frame on Front Cover
    const frameW = bookW - 0.34;
    const frameD = bookD - 0.34;
    const borderBars = [
      { w: frameW, d: 0.07, x: bookW * 0.5, z: frameD * 0.5 },
      { w: frameW, d: 0.07, x: bookW * 0.5, z: -frameD * 0.5 },
      { w: 0.07, d: frameD, x: bookW * 0.5 - frameW * 0.5, z: 0 },
      { w: 0.07, d: frameD, x: bookW * 0.5 + frameW * 0.5, z: 0 }
    ];
    borderBars.forEach((b) => {
      const bar = createToonMesh(new THREE.BoxGeometry(b.w, 0.024, b.d), leatherDark, {
        edgeThreshold: 26
      });
      bar.position.set(b.x, coverThick * 0.5 + 0.01, b.z);
      frontCoverPivot.add(bar);
    });

    // Ornate Central Brass Astrolabe Medallion on Front Cover
    const medallionGroup = new THREE.Group();
    medallionGroup.position.set(bookW * 0.52, coverThick * 0.5 + 0.015, 0);
    frontCoverPivot.add(medallionGroup);

    const outerRing = createToonMesh(
      new THREE.TorusGeometry(0.34, 0.024, 8, 20).rotateX(Math.PI * 0.5),
      brassColor,
      { edgeThreshold: 30 }
    );
    medallionGroup.add(outerRing);

    const innerRing = createToonMesh(
      new THREE.TorusGeometry(0.21, 0.016, 8, 16).rotateX(Math.PI * 0.5),
      brassColor,
      { edgeThreshold: 30 }
    );
    medallionGroup.add(innerRing);

    // 8-pointed brass compass star inside medallion
    for (let i = 0; i < 4; i++) {
      const ray = createToonMesh(new THREE.BoxGeometry(0.62, 0.016, 0.032), brassColor, {
        edgeThreshold: 28
      });
      ray.rotation.y = (i * Math.PI) / 4;
      medallionGroup.add(ray);
    }

    // Glowing Crimson Gemstone Cabochon at Center of Medallion
    const gemMesh = createToonMesh(
      new THREE.SphereGeometry(0.075, 12, 8).scale(1, 0.45, 1),
      0xb82525,
      {
        emissive: 0x590d0d,
        emissiveIntensity: 0.65,
        noEdge: true
      }
    );
    gemMesh.position.y = 0.012;
    medallionGroup.add(gemMesh);

    // Antique Brass Clasp / Buckle Latch on Right Fore-Edge
    const claspPivot = new THREE.Group();
    claspPivot.position.set(bookW + 0.01, 0, 0);
    frontCoverPivot.add(claspPivot);

    const claspPlate = createToonMesh(new THREE.BoxGeometry(0.14, 0.032, 0.24), brassColor, {
      edgeThreshold: 25
    });
    claspPlate.position.set(-0.05, 0.025, 0);
    claspPivot.add(claspPlate);

    const claspDropStrap = createToonMesh(new THREE.BoxGeometry(0.032, 0.24, 0.16), brassColor, {
      edgeThreshold: 25
    });
    claspDropStrap.position.set(0.015, -0.1, 0);
    claspPivot.add(claspDropStrap);

    // =========================================================================
    // 8. BOOK INTERACTION STATE (OPEN/CLOSE & PAGE FLIP ANIMATION)
    // =========================================================================
    const bookState = {
      isOpen: false,
      openProgress: 0,        // 0 = closed, 1 = fully opened (174 degrees)
      targetOpenProgress: 0,
      isFlipping: false,
      flipProgress: 0,        // 0 -> 1 during page turn
      currentSpreadIndex: 0
    };

    // (DOM HUD buku dibuang dalam porting renderer — interaksi via bookTimeline di controller)

    function updateBookUI() {}

    function toggleBookOpen() {
      bookState.isOpen = !bookState.isOpen;
      bookState.targetOpenProgress = bookState.isOpen ? 1.0 : 0.0;
      updateBookUI();

      // Automatically frame open pages nicely if user opens book while in establishing view
      if (bookState.isOpen && camState.activePreset === 'establishing') {
        applyCameraPreset('openpages');
      } else if (!bookState.isOpen && camState.activePreset === 'openpages') {
        applyCameraPreset('establishing');
      }
    }

    function triggerPageFlip() {
      if (bookState.isFlipping) return;
      if (!bookState.isOpen) {
        bookState.isOpen = true;
        bookState.targetOpenProgress = 1.0;
        updateBookUI();
      }
      bookState.isFlipping = true;
      bookState.flipProgress = 0.0;

      const nextSpread = (bookState.currentSpreadIndex + 1) % pageTextures.length;
      flipMat.map = pageTextures[bookState.currentSpreadIndex].right;
      flipMat.needsUpdate = true;

      // Underlying right page immediately reveals the next spread's right page
      rightPageMat.map = pageTextures[nextSpread].right;
      rightPageMat.needsUpdate = true;

      flipPagePivot.visible = true;
    }

    

    // =========================================================================
    // 9. FLOATING GOLDEN DUST MOTES IN CANDLELIGHT
    // =========================================================================
    const dustCount = 42;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustSeeds = [];

    for (let i = 0; i < dustCount; i++) {
      const dx = randRange(-2.6, 2.6);
      const dy = randRange(0.25, 2.4);
      const dz = randRange(-2.4, 2.4);
      dustPositions[i * 3] = dx;
      dustPositions[i * 3 + 1] = dy;
      dustPositions[i * 3 + 2] = dz;
      dustSeeds.push({
        baseX: dx,
        baseY: dy,
        baseZ: dz,
        phase: randRange(0, Math.PI * 2),
        speed: randRange(0.5, 1.2),
        amp: randRange(0.08, 0.24)
      });
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

    const dustMat = new THREE.PointsMaterial({
      color: 0xffdf85,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    root.add(dustParticles);

  bookRefs = { frontCoverPivot, upperPagePivot, claspPivot, flipPagePivot, flipGeo, flipBasePos, pageBlockW, rightPageMat, leftPageMat, flipMat, pageTextures, flameMesh, candleLight, dustSeeds, dustGeo, dustMat };
  return root;
}

export function getBukuAnimated() {
  return bookRefs;
}
