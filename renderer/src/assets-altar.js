// GENERATED oleh scripts/extract-sources.mjs dari references/altar_pemujaan_sesajen_3d_toon_shader.html.
// Altar pemujaan Bali (pelinggih) lengkap di paviliun bale: ukiran batu bertingkat, janur sampian,
// canang sari & sesajen, jaja Bali, lilin pilar berkelip, pembakar dupa berasap, rak sanggar, dan
// tiga pengrajin duduk menganyam janur — builder disalin apa adanya.
// Adaptasi: shader GLSL kustom sumber diganti MeshToonMaterial bersama skill (gradientMap 3-langkah
// + outlineMat controller; opsi grain shader diabaikan, emissiveBoost dipetakan ke emissive warna dasar);
// Math.random sumber diganti RNG ber-seed agar hasil deterministik. Animasi nyala lilin & asap dupa
// diterapkan ulang sebagai fungsi t di controller.
import * as THREE from 'three';

let sharedGradientMap = null;
let sharedOutlineMat = null;
let altarRefs = null;
let outlineMaterial = null;
const outlineMeshes = [];

export function setAltarMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
  outlineMaterial = outlineMat;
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

function getToonMaterial(hexColor, options = {}) {
  const { emissiveBoost = 0.0, emissive = 0x000000, side = THREE.FrontSide } = options;
  const boost = emissiveBoost > 0 ? new THREE.Color(hexColor).multiplyScalar(Math.min(1, emissiveBoost)) : null;
  return new THREE.MeshToonMaterial({
    color: hexColor,
    gradientMap: sharedGradientMap,
    emissive: boost ? boost.getHex() : emissive,
    emissiveIntensity: 1,
    side,
  });
}

