// GENERATED oleh scripts/extract-sources.mjs dari references/interior_gubuk_tua_3d_toon_shader.html.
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
    const randRange = (min, max) => min + rand() * (max - min);

    // =========================================================================
    // 2. SCENE, RENDERER, CAMERA & ORBIT CONTROLS
    // =========================================================================

function createWoodGrainTexture() {
      const size = 128;
      const data = new Uint8Array(size * size * 4);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const streak = Math.sin(y * 0.45 + Math.sin(x * 0.14) * 2.4) * 0.5 + 0.5;
          const grain = (Math.sin(x * 1.6 + y * 0.15) * 0.5 + 0.5) * 0.25;
          const val = Math.floor(205 + (streak * 0.75 + grain) * 50);
          const idx = (y * size + x) * 4;
          data[idx] = val;
          data[idx + 1] = val;
          data[idx + 2] = val;
          data[idx + 3] = 255;
        }
      }
      const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.needsUpdate = true;
      return tex;
    }
    const woodGrainMap = createWoodGrainTexture();

    // Procedural Parchment Texture for the Letter on the Desk
    function createDeskLetterTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#ead5ac';
      ctx.fillRect(0, 0, 256, 320);

      // Aged vignette
      const grad = ctx.createRadialGradient(128, 160, 50, 128, 160, 190);
      grad.addColorStop(0, 'rgba(234,213,172,0)');
      grad.addColorStop(1, 'rgba(110,72,36,0.45)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 320);

      // Decorative border & drop cap
      ctx.strokeStyle = '#4a301d';
      ctx.lineWidth = 2;
      ctx.strokeRect(16, 16, 224, 288);

      ctx.fillStyle = '#8b261d';
      ctx.fillRect(28, 32, 26, 26);

      // Handwritten ink lines
      ctx.strokeStyle = '#2d1c12';
      ctx.lineWidth = 2;
      for (let l = 0; l < 11; l++) {
        const y = 42 + l * 20;
        const x0 = l < 2 ? 62 : 28;
        const x1 = l === 10 ? 150 : 224;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y + Math.sin(l) * 1.5);
        ctx.stroke();
      }

      // Blue ink stamp circle
      ctx.strokeStyle = 'rgba(34, 58, 94, 0.75)';
      ctx.beginPath();
      ctx.arc(62, 265, 22, 0, Math.PI * 2);
      ctx.stroke();

      return new THREE.CanvasTexture(canvas);
    }
    const deskLetterTex = createDeskLetterTexture();

    // =========================================================================

const WOOD_PALETTE = [0x6b4b35, 0x593d2b, 0x78563d, 0x4d3526, 0x826046, 0x614533];
    const STONE_PALETTE = [0x676a6e, 0x54575c, 0x777a7e, 0x494c50];
    const MOSS_PALETTE = [0x4a6835, 0x5b7b3d, 0x3a532a];

    const pickWoodColor = () => WOOD_PALETTE[Math.floor(rand() * WOOD_PALETTE.length)];
    const pickStoneColor = () => STONE_PALETTE[Math.floor(rand() * STONE_PALETTE.length)];
    const pickMossColor = () => MOSS_PALETTE[Math.floor(rand() * MOSS_PALETTE.length)];

