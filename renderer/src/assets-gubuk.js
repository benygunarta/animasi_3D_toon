// GENERATED oleh scripts/extract-sources.mjs dari references/gubuk_tua_3d_toon_shader.html.
// Set tunggal diorama gubuk tua di atas pulau tanah: platform panggung, dinding papan miring
// dengan pintu ajar & jendela rusak, atap seng patchwork, lentera minyak (PointLight), tempayan,
// pagar, pohon bengkok, asap cerobong, dan kunang-kunang — builder disalin apa adanya;
// helper material diadaptasi ke sistem bersama skill (gradientMap 3-langkah + outlineMat controller).
// Mode mood sore/malam/pagi dan orbit kamera file sumber tidak ikut — suasana adegan lewat rig
// lighting controller; animasi lentera/asap/kunang diterapkan ulang sebagai fungsi t murni di controller.
import * as THREE from 'three';

let sharedGradientMap = null;
let sharedOutlineMat = null;
let grainMap = null;
let gubukRefs = null;
const lanternLight = new THREE.PointLight(0xff922b, 3.4, 7.5, 1.6);

export function setGubukMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
  if (!grainMap) grainMap = createStylizedGrainTexture();
}

function createToonMesh(geometry, colorHex, options = {}) {
  const {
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
    map: useGrain ? grainMap : null,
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
    let rand = createRNG(1337);
    const randRange = (min, max) => min + rand() * (max - min);

    // =========================================================================
    // 2. SCENE, RENDERER, CAMERA & ORBIT CONTROLS
    // =========================================================================

function createStylizedGrainTexture() {
      const size = 128;
      const data = new Uint8Array(size * size * 4);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const streak = Math.sin(y * 0.45 + Math.sin(x * 0.12) * 2.5) * 0.5 + 0.5;
          const grain = (Math.sin(x * 1.7 + y * 0.15) * 0.5 + 0.5) * 0.25;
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
    grainMap = createStylizedGrainTexture();

// Color Palette Helpers (Weathered Wood, Rust, Moss, Stone)
    const WOOD_PALETTE = [0x6e4d37, 0x5c3f2c, 0x7b583f, 0x4f3829, 0x856248, 0x634735];
    const RUST_PALETTE = [0x6d4332, 0x563930, 0x7c4c36, 0x483834, 0x5f4b3e];
    const MOSS_PALETTE = [0x4b6836, 0x5c7c3e, 0x3b542b, 0x6d8c47];
    const STONE_PALETTE = [0x686b6e, 0x55585c, 0x787b7e, 0x4a4d50];

    const pickWoodColor = () => WOOD_PALETTE[Math.floor(rand() * WOOD_PALETTE.length)];
    const pickRustColor = () => RUST_PALETTE[Math.floor(rand() * RUST_PALETTE.length)];
    const pickMossColor = () => MOSS_PALETTE[Math.floor(rand() * MOSS_PALETTE.length)];
    const pickStoneColor = () => STONE_PALETTE[Math.floor(rand() * STONE_PALETTE.length)];

    // =========================================================================

export function buildGubukTua() {
  rand = createRNG(1337);
  const root = new THREE.Group();

// 5. BUILD THE DIORAMA BASE & TERRAIN (Mossy Earth, Rocks, Steps)
    // =========================================================================
    const worldGroup = new THREE.Group();
    root.add(worldGroup);

    // Layered cylindrical/octagonal stylized diorama island base
    const baseDirtGeo = new THREE.CylinderGeometry(6.8, 6.2, 0.85, 18);
    const baseDirt = createToonMesh(baseDirtGeo, 0x47382b, { edgeThreshold: 32, useGrain: true });
    baseDirt.position.y = -0.45;
    worldGroup.add(baseDirt);

    const baseStoneRimGeo = new THREE.CylinderGeometry(6.35, 5.9, 0.45, 18);
    const baseStoneRim = createToonMesh(baseStoneRimGeo, 0x3b3e42, { edgeThreshold: 32 });
    baseStoneRim.position.y = -0.95;
    worldGroup.add(baseStoneRim);

    // Mossy grass top cap with slight organic vertex displacement
    const grassTopGeo = new THREE.CylinderGeometry(6.95, 6.85, 0.28, 24, 1);
    const posAttr = grassTopGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      if (vy > 0) {
        const bump = Math.sin(vx * 0.9) * Math.cos(vz * 0.9) * 0.08 + randRange(-0.03, 0.03);
        posAttr.setY(i, vy + bump);
      }
    }
    grassTopGeo.computeVertexNormals();
    const grassTop = createToonMesh(grassTopGeo, 0x486434, { edgeThreshold: 35 });
    grassTop.position.y = 0.02;
    worldGroup.add(grassTop);

    // Mossy mounds around stilts
    for (let i = 0; i < 14; i++) {
      const mRadius = randRange(0.55, 1.35);
      const moundGeo = new THREE.DodecahedronGeometry(mRadius, 1);
      moundGeo.scale(1.2, 0.35, 1.1);
      const mound = createToonMesh(moundGeo, pickMossColor(), {
        edgeThreshold: 38,
        useHullOutline: true,
        hullThickness: 1.03
      });
      const angle = randRange(0, Math.PI * 2);
      const dist = randRange(1.2, 5.4);
      mound.position.set(Math.cos(angle) * dist, 0.08, Math.sin(angle) * dist);
      mound.rotation.y = randRange(0, Math.PI);
      worldGroup.add(mound);
    }

    // Cracked rocks scattered around the diorama
    function createStylizedRock(scale = 1) {
      const rockGeo = new THREE.DodecahedronGeometry(0.45 * scale, 1);
      const p = rockGeo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        p.setX(i, p.getX(i) * randRange(0.82, 1.2));
        p.setY(i, p.getY(i) * randRange(0.65, 1.05));
        p.setZ(i, p.getZ(i) * randRange(0.82, 1.2));
      }
      rockGeo.computeVertexNormals();
      return createToonMesh(rockGeo, pickStoneColor(), {
        edgeThreshold: 24,
        useHullOutline: true,
        hullThickness: 1.04
      });
    }

    const rockCoords = [
      [-3.4, 0.22, 2.8, 1.35],
      [-2.9, 0.16, 3.4, 0.8],
      [3.6, 0.24, 2.2, 1.2],
      [4.1, 0.15, -1.8, 1.0],
      [-4.2, 0.2, -2.1, 1.4],
      [1.8, 0.14, 4.3, 0.75],
      [-1.4, 0.15, 4.5, 0.85]
    ];
    rockCoords.forEach(([rx, ry, rz, rs]) => {
      const rock = createStylizedRock(rs);
      rock.position.set(rx, ry, rz);
      rock.rotation.set(randRange(-0.2, 0.2), randRange(0, Math.PI), randRange(-0.2, 0.2));
      worldGroup.add(rock);
    });

    // =========================================================================
    // 6. ELEVATED WOODEN STILT PLATFORM & CROOKED TIMBER STRUCTURE
    // =========================================================================
    const hutGroup = new THREE.Group();
    worldGroup.add(hutGroup);

    const deckY = 0.92; // Elevated stilt platform height

    // 9 Weathered Wooden Stilts supporting the main cabin + front porch
    const stiltPositions = [
      // Back row (z = -1.65)
      [-1.85, -1.65], [0.0, -1.65], [1.85, -1.65],
      // Mid row (z = 0.35 - front wall of cabin)
      [-1.85, 0.35], [0.0, 0.35], [1.85, 0.35],
      // Front porch row (z = 1.65)
      [-1.85, 1.65], [1.85, 1.65]
    ];

    stiltPositions.forEach(([sx, sz]) => {
      const stiltGeo = new THREE.CylinderGeometry(0.11, 0.13, deckY + 0.18, 7);
      const stilt = createToonMesh(stiltGeo, pickWoodColor(), {
        edgeThreshold: 28,
        useGrain: true
      });
      stilt.position.set(sx, (deckY - 0.05) * 0.5, sz);
      // Slight aged tilt
      stilt.rotation.z = randRange(-0.045, 0.045);
      stilt.rotation.x = randRange(-0.04, 0.04);
      hutGroup.add(stilt);

      // Stone footing pad under each stilt
      const padGeo = new THREE.CylinderGeometry(0.19, 0.23, 0.16, 7);
      const pad = createToonMesh(padGeo, pickStoneColor(), { edgeThreshold: 28 });
      pad.position.set(sx, 0.12, sz);
      hutGroup.add(pad);
    });

    // Diagonal cross-bracing timbers under the platform
    const braceSpecs = [
      { x: -1.85, z: -0.65, rotX: 0.58, rotZ: 0 },
      { x: 1.85, z: -0.65, rotX: -0.58, rotZ: 0 },
      { x: -0.9, z: 1.65, rotX: 0, rotZ: 0.62 },
      { x: 0.9, z: 1.65, rotX: 0, rotZ: -0.62 }
    ];
    braceSpecs.forEach((b) => {
      const braceGeo = new THREE.BoxGeometry(0.08, 1.15, 0.08);
      const brace = createToonMesh(braceGeo, pickWoodColor(), { useGrain: true });
      brace.position.set(b.x, 0.48, b.z);
      brace.rotation.set(b.rotX, 0, b.rotZ);
      hutGroup.add(brace);
    });

    // Main horizontal support beams under floorboards
    [-1.8, 0, 1.8].forEach((bx) => {
      const beamGeo = new THREE.BoxGeometry(0.14, 0.16, 3.65);
      const beam = createToonMesh(beamGeo, 0x4d3525, { useGrain: true });
      beam.position.set(bx, deckY - 0.08, 0.0);
      hutGroup.add(beam);
    });

    // Individual uneven overlapping/gapped deck floorboards
    const deckStartZ = -1.78;
    const deckEndZ = 1.78;
    const numDeckBoards = 17;
    const boardSpanZ = (deckEndZ - deckStartZ) / numDeckBoards;

    for (let i = 0; i < numDeckBoards; i++) {
      const bw = 3.92 + randRange(-0.08, 0.08);
      const bd = boardSpanZ * randRange(0.84, 0.94);
      const boardGeo = new THREE.BoxGeometry(bw, 0.065, bd);
      const board = createToonMesh(boardGeo, pickWoodColor(), { useGrain: true });
      board.position.set(
        randRange(-0.04, 0.04),
        deckY + 0.02 + randRange(-0.008, 0.01),
        deckStartZ + (i + 0.5) * boardSpanZ
      );
      board.rotation.y = randRange(-0.015, 0.015);
      board.rotation.z = randRange(-0.008, 0.008);
      hutGroup.add(board);
    }

    // Crooked Wooden & Stone Porch Steps leading up to front deck (z = 1.8 to 2.95)
    for (let s = 0; s < 3; s++) {
      const stepY = 0.24 + s * 0.23;
      const stepZ = 2.65 - s * 0.34;
      const stepGeo = new THREE.BoxGeometry(1.18 + randRange(-0.05, 0.05), 0.09, 0.28);
      const stepMesh = createToonMesh(stepGeo, pickWoodColor(), { useGrain: true });
      stepMesh.position.set(0.38 + randRange(-0.03, 0.03), stepY, stepZ);
      stepMesh.rotation.z = randRange(-0.035, 0.035);
      stepMesh.rotation.y = randRange(-0.03, 0.03);
      hutGroup.add(stepMesh);
    }
    // Side stringers for stairs
    [-0.16, 0.92].forEach((sx) => {
      const stringerGeo = new THREE.BoxGeometry(0.08, 0.14, 1.25);
      const stringer = createToonMesh(stringerGeo, 0x4f3626, { useGrain: true });
      stringer.position.set(sx, 0.45, 2.28);
      stringer.rotation.x = 0.62;
      hutGroup.add(stringer);
    });

    // =========================================================================
    // 7. CROOKED HUT WALLS, WARPED POSTS, AJAR DOOR & BROKEN WINDOW
    // =========================================================================
    const cabinGroup = new THREE.Group();
    cabinGroup.position.set(0, deckY + 0.05, -0.65);
    // Subtle overall lean to the old structure for strong stylized character
    cabinGroup.rotation.z = 0.018;
    hutGroup.add(cabinGroup);

    const cabinW = 3.55;
    const cabinD = 2.05;
    const wallHLeft = 2.18;
    const wallHRight = 2.04; // Asymmetric sagging roofline!

    // 4 Corner Timber Posts (slightly crooked)
    const cornerPosts = [
      { x: -cabinW / 2, z: -cabinD / 2, h: wallHLeft + 0.15, rz: 0.025, rx: -0.02 },
      { x: cabinW / 2, z: -cabinD / 2, h: wallHRight + 0.15, rz: -0.03, rx: -0.015 },
      { x: -cabinW / 2, z: cabinD / 2, h: wallHLeft + 0.15, rz: 0.02, rx: 0.025 },
      { x: cabinW / 2, z: cabinD / 2, h: wallHRight + 0.15, rz: -0.025, rx: 0.02 }
    ];
    cornerPosts.forEach((cp) => {
      const postGeo = new THREE.BoxGeometry(0.14, cp.h, 0.14);
      const post = createToonMesh(postGeo, 0x4a3323, { useGrain: true });
      post.position.set(cp.x, cp.h * 0.5, cp.z);
      post.rotation.set(cp.rx, 0, cp.rz);
      cabinGroup.add(post);
    });

    // Dark interior backing box so gaps between planks show deep shadow instead of sky
    const innerCoreGeo = new THREE.BoxGeometry(cabinW - 0.14, 1.95, cabinD - 0.14);
    const innerCore = createToonMesh(innerCoreGeo, 0x161210, {
      noEdge: true,
      castShadow: false
    });
    innerCore.position.set(0, 0.98, 0);
    cabinGroup.add(innerCore);

    /**
     * Helper to generate a weathered horizontal plank wall with optional window/door cutouts
     */
    function buildPlankWall({
      width,
      heightLeft,
      heightRight,
      numPlanks,
      isZAxis = false, // false = wall spans X (front/back), true = wall spans Z (left/right)
      cutout = null // { minU, maxU, minY, maxY } in local wall coordinates
    }) {
      const wallGroup = new THREE.Group();
      const maxH = Math.max(heightLeft, heightRight);
      const plankH = maxH / numPlanks;

      for (let i = 0; i < numPlanks; i++) {
        const yCenter = (i + 0.5) * plankH;
        const pH = plankH * randRange(0.86, 0.97);
        const pThick = 0.055;

        // Check if plank intersects cutout (doorway or window opening)
        if (cutout && yCenter > cutout.minY && yCenter < cutout.maxY) {
          // Left segment of plank before cutout
          const leftSpan = cutout.minU - (-width / 2);
          if (leftSpan > 0.08) {
            const geoL = isZAxis
              ? new THREE.BoxGeometry(pThick, pH, leftSpan)
              : new THREE.BoxGeometry(leftSpan, pH, pThick);
            const meshL = createToonMesh(geoL, pickWoodColor(), { useGrain: true });
            const uPosL = -width / 2 + leftSpan / 2;
            meshL.position.set(
              isZAxis ? randRange(-0.012, 0.012) : uPosL,
              yCenter,
              isZAxis ? uPosL : randRange(-0.012, 0.012)
            );
            meshL.rotation.z = randRange(-0.012, 0.012);
            wallGroup.add(meshL);
          }

          // Right segment of plank after cutout
          const rightSpan = (width / 2) - cutout.maxU;
          if (rightSpan > 0.08) {
            const geoR = isZAxis
              ? new THREE.BoxGeometry(pThick, pH, rightSpan)
              : new THREE.BoxGeometry(rightSpan, pH, pThick);
            const meshR = createToonMesh(geoR, pickWoodColor(), { useGrain: true });
            const uPosR = cutout.maxU + rightSpan / 2;
            meshR.position.set(
              isZAxis ? randRange(-0.012, 0.012) : uPosR,
              yCenter,
              isZAxis ? uPosR : randRange(-0.012, 0.012)
            );
            meshR.rotation.z = randRange(-0.012, 0.012);
            wallGroup.add(meshR);
          }
        } else {
          // Full-span plank
          const span = width + randRange(-0.04, 0.05);
          const geo = isZAxis
            ? new THREE.BoxGeometry(pThick, pH, span)
            : new THREE.BoxGeometry(span, pH, pThick);
          const mesh = createToonMesh(geo, pickWoodColor(), { useGrain: true });
          mesh.position.set(
            isZAxis ? randRange(-0.014, 0.014) : randRange(-0.02, 0.02),
            yCenter,
            isZAxis ? randRange(-0.02, 0.02) : randRange(-0.014, 0.014)
          );
          // Slight warp/tilt per board
          if (isZAxis) {
            mesh.rotation.x = randRange(-0.016, 0.016);
          } else {
            mesh.rotation.z = randRange(-0.016, 0.016);
          }
          wallGroup.add(mesh);
        }
      }
      return wallGroup;
    }

    // Back Wall (z = -cabinD / 2)
    const backWall = buildPlankWall({
      width: cabinW,
      heightLeft: wallHLeft,
      heightRight: wallHRight,
      numPlanks: 12,
      isZAxis: false
    });
    backWall.position.z = -cabinD / 2;
    cabinGroup.add(backWall);

    // Front Wall (z = +cabinD / 2) with Doorway Cutout (x: 0.05 to 0.85, y: 0 to 1.62)
    // and Window Cutout (x: -1.32 to -0.58, y: 0.85 to 1.52)
    const frontWallGroup = new THREE.Group();
    frontWallGroup.position.z = cabinD / 2;
    cabinGroup.add(frontWallGroup);

    const numFrontPlanks = 12;
    const fPlankH = 2.08 / numFrontPlanks;
    for (let i = 0; i < numFrontPlanks; i++) {
      const yc = (i + 0.5) * fPlankH;
      const pH = fPlankH * randRange(0.86, 0.96);
      const segments = [];

      const inWinY = yc > 0.84 && yc < 1.52;
      const inDoorY = yc < 1.62;

      if (!inWinY && !inDoorY) {
        segments.push([-cabinW / 2, cabinW / 2]);
      } else if (inWinY && inDoorY) {
        segments.push([-cabinW / 2, -1.32]);
        segments.push([-0.58, 0.05]);
        segments.push([0.85, cabinW / 2]);
      } else if (inDoorY && !inWinY) {
        segments.push([-cabinW / 2, 0.05]);
        segments.push([0.85, cabinW / 2]);
      }

      segments.forEach(([x0, x1]) => {
        const w = x1 - x0;
        if (w > 0.05) {
          const geo = new THREE.BoxGeometry(w, pH, 0.055);
          const m = createToonMesh(geo, pickWoodColor(), { useGrain: true });
          m.position.set((x0 + x1) * 0.5, yc, randRange(-0.012, 0.012));
          m.rotation.z = randRange(-0.014, 0.014);
          frontWallGroup.add(m);
        }
      });
    }

    // Left Wall (x = -cabinW / 2) with small side window
    const leftWall = buildPlankWall({
      width: cabinD,
      heightLeft: wallHLeft,
      heightRight: wallHLeft,
      numPlanks: 12,
      isZAxis: true,
      cutout: { minU: -0.35, maxU: 0.35, minY: 0.95, maxY: 1.55 }
    });
    leftWall.position.x = -cabinW / 2;
    cabinGroup.add(leftWall);

    // Right Wall (x = +cabinW / 2)
    const rightWall = buildPlankWall({
      width: cabinD,
      heightLeft: wallHRight,
      heightRight: wallHRight,
      numPlanks: 11,
      isZAxis: true
    });
    rightWall.position.x = cabinW / 2;
    cabinGroup.add(rightWall);

    // Gable end triangular plank fill (Left & Right upper triangles)
    function buildGableTriangle(sideSign, heightTop) {
      const gGroup = new THREE.Group();
      const rows = 5;
      for (let r = 0; r < rows; r++) {
        const t = (r + 0.5) / rows;
        const spanZ = cabinD * (1 - t * 0.92);
        const y = heightTop + t * 0.72;
        const geo = new THREE.BoxGeometry(0.05, 0.14, spanZ);
        const plank = createToonMesh(geo, pickWoodColor(), { useGrain: true });
        plank.position.set(sideSign * (cabinW / 2), y, 0);
        gGroup.add(plank);
      }
      return gGroup;
    }
    cabinGroup.add(buildGableTriangle(-1, wallHLeft - 0.05));
    cabinGroup.add(buildGableTriangle(1, wallHRight - 0.05));

    // =========================================================================
    // 7B. CROOKED WOODEN DOOR (SLIGHTLY AJAR WITH RUSTY HINGES)
    // =========================================================================
    const doorFrameGroup = new THREE.Group();
    doorFrameGroup.position.set(0.05, 0, cabinD / 2 + 0.02);
    cabinGroup.add(doorFrameGroup);

    // Door frame trim
    const jambL = createToonMesh(new THREE.BoxGeometry(0.08, 1.66, 0.1), 0x452e1f, { useGrain: true });
    jambL.position.set(-0.02, 0.83, 0);
    doorFrameGroup.add(jambL);

    const jambR = createToonMesh(new THREE.BoxGeometry(0.08, 1.66, 0.1), 0x452e1f, { useGrain: true });
    jambR.position.set(0.82, 0.83, 0);
    doorFrameGroup.add(jambR);

    const lintel = createToonMesh(new THREE.BoxGeometry(0.96, 0.09, 0.11), 0x452e1f, { useGrain: true });
    lintel.position.set(0.4, 1.64, 0);
    lintel.rotation.z = -0.02;
    doorFrameGroup.add(lintel);

    // Hinged Door Pivot Group (slightly ajar inward/outward!)
    const doorPivot = new THREE.Group();
    doorPivot.position.set(0.03, 0.03, 0);
    doorPivot.rotation.y = 0.42; // Slightly ajar (~24 degrees)
    doorPivot.rotation.z = -0.018; // Sagging slightly on lower hinge
    doorFrameGroup.add(doorPivot);

    // Vertical planks of the door
    for (let dp = 0; dp < 4; dp++) {
      const pGeo = new THREE.BoxGeometry(0.185, 1.56, 0.045);
      const pMesh = createToonMesh(pGeo, pickWoodColor(), { useGrain: true });
      pMesh.position.set(0.095 + dp * 0.19, 0.78 + randRange(-0.01, 0.01), 0);
      doorPivot.add(pMesh);
    }
    // Z-brace across the door
    [0.35, 1.25].forEach((by) => {
      const bGeo = new THREE.BoxGeometry(0.72, 0.09, 0.03);
      const bMesh = createToonMesh(bGeo, 0x4e3524, { useGrain: true });
      bMesh.position.set(0.38, by, 0.035);
      doorPivot.add(bMesh);
    });
    const diagDoorBrace = createToonMesh(new THREE.BoxGeometry(0.98, 0.08, 0.03), 0x4e3524, { useGrain: true });
    diagDoorBrace.position.set(0.38, 0.8, 0.035);
    diagDoorBrace.rotation.z = 0.88;
    doorPivot.add(diagDoorBrace);

    // Rusty iron strap hinges & door handle
    [0.32, 1.28].forEach((hy) => {
      const hingeGeo = new THREE.BoxGeometry(0.24, 0.045, 0.06);
      const hinge = createToonMesh(hingeGeo, 0x5c3424, { edgeThreshold: 25 });
      hinge.position.set(0.11, hy, 0.01);
      doorPivot.add(hinge);
    });
    const handleGeo = new THREE.TorusGeometry(0.045, 0.012, 6, 10);
    const handle = createToonMesh(handleGeo, 0x4b2c20, { edgeThreshold: 30 });
    handle.position.set(0.68, 0.78, 0.045);
    doorPivot.add(handle);

    // =========================================================================
    // 7C. FRONT SHUTTERED WINDOW WITH BROKEN / MISSING SLATS
    // =========================================================================
    const winGroup = new THREE.Group();
    winGroup.position.set(-0.95, 1.18, cabinD / 2 + 0.03);
    cabinGroup.add(winGroup);

    // Window sill & frame
    const sill = createToonMesh(new THREE.BoxGeometry(0.88, 0.06, 0.14), 0x4a3222, { useGrain: true });
    sill.position.set(0, -0.35, 0.02);
    winGroup.add(sill);

    const winTop = createToonMesh(new THREE.BoxGeometry(0.84, 0.06, 0.1), 0x4a3222, { useGrain: true });
    winTop.position.set(0, 0.35, 0);
    winGroup.add(winTop);

    // Wooden bars & broken crooked slats
    const barPositions = [-0.24, 0.0, 0.24];
    barPositions.forEach((bx, idx) => {
      if (idx === 1) {
        // Broken middle slat hanging diagonally!
        const brokenSlat = createToonMesh(new THREE.BoxGeometry(0.045, 0.42, 0.03), pickWoodColor(), { useGrain: true });
        brokenSlat.position.set(bx + 0.05, 0.12, 0.01);
        brokenSlat.rotation.z = 0.34;
        winGroup.add(brokenSlat);
      } else {
        const slat = createToonMesh(new THREE.BoxGeometry(0.045, 0.66, 0.03), pickWoodColor(), { useGrain: true });
        slat.position.set(bx, 0, 0);
        slat.rotation.z = randRange(-0.03, 0.03);
        winGroup.add(slat);
      }
    });

    // Hanging crooked wooden shutter on the left side of window
    const shutterPivot = new THREE.Group();
    shutterPivot.position.set(-0.4, 0.0, 0.04);
    shutterPivot.rotation.y = -0.55;
    shutterPivot.rotation.z = 0.09; // Hanging askew on one hinge
    winGroup.add(shutterPivot);

    for (let sp = 0; sp < 2; sp++) {
      const shBoard = createToonMesh(new THREE.BoxGeometry(0.16, 0.64, 0.03), pickWoodColor(), { useGrain: true });
      shBoard.position.set(-0.09 - sp * 0.17, 0, 0);
      shutterPivot.add(shBoard);
    }

    // =========================================================================
    // 8. SAGGING CORRUGATED ZINC & WOOD PATCHWORK ROOF + LEANING CHIMNEY
    // =========================================================================
    const roofGroup = new THREE.Group();
    roofGroup.position.set(0, 2.12, -0.65);
    roofGroup.rotation.z = -0.022; // Slight sag to the right
    hutGroup.add(roofGroup);

    // Exposed wooden rafters & ridge beam
    const ridgeBeam = createToonMesh(new THREE.BoxGeometry(4.15, 0.11, 0.11), 0x452e1e, { useGrain: true });
    ridgeBeam.position.set(0, 0.76, 0);
    roofGroup.add(ridgeBeam);

    // Rafter pairs extending past eaves (including over front porch)
    for (let r = -3; r <= 3; r++) {
      const rx = r * 0.62;
      // Back slope rafter
      const rafBack = createToonMesh(new THREE.BoxGeometry(0.07, 0.08, 1.55), 0x4a3323, { useGrain: true });
      rafBack.position.set(rx, 0.42, -0.66);
      rafBack.rotation.x = -0.54;
      roofGroup.add(rafBack);

      // Front slope rafter (longer overhang covering the front porch!)
      const rafFront = createToonMesh(new THREE.BoxGeometry(0.07, 0.08, 2.35), 0x4a3323, { useGrain: true });
      rafFront.position.set(rx, 0.25, 0.98);
      rafFront.rotation.x = 0.52;
      roofGroup.add(rafFront);
    }

    // Porch front support posts holding up the extended roof overhang
    [-1.78, 1.78].forEach((px) => {
      const porchPostGeo = new THREE.CylinderGeometry(0.065, 0.075, 1.58, 7);
      const porchPost = createToonMesh(porchPostGeo, 0x523827, { useGrain: true });
      porchPost.position.set(px, deckY + 0.82, 1.58);
      porchPost.rotation.z = randRange(-0.025, 0.025);
      hutGroup.add(porchPost);
    });

    // Horizontal porch header beam
    const porchHeader = createToonMesh(new THREE.BoxGeometry(3.85, 0.09, 0.09), 0x4a3222, { useGrain: true });
    porchHeader.position.set(0, deckY + 1.58, 1.58);
    porchHeader.rotation.z = -0.015;
    hutGroup.add(porchHeader);

    /**
     * Build overlapping corrugated zinc & wooden patchwork sheets on both roof slopes
     */
    function createCorrugatedSheet(width, length, colorHex) {
      const geo = new THREE.PlaneGeometry(width, length, 10, 4);
      geo.rotateX(-Math.PI / 2);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const vx = p.getX(i);
        const vz = p.getZ(i);
        // Corrugated wave + slight sag
        const wave = Math.sin(vx * 26) * 0.018;
        const sag = -Math.sin(((vz + length / 2) / length) * Math.PI) * 0.025;
        p.setY(i, wave + sag);
      }
      geo.computeVertexNormals();
      // Give slight thickness by extruding via Box or double-sided stylized toon mesh
      return createToonMesh(geo, colorHex, {
        edgeThreshold: 32,
        side: THREE.DoubleSide
      });
    }

    // Back roof slope patchwork sheets
    const backCols = 6;
    const sheetW = 4.15 / backCols;
    for (let c = 0; c < backCols; c++) {
      const sx = -4.15 / 2 + (c + 0.5) * sheetW;
      const sheet = createCorrugatedSheet(sheetW * 1.12, 1.56, pickRustColor());
      sheet.position.set(sx, 0.48 + randRange(-0.012, 0.015), -0.68);
      sheet.rotation.x = -0.54;
      sheet.rotation.y = randRange(-0.04, 0.04);
      roofGroup.add(sheet);
    }

    // Front roof slope patchwork sheets (two overlapping tiers down to the porch)
    for (let c = 0; c < backCols; c++) {
      const sx = -4.15 / 2 + (c + 0.5) * sheetW;
      // Upper tier
      const topSheet = createCorrugatedSheet(sheetW * 1.14, 1.32, pickRustColor());
      topSheet.position.set(sx, 0.52 + randRange(-0.012, 0.012), 0.55);
      topSheet.rotation.x = 0.52;
      topSheet.rotation.y = randRange(-0.035, 0.035);
      roofGroup.add(topSheet);

      // Lower overhang tier (mix of rusty zinc & weathered wood patch)
      const isWoodPatch = c === 1 || c === 4;
      const botSheet = createCorrugatedSheet(
        sheetW * 1.14,
        1.24,
        isWoodPatch ? pickWoodColor() : pickRustColor()
      );
      botSheet.position.set(sx, -0.02 + randRange(-0.015, 0.015), 1.55);
      botSheet.rotation.x = 0.50;
      botSheet.rotation.y = randRange(-0.045, 0.045);
      roofGroup.add(botSheet);
    }

    // Moss clumps growing on the roof edges
    for (let m = 0; m < 10; m++) {
      const mossPatch = createToonMesh(
        new THREE.DodecahedronGeometry(randRange(0.12, 0.24), 1),
        pickMossColor(),
        { edgeThreshold: 38 }
      );
      mossPatch.scale.set(1.4, 0.35, 1.1);
      mossPatch.position.set(
        randRange(-1.85, 1.85),
        randRange(0.15, 0.72),
        randRange(-0.9, 1.45)
      );
      roofGroup.add(mossPatch);
    }

    // Leaning Stovepipe Chimney on the left rear roof
    const chimneyGroup = new THREE.Group();
    chimneyGroup.position.set(-1.15, 0.62, -0.45);
    chimneyGroup.rotation.z = 0.11; // Leaning!
    chimneyGroup.rotation.x = -0.06;
    roofGroup.add(chimneyGroup);

    const pipeMain = createToonMesh(new THREE.CylinderGeometry(0.11, 0.12, 1.15, 9), 0x3b3838, {
      edgeThreshold: 28
    });
    pipeMain.position.y = 0.55;
    chimneyGroup.add(pipeMain);

    const pipeCollar = createToonMesh(new THREE.CylinderGeometry(0.16, 0.18, 0.14, 9), 0x5c392a, {
      edgeThreshold: 28
    });
    pipeCollar.position.y = 0.12;
    chimneyGroup.add(pipeCollar);

    const rainCap = createToonMesh(new THREE.ConeGeometry(0.22, 0.16, 9), 0x4d3429, {
      edgeThreshold: 28
    });
    rainCap.position.y = 1.24;
    chimneyGroup.add(rainCap);

    // =========================================================================
    // 9. ATMOSPHERIC PROPS: FLICKERING OIL LANTERN, WOODPILE, TEMPAYAN, FENCE
    // =========================================================================

    // 9A. Hanging Oil Lantern (Lentera Minyak) swaying on front porch beam
    const lanternAnchor = new THREE.Group();
    lanternAnchor.position.set(-0.35, deckY + 1.54, 1.58);
    hutGroup.add(lanternAnchor);

    // Iron hook & chain
    const chainGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6);
    const chainMesh = createToonMesh(chainGeo, 0x262428, { noEdge: true });
    chainMesh.position.y = -0.12;
    lanternAnchor.add(chainMesh);

    const lanternBodyGroup = new THREE.Group();
    lanternBodyGroup.position.y = -0.24;
    lanternAnchor.add(lanternBodyGroup);

    // Lantern cap & base
    const lCap = createToonMesh(new THREE.ConeGeometry(0.11, 0.09, 8), 0x3a2c26, { edgeThreshold: 28 });
    lCap.position.y = -0.04;
    lanternBodyGroup.add(lCap);

    const lBase = createToonMesh(new THREE.CylinderGeometry(0.08, 0.095, 0.06, 8), 0x3a2c26, { edgeThreshold: 28 });
    lBase.position.y = -0.25;
    lanternBodyGroup.add(lBase);

    // Glowing lantern glass core
    const lGlassGeo = new THREE.CylinderGeometry(0.065, 0.06, 0.16, 8);
    const lGlass = createToonMesh(lGlassGeo, 0xffb84d, {
      emissive: 0xff8811,
      emissiveIntensity: 2.2,
      noEdge: true,
      castShadow: false
    });
    lGlass.position.y = -0.15;
    lanternBodyGroup.add(lGlass);

    // Attach the warm PointLight inside the lantern glass
    lanternLight.position.set(0, -0.15, 0);
    lanternBodyGroup.add(lanternLight);

    // 9B. Stack of Chopped Firewood under the left eaves
    const woodpileGroup = new THREE.Group();
    woodpileGroup.position.set(-2.22, 0.18, -0.35);
    worldGroup.add(woodpileGroup);

    const logRows = [4, 3, 2];
    let logY = 0.08;
    logRows.forEach((count, rowIdx) => {
      for (let c = 0; c < count; c++) {
        const logLen = randRange(0.75, 0.92);
        const logGeo = new THREE.CylinderGeometry(0.075, 0.082, logLen, 6);
        logGeo.rotateX(Math.PI / 2);
        const logMesh = createToonMesh(logGeo, pickWoodColor(), { edgeThreshold: 30, useGrain: true });
        const offsetX = (c - (count - 1) * 0.5) * 0.165 + randRange(-0.01, 0.01);
        logMesh.position.set(offsetX, logY + rowIdx * 0.135, randRange(-0.04, 0.04));
        logMesh.rotation.z = randRange(-0.08, 0.08);
        woodpileGroup.add(logMesh);
      }
    });

    // 9C. Mossy Clay Water Barrel (Tempayan) near front-right stilt
    const barrelGroup = new THREE.Group();
    barrelGroup.position.set(2.25, 0.12, 1.15);
    worldGroup.add(barrelGroup);

    // Lathe profile for traditional clay tempayan jar
    const lathePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.34, 0.28),
      new THREE.Vector2(0.36, 0.52),
      new THREE.Vector2(0.27, 0.72),
      new THREE.Vector2(0.31, 0.78),
      new THREE.Vector2(0.25, 0.78)
    ];
    const tempayanGeo = new THREE.LatheGeometry(lathePoints, 12);
    const tempayan = createToonMesh(tempayanGeo, 0x6b4735, {
      edgeThreshold: 34,
      useHullOutline: true,
      hullThickness: 1.035
    });
    barrelGroup.add(tempayan);

    // Water surface inside tempayan
    const waterDisc = createToonMesh(
      new THREE.CircleGeometry(0.25, 12).rotateX(-Math.PI / 2),
      0x2c4b59,
      { noEdge: true }
    );
    waterDisc.position.y = 0.68;
    barrelGroup.add(waterDisc);

    // 9D. Crooked Wooden Fence along the left & back perimeter
    const fencePosts = [
      [-4.6, 1.4], [-4.3, 0.1], [-3.9, -1.2], [-3.3, -2.5], [-2.1, -3.5]
    ];
    for (let i = 0; i < fencePosts.length; i++) {
      const [fx, fz] = fencePosts[i];
      const fPostGeo = new THREE.BoxGeometry(0.11, randRange(0.95, 1.25), 0.11);
      const fPost = createToonMesh(fPostGeo, pickWoodColor(), { useGrain: true });
      fPost.position.set(fx, 0.52, fz);
      fPost.rotation.set(randRange(-0.12, 0.12), randRange(-0.2, 0.2), randRange(-0.14, 0.14));
      worldGroup.add(fPost);

      // Connect horizontal rails to next post
      if (i < fencePosts.length - 1) {
        const [nx, nz] = fencePosts[i + 1];
        const dx = nx - fx;
        const dz = nz - fz;
        const dist = Math.hypot(dx, dz);
        const angle = Math.atan2(dx, dz);

        [0.42, 0.76].forEach((ry, rIdx) => {
          // Intentionally skip one rail for broken weathered look
          if (i === 2 && rIdx === 1) return;
          const railGeo = new THREE.BoxGeometry(0.045, 0.08, dist + 0.08);
          const rail = createToonMesh(railGeo, pickWoodColor(), { useGrain: true });
          rail.position.set((fx + nx) * 0.5, ry, (fz + nz) * 0.5);
          rail.rotation.y = angle;
          rail.rotation.x = randRange(-0.05, 0.05);
          worldGroup.add(rail);
        });
      }
    }

    // =========================================================================
    // 10. GNARLED TREES, SWAYING FOLIAGE, WILD GRASS TUFTS & FERNS
    // =========================================================================
    const swayingFoliage = [];

    function createGnarledTree(x, z, scale = 1.0, isDead = false) {
      const treeGroup = new THREE.Group();
      treeGroup.position.set(x, 0.08, z);
      treeGroup.scale.setScalar(scale);
      worldGroup.add(treeGroup);

      // Multi-segment crooked trunk
      const segHeights = [1.1, 1.0, 0.9];
      let curY = 0;
      let curX = 0;
      let curZ = 0;
      let radiusBottom = 0.24;

      segHeights.forEach((h, idx) => {
        const radiusTop = radiusBottom * 0.72;
        const segGeo = new THREE.CylinderGeometry(radiusTop, radiusBottom, h, 7);
        const seg = createToonMesh(segGeo, 0x3f3128, { edgeThreshold: 28, useGrain: true });
        const tiltX = randRange(-0.18, 0.18);
        const tiltZ = randRange(-0.22, 0.22);
        seg.position.set(curX, curY + h * 0.5, curZ);
        seg.rotation.set(tiltX, 0, tiltZ);
        treeGroup.add(seg);

        curX += Math.sin(tiltZ) * -h * 0.85;
        curZ += Math.sin(tiltX) * h * 0.85;
        curY += h * 0.92;
        radiusBottom = radiusTop;

        // Add crooked branches on upper segments
        if (idx >= 1) {
          const branchCount = 2;
          for (let b = 0; b < branchCount; b++) {
            const bLen = randRange(0.85, 1.35);
            const bGeo = new THREE.CylinderGeometry(0.03, 0.075, bLen, 6);
            const branch = createToonMesh(bGeo, 0x3f3128, { edgeThreshold: 28 });
            const bYaw = (b * Math.PI) + randRange(-0.5, 0.5);
            const bPitch = randRange(0.55, 0.95);
            branch.position.set(curX, curY - 0.15, curZ);
            branch.rotation.set(Math.cos(bYaw) * bPitch, bYaw, Math.sin(bYaw) * bPitch);
            branch.translateY(bLen * 0.45);
            treeGroup.add(branch);

            // Stylized toon foliage clusters if not completely dead
            if (!isDead) {
              const leafClusterGeo = new THREE.IcosahedronGeometry(randRange(0.48, 0.72), 1);
              const leafCluster = createToonMesh(leafClusterGeo, pickMossColor(), {
                edgeThreshold: 36,
                useHullOutline: true,
                hullThickness: 1.04
              });
              leafCluster.position.copy(branch.position);
              leafCluster.translateY(bLen * 0.45);
              treeGroup.add(leafCluster);
              swayingFoliage.push({
                mesh: leafCluster,
                phase: randRange(0, Math.PI * 2),
                amp: randRange(0.025, 0.045)
              });
            }
          }
        }
      });

      // Crown foliage cluster
      if (!isDead) {
        const crownGeo = new THREE.IcosahedronGeometry(0.85, 1);
        const crown = createToonMesh(crownGeo, 0x456332, {
          edgeThreshold: 36,
          useHullOutline: true,
          hullThickness: 1.035
        });
        crown.position.set(curX, curY + 0.35, curZ);
        treeGroup.add(crown);
        swayingFoliage.push({
          mesh: crown,
          phase: randRange(0, Math.PI * 2),
          amp: 0.035
        });
      }
    }

    // Hero gnarled tree behind-left & smaller dead crooked tree on right
    createGnarledTree(-3.4, -2.9, 1.18, false);
    createGnarledTree(3.6, -2.5, 0.92, true);

    // Wild grass tufts & stylized ferns scattered across the diorama
    const bladeGeo = new THREE.ConeGeometry(0.04, 0.36, 4);
    bladeGeo.translate(0, 0.18, 0);

    for (let g = 0; g < 65; g++) {
      const angle = randRange(0, Math.PI * 2);
      const dist = randRange(0.8, 6.2);
      const gx = Math.cos(angle) * dist;
      const gz = Math.sin(angle) * dist;

      // Avoid placing grass right inside the staircase landing
      if (gx > -0.3 && gx < 1.1 && gz > 1.8 && gz < 3.0) continue;

      const tuftGroup = new THREE.Group();
      tuftGroup.position.set(gx, 0.1, gz);
      const color = pickMossColor();

      const blades = Math.floor(randRange(3, 6));
      for (let b = 0; b < blades; b++) {
        const blade = createToonMesh(bladeGeo, color, {
          noEdge: true,
          castShadow: false
        });
        blade.rotation.y = (b / blades) * Math.PI * 2 + randRange(-0.3, 0.3);
        blade.rotation.x = randRange(0.18, 0.48);
        blade.scale.setScalar(randRange(0.75, 1.35));
        tuftGroup.add(blade);
      }
      worldGroup.add(tuftGroup);
      swayingFoliage.push({
        mesh: tuftGroup,
        phase: randRange(0, Math.PI * 2),
        amp: randRange(0.04, 0.08)
      });
    }

    // =========================================================================
    // 11. STYLIZED TOON SMOKE PUFFS & DRIFTING FIREFLIES / DUST MOTES
    // =========================================================================

    // 11A. Rising Toon Smoke Puffs from Chimney
    const smokePuffs = [];
    const smokeGeo = new THREE.IcosahedronGeometry(0.16, 1);
    const chimneyTipWorld = new THREE.Vector3(-1.02, 3.92, -1.12);

    for (let s = 0; s < 14; s++) {
      const puff = createToonMesh(smokeGeo, 0xd8dfe6, {
        edgeThreshold: 38,
        castShadow: false,
        receiveShadow: false,
        transparent: true,
        opacity: 0.78
      });
      const progress = s / 14;
      puff.position.copy(chimneyTipWorld);
      puff.position.y += progress * 2.6;
      puff.position.x += Math.sin(progress * 4) * 0.25 + progress * 0.55;
      puff.scale.setScalar(0.45 + progress * 1.35);
      root.add(puff);
      smokePuffs.push({
        mesh: puff,
        progress,
        speed: randRange(0.16, 0.22),
        wobbleOffset: randRange(0, Math.PI * 2)
      });
    }

    // 11B. Drifting Fireflies & Dust Motes
    const fireflyCount = 48;
    const fireflyGeo = new THREE.BufferGeometry();
    const fireflyPositions = new Float32Array(fireflyCount * 3);
    const fireflySeeds = [];

    for (let i = 0; i < fireflyCount; i++) {
      const angle = randRange(0, Math.PI * 2);
      const radius = randRange(1.2, 6.4);
      const fx = Math.cos(angle) * radius;
      const fy = randRange(0.45, 3.8);
      const fz = Math.sin(angle) * radius;
      fireflyPositions[i * 3] = fx;
      fireflyPositions[i * 3 + 1] = fy;
      fireflyPositions[i * 3 + 2] = fz;
      fireflySeeds.push({
        baseX: fx,
        baseY: fy,
        baseZ: fz,
        phase: randRange(0, Math.PI * 2),
        speed: randRange(0.6, 1.4),
        radius: randRange(0.18, 0.45)
      });
    }
    fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));

    const fireflyMat = new THREE.PointsMaterial({
      color: 0xffe066,
      size: 0.11,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const fireflies = new THREE.Points(fireflyGeo, fireflyMat);
    root.add(fireflies);

  gubukRefs = { lanternBodyGroup, lanternGlass: lGlass, lanternLight, swayingFoliage, smokePuffs, fireflySeeds, fireflyGeo, fireflyMat };
  return root;
}

export function getGubukAnimated() {
  return gubukRefs;
}