function createToonMesh(geometry, colorHex, options = {}) {
  const {
    emissiveBoost = 0.0,
    emissive = 0x000000,
    side = THREE.FrontSide,
  } = options;
  const boost = emissiveBoost > 0 ? new THREE.Color(colorHex).multiplyScalar(Math.min(1, emissiveBoost)) : null;
  const mesh = new THREE.Mesh(geometry, new THREE.MeshToonMaterial({
    color: colorHex,
    gradientMap: sharedGradientMap,
    emissive: boost ? boost.getHex() : emissive,
    emissiveIntensity: boost ? 1 : 1,
    side,
  }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// 3. COLOR PALETTE & REUSABLE GEOMETRIES
      // -------------------------------------------------------------------------
      const PALETTE = {
        stoneLight: 0xb89f87,
        stoneMid: 0x8f7763,
        stoneDark: 0x624e40,
        terracotta: 0xb85c38,
        terracottaDeep: 0x8a3d24,
        goldBright: 0xf6c344,
        goldDeep: 0xc98a1e,
        woodWarm: 0x7c472b,
        woodDark: 0x4b2817,
        bambooMat: 0xd9b36c,
        janurYellow: 0xefe06b,
        janurGreen: 0x9cb848,
        wastraPink: 0xe84a7f,
        wastraWhite: 0xf7efe2,
        candleWax: 0xffe066,
        flameCore: 0xfff8cc,
        flameOuter: 0xff7b1c,
        incenseStick: 0x6d3224,
        incenseEmber: 0xff3311,
        cakePink: 0xf472b6,
        cakeGreen: 0x4ade80,
        cakeYellow: 0xfacc15,
        bananaYellow: 0xf5d033,
        mangosteen: 0x581c4f,
        orangeFruit: 0xf97316,
        frangipani: 0xfffbeb,
        marigold: 0xf59e0b,
        skinTone: 0xd99b72,
        kebayaLilac: 0xc084fc,
        kebayaTeal: 0x2dd4bf,
        kebayaMagenta: 0xdb2777
      };

      const sphereGeo = new THREE.SphereGeometry(1, 14, 12);
      const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 14);
      const coneGeo = new THREE.ConeGeometry(1, 1, 12);
      const boxGeo = new THREE.BoxGeometry(1, 1, 1);

      // -------------------------------------------------------------------------

export function buildAltarPemujaan() {
  rand = createRNG(2026);
  const root = new THREE.Group();

// 4. SCENE ASSEMBLY: PAVILION ENVIRONMENT (BALE & FLOOR)
      // -------------------------------------------------------------------------
      const worldGroup = new THREE.Group();
      root.add(worldGroup);

      // Stone workshop floor
      const floorMesh = createToonMesh(
        new THREE.BoxGeometry(28, 0.4, 28),
        0x7a685b,
        { outline: false, grainScale: 8.0, grainStrength: 0.25 }
      );
      floorMesh.position.y = -0.2;
      worldGroup.add(floorMesh);

      // Warm terracotta & timber back walls forming the semi-open pavilion corner
      const backWallLeft = createToonMesh(
        new THREE.BoxGeometry(22, 11, 0.5),
        0xa85534,
        { outline: true, grainScale: 12.0, grainStrength: 0.2 }
      );
      backWallLeft.position.set(-2, 5.3, -7.2);
      worldGroup.add(backWallLeft);

      const backWallRight = createToonMesh(
        new THREE.BoxGeometry(0.5, 11, 22),
        0x994a2c,
        { outline: true, grainScale: 12.0, grainStrength: 0.2 }
      );
      backWallRight.position.set(8.8, 5.3, 1.5);
      worldGroup.add(backWallRight);

      // Woven bamboo floor mats (Tikar Pandan)
      function buildWovenMat(w, d, x, z, rotY = 0) {
        const matGroup = new THREE.Group();
        const base = createToonMesh(
          new THREE.BoxGeometry(w, 0.04, d),
          PALETTE.bambooMat,
          { grainScale: 35.0, grainStrength: 0.32 }
        );
        matGroup.add(base);

        // Border trim
        const border = createToonMesh(
          new THREE.BoxGeometry(w + 0.08, 0.03, d + 0.08),
          0x9c7338,
          { outline: true }
        );
        border.position.y = -0.005;
        matGroup.add(border);

        matGroup.position.set(x, 0.025, z);
        matGroup.rotation.y = rotY;
        worldGroup.add(matGroup);
      }

      buildWovenMat(4.6, 3.4, -4.6, 1.4, 0.06);
      buildWovenMat(5.2, 3.8, 4.8, 1.2, -0.05);
      buildWovenMat(3.8, 2.8, 2.2, 5.6, 0.12);

      // Heavy wooden pavilion pillars (Saka) & ceiling beams
      const pillarPositions = [
        [-7.5, -5.8],
        [7.5, -5.8],
        [7.5, 4.2],
        [-7.5, 4.8]
      ];
      pillarPositions.forEach(([px, pz]) => {
        // Stone plinth base
        const plinth = createToonMesh(
          new THREE.BoxGeometry(0.95, 0.7, 0.95),
          PALETTE.stoneMid,
          { grainScale: 16.0 }
        );
        plinth.position.set(px, 0.35, pz);
        worldGroup.add(plinth);

        // Timber column
        const post = createToonMesh(
          new THREE.BoxGeometry(0.55, 9.2, 0.55),
          PALETTE.woodDark,
          { grainScale: 24.0 }
        );
        post.position.set(px, 5.2, pz);
        worldGroup.add(post);

        // Ceremonial white/gold cloth wrap (Wastra) on front-right pillar
        if (px > 0 && pz > 0) {
          const wrap = createToonMesh(
            new THREE.BoxGeometry(0.62, 2.2, 0.62),
            PALETTE.wastraWhite
          );
          wrap.position.set(px, 4.6, pz);
          worldGroup.add(wrap);

          const goldBand = createToonMesh(
            new THREE.BoxGeometry(0.65, 0.32, 0.65),
            PALETTE.goldBright
          );
          goldBand.position.set(px, 5.55, pz);
          worldGroup.add(goldBand);
        }
      });

      // Overhead timber roof beams
      const beam1 = createToonMesh(new THREE.BoxGeometry(17, 0.45, 0.45), PALETTE.woodDark);
      beam1.position.set(0, 8.8, -5.8);
      worldGroup.add(beam1);

      const beam2 = createToonMesh(new THREE.BoxGeometry(0.45, 0.45, 13), PALETTE.woodDark);
      beam2.position.set(7.5, 8.8, -0.5);
      worldGroup.add(beam2);

      const diagonalBrace = createToonMesh(new THREE.BoxGeometry(0.32, 2.6, 0.32), PALETTE.woodWarm);
      diagonalBrace.position.set(6.6, 7.9, -5.8);
      diagonalBrace.rotation.z = -0.65;
      worldGroup.add(diagonalBrace);

      // -------------------------------------------------------------------------
      // 5. CENTRAL BALINESE OFFERING ALTAR (PELINGGIH / ALTAR BANTEN)
      // -------------------------------------------------------------------------
      const altarGroup = new THREE.Group();
      worldGroup.add(altarGroup);

      // Helper for carved relief frieze panels along stone tiers
      function addCarvedFrieze(parent, width, height, depth, yPos, zOffset, colorHex, accentHex) {
        const panel = createToonMesh(
          new THREE.BoxGeometry(width, height, depth),
          colorHex,
          { grainScale: 26.0, grainStrength: 0.22 }
        );
        panel.position.set(0, yPos, zOffset);
        parent.add(panel);

        // Repeating golden Balinese relief medallions along the frieze
        const count = Math.max(3, Math.floor(width / 0.52));
        const spacing = (width - 0.5) / (count - 1);
        for (let i = 0; i < count; i++) {
          const mx = -((width - 0.5) / 2) + i * spacing;
          const medallion = createToonMesh(
            new THREE.CylinderGeometry(height * 0.32, height * 0.36, 0.09, 8),
            accentHex
          );
          medallion.rotation.x = Math.PI / 2;
          medallion.position.set(mx, yPos, zOffset + depth * 0.5 + 0.02);
          parent.add(medallion);
        }
      }

      // Stepped Front Altar Stairs (3 levels for candles & incense burners)
      const stepConfigs = [
        { w: 4.9, h: 0.34, d: 1.5, y: 0.17, z: 2.35, col: PALETTE.stoneLight },
        { w: 4.65, h: 0.36, d: 1.15, y: 0.52, z: 2.02, col: PALETTE.stoneMid },
        { w: 4.4, h: 0.38, d: 0.85, y: 0.89, z: 1.72, col: PALETTE.stoneLight }
      ];
      stepConfigs.forEach((s) => {
        const stepMesh = createToonMesh(
          new THREE.BoxGeometry(s.w, s.h, s.d),
          s.col,
          { grainScale: 18.0 }
        );
        stepMesh.position.set(0, s.y, s.z);
        altarGroup.add(stepMesh);
      });

      // Main Lower Altar Plinth / Table (Bebaturan)
      const mainBase = createToonMesh(
        new THREE.BoxGeometry(4.8, 1.45, 3.6),
        PALETTE.stoneMid,
        { grainScale: 20.0 }
      );
      mainBase.position.set(0, 1.45, -0.1);
      altarGroup.add(mainBase);

      // Ornate Golden Carved Frieze on Front & Sides of Altar Base
      addCarvedFrieze(altarGroup, 4.5, 0.72, 0.14, 1.52, 1.72, PALETTE.terracottaDeep, PALETTE.goldBright);

      // Side carved panels
      const leftFrieze = createToonMesh(
        new THREE.BoxGeometry(0.14, 0.75, 3.1),
        PALETTE.terracottaDeep
      );
      leftFrieze.position.set(-2.42, 1.52, -0.1);
      altarGroup.add(leftFrieze);

      const rightFrieze = createToonMesh(
        new THREE.BoxGeometry(0.14, 0.75, 3.1),
        PALETTE.terracottaDeep
      );
      rightFrieze.position.set(2.42, 1.52, -0.1);
      altarGroup.add(rightFrieze);

      // Offering Table Top Slab (Meja Banten)
      const tableSlab = createToonMesh(
        new THREE.BoxGeometry(5.15, 0.26, 3.95),
        PALETTE.stoneLight,
        { grainScale: 16.0 }
      );
      tableSlab.position.set(0, 2.28, -0.05);
      altarGroup.add(tableSlab);

      // Golden corner finials on table slab
      [
        [-2.48, 2.45, 1.82],
        [2.48, 2.45, 1.82],
        [-2.48, 2.45, -1.92],
        [2.48, 2.45, -1.92]
      ].forEach(([fx, fy, fz]) => {
        const cornerOrn = createToonMesh(
          new THREE.ConeGeometry(0.22, 0.36, 6),
          PALETTE.goldBright
        );
        cornerOrn.position.set(fx, fy, fz);
        altarGroup.add(cornerOrn);
      });

      // Upper Shrine Tier (Rong / Pelinggih Chamber)
      const upperPedestal = createToonMesh(
        new THREE.BoxGeometry(3.4, 0.65, 2.4),
        PALETTE.stoneDark
      );
      upperPedestal.position.set(0, 2.72, -0.55);
      altarGroup.add(upperPedestal);

      // Back niche wall of shrine (Terracotta + Gold relief)
      const shrineBack = createToonMesh(
        new THREE.BoxGeometry(2.95, 2.25, 0.35),
        PALETTE.terracotta
      );
      shrineBack.position.set(0, 4.15, -1.48);
      altarGroup.add(shrineBack);

      const shrineGoldInner = createToonMesh(
        new THREE.BoxGeometry(2.1, 1.75, 0.12),
        PALETTE.goldDeep
      );
      shrineGoldInner.position.set(0, 4.15, -1.28);
      altarGroup.add(shrineGoldInner);

      // Four Shrine Columns wrapped in Pink & Gold Ceremonial Cloth (Wastra)
      const shrineCols = [
        [-1.32, 0.38],
        [1.32, 0.38],
        [-1.32, -1.35],
        [1.32, -1.35]
      ];
      shrineCols.forEach(([cx, cz]) => {
        const colCore = createToonMesh(
          new THREE.CylinderGeometry(0.16, 0.18, 2.35, 10),
          PALETTE.goldBright
        );
        colCore.position.set(cx, 4.18, cz);
        altarGroup.add(colCore);

        // Pink ceremonial cloth wrap
        const pinkWrap = createToonMesh(
          new THREE.CylinderGeometry(0.185, 0.185, 1.35, 10),
          PALETTE.wastraPink
        );
        pinkWrap.position.set(cx, 4.12, cz);
        altarGroup.add(pinkWrap);

        // Gold sash rings
        [3.45, 4.8].forEach((ry) => {
          const ring = createToonMesh(
            new THREE.CylinderGeometry(0.21, 0.21, 0.14, 10),
            PALETTE.goldBright
          );
          ring.position.set(cx, ry, cz);
          altarGroup.add(ring);
        });
      });

      // Ornate Golden Archway (Kori / Gelung) & Tiered Roof Canopy
      const lintel = createToonMesh(
        new THREE.BoxGeometry(3.3, 0.42, 2.35),
        PALETTE.goldDeep
      );
      lintel.position.set(0, 5.45, -0.48);
      altarGroup.add(lintel);

      // Tiered Balinese Temple Roof (Atap Tumpang)
      const roofTiers = [
        { w: 3.9, h: 0.45, d: 2.9, y: 5.82, col: PALETTE.stoneDark },
        { w: 3.4, h: 0.42, d: 2.45, y: 6.22, col: PALETTE.terracottaDeep },
        { w: 2.75, h: 0.4, d: 1.95, y: 6.6, col: PALETTE.goldDeep },
        { w: 1.95, h: 0.45, d: 1.4, y: 6.98, col: PALETTE.stoneDark }
      ];
      roofTiers.forEach((rt) => {
        const tier = createToonMesh(
          new THREE.BoxGeometry(rt.w, rt.h, rt.d),
          rt.col
        );
        tier.position.set(0, rt.y, -0.48);
        altarGroup.add(tier);

        // Corner antefix ornaments (Simbar)
        [
          [-rt.w * 0.48, rt.d * 0.48],
          [rt.w * 0.48, rt.d * 0.48]
        ].forEach(([ax, az]) => {
          const simbar = createToonMesh(
            new THREE.ConeGeometry(0.16, 0.35, 5),
            PALETTE.goldBright
          );
          simbar.position.set(ax, rt.y + 0.18, -0.48 + az);
          altarGroup.add(simbar);
        });
      });

      // Top Murda Finial
      const murda = createToonMesh(
        new THREE.ConeGeometry(0.32, 0.85, 8),
        PALETTE.goldBright
      );
      murda.position.set(0, 7.55, -0.48);
      altarGroup.add(murda);

      // Guardian Kala / Boma Face Emblem on Front Roof Canopy
      const kalaGroup = new THREE.Group();
      kalaGroup.position.set(0, 5.75, 0.96);
      altarGroup.add(kalaGroup);

      const kalaCrown = createToonMesh(
        new THREE.CylinderGeometry(0.42, 0.56, 0.65, 8),
        PALETTE.goldBright
      );
      kalaCrown.rotation.x = Math.PI / 2;
      kalaGroup.add(kalaCrown);

      // Bulging Kala eyes & fangs
      [-0.2, 0.2].forEach((ex) => {
        const eye = createToonMesh(sphereGeo, 0xffffff);
        eye.scale.setScalar(0.11);
        eye.position.set(ex, 0.06, 0.32);
        kalaGroup.add(eye);

        const pupil = createToonMesh(sphereGeo, 0x180d08, { outline: false });
        pupil.scale.setScalar(0.055);
        pupil.position.set(ex, 0.06, 0.41);
        kalaGroup.add(pupil);

        const fang = createToonMesh(coneGeo, 0xffffff);
        fang.scale.set(0.05, 0.16, 0.05);
        fang.rotation.x = Math.PI;
        fang.position.set(ex * 0.85, -0.18, 0.34);
        kalaGroup.add(fang);
      });

      // -------------------------------------------------------------------------
      // 6. FLANKING JANUR (YOUNG COCONUT PALM LEAF) CROWNS & SAMPIAN
      // -------------------------------------------------------------------------
      function createJanurCrown(x, y, z, scale = 1.0) {
        const crown = new THREE.Group();
        crown.position.set(x, y, z);
        crown.scale.setScalar(scale);

        // Woven cylindrical base wrapped in white & yellow fabric
        const baseCyl = createToonMesh(
          new THREE.CylinderGeometry(0.36, 0.42, 0.72, 12),
          PALETTE.wastraWhite
        );
        baseCyl.position.y = 0.36;
        crown.add(baseCyl);

        const pinkSash = createToonMesh(
          new THREE.CylinderGeometry(0.39, 0.39, 0.18, 12),
          PALETTE.wastraPink
        );
        pinkSash.position.y = 0.45;
        crown.add(pinkSash);

        // Hanging janur fringe tassels
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2;
          const tassel = createToonMesh(
            new THREE.BoxGeometry(0.09, 0.45, 0.03),
            i % 2 === 0 ? PALETTE.janurYellow : PALETTE.janurGreen
          );
          tassel.position.set(Math.cos(ang) * 0.39, 0.25, Math.sin(ang) * 0.39);
          tassel.rotation.y = -ang + Math.PI / 2;
          tassel.rotation.x = 0.15;
          crown.add(tassel);
        }

        // Radial sunburst fan of pointed janur palm blades
        const bladeCount = 13;
        for (let b = 0; b < bladeCount; b++) {
          const t = (b / (bladeCount - 1)) - 0.5; // -0.5 to +0.5
          const angle = t * Math.PI * 0.92;
          const blade = createToonMesh(
            new THREE.ConeGeometry(0.085, 0.95, 4),
            b % 2 === 0 ? PALETTE.janurYellow : PALETTE.janurGreen
          );
          blade.position.set(
            Math.sin(angle) * 0.62,
            0.92 + Math.cos(angle) * 0.62,
            0.04
          );
          blade.rotation.z = -angle;
          crown.add(blade);
        }

        // Center marigold flower cluster
        for (let f = 0; f < 6; f++) {
          const fa = (f / 6) * Math.PI * 2;
          const flower = createToonMesh(sphereGeo, PALETTE.marigold);
          flower.scale.setScalar(0.13);
          flower.position.set(Math.cos(fa) * 0.16, 0.92 + Math.sin(fa) * 0.16, 0.16);
          crown.add(flower);
        }

        return crown;
      }

      altarGroup.add(createJanurCrown(-1.95, 2.42, 0.55, 1.05));
      altarGroup.add(createJanurCrown(1.95, 2.42, 0.55, 1.05));

      // -------------------------------------------------------------------------
      // 7. OFFERING PLATTERS (SESAJEN / CANANG SARI / JAJA BALI / FRUITS)
      // -------------------------------------------------------------------------
      function createOfferingPlatter(type = 'mixed') {
        const platter = new THREE.Group();

        // Woven bamboo tray (Dulang / Bokor)
        const tray = createToonMesh(
          new THREE.CylinderGeometry(0.46, 0.34, 0.14, 12),
          PALETTE.bambooMat
        );
        tray.position.y = 0.07;
        platter.add(tray);

        // Green banana leaf liner
        const leaf = createToonMesh(
          new THREE.CylinderGeometry(0.43, 0.43, 0.03, 12),
          0x4d7c2b
        );
        leaf.position.y = 0.145;
        platter.add(leaf);

        if (type === 'cakes' || type === 'mixed') {
          // Colorful Jaja Bali (traditional steamed rice cakes: pink, green, yellow)
          const cakeColors = [PALETTE.cakePink, PALETTE.cakeGreen, PALETTE.cakeYellow, 0xffffff];
          for (let i = 0; i < 7; i++) {
            const ang = (i / 7) * Math.PI * 2;
            const r = i === 0 ? 0 : 0.21;
            const cake = createToonMesh(
              new THREE.BoxGeometry(0.16, 0.09, 0.13),
              cakeColors[i % cakeColors.length]
            );
            cake.position.set(Math.cos(ang) * r, 0.2, Math.sin(ang) * r);
            cake.rotation.y = ang + 0.4;
            platter.add(cake);
          }
        }

        if (type === 'fruits' || type === 'mixed') {
          // Mound of tropical fruits (bananas, mangosteens, oranges)
          const fruitColors = [
            PALETTE.bananaYellow,
            PALETTE.orangeFruit,
            PALETTE.mangosteen,
            PALETTE.bananaYellow,
            PALETTE.orangeFruit
          ];
          for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const r = i === 0 ? 0 : 0.19;
            const yOff = i === 0 ? 0.29 : 0.22;
            const fruit = createToonMesh(sphereGeo, fruitColors[i % fruitColors.length]);
            fruit.scale.set(0.13, 0.11, 0.13);
            fruit.position.set(Math.cos(ang) * r, yOff, Math.sin(ang) * r);
            platter.add(fruit);
          }
        }

        if (type === 'canang') {
          // Frangipani & Marigold flower arrangement + small janur tips
          const flowerCols = [PALETTE.marigold, PALETTE.frangipani, PALETTE.wastraPink, PALETTE.janurYellow];
          for (let i = 0; i < 9; i++) {
            const ang = (i / 9) * Math.PI * 2;
            const r = (i % 3) * 0.13;
            const fl = createToonMesh(sphereGeo, flowerCols[i % flowerCols.length]);
            fl.scale.setScalar(0.095);
            fl.position.set(Math.cos(ang) * r, 0.21, Math.sin(ang) * r);
            platter.add(fl);
          }
          // Vertical janur accents
          for (let j = 0; j < 4; j++) {
            const ja = (j / 4) * Math.PI * 2 + 0.4;
            const tip = createToonMesh(coneGeo, PALETTE.janurYellow);
            tip.scale.set(0.05, 0.34, 0.02);
            tip.position.set(Math.cos(ja) * 0.32, 0.28, Math.sin(ja) * 0.32);
            tip.rotation.z = -Math.cos(ja) * 0.35;
            tip.rotation.x = Math.sin(ja) * 0.35;
            platter.add(tip);
          }
        }

        return platter;
      }

      // Arrange platters across the main altar table & upper shrine tier
      const altarOfferings = [
        { type: 'canang', x: -1.35, y: 2.41, z: 1.25, s: 1.05 },
        { type: 'cakes', x: -0.45, y: 2.41, z: 1.38, s: 1.1 },
        { type: 'cakes', x: 0.48, y: 2.41, z: 1.35, s: 1.08 },
        { type: 'fruits', x: 1.38, y: 2.41, z: 1.22, s: 1.12 },
        { type: 'mixed', x: -0.95, y: 2.41, z: 0.35, s: 0.95 },
        { type: 'fruits', x: 0.95, y: 2.41, z: 0.35, s: 0.95 },
        // Upper shrine offerings
        { type: 'canang', x: -0.68, y: 3.05, z: -0.35, s: 0.88 },
        { type: 'cakes', x: 0.0, y: 3.05, z: -0.25, s: 0.92 },
        { type: 'fruits', x: 0.68, y: 3.05, z: -0.35, s: 0.88 },
        // Step offering
        { type: 'canang', x: -0.35, y: 1.08, z: 1.72, s: 0.85 }
      ];

      altarOfferings.forEach((o) => {
        const p = createOfferingPlatter(o.type);
        p.position.set(o.x, o.y, o.z);
        p.scale.setScalar(o.s);
        altarGroup.add(p);
      });

      // Floor woven offering baskets (Keben / Sokasi) around the altar base
      function createFloorBasket(x, z, scale = 1.0) {
        const basket = new THREE.Group();
        basket.position.set(x, 0, z);
        basket.scale.setScalar(scale);

        const body = createToonMesh(
          new THREE.CylinderGeometry(0.45, 0.36, 0.55, 10),
          PALETTE.bambooMat,
          { grainScale: 30.0, grainStrength: 0.25 }
        );
        body.position.y = 0.275;
        basket.add(body);

        const rim = createToonMesh(
          new THREE.CylinderGeometry(0.48, 0.48, 0.08, 10),
          PALETTE.woodWarm
        );
        rim.position.y = 0.55;
        basket.add(rim);

        const topCanang = createOfferingPlatter('canang');
        topCanang.position.y = 0.52;
        topCanang.scale.setScalar(0.92);
        basket.add(topCanang);

        worldGroup.add(basket);
      }

      createFloorBasket(-2.85, 2.55, 1.05);
      createFloorBasket(-2.55, 1.55, 0.85);
      createFloorBasket(2.75, 2.35, 0.95);

      // -------------------------------------------------------------------------
      // 8. FLICKERING PILLAR CANDLES & SMOKING INCENSE BURNERS (DUPA)
      // -------------------------------------------------------------------------
      const candleFlames = [];
      const candleMaterial = getToonMaterial(PALETTE.candleWax, {
        emissiveBoost: 0.22,
        grainScale: 10.0,
        grainStrength: 0.08
      });
      const flameOuterMat = getToonMaterial(PALETTE.flameOuter, {
        emissiveBoost: 0.85,
        grainStrength: 0.0
      });
      const flameCoreMat = getToonMaterial(PALETTE.flameCore, {
        emissiveBoost: 1.0,
        grainStrength: 0.0
      });

      function createCandle(x, y, z, height = 0.38, radius = 0.075) {
        const cGroup = new THREE.Group();
        cGroup.position.set(x, y, z);

        // Clay saucer holder
        const saucer = createToonMesh(
          new THREE.CylinderGeometry(radius * 1.9, radius * 1.4, 0.05, 10),
          PALETTE.terracotta
        );
        saucer.position.y = 0.025;
        cGroup.add(saucer);

        // Wax body
        const wax = new THREE.Mesh(
          new THREE.CylinderGeometry(radius, radius * 1.05, height, 10),
          candleMaterial
        );
        wax.position.y = 0.05 + height * 0.5;
        const waxOut = new THREE.Mesh(wax.geometry, outlineMaterial);
        wax.add(waxOut);
        outlineMeshes.push(waxOut);
        cGroup.add(wax);

        // Teardrop toon flame
        const flamePivot = new THREE.Group();
        flamePivot.position.y = 0.06 + height;
        cGroup.add(flamePivot);

        const outerFlame = new THREE.Mesh(coneGeo, flameOuterMat);
        outerFlame.scale.set(radius * 0.72, 0.19, radius * 0.72);
        outerFlame.position.y = 0.09;
        flamePivot.add(outerFlame);

        const innerFlame = new THREE.Mesh(sphereGeo, flameCoreMat);
        innerFlame.scale.set(radius * 0.42, 0.075, radius * 0.42);
        innerFlame.position.y = 0.055;
        flamePivot.add(innerFlame);

        candleFlames.push({
          pivot: flamePivot,
          phase: rand() * Math.PI * 2,
          speed: 7.5 + rand() * 4.5,
          baseScale: 0.85 + rand() * 0.35
        });

        altarGroup.add(cGroup);
      }

      // Place clusters of candles along the stepped altar stairs
      const candlePlacements = [
        // Bottom step (y = 0.34)
        [-2.05, 0.34, 2.82, 0.28],
        [-1.82, 0.34, 2.88, 0.36],
        [-1.52, 0.34, 2.75, 0.58],
        [-1.25, 0.34, 2.85, 0.42],
        [-0.98, 0.34, 2.78, 0.24],
        [-0.72, 0.34, 2.86, 0.34],
        // Middle step (y = 0.70)
        [-1.92, 0.70, 2.35, 0.35],
        [-1.65, 0.70, 2.42, 0.46],
        [-1.35, 0.70, 2.32, 0.30],
        [-1.08, 0.70, 2.40, 0.42],
        [1.15, 0.70, 2.38, 0.38],
        [1.42, 0.70, 2.32, 0.48],
        [1.72, 0.70, 2.40, 0.34],
        [1.98, 0.70, 2.35, 0.44],
        // Top step (y = 1.08)
        [-1.68, 1.08, 1.96, 0.36],
        [-1.42, 1.08, 1.92, 0.45],
        [-1.15, 1.08, 1.98, 0.32],
        [1.22, 1.08, 1.95, 0.40],
        [1.52, 1.08, 1.92, 0.34],
        [1.78, 1.08, 1.98, 0.46],
        // Upper table oil lamps / candles
        [-1.75, 2.41, 1.62, 0.26],
        [1.75, 2.41, 1.62, 0.28]
      ];
      candlePlacements.forEach(([cx, cy, cz, ch]) => {
        createCandle(cx, cy, cz, ch, 0.068);
      });

      // Incense Burners (Tempat Dupa) with glowing embers & animated toon smoke wisps
      const smokeWisps = [];
      const smokeMaterial = new THREE.MeshBasicMaterial({
        color: 0xf3e8dc,
        transparent: true,
        opacity: 0.34,
        depthWrite: false
      });

      function createIncenseBurner(x, y, z, stickCount = 5) {
        const burner = new THREE.Group();
        burner.position.set(x, y, z);

        // Ceramic pedestal pot
        const pot = createToonMesh(
          new THREE.CylinderGeometry(0.14, 0.09, 0.22, 10),
          PALETTE.terracottaDeep
        );
        pot.position.y = 0.11;
        burner.add(pot);

        const ash = createToonMesh(
          new THREE.CylinderGeometry(0.125, 0.125, 0.03, 10),
          0x9ca3af,
          { outline: false }
        );
        ash.position.y = 0.22;
        burner.add(ash);

        // Fan of incense sticks (Dupa) with glowing red tips
        for (let i = 0; i < stickCount; i++) {
          const spread = ((i / (stickCount - 1)) - 0.5) * 0.36;
          const stickPivot = new THREE.Group();
          stickPivot.position.set(0, 0.22, 0);
          stickPivot.rotation.z = spread;
          stickPivot.rotation.x = (rand() - 0.5) * 0.18;
          burner.add(stickPivot);

          const stick = createToonMesh(
            new THREE.CylinderGeometry(0.011, 0.011, 0.65, 6),
            PALETTE.incenseStick,
            { outline: false }
          );
          stick.position.y = 0.325;
          stickPivot.add(stick);

          const ember = createToonMesh(
            sphereGeo,
            PALETTE.incenseEmber,
            { outline: false, emissiveBoost: 1.0 }
          );
          ember.scale.setScalar(0.018);
          ember.position.y = 0.655;
          stickPivot.add(ember);
        }

        // Spawn rising toon smoke puffs/ribbons above this burner
        for (let s = 0; s < 14; s++) {
          const puff = new THREE.Mesh(sphereGeo, smokeMaterial);
          const progress = s / 14;
          puff.userData = {
            origin: new THREE.Vector3(x, y + 0.88, z),
            progress: progress,
            speed: 0.18 + rand() * 0.06,
            swirlRadius: 0.08 + rand() * 0.08,
            swirlFreq: 2.2 + rand() * 1.2,
            phase: rand() * Math.PI * 2,
            maxHeight: 2.5 + rand() * 0.7
          };
          altarGroup.add(puff);
          smokeWisps.push(puff);
        }

        altarGroup.add(burner);
      }

      createIncenseBurner(-0.32, 0.34, 2.75, 5);
      createIncenseBurner(0.55, 0.70, 2.32, 6);
      createIncenseBurner(0.28, 1.08, 1.94, 5);
      createIncenseBurner(1.52, 2.41, 0.95, 4);

      // -------------------------------------------------------------------------
      // 9. WORKSHOP SHELVING RACKS & SEATED ARTISANS WEAVING JANUR
      // -------------------------------------------------------------------------
      function buildShelfRack(x, y, z, rotY, width = 3.8) {
        const rack = new THREE.Group();
        rack.position.set(x, y, z);
        rack.rotation.y = rotY;

        // 4 vertical wooden uprights
        [-width * 0.48, width * 0.48].forEach((sx) => {
          [-0.42, 0.42].forEach((sz) => {
            const post = createToonMesh(
              new THREE.BoxGeometry(0.14, 4.6, 0.14),
              PALETTE.woodWarm
            );
            post.position.set(sx, 2.3, sz);
            rack.add(post);
          });
        });

        // 4 horizontal shelves stocked with baskets, textiles, and offerings
        const shelfHeights = [0.75, 1.85, 2.95, 4.05];
        shelfHeights.forEach((sy, idx) => {
          const plank = createToonMesh(
            new THREE.BoxGeometry(width, 0.1, 0.95),
            PALETTE.woodDark
          );
          plank.position.set(0, sy, 0);
          rack.add(plank);

          // Populate shelf items
          const itemCount = 4;
          for (let k = 0; k < itemCount; k++) {
            const ix = -width * 0.35 + k * (width * 0.23);
            if ((idx + k) % 3 === 0) {
              // Stacked colorful ceremonial fabrics
              [PALETTE.wastraPink, PALETTE.janurYellow, PALETTE.kebayaTeal].forEach((col, cIdx) => {
                const cloth = createToonMesh(
                  new THREE.BoxGeometry(0.55, 0.12, 0.58),
                  col
                );
                cloth.position.set(ix, sy + 0.11 + cIdx * 0.12, 0);
                rack.add(cloth);
              });
            } else if ((idx + k) % 3 === 1) {
              // Woven basket + offering
              const bsk = createToonMesh(
                new THREE.CylinderGeometry(0.28, 0.22, 0.36, 10),
                PALETTE.bambooMat
              );
              bsk.position.set(ix, sy + 0.23, 0);
              rack.add(bsk);

              const fl = createToonMesh(sphereGeo, PALETTE.marigold);
              fl.scale.set(0.22, 0.12, 0.22);
              fl.position.set(ix, sy + 0.43, 0);
              rack.add(fl);
            } else {
              // Small stone guardian statue or candle
              const statue = createToonMesh(
                new THREE.CylinderGeometry(0.16, 0.22, 0.55, 8),
                PALETTE.stoneMid
              );
              statue.position.set(ix, sy + 0.32, 0);
              rack.add(statue);

              const halo = createToonMesh(
                new THREE.CylinderGeometry(0.25, 0.25, 0.05, 12),
                PALETTE.goldDeep
              );
              halo.rotation.x = Math.PI / 2;
              halo.position.set(ix, sy + 0.48, -0.1);
              rack.add(halo);
            }
          }
        });

        worldGroup.add(rack);
      }

      buildShelfRack(-5.2, 0, -4.6, 0.18, 4.2);
      buildShelfRack(4.6, 0, -4.8, -0.15, 4.4);

      // Stylized Seated Balinese Artisans Weaving Janur Leaves
      function createArtisan({ x, z, rotY, topColor, sarongColor, hasUdeng = false }) {
        const person = new THREE.Group();
        person.position.set(x, 0, z);
        person.rotation.y = rotY;

        // Cross-legged seated lower body (Kamen / Sarong)
        const lap = createToonMesh(
          new THREE.CylinderGeometry(0.42, 0.52, 0.32, 10),
          sarongColor
        );
        lap.scale.set(1.2, 1.0, 0.85);
        lap.position.y = 0.16;
        person.add(lap);

        // Torso (Kebaya or White Shirt)
        const torso = createToonMesh(
          new THREE.CylinderGeometry(0.24, 0.31, 0.72, 10),
          topColor
        );
        torso.position.y = 0.65;
        torso.rotation.x = 0.14; // Leaning slightly forward into craft
        person.add(torso);

        // Head
        const head = createToonMesh(sphereGeo, PALETTE.skinTone);
        head.scale.set(0.21, 0.24, 0.22);
        head.position.set(0, 1.18, 0.08);
        person.add(head);

        // Hair bun (Sanggul) or Balinese headband (Udeng)
        if (hasUdeng) {
          const udeng = createToonMesh(
            new THREE.CylinderGeometry(0.225, 0.22, 0.14, 12),
            PALETTE.wastraWhite
          );
          udeng.position.set(0, 1.25, 0.08);
          person.add(udeng);

          const knot = createToonMesh(coneGeo, PALETTE.wastraWhite);
          knot.scale.set(0.08, 0.18, 0.08);
          knot.position.set(0, 1.38, 0.14);
          person.add(knot);
        } else {
          const hair = createToonMesh(sphereGeo, 0x1e130e);
          hair.scale.set(0.225, 0.23, 0.23);
          hair.position.set(0, 1.21, 0.05);
          person.add(hair);

          const bun = createToonMesh(sphereGeo, 0x1e130e);
          bun.scale.setScalar(0.12);
          bun.position.set(0, 1.24, -0.17);
          person.add(bun);
        }

        // Arms reaching forward holding janur palm strips
        [-0.26, 0.26].forEach((ax) => {
          const arm = createToonMesh(
            new THREE.CylinderGeometry(0.065, 0.055, 0.56, 8),
            topColor
          );
          arm.position.set(ax, 0.74, 0.24);
          arm.rotation.x = 1.05;
          arm.rotation.z = ax > 0 ? 0.25 : -0.25;
          person.add(arm);
        });

        // Janur palm leaf bundle in hands
        for (let j = 0; j < 5; j++) {
          const strip = createToonMesh(
            new THREE.BoxGeometry(0.04, 0.015, 0.52),
            j % 2 === 0 ? PALETTE.janurYellow : PALETTE.janurGreen
          );
          strip.position.set(0, 0.56, 0.45);
          strip.rotation.y = (j - 2) * 0.22;
          person.add(strip);
        }

        // Small offering tray & materials on mat beside artisan
        const workTray = createOfferingPlatter('canang');
        workTray.position.set(0.55, 0.04, 0.35);
        workTray.scale.setScalar(0.78);
        person.add(workTray);

        worldGroup.add(person);
        return person;
      }

      // Left artisan (woman in lilac kebaya)
      createArtisan({
        x: -4.8,
        z: 1.1,
        rotY: 0.75,
        topColor: PALETTE.kebayaLilac,
        sarongColor: 0xb45309
      });

      // Right artisans (two women & one man in white shirt + udeng)
      createArtisan({
        x: 3.95,
        z: 0.65,
        rotY: -0.55,
        topColor: PALETTE.kebayaTeal,
        sarongColor: 0x92400e
      });
      createArtisan({
        x: 5.25,
        z: 0.25,
        rotY: -2.4,
        topColor: PALETTE.kebayaMagenta,
        sarongColor: 0x78350f
      });
      createArtisan({
        x: 6.35,
        z: 1.75,
        rotY: -1.15,
        topColor: PALETTE.wastraWhite,
        sarongColor: 0xd97706,
        hasUdeng: true
      });

      // -------------------------------------------------------------------------

  altarRefs = { candleFlames, smokeWisps };
  return root;
}

export function getAltarAnimated() {
  return altarRefs;
}