export function buildInteriorGubuk() {
  rand = createRNG(2026);
  const root = new THREE.Group();
  deskLanternLight.position.set(-1.12, 1.15, -0.35);
  root.add(deskLanternLight);
  hearthFireLight.position.set(1.38, 0.55, -1.25);
  root.add(hearthFireLight);

// 6. INTERIOR CABIN ARCHITECTURE (FLOOR, WALLS, CUTAWAY, WINDOW, DOOR, RAFTERS)
    // =========================================================================
    const cabinGroup = new THREE.Group();
    root.add(cabinGroup);

    const roomW = 4.4; // X: -2.2 to +2.2
    const roomD = 3.8; // Z: -1.9 to +1.9
    const wallH = 2.35;

    // 6A. Diorama Sub-Base & Individual Weathered Floor Planks
    const subBase = createToonMesh(new THREE.BoxGeometry(roomW + 0.36, 0.28, roomD + 0.36), 0x3b2a1e, {
      edgeThreshold: 28,
      useGrain: true
    });
    subBase.position.y = -0.16;
    cabinGroup.add(subBase);

    const numFloorBoards = 16;
    const fBoardD = roomD / numFloorBoards;
    for (let i = 0; i < numFloorBoards; i++) {
      const bGeo = new THREE.BoxGeometry(roomW + randRange(-0.02, 0.02), 0.06, fBoardD * randRange(0.9, 0.96));
      const bMesh = createToonMesh(bGeo, pickWoodColor(), { useGrain: true });
      bMesh.position.set(
        randRange(-0.015, 0.015),
        0.02 + randRange(-0.004, 0.005),
        -roomD * 0.5 + (i + 0.5) * fBoardD
      );
      bMesh.rotation.y = randRange(-0.008, 0.008);
      cabinGroup.add(bMesh);
    }

    // Small mossy damp patches near doorway & window wall
    [
      [-1.75, 0.05, 0.25, 0.32],
      [0.35, 0.05, 1.55, 0.28],
      [-1.85, 0.05, -1.45, 0.26]
    ].forEach(([mx, my, mz, mr]) => {
      const moss = createToonMesh(new THREE.DodecahedronGeometry(mr, 1).scale(1.3, 0.22, 1.1), pickMossColor(), {
        edgeThreshold: 38
      });
      moss.position.set(mx, my, mz);
      cabinGroup.add(moss);
    });

    // Woven Rustic Burlap Rug in Center of Floor
    const rugGeo = new THREE.BoxGeometry(1.75, 0.016, 1.25);
    const rugMesh = createToonMesh(rugGeo, 0x7c5c43, { edgeThreshold: 24, useGrain: true });
    rugMesh.position.set(-0.05, 0.055, 0.15);
    rugMesh.rotation.y = 0.04;
    cabinGroup.add(rugMesh);

    const rugInner = createToonMesh(new THREE.BoxGeometry(1.48, 0.018, 0.98), 0x5c382c, { noEdge: true });
    rugInner.position.set(-0.05, 0.056, 0.15);
    rugInner.rotation.y = 0.04;
    cabinGroup.add(rugInner);

    // 4 Corner Structural Posts
    const cornerCoords = [
      [-roomW * 0.5, -roomD * 0.5],
      [roomW * 0.5, -roomD * 0.5],
      [-roomW * 0.5, roomD * 0.5],
      [roomW * 0.5, roomD * 0.5]
    ];
    cornerCoords.forEach(([cx, cz]) => {
      const post = createToonMesh(new THREE.BoxGeometry(0.15, wallH + 0.12, 0.15), 0x452e1f, {
        useGrain: true
      });
      post.position.set(cx, wallH * 0.5, cz);
      cabinGroup.add(post);
    });

    // Helper to build horizontal plank walls
    function buildInteriorPlankWall({ width, height, numPlanks, isZAxis = false, cutout = null }) {
      const group = new THREE.Group();
      const plankH = height / numPlanks;

      for (let i = 0; i < numPlanks; i++) {
        const yc = (i + 0.5) * plankH;
        const pH = plankH * randRange(0.88, 0.96);
        const pThick = 0.06;

        if (cutout && yc > cutout.minY && yc < cutout.maxY) {
          const leftSpan = cutout.minU - (-width * 0.5);
          if (leftSpan > 0.06) {
            const geoL = isZAxis ? new THREE.BoxGeometry(pThick, pH, leftSpan) : new THREE.BoxGeometry(leftSpan, pH, pThick);
            const mL = createToonMesh(geoL, pickWoodColor(), { useGrain: true });
            const uL = -width * 0.5 + leftSpan * 0.5;
            mL.position.set(isZAxis ? 0 : uL, yc, isZAxis ? uL : 0);
            group.add(mL);
          }
          const rightSpan = (width * 0.5) - cutout.maxU;
          if (rightSpan > 0.06) {
            const geoR = isZAxis ? new THREE.BoxGeometry(pThick, pH, rightSpan) : new THREE.BoxGeometry(rightSpan, pH, pThick);
            const mR = createToonMesh(geoR, pickWoodColor(), { useGrain: true });
            const uR = cutout.maxU + rightSpan * 0.5;
            mR.position.set(isZAxis ? 0 : uR, yc, isZAxis ? uR : 0);
            group.add(mR);
          }
        } else {
          const geo = isZAxis ? new THREE.BoxGeometry(pThick, pH, width) : new THREE.BoxGeometry(width, pH, pThick);
          const m = createToonMesh(geo, pickWoodColor(), { useGrain: true });
          m.position.set(
            isZAxis ? randRange(-0.008, 0.008) : 0,
            yc,
            isZAxis ? 0 : randRange(-0.008, 0.008)
          );
          group.add(m);
        }
      }
      return group;
    }

    // 6B. Back Wall (Z = -roomD / 2)
    const backWall = buildInteriorPlankWall({
      width: roomW,
      height: wallH,
      numPlanks: 13,
      isZAxis: false
    });
    backWall.position.z = -roomD * 0.5;
    cabinGroup.add(backWall);

    // 6C. Left Wall (X = -roomW / 2) with Rustic Barred Window Cutout (Z: -0.45 to +0.55, Y: 0.95 to 1.72)
    const leftWall = buildInteriorPlankWall({
      width: roomD,
      height: wallH,
      numPlanks: 13,
      isZAxis: true,
      cutout: { minU: -0.45, maxU: 0.55, minY: 0.95, maxY: 1.72 }
    });
    leftWall.position.x = -roomW * 0.5;
    cabinGroup.add(leftWall);

    // Window Frame, Sill, Wooden Bars & Exterior Misty Tree Silhouettes
    const windowGroup = new THREE.Group();
    windowGroup.position.set(-roomW * 0.5, 1.335, 0.05);
    cabinGroup.add(windowGroup);

    const winSill = createToonMesh(new THREE.BoxGeometry(0.18, 0.06, 1.12), 0x4a3121, { useGrain: true });
    winSill.position.set(0.02, -0.38, 0);
    windowGroup.add(winSill);

    const winHeader = createToonMesh(new THREE.BoxGeometry(0.14, 0.06, 1.08), 0x4a3121, { useGrain: true });
    winHeader.position.set(0, 0.38, 0);
    windowGroup.add(winHeader);

    [-0.26, 0.0, 0.26].forEach((bz, idx) => {
      const bar = createToonMesh(
        new THREE.BoxGeometry(0.04, idx === 1 ? 0.55 : 0.74, 0.04),
        pickWoodColor(),
        { useGrain: true }
      );
      bar.position.set(0, idx === 1 ? 0.08 : 0, bz);
      if (idx === 1) bar.rotation.x = 0.24; // Broken middle slat matching exterior hut!
      windowGroup.add(bar);
    });

    // Subtle exterior misty tree silhouette visible outside the window
    const outsideBackdrop = new THREE.Group();
    outsideBackdrop.position.set(-3.4, 1.35, 0.05);
    cabinGroup.add(outsideBackdrop);

    const extTrunk = createToonMesh(new THREE.CylinderGeometry(0.16, 0.22, 3.2, 7), 0x2c3036, { noEdge: true, castShadow: false });
    outsideBackdrop.add(extTrunk);

    const extFoliage = createToonMesh(new THREE.IcosahedronGeometry(1.1, 1), 0x354738, { noEdge: true, castShadow: false });
    extFoliage.position.set(0.2, 1.25, 0.4);
    outsideBackdrop.add(extFoliage);

    // 6D. Cutaway Walls Group (Right Wall & Front Entrance Wall with Ajar Door)
    const cutawayWallsGroup = new THREE.Group();
    cabinGroup.add(cutawayWallsGroup);

    // Right Wall (X = +roomW / 2)
    const rightWall = buildInteriorPlankWall({
      width: roomD,
      height: wallH,
      numPlanks: 13,
      isZAxis: true
    });
    rightWall.position.x = roomW * 0.5;
    cutawayWallsGroup.add(rightWall);

    // Front Wall (Z = +roomD / 2) with Doorway Cutout (X: 0.05 to 0.92, Y: 0 to 1.78)
    const frontWall = buildInteriorPlankWall({
      width: roomW,
      height: wallH,
      numPlanks: 13,
      isZAxis: false,
      cutout: { minU: 0.05, maxU: 0.92, minY: 0.0, maxY: 1.78 }
    });
    frontWall.position.z = roomD * 0.5;
    cutawayWallsGroup.add(frontWall);

    // Front Wooden Door (Slightly Ajar)
    const doorPivot = new THREE.Group();
    doorPivot.position.set(0.08, 0.05, roomD * 0.5);
    doorPivot.rotation.y = -0.45; // Ajar inward
    cutawayWallsGroup.add(doorPivot);

    for (let p = 0; p < 4; p++) {
      const dPlank = createToonMesh(new THREE.BoxGeometry(0.195, 1.72, 0.045), pickWoodColor(), { useGrain: true });
      dPlank.position.set(0.105 + p * 0.2, 0.86, 0);
      doorPivot.add(dPlank);
    }
    [0.35, 1.38].forEach((hy) => {
      const hinge = createToonMesh(new THREE.BoxGeometry(0.26, 0.045, 0.06), 0x4f2e22);
      hinge.position.set(0.12, hy, 0);
      doorPivot.add(hinge);
    });

    // 6E. Exposed Ceiling Timber Rafters & Dusty Cobweb Triangles
    const raftersGroup = new THREE.Group();
    cabinGroup.add(raftersGroup);

    for (let r = -2; r <= 2; r++) {
      const rz = r * 0.88;
      const tieBeam = createToonMesh(new THREE.BoxGeometry(roomW + 0.1, 0.11, 0.11), 0x473020, { useGrain: true });
      tieBeam.position.set(0, wallH + 0.02, rz);
      raftersGroup.add(tieBeam);
    }

    // Hanging Dried Herbs & Garlic Braids suspended from a rafter
    const herbClusterGroup = new THREE.Group();
    herbClusterGroup.position.set(-0.55, wallH - 0.02, -0.88);
    raftersGroup.add(herbClusterGroup);

    for (let h = 0; h < 4; h++) {
      const hx = (h - 1.5) * 0.22;
      const herbBundle = createToonMesh(
        new THREE.ConeGeometry(0.075, 0.34, 6).rotateX(Math.PI),
        h % 2 === 0 ? 0x566b3a : 0x7d653d,
        { edgeThreshold: 32 }
      );
      herbBundle.position.set(hx, -0.22, randRange(-0.04, 0.04));
      herbBundle.rotation.z = randRange(-0.08, 0.08);
      herbClusterGroup.add(herbBundle);
    }

    // Translucent stylized cobweb triangles in upper corners
    const cobwebGeo = new THREE.BufferGeometry();
    const cwVerts = new Float32Array([
      0, 0, 0,
      0.55, 0, 0,
      0, -0.52, 0
    ]);
    cobwebGeo.setAttribute('position', new THREE.BufferAttribute(cwVerts, 3));
    cobwebGeo.computeVertexNormals();

    [
      { x: -roomW * 0.5 + 0.08, y: wallH - 0.04, z: -roomD * 0.5 + 0.08, ry: 0 },
      { x: -roomW * 0.5 + 0.08, y: wallH - 0.04, z: -roomD * 0.5 + 0.08, ry: -Math.PI * 0.5 }
    ].forEach((cw) => {
      const webMesh = createToonMesh(cobwebGeo, 0xd8dee6, {
        noEdge: true,
        castShadow: false,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide
      });
      webMesh.position.set(cw.x, cw.y, cw.z);
      webMesh.rotation.y = cw.ry;
      raftersGroup.add(webMesh);
    });

    // =========================================================================
    // 7. STONE HEARTH / FIREPLACE & GLOWING EMBERS (BACK-RIGHT CORNER)
    // =========================================================================
    const hearthGroup = new THREE.Group();
    hearthGroup.position.set(1.42, 0.05, -1.32);
    cabinGroup.add(hearthGroup);

    // Stone Hearth Base Slab
    const hearthBase = createToonMesh(new THREE.BoxGeometry(1.32, 0.14, 0.96), 0x54575c, {
      edgeThreshold: 24,
      useHullOutline: true,
      hullThickness: 1.02
    });
    hearthBase.position.y = 0.07;
    hearthGroup.add(hearthBase);

    // Left & Right Stone Pillars of Fireplace
    [-0.46, 0.46].forEach((px) => {
      for (let tier = 0; tier < 4; tier++) {
        const stoneBlock = createToonMesh(
          new THREE.BoxGeometry(0.34 + randRange(-0.03, 0.03), 0.22, 0.78 + randRange(-0.04, 0.04)),
          pickStoneColor(),
          { edgeThreshold: 24 }
        );
        stoneBlock.position.set(px + randRange(-0.015, 0.015), 0.25 + tier * 0.22, 0);
        stoneBlock.rotation.y = randRange(-0.04, 0.04);
        hearthGroup.add(stoneBlock);
      }
    });

    // Back Firebox Wall & Heavy Timber Mantel Beam
    const fireboxBack = createToonMesh(new THREE.BoxGeometry(0.68, 0.92, 0.18), 0x2e2c30, { edgeThreshold: 28 });
    fireboxBack.position.set(0, 0.56, -0.32);
    hearthGroup.add(fireboxBack);

    const mantelBeam = createToonMesh(new THREE.BoxGeometry(1.42, 0.14, 0.88), 0x452d1e, { useGrain: true });
    mantelBeam.position.set(0, 1.08, 0.02);
    hearthGroup.add(mantelBeam);

    // Tapered Stone Hood & Blackened Iron Stovepipe Chimney
    const stoneHood = createToonMesh(new THREE.CylinderGeometry(0.24, 0.62, 0.68, 6), 0x595c61, {
      edgeThreshold: 24
    });
    stoneHood.position.set(0, 1.48, -0.05);
    stoneHood.rotation.y = Math.PI / 6;
    hearthGroup.add(stoneHood);

    const stovepipe = createToonMesh(new THREE.CylinderGeometry(0.14, 0.16, 0.75, 9), 0x302d30, {
      edgeThreshold: 28
    });
    stovepipe.position.set(0, 2.08, -0.05);
    hearthGroup.add(stovepipe);

    // Charred Firewood Logs & Glowing Embers inside Hearth
    const emberPile = createToonMesh(
      new THREE.DodecahedronGeometry(0.28, 1).scale(1.3, 0.35, 1.0),
      0xff5500,
      {
        emissive: 0xff3b00,
        emissiveIntensity: 2.2,
        noEdge: true,
        castShadow: false
      }
    );
    emberPile.position.set(0, 0.18, 0.04);
    hearthGroup.add(emberPile);

    [
      { x: -0.08, y: 0.24, z: 0.06, ry: 0.4, rz: 0.15 },
      { x: 0.1, y: 0.25, z: 0.02, ry: -0.5, rz: -0.18 },
      { x: 0.0, y: 0.31, z: 0.04, ry: 1.2, rz: 0.22 }
    ].forEach((lg) => {
      const log = createToonMesh(new THREE.CylinderGeometry(0.055, 0.062, 0.56, 6).rotateZ(Math.PI * 0.5), 0x2b201b, {
        edgeThreshold: 28
      });
      log.position.set(lg.x, lg.y, lg.z);
      log.rotation.set(0, lg.ry, lg.rz);
      hearthGroup.add(log);
    });

    // Stylized Toon Flame Tongues inside Hearth
    const hearthFlames = [];
    for (let f = 0; f < 4; f++) {
      const flame = createToonMesh(
        new THREE.ConeGeometry(0.075 - f * 0.01, 0.26 + f * 0.03, 6),
        f % 2 === 0 ? 0xffae2b : 0xff6219,
        {
          emissive: 0xff5900,
          emissiveIntensity: 2.6,
          noEdge: true,
          castShadow: false
        }
      );
      flame.position.set((f - 1.5) * 0.09, 0.32, 0.04 + (f % 2) * 0.03);
      hearthGroup.add(flame);
      hearthFlames.push({ mesh: flame, phase: f * 1.4 });
    }

    // Stacked Split Firewood Logs beside the Hearth
    const hearthWoodpile = new THREE.Group();
    hearthWoodpile.position.set(1.88, 0.05, -0.45);
    cabinGroup.add(hearthWoodpile);

    [3, 2].forEach((count, row) => {
      for (let c = 0; c < count; c++) {
        const log = createToonMesh(new THREE.CylinderGeometry(0.065, 0.07, 0.62, 6).rotateZ(Math.PI * 0.5), pickWoodColor(), {
          useGrain: true
        });
        log.position.set(0, 0.07 + row * 0.12, (c - (count - 1) * 0.5) * 0.14);
        hearthWoodpile.add(log);
      }
    });

    // =========================================================================
    // 8. HERO WOODEN WORK DESK WITH ANTIQUE BOOK, WAX-SEALED LETTER & LANTERN
    // =========================================================================
    const deskGroup = new THREE.Group();
    deskGroup.position.set(-1.42, 0.05, 0.15);
    cabinGroup.add(deskGroup);

    const deskW = 1.05;
    const deskD = 1.62;
    const deskH = 0.76;

    // Thick Weathered Tabletop Planks
    for (let p = 0; p < 4; p++) {
      const plank = createToonMesh(new THREE.BoxGeometry(deskW * 0.245, 0.065, deskD), pickWoodColor(), {
        useGrain: true
      });
      plank.position.set(-deskW * 0.375 + p * (deskW * 0.25), deskH, 0);
      deskGroup.add(plank);
    }

    // 4 Sturdy Wooden Desk Legs & Stretcher Rails
    [
      [-deskW * 0.42, -deskD * 0.42],
      [deskW * 0.42, -deskD * 0.42],
      [-deskW * 0.42, deskD * 0.42],
      [deskW * 0.42, deskD * 0.42]
    ].forEach(([lx, lz]) => {
      const leg = createToonMesh(new THREE.BoxGeometry(0.085, deskH - 0.02, 0.085), 0x4d3424, { useGrain: true });
      leg.position.set(lx, (deskH - 0.02) * 0.5, lz);
      deskGroup.add(leg);
    });

    // Wooden Stool tucked slightly beside the desk
    const stoolGroup = new THREE.Group();
    stoolGroup.position.set(0.68, 0.0, 0.12);
    stoolGroup.rotation.y = 0.32;
    deskGroup.add(stoolGroup);

    const stoolSeat = createToonMesh(new THREE.CylinderGeometry(0.24, 0.25, 0.055, 10), pickWoodColor(), {
      useGrain: true
    });
    stoolSeat.position.y = 0.46;
    stoolGroup.add(stoolSeat);

    for (let s = 0; s < 3; s++) {
      const ang = (s / 3) * Math.PI * 2;
      const sLeg = createToonMesh(new THREE.CylinderGeometry(0.025, 0.032, 0.47, 6), 0x4d3424);
      sLeg.position.set(Math.cos(ang) * 0.15, 0.23, Math.sin(ang) * 0.15);
      sLeg.rotation.z = -Math.cos(ang) * 0.12;
      sLeg.rotation.x = Math.sin(ang) * 0.12;
      stoolGroup.add(sLeg);
    }

    const deskTopY = deskH + 0.033;

    // -------------------------------------------------------------------------
    // 8A. MINIATURE ANTIQUE BOOK (GRIMOIRE) ON THE DESK
    // -------------------------------------------------------------------------
    const miniBookGroup = new THREE.Group();
    miniBookGroup.position.set(-0.14, deskTopY, 0.36);
    miniBookGroup.rotation.y = 0.28;
    deskGroup.add(miniBookGroup);

    const bW = 0.36;
    const bD = 0.46;
    const bH = 0.085;

    const bookCover = createToonMesh(new THREE.BoxGeometry(bW, bH, bD), 0x5c231c, { edgeThreshold: 24 });
    bookCover.position.y = bH * 0.5;
    miniBookGroup.add(bookCover);

    const bookPages = createToonMesh(new THREE.BoxGeometry(bW - 0.03, bH - 0.022, bD - 0.03), 0xdfd0b2, { noEdge: true });
    bookPages.position.set(0.015, bH * 0.5, 0);
    miniBookGroup.add(bookPages);

    // Brass Astrolabe Medallion & Corner Guards on Book Cover
    const bookRing = createToonMesh(
      new THREE.TorusGeometry(0.085, 0.008, 6, 14).rotateX(Math.PI * 0.5),
      0xc99a3e,
      { noEdge: true }
    );
    bookRing.position.set(0.01, bH + 0.004, 0);
    miniBookGroup.add(bookRing);

    const bookGem = createToonMesh(new THREE.SphereGeometry(0.022, 8, 6), 0xb82525, { noEdge: true });
    bookGem.position.set(0.01, bH + 0.006, 0);
    miniBookGroup.add(bookGem);

    // -------------------------------------------------------------------------
    // 8B. ANCIENT PARCHMENT LETTER WITH RED WAX SEAL ON THE DESK
    // -------------------------------------------------------------------------
    const deskLetterGroup = new THREE.Group();
    deskLetterGroup.position.set(0.18, deskTopY + 0.004, 0.02);
    deskLetterGroup.rotation.y = -0.16;
    deskGroup.add(deskLetterGroup);

    const letterPlaneGeo = new THREE.PlaneGeometry(0.38, 0.48);
    letterPlaneGeo.rotateX(-Math.PI * 0.5);
    const letterMat = new THREE.MeshToonMaterial({
      map: deskLetterTex,
      gradientMap: toonGradientMap
    });
    const letterMesh = new THREE.Mesh(letterPlaneGeo, letterMat);
    letterMesh.receiveShadow = true;
    deskLetterGroup.add(letterMesh);

    const letterBorder = new THREE.LineSegments(new THREE.EdgesGeometry(letterPlaneGeo, 20), inkLineMaterial);
    letterBorder.visible = showOutlines;
    letterMesh.add(letterBorder);
    inkOutlineObjects.push(letterBorder);

    // Red Wax Seal on bottom-right corner of the parchment
    const deskWaxSeal = createToonMesh(new THREE.CylinderGeometry(0.042, 0.048, 0.012, 12), 0x9e1b1b, {
      edgeThreshold: 30
    });
    deskWaxSeal.position.set(0.11, 0.006, 0.16);
    deskLetterGroup.add(deskWaxSeal);

    // Ink Bottle & Feather Quill beside the letter
    const inkBottle = createToonMesh(new THREE.CylinderGeometry(0.032, 0.048, 0.08, 9), 0x263545, {
      edgeThreshold: 26
    });
    inkBottle.position.set(0.32, deskTopY + 0.04, -0.32);
    deskGroup.add(inkBottle);

    const quillPlume = createToonMesh(new THREE.BoxGeometry(0.04, 0.24, 0.006), 0xf2e7d0, { noEdge: true });
    quillPlume.position.set(0.34, deskTopY + 0.16, -0.32);
    quillPlume.rotation.set(0.2, 0.3, -0.35);
    deskGroup.add(quillPlume);

    // -------------------------------------------------------------------------
    // 8C. FLICKERING BRASS OIL LANTERN ON THE DESK
    // -------------------------------------------------------------------------
    const deskLanternGroup = new THREE.Group();
    deskLanternGroup.position.set(0.28, deskTopY, -0.52);
    deskGroup.add(deskLanternGroup);

    const lFoot = createToonMesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 9), 0x4f3a2c, { edgeThreshold: 26 });
    lFoot.position.y = 0.025;
    deskLanternGroup.add(lFoot);

    const lGlass = createToonMesh(new THREE.CylinderGeometry(0.072, 0.068, 0.17, 9), 0xffb84d, {
      emissive: 0xff8811,
      emissiveIntensity: 2.4,
      noEdge: true,
      castShadow: false
    });
    lGlass.position.y = 0.135;
    deskLanternGroup.add(lGlass);

    const lHood = createToonMesh(new THREE.ConeGeometry(0.115, 0.095, 9), 0x4f3a2c, { edgeThreshold: 26 });
    lHood.position.y = 0.26;
    deskLanternGroup.add(lHood);

    // =========================================================================
    // 9. RUSTIC WOODEN COT / BED, WALL SHELVES & STORAGE PROPS
    // =========================================================================

    // 9A. Creaky Wooden Bed / Dipan (Back-Left Corner)
    const cotGroup = new THREE.Group();
    cotGroup.position.set(-1.32, 0.05, -1.25);
    cabinGroup.add(cotGroup);

    const cotW = 1.56;
    const cotD = 0.92;
    const cotH = 0.42;

    // 4 Bed Posts
    [
      [-cotW * 0.46, -cotD * 0.44, 0.78],
      [cotW * 0.46, -cotD * 0.44, 0.62],
      [-cotW * 0.46, cotD * 0.44, 0.78],
      [cotW * 0.46, cotD * 0.44, 0.62]
    ].forEach(([bx, bz, bh]) => {
      const post = createToonMesh(new THREE.BoxGeometry(0.08, bh, 0.08), 0x4d3424, { useGrain: true });
      post.position.set(bx, bh * 0.5, bz);
      cotGroup.add(post);
    });

    // Headboard & Bed Frame
    const headboard = createToonMesh(new THREE.BoxGeometry(0.06, 0.34, cotD), pickWoodColor(), { useGrain: true });
    headboard.position.set(-cotW * 0.46, 0.56, 0);
    cotGroup.add(headboard);

    const bedFrame = createToonMesh(new THREE.BoxGeometry(cotW, 0.1, cotD), 0x593d2b, { useGrain: true });
    bedFrame.position.y = cotH;
    cotGroup.add(bedFrame);

    // Straw Mattress & Patched Woven Blanket
    const mattress = createToonMesh(new THREE.BoxGeometry(cotW - 0.1, 0.14, cotD - 0.08), 0xc7b28a, {
      edgeThreshold: 28,
      useHullOutline: true,
      hullThickness: 1.02
    });
    mattress.position.y = cotH + 0.11;
    cotGroup.add(mattress);

    const blanket = createToonMesh(new THREE.BoxGeometry(cotW * 0.66, 0.155, cotD - 0.05), 0x4f6348, {
      edgeThreshold: 28
    });
    blanket.position.set(cotW * 0.14, cotH + 0.115, 0);
    cotGroup.add(blanket);

    // Patchwork square on blanket
    const quiltPatch = createToonMesh(new THREE.BoxGeometry(0.26, 0.015, 0.24), 0x874534, { noEdge: true });
    quiltPatch.position.set(cotW * 0.12, cotH + 0.195, 0.14);
    quiltPatch.rotation.y = 0.12;
    cotGroup.add(quiltPatch);

    // Lumpy Pillow
    const pillow = createToonMesh(
      new THREE.DodecahedronGeometry(0.22, 1).scale(0.85, 0.42, 1.35),
      0xd9ccb4,
      {
        edgeThreshold: 34,
        useHullOutline: true,
        hullThickness: 1.03
      }
    );
    pillow.position.set(-cotW * 0.31, cotH + 0.22, 0);
    cotGroup.add(pillow);

    // 9B. Wall Wooden Shelf above Back Wall with Clay Jars & Dusty Bottles
    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(0.05, 1.52, -roomD * 0.5 + 0.16);
    cabinGroup.add(shelfGroup);

    const shelfBoard = createToonMesh(new THREE.BoxGeometry(1.18, 0.045, 0.26), pickWoodColor(), { useGrain: true });
    shelfGroup.add(shelfBoard);

    [-0.44, 0.44].forEach((bx) => {
      const bracket = createToonMesh(new THREE.BoxGeometry(0.045, 0.18, 0.22), 0x452e1e);
      bracket.position.set(bx, -0.1, -0.02);
      shelfGroup.add(bracket);
    });

    // Clay Jars & Glass Bottles on Shelf
    const jar1 = createToonMesh(new THREE.CylinderGeometry(0.075, 0.095, 0.22, 10), 0x754d38, {
      edgeThreshold: 30,
      useHullOutline: true,
      hullThickness: 1.03
    });
    jar1.position.set(-0.34, 0.13, 0);
    shelfGroup.add(jar1);

    const bottle1 = createToonMesh(new THREE.CylinderGeometry(0.035, 0.065, 0.26, 9), 0x3b594e, {
      edgeThreshold: 30
    });
    bottle1.position.set(-0.12, 0.15, 0.02);
    shelfGroup.add(bottle1);

    const stackedBooksShelf = createToonMesh(new THREE.BoxGeometry(0.26, 0.12, 0.2), 0x5c2e24, { edgeThreshold: 24 });
    stackedBooksShelf.position.set(0.24, 0.08, 0);
    shelfGroup.add(stackedBooksShelf);

    // 9C. Storage Barrel & Old Broom in Front-Left Corner
    const barrel = createToonMesh(new THREE.CylinderGeometry(0.26, 0.24, 0.62, 12), 0x63442e, {
      edgeThreshold: 30,
      useGrain: true,
      useHullOutline: true,
      hullThickness: 1.028
    });
    barrel.position.set(-1.72, 0.36, 1.42);
    cabinGroup.add(barrel);

    // Iron hoops around barrel
    [0.18, 0.54].forEach((hy) => {
      const hoop = createToonMesh(
        new THREE.TorusGeometry(0.258, 0.012, 6, 16).rotateX(Math.PI * 0.5),
        0x363230,
        { noEdge: true }
      );
      hoop.position.set(-1.72, hy, 1.42);
      cabinGroup.add(hoop);
    });

    // Old Straw Broom leaning near the front wall
    const broomGroup = new THREE.Group();
    broomGroup.position.set(-1.25, 0.05, 1.62);
    broomGroup.rotation.set(-0.18, 0.2, 0.14);
    cabinGroup.add(broomGroup);

    const broomHandle = createToonMesh(new THREE.CylinderGeometry(0.018, 0.022, 1.35, 7), 0x6b4b35);
    broomHandle.position.y = 0.72;
    broomGroup.add(broomHandle);

    const broomBristles = createToonMesh(new THREE.ConeGeometry(0.14, 0.36, 8), 0x9c824c, { edgeThreshold: 30 });
    broomBristles.position.y = 0.18;
    broomGroup.add(broomBristles);

    // =========================================================================
    // 10. ATMOSPHERIC VOLUMETRIC WINDOW LIGHT SHAFTS, SMOKE & FLOATING DUST
    // =========================================================================

    // 10A. Stylized Translucent Sun/Moon Light Shafts entering Left Window
    const shaftMat = new THREE.MeshBasicMaterial({
      color: currentMood.shaftColor,
      transparent: true,
      opacity: currentMood.shaftOpacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });

    const shaftGeo = new THREE.ConeGeometry(0.85, 3.1, 4, 1, true);
    const windowLightShaft = new THREE.Mesh(shaftGeo, shaftMat);
    windowLightShaft.position.set(-1.05, 0.85, 0.12);
    windowLightShaft.rotation.set(0.18, 0.25, -0.78);
    cabinGroup.add(windowLightShaft);

    // 10B. Rising Stylized Toon Smoke Wisps inside Hearth Hood
    const hearthSmokePuffs = [];
    const smokeGeo = new THREE.IcosahedronGeometry(0.08, 1);
    for (let s = 0; s < 8; s++) {
      const puff = createToonMesh(smokeGeo, 0xcbd2d9, {
        noEdge: true,
        castShadow: false,
        transparent: true,
        opacity: 0.45
      });
      const prog = s / 8;
      puff.position.set(1.42, 0.38 + prog * 0.95, -1.28);
      root.add(puff);
      hearthSmokePuffs.push({ mesh: puff, progress: prog, speed: randRange(0.28, 0.38) });
    }

    // 10C. Floating Dust Motes & Hearth Embers
    const dustCount = 55;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustSeeds = [];

    for (let i = 0; i < dustCount; i++) {
      const dx = randRange(-1.95, 1.95);
      const dy = randRange(0.25, 2.15);
      const dz = randRange(-1.65, 1.65);
      dustPositions[i * 3] = dx;
      dustPositions[i * 3 + 1] = dy;
      dustPositions[i * 3 + 2] = dz;
      dustSeeds.push({
        baseX: dx,
        baseY: dy,
        baseZ: dz,
        phase: randRange(0, Math.PI * 2),
        speed: randRange(0.45, 1.15),
        amp: randRange(0.08, 0.22)
      });
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

    const dustMat = new THREE.PointsMaterial({
      color: 0xffe49e,
      size: 0.042,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    root.add(dustParticles);

  cutawayWallsGroup.visible = false;
  interiorRefs = { deskLanternLight, hearthFireLight, lGlass, hearthFlames, hearthSmokePuffs, dustSeeds, dustGeo };
  return root;
}

export function getInteriorAnimated() {
  return interiorRefs;
}
