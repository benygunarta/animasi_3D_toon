import React, { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { 
  Users, Sparkles as SparklesIcon, Palette, 
  Smile, Glasses, Footprints, Hand, ArrowUpCircle,
  MessageCircle, Scissors, Meh, Ghost, Sun, Shirt,
  Video, Film, Camera
} from 'lucide-react';

// ============================================================================
// 1. KONFIGURASI PRESET & WARNA KARAKTER
// ============================================================================

const PRESET_CHARACTERS = [
  {
    name: 'Anak Laki-laki Kurus',
    badge: 'Anak • Kurus',
    config: {
      gender: 'laki',
      age: 'anak',
      bodyType: 'kurus',
      skinColor: '#ffdbac',
      hairColor: '#3b2f2f',
      hairStyle: 'auto',
      expression: 'happy',
      shirtColor: '#3b82f6',
      pantsColor: '#1e3a8a',
      shoeColor: '#ef4444',
      hasGlasses: false,
      hasCane: false,
      customHairOverride: false,
    }
  },
  {
    name: 'Anak Perempuan Gemuk',
    badge: 'Anak • Gemuk',
    config: {
      gender: 'perempuan',
      age: 'anak',
      bodyType: 'gemuk',
      skinColor: '#f1c27d',
      hairColor: '#1e1b18',
      hairStyle: 'auto',
      expression: 'happy',
      shirtColor: '#ec4899',
      pantsColor: '#fbcfe8',
      shoeColor: '#f43f5e',
      hasGlasses: false,
      hasCane: false,
      customHairOverride: false,
    }
  },
  {
    name: 'Pria Dewasa Normal',
    badge: 'Dewasa • Normal',
    config: {
      gender: 'laki',
      age: 'dewasa',
      bodyType: 'normal',
      skinColor: '#e0ac69',
      hairColor: '#27272a',
      hairStyle: 'auto',
      expression: 'happy',
      shirtColor: '#10b981',
      pantsColor: '#334155',
      shoeColor: '#0f172a',
      hasGlasses: false,
      hasCane: false,
      customHairOverride: false,
    }
  },
  {
    name: 'Wanita Dewasa Kurus',
    badge: 'Dewasa • Kurus',
    config: {
      gender: 'perempuan',
      age: 'dewasa',
      bodyType: 'kurus',
      skinColor: '#ffdbac',
      hairColor: '#7c2d12',
      hairStyle: 'auto',
      expression: 'happy',
      shirtColor: '#8b5cf6',
      pantsColor: '#4c1d95',
      shoeColor: '#f8fafc',
      hasGlasses: true,
      hasCane: false,
      customHairOverride: false,
    }
  },
  {
    name: 'Kakek Tua Kurus',
    badge: 'Lansia • Kurus',
    config: {
      gender: 'laki',
      age: 'tua',
      bodyType: 'kurus',
      skinColor: '#f1c27d',
      hairColor: '#e2e8f0',
      hairStyle: 'auto',
      expression: 'happy',
      shirtColor: '#d97706',
      pantsColor: '#475569',
      shoeColor: '#451a03',
      hasGlasses: true,
      hasCane: true,
      customHairOverride: false,
    }
  },
  {
    name: 'Nenek Tua Gemuk',
    badge: 'Lansia • Gemuk',
    config: {
      gender: 'perempuan',
      age: 'tua',
      bodyType: 'gemuk',
      skinColor: '#ffdbac',
      hairColor: '#f1f5f9',
      hairStyle: 'auto',
      expression: 'happy',
      shirtColor: '#0d9488',
      pantsColor: '#115e59',
      shoeColor: '#1e293b',
      hasGlasses: true,
      hasCane: false,
      customHairOverride: false,
    }
  },
  {
    name: 'Boneka Terkutuk',
    badge: 'Horor • Anak',
    vibe: 'horror',
    config: {
      gender: 'perempuan',
      age: 'anak',
      bodyType: 'kurus',
      skinColor: '#cbd5e1',
      hairColor: '#0f172a',
      hairStyle: 'pigtails',
      expression: 'creepy',
      shirtColor: '#4c1d95',
      pantsColor: '#1e1b4b',
      shoeColor: '#09090b',
      hasGlasses: false,
      hasCane: false,
      customHairOverride: true,
    }
  },
  {
    name: 'Hantu Kakek Gentayangan',
    badge: 'Horor • Lansia',
    vibe: 'horror',
    config: {
      gender: 'laki',
      age: 'tua',
      bodyType: 'kurus',
      skinColor: '#94a3b8',
      hairColor: '#e2e8f0',
      hairStyle: 'bald',
      expression: 'creepy',
      shirtColor: '#1f2937',
      pantsColor: '#111827',
      shoeColor: '#030712',
      hasGlasses: false,
      hasCane: true,
      customHairOverride: true,
    }
  },
  {
    name: 'Pocong',
    badge: 'Hantu Nusantara',
    vibe: 'horror',
    defaultAnim: 'pocong_hop',
    config: {
      ghostType: 'pocong',
      gender: 'laki',
      age: 'dewasa',
      bodyType: 'normal',
      skinColor: '#94a3b8',
      hairColor: '#f8fafc',
      hairStyle: 'bald',
      expression: 'creepy',
      shirtColor: '#f8fafc',
      pantsColor: '#f8fafc',
      shoeColor: '#e2e8f0',
      hasGlasses: false,
      hasCane: false,
      customHairOverride: true,
    }
  },
  {
    name: 'Kuntilanak',
    badge: 'Hantu Nusantara',
    vibe: 'horror',
    defaultAnim: 'haunt',
    config: {
      ghostType: 'kuntilanak',
      gender: 'perempuan',
      age: 'dewasa',
      bodyType: 'kurus',
      skinColor: '#cbd5e1',
      hairColor: '#09090b',
      hairStyle: 'long',
      expression: 'creepy',
      shirtColor: '#f1f5f9',
      pantsColor: '#f1f5f9',
      shoeColor: '#cbd5e1',
      hasGlasses: false,
      hasCane: false,
      customHairOverride: true,
    }
  },
  {
    name: 'Genderuwo',
    badge: 'Hantu Nusantara',
    vibe: 'horror',
    defaultAnim: 'haunt',
    config: {
      ghostType: 'genderuwo',
      gender: 'laki',
      age: 'dewasa',
      bodyType: 'gemuk',
      skinColor: '#1e1b18',
      hairColor: '#09090b',
      hairStyle: 'afro',
      expression: 'angry',
      shirtColor: '#18181b',
      pantsColor: '#18181b',
      shoeColor: '#09090b',
      hasGlasses: false,
      hasCane: false,
      customHairOverride: true,
    }
  },
  {
    name: 'Tuyul',
    badge: 'Hantu Nusantara',
    vibe: 'horror',
    defaultAnim: 'walk',
    config: {
      ghostType: 'tuyul',
      gender: 'laki',
      age: 'anak',
      bodyType: 'kurus',
      skinColor: '#94a3b8',
      hairColor: '#94a3b8',
      hairStyle: 'bald',
      expression: 'creepy',
      shirtColor: '#94a3b8',
      pantsColor: '#f8fafc',
      shoeColor: '#94a3b8',
      hasGlasses: false,
      hasCane: false,
      customHairOverride: true,
    }
  },
  {
    name: 'Jamet Laki-laki',
    badge: 'Jamet • Dewasa',
    defaultAnim: 'jamet_dance',
    config: {
      gender: 'laki',
      age: 'dewasa',
      bodyType: 'kurus',
      skinColor: '#e0ac69',
      hairColor: '#facc15',
      hairStyle: 'mullet',
      shirtStyle: 'oversize',
      expression: 'happy',
      shirtColor: '#f43f5e',
      pantsColor: '#0f172a',
      shoeColor: '#facc15',
      hasGlasses: false,
      hasJametGlasses: true,
      hasBandana: true,
      hasCane: false,
      customHairOverride: true,
    }
  },
  {
    name: 'Jamet Perempuan',
    badge: 'Jamet • Dewasa',
    defaultAnim: 'jamet_dance',
    config: {
      gender: 'perempuan',
      age: 'dewasa',
      bodyType: 'kurus',
      skinColor: '#ffdbac',
      hairColor: '#ec4899',
      hairStyle: 'mullet',
      shirtStyle: 'oversize',
      expression: 'happy',
      shirtColor: '#a855f7',
      pantsColor: '#1e1b4b',
      shoeColor: '#ec4899',
      hasGlasses: false,
      hasJametGlasses: true,
      hasBandana: true,
      hasCane: false,
      customHairOverride: true,
    }
  },
  {
    name: 'Anak Punk Pirang',
    badge: 'Punk • Ugal-ugalan',
    defaultAnim: 'fight',
    config: {
      gender: 'laki',
      age: 'dewasa',
      bodyType: 'kurus',
      skinColor: '#e0ac69',
      hairColor: '#fde047',
      hairStyle: 'punk',
      shirtStyle: 'vest_ugal',
      expression: 'angry',
      shirtColor: '#ef4444',
      pantsColor: '#09090b',
      shoeColor: '#dc2626',
      hasGlasses: false,
      hasJametGlasses: false,
      hasBandana: false,
      hasJametCap: false,
      hasAcne: true,
      hasBeard: true,
      hasMustache: true,
      hasCane: false,
      customHairOverride: true,
    }
  }
];

const INDONESIAN_GHOSTS = [
  { id: 'none', label: 'Manusia Biasa' },
  { id: 'pocong', label: 'Pocong' },
  { id: 'kuntilanak', label: 'Kuntilanak' },
  { id: 'genderuwo', label: 'Genderuwo' },
  { id: 'tuyul', label: 'Tuyul' },
  { id: 'sundel_bolong', label: 'Sundel Bolong' },
];

const SKIN_TONES = ['#ffdbac', '#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#cbd5e1', '#86efac'];
const OUTFIT_COLORS = ['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#0d9488', '#1e1b4b'];
const HAIR_COLORS = ['#1e1b18', '#3b2f2f', '#7c2d12', '#d97706', '#facc15', '#e2e8f0', '#ec4899', '#38bdf8'];

const HAIR_STYLES = [
  { id: 'auto', label: 'Otomatis' },
  { id: 'punk', label: 'Punk Duri' },
  { id: 'mullet', label: 'Mullet Jamet' },
  { id: 'neat', label: 'Pendek Rapi' },
  { id: 'messy', label: 'Berantakan' },
  { id: 'spiky', label: 'Jambul' },
  { id: 'mohawk', label: 'Mohawk' },
  { id: 'bob', label: 'Bob Pendek' },
  { id: 'ponytail', label: 'Kuncir Kuda' },
  { id: 'pigtails', label: 'Kuncir Dua' },
  { id: 'long', label: 'Panjang' },
  { id: 'bun', label: 'Sanggul' },
  { id: 'afro', label: 'Kribo' },
  { id: 'bald', label: 'Plontos' },
];

const SHIRT_STYLES = [
  { id: 'tshirt', label: 'Kaos Oblong' },
  { id: 'oversize', label: 'Kaos Jamet' },
  { id: 'vest_ugal', label: 'Rompi Ugal' },
  { id: 'shirt', label: 'Kemeja' },
  { id: 'hoodie', label: 'Jaket Hoodie' },
  { id: 'jacket', label: 'Jaket' },
  { id: 'overall', label: 'Baju Kodok' },
  { id: 'dress', label: 'Gaun / Tunik' },
];

const EXPRESSIONS = [
  { id: 'happy', label: 'Senyum' },
  { id: 'laugh', label: 'Ngakak' },
  { id: 'love', label: 'Jatuh Cinta' },
  { id: 'playful', label: 'Melet Tengil' },
  { id: 'surprised', label: 'Kaget' },
  { id: 'scared', label: 'Takut' },
  { id: 'angry', label: 'Marah' },
  { id: 'suspicious', label: 'Curiga' },
  { id: 'sad', label: 'Sedih' },
  { id: 'sleepy', label: 'Ngantuk' },
  { id: 'dizzy', label: 'Pusing K.O' },
  { id: 'disgusted', label: 'Jijik' },
  { id: 'creepy', label: 'Seram' },
];

const CAMERA_SHOTS = [
  { id: 'full', label: 'Full Body', pos: [0, 0.5, 4.3], target: [0, -0.1, 0], roll: 0 },
  { id: 'medium', label: 'Medium Shot', pos: [0, 0.55, 2.55], target: [0, 0.35, 0], roll: 0 },
  { id: 'closeup', label: 'Close-Up Wajah', pos: [0, 0.72, 1.55], target: [0, 0.65, 0], roll: 0 },
  { id: 'low_angle', label: 'Low Angle', pos: [0.35, -0.75, 2.85], target: [0, 0.35, 0], roll: 0 },
  { id: 'high_angle', label: 'High Angle', pos: [0, 2.55, 2.75], target: [0, -0.15, 0], roll: 0 },
  { id: 'dutch', label: 'Dutch Angle', pos: [0.65, 0.25, 2.9], target: [0, 0.15, 0], roll: 0.32 },
];

const CAMERA_MOVEMENTS = [
  { id: 'manual', label: 'Manual Orbit' },
  { id: 'orbit', label: 'Slow Orbit 360°' },
  { id: 'push_in', label: 'Dramatic Push-In' },
  { id: 'dolly_zoom', label: 'Dolly Zoom' },
  { id: 'handheld', label: 'Handheld Shake' },
];

const LENS_PRESETS = [
  { id: 'wide', label: '24mm Wide', fov: 62 },
  { id: 'normal', label: '50mm Normal', fov: 42 },
  { id: 'tele', label: '85mm Tele', fov: 26 },
];

// ============================================================================
// 2. HELPER PEMBUAT MESH TOON + OUTLINE (GAYA KARTUN 3D / CEL-SHADED)
// ============================================================================

function createToonGradientTexture() {
  const data = new Uint8Array([
    85, 85, 85, 255,    // Bayangan gelap
    195, 195, 195, 255, // Warna tengah
    255, 255, 255, 255  // Sorotan terang
  ]);
  const texture = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Membuat material outline yang mendorong vertex searah normal permukaan
 * sehingga ketebalan garis tepi konsisten & tegas meskipun objek di-scale tidak seragam.
 */
function createCartoonOutlineMaterial(thickness = 0.045) {
  const mat = new THREE.MeshBasicMaterial({
    color: '#09090f',
    side: THREE.BackSide,
  });
  mat.userData.thickness = { value: thickness };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uOutlineThickness = mat.userData.thickness;
    shader.vertexShader =
      `uniform float uOutlineThickness;\n` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        // Kompensasi skala model agar ketebalan outline tetap seragam di semua sumbu
        vec3 modelScale = vec3(
          length(vec3(modelMatrix[0].xyz)),
          length(vec3(modelMatrix[1].xyz)),
          length(vec3(modelMatrix[2].xyz))
        );
        vec3 safeScale = max(modelScale, vec3(0.05));
        vec3 n = length(normal) > 0.0001 ? normalize(normal) : vec3(0.0, 1.0, 0.0);
        transformed += n * (uOutlineThickness / safeScale);
        `
      );
  };
  return mat;
}

/**
 * Membuat grup mesh bergaya kartun dengan material Toon dan garis tepi gelap
 * (Inverted Hull Outline).
 */
function createToonPart({
  geometry,
  color,
  gradientMap,
  outlineMat,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  noOutline = false,
  castShadow = true,
}) {
  const group = new THREE.Group();
  group.position.set(...position);
  group.rotation.set(...rotation);
  group.scale.set(...scale);

  const mainMat = new THREE.MeshToonMaterial({ color, gradientMap });
  const mesh = new THREE.Mesh(geometry, mainMat);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  group.add(mesh);

  if (!noOutline) {
    const outlineMesh = new THREE.Mesh(geometry, outlineMat);
    group.add(outlineMesh);
  }

  return group;
}

/**
 * Kalkulasi proporsi anatomi berdasarkan Usia, Gender, dan Bentuk Tubuh
 */
function computeProportions(config) {
  const { gender, age, bodyType } = config;

  let heightScale = 1.0;
  let headScale = 1.0;
  let torsoHeight = 1.05;
  let legLength = 0.85;
  let hunchAngle = 0;
  let cheekChub = 1.0;

  if (age === 'anak') {
    heightScale = 0.72;
    headScale = 1.32;
    torsoHeight = 0.78;
    legLength = 0.62;
    cheekChub = 1.12;
  } else if (age === 'dewasa') {
    heightScale = 1.0;
    headScale = 0.96;
    torsoHeight = 1.12;
    legLength = 0.92;
    cheekChub = 1.0;
  } else if (age === 'tua') {
    heightScale = 0.91;
    headScale = 0.98;
    torsoHeight = 1.02;
    legLength = 0.84;
    hunchAngle = 0.24;
    cheekChub = 0.95;
  }

  let torsoWidth = 0.44;
  let torsoDepth = 0.34;
  let bellyBulge = 0.0;
  let limbThickness = 0.14;
  let faceWidth = 0.56;

  if (bodyType === 'kurus') {
    torsoWidth = gender === 'perempuan' ? 0.33 : 0.36;
    torsoDepth = 0.25;
    bellyBulge = -0.04;
    limbThickness = 0.105;
    faceWidth = 0.51;
  } else if (bodyType === 'normal') {
    torsoWidth = gender === 'perempuan' ? 0.39 : 0.45;
    torsoDepth = 0.32;
    bellyBulge = 0.02;
    limbThickness = 0.14;
    faceWidth = 0.56;
  } else if (bodyType === 'gemuk') {
    torsoWidth = 0.64;
    torsoDepth = 0.58;
    bellyBulge = 0.22;
    limbThickness = 0.205;
    faceWidth = 0.65 * cheekChub;
  }

  const shoulderWidth = gender === 'laki'
    ? torsoWidth * (bodyType === 'gemuk' ? 0.95 : 1.12)
    : torsoWidth * 0.92;
  const hipWidth = gender === 'perempuan' ? torsoWidth * 0.68 : torsoWidth * 0.58;

  return {
    heightScale,
    headScale,
    torsoHeight,
    legLength,
    hunchAngle,
    torsoWidth,
    torsoDepth,
    bellyBulge,
    limbThickness,
    faceWidth,
    shoulderWidth,
    hipWidth
  };
}

function buildCharacterRig(config, geometries, gradientMap, outlineMat, vibe = 'normal') {
  const proportions = computeProportions(config);
  const ghostType = config.ghostType || 'none';
  const isHorror = vibe === 'horror' || ghostType !== 'none';
  const effectiveHairColor = config.age === 'tua' && !config.customHairOverride
    ? '#e2e8f0'
    : config.hairColor;
  const effectiveSkinColor =
    ghostType === 'genderuwo'
      ? '#1c1917'
      : isHorror && ['#ffdbac', '#f1c27d', '#e0ac69'].includes(config.skinColor)
      ? '#cbd5e1'
      : config.skinColor;

  const root = new THREE.Group();
  root.scale.set(proportions.heightScale, proportions.heightScale, proportions.heightScale);

  const hipHeight = proportions.legLength + 0.12;
  const hipGroup = new THREE.Group();
  hipGroup.position.set(0, hipHeight, 0);
  root.add(hipGroup);

  // ==================== KAKI KIRI & KANAN ====================
  const leftLegPivot = new THREE.Group();
  const rightLegPivot = new THREE.Group();

  if (ghostType === 'pocong') {
    // Kain kafan menyatu membungkus kedua kaki & ikatan tali pocong di lutut/pergelangan kaki
    hipGroup.add(
      createToonPart({
        geometry: geometries.capsule,
        color: '#f8fafc',
        gradientMap,
        outlineMat,
        position: [0, -proportions.legLength * 0.48, 0],
        scale: [proportions.torsoWidth * 1.45, proportions.legLength * 0.58, proportions.torsoDepth * 1.35],
      }),
      createToonPart({
        geometry: geometries.torus,
        color: '#cbd5e1',
        gradientMap,
        outlineMat,
        position: [0, -proportions.legLength * 0.86, 0],
        rotation: [Math.PI / 2, 0, 0],
        scale: [proportions.torsoWidth * 1.3, proportions.torsoDepth * 1.25, 0.25],
      }),
      createToonPart({
        geometry: geometries.torus,
        color: '#cbd5e1',
        gradientMap,
        outlineMat,
        position: [0, -proportions.legLength * 0.35, 0],
        rotation: [Math.PI / 2, 0, 0],
        scale: [proportions.torsoWidth * 1.5, proportions.torsoDepth * 1.4, 0.25],
      })
    );
  } else if (ghostType === 'kuntilanak' || ghostType === 'sundel_bolong') {
    // Gaun panjang menjuntai menutupi kaki
    hipGroup.add(
      createToonPart({
        geometry: geometries.cone,
        color: '#f8fafc',
        gradientMap,
        outlineMat,
        position: [0, -proportions.legLength * 0.45, 0],
        scale: [proportions.torsoWidth * 1.65, proportions.legLength * 1.15, proportions.torsoDepth * 1.55],
      })
    );
  } else {
    const legColor = ghostType === 'tuyul' ? effectiveSkinColor : config.pantsColor;
    const footColor = ghostType === 'tuyul' || ghostType === 'genderuwo' ? effectiveSkinColor : config.shoeColor;

    leftLegPivot.position.set(proportions.hipWidth, 0, 0);
    leftLegPivot.add(
      createToonPart({
        geometry: geometries.capsule,
        color: legColor,
        gradientMap,
        outlineMat,
        position: [0, -proportions.legLength * 0.48, 0],
        scale: [proportions.limbThickness * 2.1, proportions.legLength * 0.55, proportions.limbThickness * 2.1],
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: footColor,
        gradientMap,
        outlineMat,
        position: [0, -proportions.legLength * 0.96, 0.08],
        scale: [proportions.limbThickness * 1.35, proportions.limbThickness * 0.85, proportions.limbThickness * 1.9],
      })
    );
    hipGroup.add(leftLegPivot);

    rightLegPivot.position.set(-proportions.hipWidth, 0, 0);
    rightLegPivot.add(
      createToonPart({
        geometry: geometries.capsule,
        color: legColor,
        gradientMap,
        outlineMat,
        position: [0, -proportions.legLength * 0.48, 0],
        scale: [proportions.limbThickness * 2.1, proportions.legLength * 0.55, proportions.limbThickness * 2.1],
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: footColor,
        gradientMap,
        outlineMat,
        position: [0, -proportions.legLength * 0.96, 0.08],
        scale: [proportions.limbThickness * 1.35, proportions.limbThickness * 0.85, proportions.limbThickness * 1.9],
      })
    );
    hipGroup.add(rightLegPivot);
  }

  // ==================== BADAN / TORSO ====================
  const bodyPivot = new THREE.Group();
  hipGroup.add(bodyPivot);

  const shirtStyle = config.shirtStyle || 'tshirt';
  const torsoColor =
    ghostType === 'pocong' || ghostType === 'kuntilanak' || ghostType === 'sundel_bolong'
      ? '#f8fafc'
      : ghostType === 'tuyul' || ghostType === 'genderuwo'
      ? effectiveSkinColor
      : config.shirtColor;

  bodyPivot.add(
    createToonPart({
      geometry: geometries.capsule,
      color: torsoColor,
      gradientMap,
      outlineMat,
      position: [0, proportions.torsoHeight * 0.46, 0],
      scale: [proportions.torsoWidth * 2.05, proportions.torsoHeight * 0.55, proportions.torsoDepth * 2.05],
    })
  );

  // Bulu Lebat Genderuwo di Bahu & Dada
  if (ghostType === 'genderuwo') {
    const furClusters = [
      [proportions.shoulderWidth * 0.85, proportions.torsoHeight * 0.82, 0, 0.28],
      [-proportions.shoulderWidth * 0.85, proportions.torsoHeight * 0.82, 0, 0.28],
      [0, proportions.torsoHeight * 0.72, proportions.torsoDepth * 0.65, 0.26],
      [0, proportions.torsoHeight * 0.65, -proportions.torsoDepth * 0.65, 0.28],
    ];
    furClusters.forEach(([fx, fy, fz, fr]) => {
      bodyPivot.add(
        createToonPart({
          geometry: geometries.sphere,
          color: '#09090b',
          gradientMap,
          outlineMat,
          position: [fx, fy, fz],
          scale: [fr, fr * 0.85, fr],
        })
      );
    });
  }

  // Luka Bolong di Punggung Khusus Sundel Bolong
  if (ghostType === 'sundel_bolong') {
    bodyPivot.add(
      createToonPart({
        geometry: geometries.sphere,
        color: '#450a0a',
        gradientMap,
        outlineMat,
        position: [0, proportions.torsoHeight * 0.48, -proportions.torsoDepth * 0.92],
        scale: [0.22, 0.34, 0.08],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: '#09090b',
        gradientMap,
        outlineMat,
        position: [0, proportions.torsoHeight * 0.48, -proportions.torsoDepth * 0.96],
        scale: [0.16, 0.26, 0.06],
        noOutline: true,
      })
    );
  }

  // Celana Pendek Putih Tuyul
  if (ghostType === 'tuyul') {
    bodyPivot.add(
      createToonPart({
        geometry: geometries.capsule,
        color: '#f8fafc',
        gradientMap,
        outlineMat,
        position: [0, proportions.torsoHeight * 0.12, 0],
        scale: [proportions.torsoWidth * 2.12, proportions.torsoHeight * 0.22, proportions.torsoDepth * 2.12],
      })
    );
  }

  // Perut Buncit (Jika Gemuk atau Lansia)
  if (proportions.bellyBulge > 0.01 && ghostType !== 'pocong') {
    bodyPivot.add(
      createToonPart({
        geometry: geometries.sphere,
        color: torsoColor,
        gradientMap,
        outlineMat,
        position: [0, proportions.torsoHeight * 0.34, proportions.torsoDepth * 0.52],
        scale: [
          proportions.torsoWidth * 0.92,
          proportions.torsoHeight * 0.36,
          proportions.torsoDepth * 0.72 + proportions.bellyBulge,
        ],
      })
    );
  }

  // Detail Model Pakaian (Kaos Oblong, Kemeja, Hoodie, Jaket, Baju Kodok, Gaun)
  if (ghostType === 'pocong') {
    bodyPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#cbd5e1',
        gradientMap,
        outlineMat,
        position: [0, proportions.torsoHeight * 0.92, 0.02],
        rotation: [Math.PI / 2, 0, 0],
        scale: [0.58, 0.55, 0.32],
      })
    );
  } else if (ghostType === 'none') {
    const frontZ = proportions.torsoDepth * 0.98 + Math.max(0, proportions.bellyBulge * 0.55);

    if (shirtStyle === 'tshirt') {
      // Kaos Oblong: Kerah bulat rib senada/kontras tipis
      bodyPivot.add(
        createToonPart({
          geometry: geometries.torus,
          color: '#ffffff',
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.91, 0.02],
          rotation: [Math.PI / 2, 0, 0],
          scale: [0.47, 0.43, 0.24],
          noOutline: true,
        })
      );
    } else if (shirtStyle === 'shirt') {
      // Kemeja: Kerah lipat V + lipatan plaket & deretan kancing
      bodyPivot.add(
        createToonPart({
          geometry: geometries.cone,
          color: '#ffffff',
          gradientMap,
          outlineMat,
          position: [0.11, proportions.torsoHeight * 0.88, proportions.torsoDepth * 0.65],
          rotation: [0.35, 0, -2.5],
          scale: [0.13, 0.16, 0.06],
        }),
        createToonPart({
          geometry: geometries.cone,
          color: '#ffffff',
          gradientMap,
          outlineMat,
          position: [-0.11, proportions.torsoHeight * 0.88, proportions.torsoDepth * 0.65],
          rotation: [0.35, 0, 2.5],
          scale: [0.13, 0.16, 0.06],
        }),
        createToonPart({
          geometry: geometries.capsule,
          color: '#f8fafc',
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.48, frontZ],
          scale: [0.055, proportions.torsoHeight * 0.42, 0.03],
          noOutline: true,
        })
      );
      [0.72, 0.54, 0.36, 0.18].forEach((by) => {
        bodyPivot.add(
          createToonPart({
            geometry: geometries.sphereTiny,
            color: '#1e293b',
            gradientMap,
            outlineMat,
            position: [0, proportions.torsoHeight * by, frontZ + 0.015],
            scale: [0.022, 0.022, 0.015],
            noOutline: true,
          })
        );
      });
    } else if (shirtStyle === 'hoodie') {
      // Jaket Hoodie: Tudung lipat di belakang leher + tali serut + saku kanguru depan
      bodyPivot.add(
        createToonPart({
          geometry: geometries.torus,
          color: torsoColor,
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.92, -0.08],
          rotation: [Math.PI / 2.6, 0, 0],
          scale: [0.68, 0.72, 0.58],
        }),
        // Tali hoodie kiri & kanan
        createToonPart({
          geometry: geometries.capsule,
          color: '#f8fafc',
          gradientMap,
          outlineMat,
          position: [0.07, proportions.torsoHeight * 0.72, proportions.torsoDepth * 0.94],
          scale: [0.024, 0.13, 0.024],
          noOutline: true,
        }),
        createToonPart({
          geometry: geometries.capsule,
          color: '#f8fafc',
          gradientMap,
          outlineMat,
          position: [-0.07, proportions.torsoHeight * 0.72, proportions.torsoDepth * 0.94],
          scale: [0.024, 0.13, 0.024],
          noOutline: true,
        }),
        // Saku kanguru bagian perut
        createToonPart({
          geometry: geometries.capsule,
          color: torsoColor,
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.24, frontZ],
          rotation: [0, 0, Math.PI / 2],
          scale: [0.18, proportions.torsoWidth * 0.78, 0.08],
        })
      );
    } else if (shirtStyle === 'jacket') {
      // Jaket Bomber / Varsity: Kerah tinggi + resleting tengah + ban pinggang gelap
      bodyPivot.add(
        createToonPart({
          geometry: geometries.torus,
          color: '#1e293b',
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.91, 0.02],
          rotation: [Math.PI / 2, 0, 0],
          scale: [0.54, 0.5, 0.34],
        }),
        createToonPart({
          geometry: geometries.capsule,
          color: '#cbd5e1',
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.48, frontZ],
          scale: [0.032, proportions.torsoHeight * 0.44, 0.025],
          noOutline: true,
        }),
        createToonPart({
          geometry: geometries.torus,
          color: '#1e293b',
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.06, 0],
          rotation: [Math.PI / 2, 0, 0],
          scale: [proportions.torsoWidth * 1.98, proportions.torsoDepth * 1.98, 0.28],
        })
      );
    } else if (shirtStyle === 'overall') {
      // Baju Kodok (Overall): Bagian bib celana di dada + tali bahu + 2 kancing kuningan
      const bibColor = config.pantsColor || '#1e3a8a';
      bodyPivot.add(
        createToonPart({
          geometry: geometries.capsule,
          color: bibColor,
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.32, frontZ * 0.96],
          scale: [proportions.torsoWidth * 1.08, proportions.torsoHeight * 0.32, 0.09],
        }),
        // Tali bahu kiri & kanan
        createToonPart({
          geometry: geometries.torus,
          color: bibColor,
          gradientMap,
          outlineMat,
          position: [proportions.torsoWidth * 0.46, proportions.torsoHeight * 0.72, 0.02],
          rotation: [0, Math.PI / 2, 0],
          scale: [proportions.torsoDepth * 1.85, 0.48, 0.14],
        }),
        createToonPart({
          geometry: geometries.torus,
          color: bibColor,
          gradientMap,
          outlineMat,
          position: [-proportions.torsoWidth * 0.46, proportions.torsoHeight * 0.72, 0.02],
          rotation: [0, Math.PI / 2, 0],
          scale: [proportions.torsoDepth * 1.85, 0.48, 0.14],
        }),
        // Kancing logam
        createToonPart({
          geometry: geometries.sphereTiny,
          color: '#f59e0b',
          gradientMap,
          outlineMat,
          position: [proportions.torsoWidth * 0.42, proportions.torsoHeight * 0.56, frontZ + 0.03],
          scale: [0.035, 0.035, 0.02],
          noOutline: true,
        }),
        createToonPart({
          geometry: geometries.sphereTiny,
          color: '#f59e0b',
          gradientMap,
          outlineMat,
          position: [-proportions.torsoWidth * 0.42, proportions.torsoHeight * 0.56, frontZ + 0.03],
          scale: [0.035, 0.035, 0.02],
          noOutline: true,
        })
      );
    } else if (shirtStyle === 'dress') {
      // Gaun / Tunik: Rok melebar di bagian pinggul + pita pinggang
      bodyPivot.add(
        createToonPart({
          geometry: geometries.cone,
          color: torsoColor,
          gradientMap,
          outlineMat,
          position: [0, -proportions.legLength * 0.16, 0],
          scale: [proportions.torsoWidth * 1.62, proportions.legLength * 0.65, proportions.torsoDepth * 1.52],
        }),
        createToonPart({
          geometry: geometries.torus,
          color: '#ffffff',
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.12, 0],
          rotation: [Math.PI / 2, 0, 0],
          scale: [proportions.torsoWidth * 2.02, proportions.torsoDepth * 2.02, 0.22],
        })
      );
    } else if (shirtStyle === 'oversize') {
      // Kaos Jamet Oversize: Potongan gombrong panjang ke bawah + motif kilat/api mencolok & kalung rantai
      bodyPivot.add(
        createToonPart({
          geometry: geometries.capsule,
          color: torsoColor,
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.28, 0],
          scale: [proportions.torsoWidth * 2.38, proportions.torsoHeight * 0.68, proportions.torsoDepth * 2.32],
        }),
        // Motif kilat/bintang mencolok di dada
        createToonPart({
          geometry: geometries.cone,
          color: '#facc15',
          gradientMap,
          outlineMat,
          position: [0.05, proportions.torsoHeight * 0.56, frontZ + 0.08],
          rotation: [0, 0, -0.35],
          scale: [0.16, 0.24, 0.04],
          noOutline: true,
        }),
        createToonPart({
          geometry: geometries.cone,
          color: '#38bdf8',
          gradientMap,
          outlineMat,
          position: [-0.04, proportions.torsoHeight * 0.44, frontZ + 0.08],
          rotation: [0, 0, 2.8],
          scale: [0.15, 0.22, 0.04],
          noOutline: true,
        }),
        // Kalung rantai tebal
        createToonPart({
          geometry: geometries.torus,
          color: '#facc15',
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.86, 0.04],
          rotation: [Math.PI / 2.2, 0, 0],
          scale: [0.56, 0.52, 0.24],
        })
      );
    } else if (shirtStyle === 'vest_ugal') {
      // Rompi Ugal-ugalan tanpa lengan di atas kaos dalam kontras
      bodyPivot.add(
        createToonPart({
          geometry: geometries.capsule,
          color: '#18181b',
          gradientMap,
          outlineMat,
          position: [proportions.torsoWidth * 0.54, proportions.torsoHeight * 0.48, 0.02],
          scale: [proportions.torsoWidth * 0.92, proportions.torsoHeight * 0.56, proportions.torsoDepth * 2.16],
        }),
        createToonPart({
          geometry: geometries.capsule,
          color: '#18181b',
          gradientMap,
          outlineMat,
          position: [-proportions.torsoWidth * 0.54, proportions.torsoHeight * 0.48, 0.02],
          scale: [proportions.torsoWidth * 0.92, proportions.torsoHeight * 0.56, proportions.torsoDepth * 2.16],
        }),
        // Kalung rantai & gesper sabuk mencolok
        createToonPart({
          geometry: geometries.torus,
          color: '#e2e8f0',
          gradientMap,
          outlineMat,
          position: [0, proportions.torsoHeight * 0.85, 0.05],
          rotation: [Math.PI / 2.2, 0, 0],
          scale: [0.52, 0.48, 0.2],
        })
      );
    }
  }

  // ==================== LENGAN KIRI & KANAN ====================
  const leftArmPivot = new THREE.Group();
  const rightArmPivot = new THREE.Group();

  // Pocong tangannya terikat di dalam kain kafan (tidak ada lengan terpisah)
  if (ghostType !== 'pocong') {
    const isShortSleeve =
      ghostType === 'none' &&
      (shirtStyle === 'tshirt' ||
        shirtStyle === 'oversize' ||
        shirtStyle === 'vest_ugal' ||
        shirtStyle === 'overall' ||
        shirtStyle === 'dress');
    const sleeveColor =
      ghostType === 'kuntilanak' || ghostType === 'sundel_bolong'
        ? '#f8fafc'
        : ghostType === 'tuyul' || ghostType === 'genderuwo'
        ? effectiveSkinColor
        : config.shirtColor;

    const buildArmParts = (pivot) => {
      if (isShortSleeve) {
        // Lengan Pendek (Bahu memakai baju, lengan bawah warna kulit)
        pivot.add(
          createToonPart({
            geometry: geometries.capsule,
            color: sleeveColor,
            gradientMap,
            outlineMat,
            position: [0, -proportions.torsoHeight * 0.15, 0],
            scale: [proportions.limbThickness * 1.98, proportions.torsoHeight * 0.18, proportions.limbThickness * 1.98],
          }),
          createToonPart({
            geometry: geometries.capsule,
            color: effectiveSkinColor,
            gradientMap,
            outlineMat,
            position: [0, -proportions.torsoHeight * 0.38, 0],
            scale: [proportions.limbThickness * 1.68, proportions.torsoHeight * 0.28, proportions.limbThickness * 1.68],
          })
        );
      } else {
        // Lengan Panjang (Kemeja, Hoodie, Jaket)
        pivot.add(
          createToonPart({
            geometry: geometries.capsule,
            color: sleeveColor,
            gradientMap,
            outlineMat,
            position: [0, -proportions.torsoHeight * 0.32, 0],
            scale: [proportions.limbThickness * 1.92, proportions.torsoHeight * 0.38, proportions.limbThickness * 1.92],
          })
        );
      }

      // Telapak Tangan
      pivot.add(
        createToonPart({
          geometry: geometries.sphere,
          color: effectiveSkinColor,
          gradientMap,
          outlineMat,
          position: [0, -proportions.torsoHeight * 0.65, 0],
          scale: [proportions.limbThickness * 1.15, proportions.limbThickness * 1.25, proportions.limbThickness * 1.1],
        })
      );
    };

    leftArmPivot.position.set(
      proportions.shoulderWidth + proportions.limbThickness * 0.5,
      proportions.torsoHeight * 0.82,
      0
    );
    buildArmParts(leftArmPivot);
    bodyPivot.add(leftArmPivot);

    rightArmPivot.position.set(
      -proportions.shoulderWidth - proportions.limbThickness * 0.5,
      proportions.torsoHeight * 0.82,
      0
    );
    buildArmParts(rightArmPivot);
    bodyPivot.add(rightArmPivot);
  }

  // Tongkat Jalan Khusus Lansia
  if (config.age === 'tua' && config.hasCane) {
    const caneGroup = new THREE.Group();
    caneGroup.position.set(0, -proportions.torsoHeight * 0.65, 0.08);
    caneGroup.add(
      createToonPart({
        geometry: geometries.cylinder,
        color: '#78350f',
        gradientMap,
        outlineMat,
        position: [0, -0.45, 0],
        scale: [0.055, 0.95, 0.055],
      }),
      createToonPart({
        geometry: geometries.torus,
        color: '#d97706',
        gradientMap,
        outlineMat,
        position: [0, 0.02, -0.06],
        rotation: [0, Math.PI / 2, 0],
        scale: [0.14, 0.14, 0.18],
      })
    );
    rightArmPivot.add(caneGroup);
  }

  // ==================== LEHER & KEPALA ====================
  const headPivot = new THREE.Group();
  headPivot.position.set(0, proportions.torsoHeight * 0.96, 0.02);
  headPivot.scale.set(proportions.headScale, proportions.headScale, proportions.headScale);
  bodyPivot.add(headPivot);

  // Leher
  headPivot.add(
    createToonPart({
      geometry: geometries.cylinder,
      color: effectiveSkinColor,
      gradientMap,
      outlineMat,
      position: [0, 0.12, 0],
      scale: [0.22, 0.25, 0.22],
    })
  );

  // Kepala Utama
  headPivot.add(
    createToonPart({
      geometry: geometries.sphere,
      color: effectiveSkinColor,
      gradientMap,
      outlineMat,
      position: [0, 0.56, 0],
      scale: [proportions.faceWidth, 0.58, 0.54],
    })
  );

  // Tudung Kain Kafan & Ikatan Jambul Kepala Khas Pocong
  if (ghostType === 'pocong') {
    headPivot.add(
      // Kerudung kain kafan mengelilingi wajah
      createToonPart({
        geometry: geometries.sphere,
        color: '#f8fafc',
        gradientMap,
        outlineMat,
        position: [0, 0.58, -0.05],
        scale: [proportions.faceWidth * 1.14, 0.66, 0.62],
      }),
      // Tali pengikat di puncak kepala
      createToonPart({
        geometry: geometries.torus,
        color: '#cbd5e1',
        gradientMap,
        outlineMat,
        position: [0, 1.22, -0.04],
        rotation: [Math.PI / 2, 0, 0],
        scale: [0.22, 0.22, 0.22],
      }),
      // Jambul ujung kain kafan di atas kepala
      createToonPart({
        geometry: geometries.cone,
        color: '#f8fafc',
        gradientMap,
        outlineMat,
        position: [0, 1.38, -0.04],
        rotation: [0, 0, -0.15],
        scale: [0.24, 0.38, 0.24],
      })
    );
  }

  // Telinga Kiri & Kanan (Disembunyikan pada Pocong karena tertutup kafan)
  if (ghostType !== 'pocong') {
    headPivot.add(
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveSkinColor,
        gradientMap,
        outlineMat,
        position: [proportions.faceWidth * 0.96, 0.54, 0],
        scale: [0.11, 0.14, 0.08],
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveSkinColor,
        gradientMap,
        outlineMat,
        position: [-proportions.faceWidth * 0.96, 0.54, 0],
        scale: [0.11, 0.14, 0.08],
      })
    );
  }

  // ==================== FITUR WAJAH KARTUN & EKSPRESI ====================
  const expression = config.expression || (isHorror ? 'creepy' : 'happy');

  const createEye = (xPos, isLeft) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(xPos, 0.58, 0.48);

    // Lingkaran hitam cekung di sekitar mata pada mode horor
    if (isHorror) {
      const darkRing = new THREE.Mesh(
        geometries.sphereSmall,
        new THREE.MeshBasicMaterial({ color: '#1e1b2e' })
      );
      darkRing.position.set(0, -0.005, -0.008);
      darkRing.scale.set(0.125, 0.145, 0.045);
      eyeGroup.add(darkRing);
    }

    // Ekspresi Jatuh Cinta: Mata Hati Merah Muda
    if (expression === 'love') {
      const heartMat = new THREE.MeshBasicMaterial({ color: '#f43f5e' });
      const leftLobe = new THREE.Mesh(geometries.sphereSmall, heartMat);
      leftLobe.position.set(0.032, 0.025, 0.02);
      leftLobe.scale.set(0.048, 0.048, 0.03);

      const rightLobe = new THREE.Mesh(geometries.sphereSmall, heartMat);
      rightLobe.position.set(-0.032, 0.025, 0.02);
      rightLobe.scale.set(0.048, 0.048, 0.03);

      const bottomTip = new THREE.Mesh(geometries.cone, heartMat);
      bottomTip.position.set(0, -0.028, 0.02);
      bottomTip.rotation.set(0, 0, Math.PI);
      bottomTip.scale.set(0.115, 0.11, 0.04);

      eyeGroup.add(leftLobe, rightLobe, bottomTip);
      return eyeGroup;
    }

    // Ekspresi Pusing K.O: Mata Silang (X)
    if (expression === 'dizzy') {
      const xMat = new THREE.MeshBasicMaterial({ color: '#1e1b2e' });
      const bar1 = new THREE.Mesh(geometries.capsule, xMat);
      bar1.position.set(0, 0, 0.02);
      bar1.rotation.set(0, 0, Math.PI / 4);
      bar1.scale.set(0.026, 0.13, 0.026);

      const bar2 = new THREE.Mesh(geometries.capsule, xMat);
      bar2.position.set(0, 0, 0.02);
      bar2.rotation.set(0, 0, -Math.PI / 4);
      bar2.scale.set(0.026, 0.13, 0.026);

      eyeGroup.add(bar1, bar2);
      return eyeGroup;
    }

    // Ekspresi Ngakak atau Mata Kanan Mengedip (Wink) saat Melet Tengil
    if (expression === 'laugh' || (expression === 'playful' && !isLeft)) {
      const arcMesh = new THREE.Mesh(
        geometries.torus,
        new THREE.MeshBasicMaterial({ color: '#1e1b2e' })
      );
      arcMesh.position.set(0, -0.01, 0.02);
      arcMesh.scale.set(0.13, 0.12, 0.06);
      eyeGroup.add(arcMesh);
      return eyeGroup;
    }

    const eyeScale =
      expression === 'surprised' || expression === 'scared' || expression === 'creepy'
        ? 1.24
        : expression === 'angry' || expression === 'disgusted'
        ? 0.9
        : 1.0;
    eyeGroup.scale.set(eyeScale, eyeScale, 1);

    const sclera = new THREE.Mesh(
      geometries.sphereSmall,
      new THREE.MeshBasicMaterial({ color: isHorror ? '#fef08a' : '#ffffff' })
    );
    sclera.scale.set(0.095, 0.115, 0.05);

    const pupil = new THREE.Mesh(
      geometries.sphereSmall,
      new THREE.MeshBasicMaterial({ color: isHorror ? '#dc2626' : '#1e1b2e' })
    );
    const pupilOffsetX = expression === 'suspicious' ? 0.024 : 0;
    const pupilOffsetY = expression === 'sad' ? -0.015 : expression === 'sleepy' ? -0.02 : 0;
    pupil.position.set(pupilOffsetX, pupilOffsetY, 0.035);
    const pupilScale =
      expression === 'surprised' || expression === 'scared' || expression === 'creepy' ? 0.52 : 1.0;
    pupil.scale.set(0.058 * pupilScale, 0.072 * pupilScale, 0.03);

    const catchlight = new THREE.Mesh(
      geometries.sphereTiny,
      new THREE.MeshBasicMaterial({ color: '#ffffff' })
    );
    catchlight.position.set(pupilOffsetX + 0.022, pupilOffsetY + 0.026, 0.052);
    catchlight.scale.set(0.018, 0.02, 0.012);

    eyeGroup.add(sclera, pupil, catchlight);

    // Bulu Mata Opsional
    const showEyelashes =
      config.hasEyelashes !== undefined ? config.hasEyelashes : config.gender === 'perempuan';
    if (showEyelashes) {
      const lashMat = new THREE.MeshBasicMaterial({ color: '#09090f' });
      const lash1 = new THREE.Mesh(geometries.capsule, lashMat);
      lash1.position.set(isLeft ? 0.088 : -0.088, 0.068, 0.022);
      lash1.rotation.set(0, 0, isLeft ? -0.55 : 0.55);
      lash1.scale.set(0.012, 0.045, 0.012);

      const lash2 = new THREE.Mesh(geometries.capsule, lashMat);
      lash2.position.set(isLeft ? 0.068 : -0.068, 0.085, 0.024);
      lash2.rotation.set(0, 0, isLeft ? -0.32 : 0.32);
      lash2.scale.set(0.012, 0.042, 0.012);

      eyeGroup.add(lash1, lash2);
    }

    return eyeGroup;
  };

  const leftEye = createEye(0.21, true);
  const rightEye = createEye(-0.21, false);
  headPivot.add(leftEye, rightEye);

  // Air Mata Animasi (Muncul saat ekspresi Sedih atau pose Menangis aktif)
  const leftTear = createToonPart({
    geometry: geometries.sphereSmall,
    color: '#38bdf8',
    gradientMap,
    outlineMat,
    position: [0.22, 0.46, 0.51],
    scale: [0.028, 0.048, 0.025],
    noOutline: true,
  });
  const rightTear = createToonPart({
    geometry: geometries.sphereSmall,
    color: '#38bdf8',
    gradientMap,
    outlineMat,
    position: [-0.22, 0.46, 0.51],
    scale: [0.028, 0.048, 0.025],
    noOutline: true,
  });
  leftTear.visible = false;
  rightTear.visible = false;
  headPivot.add(leftTear, rightTear);

  // Tetesan Keringat Dingin Animasi (Muncul di pelipis saat ekspresi Takut)
  const sweatDrop1 = new THREE.Group();
  sweatDrop1.position.set(0.39, 0.78, 0.34);
  sweatDrop1.add(
    createToonPart({
      geometry: geometries.sphereSmall,
      color: '#bae6fd',
      gradientMap,
      outlineMat,
      position: [0, -0.015, 0],
      scale: [0.028, 0.036, 0.024],
      noOutline: true,
    }),
    createToonPart({
      geometry: geometries.cone,
      color: '#bae6fd',
      gradientMap,
      outlineMat,
      position: [0, 0.024, 0],
      scale: [0.045, 0.055, 0.04],
      noOutline: true,
    })
  );

  const sweatDrop2 = new THREE.Group();
  sweatDrop2.position.set(-0.37, 0.72, 0.36);
  sweatDrop2.add(
    createToonPart({
      geometry: geometries.sphereSmall,
      color: '#bae6fd',
      gradientMap,
      outlineMat,
      position: [0, -0.012, 0],
      scale: [0.022, 0.03, 0.02],
      noOutline: true,
    }),
    createToonPart({
      geometry: geometries.cone,
      color: '#bae6fd',
      gradientMap,
      outlineMat,
      position: [0, 0.02, 0],
      scale: [0.036, 0.045, 0.032],
      noOutline: true,
    })
  );
  sweatDrop1.visible = false;
  sweatDrop2.visible = false;
  headPivot.add(sweatDrop1, sweatDrop2);

  // Alis Dinamis Berdasarkan Ekspresi
  let browY = 0.72;
  let leftBrowY = browY;
  let rightBrowY = browY;
  let leftBrowRotZ = config.age === 'tua' ? 0.12 : -0.08;
  let rightBrowRotZ = config.age === 'tua' ? -0.12 : 0.08;

  if (expression === 'surprised' || expression === 'laugh' || expression === 'love') {
    leftBrowY = 0.77;
    rightBrowY = 0.77;
    leftBrowRotZ = 0.14;
    rightBrowRotZ = -0.14;
  } else if (expression === 'scared') {
    leftBrowY = 0.76;
    rightBrowY = 0.76;
    leftBrowRotZ = 0.34;
    rightBrowRotZ = -0.34;
  } else if (expression === 'angry') {
    leftBrowY = 0.69;
    rightBrowY = 0.69;
    leftBrowRotZ = -0.34;
    rightBrowRotZ = 0.34;
  } else if (expression === 'suspicious') {
    leftBrowY = 0.77;
    rightBrowY = 0.69;
    leftBrowRotZ = 0.24;
    rightBrowRotZ = 0.28;
  } else if (expression === 'disgusted') {
    leftBrowY = 0.74;
    rightBrowY = 0.68;
    leftBrowRotZ = -0.18;
    rightBrowRotZ = 0.36;
  } else if (expression === 'sleepy') {
    leftBrowY = 0.7;
    rightBrowY = 0.7;
    leftBrowRotZ = 0.06;
    rightBrowRotZ = -0.06;
  } else if (expression === 'sad' || expression === 'dizzy') {
    leftBrowY = 0.73;
    rightBrowY = 0.73;
    leftBrowRotZ = 0.28;
    rightBrowRotZ = -0.28;
  } else if (expression === 'creepy') {
    leftBrowY = 0.75;
    rightBrowY = 0.75;
    leftBrowRotZ = -0.28;
    rightBrowRotZ = 0.28;
  }

  headPivot.add(
    createToonPart({
      geometry: geometries.capsule,
      color: effectiveHairColor,
      gradientMap,
      outlineMat,
      position: [0.21, leftBrowY, 0.48],
      rotation: [0, 0, leftBrowRotZ],
      scale: [0.14, 0.025, 0.04],
      noOutline: true,
    }),
    createToonPart({
      geometry: geometries.capsule,
      color: effectiveHairColor,
      gradientMap,
      outlineMat,
      position: [-0.21, rightBrowY, 0.48],
      rotation: [0, 0, rightBrowRotZ],
      scale: [0.14, 0.025, 0.04],
      noOutline: true,
    })
  );

  // Hidung Kartun
  headPivot.add(
    createToonPart({
      geometry: geometries.sphere,
      color: effectiveSkinColor,
      gradientMap,
      outlineMat,
      position: [0, 0.51, 0.55],
      scale: [0.065, 0.055, 0.075],
      noOutline: true,
    })
  );

  // Mulut Ekspresif
  const mouthPivot = new THREE.Group();
  mouthPivot.position.set(0, 0.36, 0.52);
  headPivot.add(mouthPivot);

  if (expression === 'creepy') {
    // Senyum lebar mengerikan dengan jahitan vertikal
    mouthPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#09090b',
        gradientMap,
        outlineMat,
        position: [0, 0.03, 0],
        rotation: [0.15, 0, Math.PI],
        scale: [0.19, 0.14, 0.08],
        noOutline: true,
      })
    );
    [-0.1, -0.05, 0, 0.05, 0.1].forEach((sx, idx) => {
      mouthPivot.add(
        createToonPart({
          geometry: geometries.capsule,
          color: '#334155',
          gradientMap,
          outlineMat,
          position: [sx, -0.02 + Math.abs(sx) * 0.25, 0.015],
          rotation: [0, 0, idx % 2 === 0 ? 0.15 : -0.15],
          scale: [0.012, 0.045, 0.012],
          noOutline: true,
        })
      );
    });
  } else if (expression === 'happy' || expression === 'love') {
    mouthPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#be123c',
        gradientMap,
        outlineMat,
        position: [0, 0.02, 0],
        rotation: [0.2, 0, Math.PI],
        scale: [0.14, 0.11, 0.08],
        noOutline: true,
      })
    );
  } else if (expression === 'laugh') {
    // Mulut terbuka lebar tertawa ngakak + lidah
    mouthPivot.add(
      createToonPart({
        geometry: geometries.sphere,
        color: '#881337',
        gradientMap,
        outlineMat,
        position: [0, -0.015, 0.005],
        scale: [0.115, 0.085, 0.04],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: '#fb7185',
        gradientMap,
        outlineMat,
        position: [0, -0.055, 0.022],
        scale: [0.068, 0.04, 0.03],
        noOutline: true,
      })
    );
  } else if (expression === 'playful') {
    // Senyum tengil dengan lidah menjulur keluar (melet)
    mouthPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#be123c',
        gradientMap,
        outlineMat,
        position: [0, 0.02, 0],
        rotation: [0.2, 0, Math.PI],
        scale: [0.14, 0.1, 0.08],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.capsule,
        color: '#fb7185',
        gradientMap,
        outlineMat,
        position: [-0.025, -0.048, 0.035],
        rotation: [0.35, 0, -0.18],
        scale: [0.065, 0.065, 0.035],
        noOutline: true,
      })
    );
  } else if (expression === 'surprised' || expression === 'sleepy') {
    mouthPivot.add(
      createToonPart({
        geometry: geometries.sphere,
        color: '#881337',
        gradientMap,
        outlineMat,
        position: [0, -0.01, 0],
        scale: [0.065, expression === 'sleepy' ? 0.095 : 0.085, 0.04],
        noOutline: true,
      })
    );
  } else if (expression === 'scared' || expression === 'dizzy') {
    // Mulut bergetar / menganga panik atau pusing
    mouthPivot.add(
      createToonPart({
        geometry: geometries.sphere,
        color: '#881337',
        gradientMap,
        outlineMat,
        position: [0, -0.02, 0],
        scale: [0.095, 0.065, 0.04],
        noOutline: true,
      })
    );
  } else if (expression === 'suspicious') {
    // Menyeringai miring (Smirk)
    mouthPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#be123c',
        gradientMap,
        outlineMat,
        position: [0.01, 0.015, 0],
        rotation: [0.2, 0, Math.PI + 0.28],
        scale: [0.13, 0.08, 0.08],
        noOutline: true,
      })
    );
  } else if (expression === 'disgusted') {
    // Mulut melengkung bergelombang menahan mual
    mouthPivot.add(
      createToonPart({
        geometry: geometries.capsule,
        color: '#881337',
        gradientMap,
        outlineMat,
        position: [0, -0.025, 0.01],
        rotation: [0, 0, Math.PI / 2 + 0.22],
        scale: [0.032, 0.13, 0.03],
        noOutline: true,
      })
    );
  } else if (expression === 'angry') {
    mouthPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#9f1239',
        gradientMap,
        outlineMat,
        position: [0, -0.04, 0],
        rotation: [-0.2, 0, 0],
        scale: [0.14, 0.09, 0.08],
        noOutline: true,
      })
    );
  } else if (expression === 'sad') {
    mouthPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#be123c',
        gradientMap,
        outlineMat,
        position: [0, -0.05, 0],
        rotation: [-0.2, 0, 0],
        scale: [0.13, 0.09, 0.08],
        noOutline: true,
      })
    );
  }

  // Mulut Berbicara (Oval merah gelap yang membesar-mengecil saat animasi 'talk')
  const talkingMouth = createToonPart({
    geometry: geometries.sphere,
    color: '#881337',
    gradientMap,
    outlineMat,
    position: [0, -0.015, 0.015],
    scale: [0.08, 0.05, 0.045],
    noOutline: true,
  });
  talkingMouth.visible = false;
  mouthPivot.add(talkingMouth);

  // Pipi Merona (Chubby Blush untuk Anak / Perempuan pada mode normal)
  if (!isHorror && (config.age === 'anak' || config.gender === 'perempuan')) {
    headPivot.add(
      createToonPart({
        geometry: geometries.sphere,
        color: '#fb7185',
        gradientMap,
        outlineMat,
        position: [0.32, 0.44, 0.45],
        scale: [0.075, 0.045, 0.02],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: '#fb7185',
        gradientMap,
        outlineMat,
        position: [-0.32, 0.44, 0.45],
        scale: [0.075, 0.045, 0.02],
        noOutline: true,
      })
    );
  }

  // Kumis (Khusus Laki-laki Tua atau jika diaktifkan manual)
  const showMustache = config.hasMustache !== undefined ? config.hasMustache : (config.age === 'tua' && config.gender === 'laki');
  if (showMustache) {
    headPivot.add(
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, 0.43, 0.53],
        rotation: [0, 0, Math.PI / 2],
        scale: [0.075, 0.24, 0.07],
      })
    );
  }

  // Jenggot (Beard / Goatee)
  if (config.hasBeard) {
    headPivot.add(
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, 0.22, 0.34],
        scale: [proportions.faceWidth * 0.74, 0.24, 0.34],
      }),
      createToonPart({
        geometry: geometries.cone,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, 0.07, 0.38],
        rotation: [Math.PI, 0, 0],
        scale: [0.18, 0.22, 0.16],
      })
    );
  }

  // Muka Jerawatan (Acne Spots di Pipi & Dahi)
  if (config.hasAcne) {
    const acneSpots = [
      [0.34, 0.48, 0.43, 0.024],
      [0.38, 0.42, 0.39, 0.02],
      [0.29, 0.41, 0.46, 0.018],
      [-0.34, 0.48, 0.43, 0.024],
      [-0.37, 0.43, 0.4, 0.019],
      [-0.28, 0.41, 0.46, 0.021],
      [0.12, 0.82, 0.44, 0.02],
      [-0.14, 0.84, 0.42, 0.022],
      [0.02, 0.86, 0.43, 0.018],
    ];
    acneSpots.forEach(([ax, ay, az, ar]) => {
      headPivot.add(
        createToonPart({
          geometry: geometries.sphereTiny,
          color: '#ef4444',
          gradientMap,
          outlineMat,
          position: [ax, ay, az],
          scale: [ar, ar, ar * 0.65],
          noOutline: true,
        })
      );
    });
  }

  // Kacamata Bulat
  if (config.hasGlasses) {
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.58, 0.52);
    glassesGroup.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#1e293b',
        gradientMap,
        outlineMat,
        position: [0.21, 0, 0],
        scale: [0.26, 0.26, 0.12],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.torus,
        color: '#1e293b',
        gradientMap,
        outlineMat,
        position: [-0.21, 0, 0],
        scale: [0.26, 0.26, 0.12],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.cylinder,
        color: '#1e293b',
        gradientMap,
        outlineMat,
        position: [0, 0.02, 0],
        rotation: [0, 0, Math.PI / 2],
        scale: [0.025, 0.16, 0.025],
        noOutline: true,
      })
    );
    headPivot.add(glassesGroup);
  }

  // Kacamata Hitam / Warna Ugal-ugalan (Clout Goggles Jamet)
  if (config.hasJametGlasses) {
    const jametGlasses = new THREE.Group();
    jametGlasses.position.set(0, 0.58, 0.53);
    jametGlasses.rotation.set(0, 0, -0.06); // Sedikit miring biar ugal-ugalan
    jametGlasses.add(
      // Frame putih tebal
      createToonPart({
        geometry: geometries.torus,
        color: '#ffffff',
        gradientMap,
        outlineMat,
        position: [0.21, 0, 0],
        scale: [0.29, 0.22, 0.16],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.torus,
        color: '#ffffff',
        gradientMap,
        outlineMat,
        position: [-0.21, 0, 0],
        scale: [0.29, 0.22, 0.16],
        noOutline: true,
      }),
      // Lensa gelap
      createToonPart({
        geometry: geometries.sphere,
        color: '#09090b',
        gradientMap,
        outlineMat,
        position: [0.21, 0, 0.01],
        scale: [0.115, 0.085, 0.025],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: '#09090b',
        gradientMap,
        outlineMat,
        position: [-0.21, 0, 0.01],
        scale: [0.115, 0.085, 0.025],
        noOutline: true,
      }),
      createToonPart({
        geometry: geometries.capsule,
        color: '#ffffff',
        gradientMap,
        outlineMat,
        position: [0, 0.02, 0.01],
        rotation: [0, 0, Math.PI / 2],
        scale: [0.035, 0.14, 0.035],
        noOutline: true,
      })
    );
    headPivot.add(jametGlasses);
  }

  // Ikat Kepala / Bandana Ugal-ugalan di Dahi
  if (config.hasBandana) {
    headPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#ef4444',
        gradientMap,
        outlineMat,
        position: [0, 0.78, -0.01],
        rotation: [Math.PI / 2.15, 0.06, 0],
        scale: [proportions.faceWidth * 1.98, 1.08, 0.42],
      }),
      // Simpul pita bandana di belakang kepala
      createToonPart({
        geometry: geometries.cone,
        color: '#ef4444',
        gradientMap,
        outlineMat,
        position: [0.08, 0.72, -0.58],
        rotation: [-0.6, 0.2, -0.35],
        scale: [0.12, 0.26, 0.08],
      }),
      createToonPart({
        geometry: geometries.cone,
        color: '#ef4444',
        gradientMap,
        outlineMat,
        position: [-0.08, 0.72, -0.58],
        rotation: [-0.6, -0.2, 0.35],
        scale: [0.12, 0.26, 0.08],
      })
    );
  }

  // Topi Standar (Baseball Cap Depan)
  if (config.hasStandardCap) {
    const capGroup = new THREE.Group();
    capGroup.position.set(0, 0.96, -0.02);
    capGroup.add(
      // Mahkota topi
      createToonPart({
        geometry: geometries.sphere,
        color: '#1d4ed8',
        gradientMap,
        outlineMat,
        position: [0, 0, 0],
        scale: [proportions.faceWidth * 1.05, 0.34, 0.56],
      }),
      // Lidah topi ke depan
      createToonPart({
        geometry: geometries.cylinder,
        color: '#1e3a8a',
        gradientMap,
        outlineMat,
        position: [0, -0.06, 0.52],
        rotation: [0.15, 0, 0],
        scale: [0.46, 0.04, 0.44],
      }),
      // Kancing puncak topi
      createToonPart({
        geometry: geometries.sphereTiny,
        color: '#facc15',
        gradientMap,
        outlineMat,
        position: [0, 0.34, 0],
        scale: [0.05, 0.03, 0.05],
        noOutline: true,
      })
    );
    headPivot.add(capGroup);
  }

  // Topi Jamet (Snapback Miring / Dibalik Ugal-ugalan)
  if (config.hasJametCap) {
    const jametCap = new THREE.Group();
    jametCap.position.set(0.03, 0.97, -0.03);
    jametCap.rotation.set(-0.18, 0.42, -0.18); // Miring ugal-ugalan
    jametCap.add(
      createToonPart({
        geometry: geometries.sphere,
        color: '#f43f5e',
        gradientMap,
        outlineMat,
        position: [0, 0, 0],
        scale: [proportions.faceWidth * 1.06, 0.35, 0.56],
      }),
      // Lidah topi rata (flat brim) mencolok
      createToonPart({
        geometry: geometries.cylinder,
        color: '#facc15',
        gradientMap,
        outlineMat,
        position: [0, -0.04, 0.56],
        rotation: [-0.08, 0, 0],
        scale: [0.52, 0.045, 0.48],
      }),
      // Emblem stiker kilat di depan topi
      createToonPart({
        geometry: geometries.cone,
        color: '#38bdf8',
        gradientMap,
        outlineMat,
        position: [0, 0.14, 0.53],
        scale: [0.12, 0.16, 0.04],
        noOutline: true,
      })
    );
    headPivot.add(jametCap);
  }

  // ==================== VARIASI RAMBUT KARTUN ====================
  const hairGroup = new THREE.Group();
  hairGroup.position.set(0, 0.58, 0);
  headPivot.add(hairGroup);

  // Tentukan model rambut efektif (Otomatis berdasarkan usia/gender atau pilihan manual)
  let resolvedHairStyle = config.hairStyle || 'auto';
  if (ghostType === 'pocong' || ghostType === 'tuyul') {
    resolvedHairStyle = 'none';
  } else if (resolvedHairStyle === 'auto') {
    if (config.age === 'tua' && config.gender === 'laki') resolvedHairStyle = 'bald';
    else if (config.age === 'tua' && config.gender === 'perempuan') resolvedHairStyle = 'bun';
    else if (config.gender === 'perempuan' && config.age === 'anak') resolvedHairStyle = 'pigtails';
    else if (config.gender === 'perempuan' && config.age === 'dewasa') resolvedHairStyle = 'long';
    else resolvedHairStyle = 'neat';
  }

  if (resolvedHairStyle === 'none') {
    // Tanpa rambut (Pocong tertutup kafan / Tuyul botak licin)
  } else if (resolvedHairStyle !== 'bald') {
    // Dasar rambut penutup kepala
    hairGroup.add(
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, 0.12, -0.04],
        scale: [proportions.faceWidth * 1.04, 0.52, 0.56],
      })
    );
  } else {
    // Rambut Samping & Belakang untuk Plontos / Kakek Tua
    hairGroup.add(
      createToonPart({
        geometry: geometries.torus,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, 0.02, -0.02],
        rotation: [Math.PI / 2.2, 0, 0],
        scale: [proportions.faceWidth * 1.85, 0.95, 0.65],
      })
    );
  }

  // Model A: Pendek Rapi (Belah Samping Klimis)
  if (resolvedHairStyle === 'neat') {
    hairGroup.add(
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [-0.08, 0.44, 0.24],
        rotation: [0.35, 0.2, 1.25],
        scale: [0.22, 0.34, 0.24],
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0.18, 0.42, 0.26],
        scale: [0.22, 0.16, 0.22],
      })
    );
  }

  // Model A2: Mullet Jamet (Jambul depan mencuat + ekor rambut belakang panjang & highlight kontras)
  if (resolvedHairStyle === 'mullet') {
    const highlightColor = effectiveHairColor === '#facc15' ? '#f43f5e' : '#facc15';
    hairGroup.add(
      // Jambul depan tinggi
      createToonPart({
        geometry: geometries.cone,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0.04, 0.62, 0.24],
        rotation: [0.55, 0, -0.22],
        scale: [0.26, 0.42, 0.26],
      }),
      createToonPart({
        geometry: geometries.cone,
        color: highlightColor,
        gradientMap,
        outlineMat,
        position: [-0.14, 0.56, 0.26],
        rotation: [0.5, 0.2, 0.35],
        scale: [0.18, 0.34, 0.18],
      }),
      // Ekor mullet panjang menjuntai ke tengkuk/punggung
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, -0.22, -0.36],
        rotation: [-0.12, 0, 0],
        scale: [proportions.faceWidth * 0.92, 0.65, 0.28],
      }),
      createToonPart({
        geometry: geometries.cone,
        color: highlightColor,
        gradientMap,
        outlineMat,
        position: [0.16, -0.45, -0.38],
        rotation: [3.05, 0, -0.15],
        scale: [0.18, 0.36, 0.18],
      }),
      createToonPart({
        geometry: geometries.cone,
        color: highlightColor,
        gradientMap,
        outlineMat,
        position: [-0.16, -0.45, -0.38],
        rotation: [3.05, 0, 0.15],
        scale: [0.18, 0.36, 0.18],
      })
    );
  }

  // Model A3: Punk Duri (Liberty Spikes Tinggi Mencolok)
  if (resolvedHairStyle === 'punk') {
    const punkSpikes = [
      [0, 0.72, 0.24, 0.48, 0, 0, 0.18, 0.56],
      [0, 0.78, 0.04, 0.12, 0, 0, 0.2, 0.64],
      [0, 0.72, -0.18, -0.28, 0, 0, 0.19, 0.58],
      [0, 0.56, -0.38, -0.68, 0, 0, 0.18, 0.52],
      [0.24, 0.62, 0.08, 0.2, 0, -0.52, 0.16, 0.48],
      [-0.24, 0.62, 0.08, 0.2, 0, 0.52, 0.16, 0.48],
      [0.22, 0.56, -0.16, -0.25, 0, -0.58, 0.16, 0.46],
      [-0.22, 0.56, -0.16, -0.25, 0, 0.58, 0.16, 0.46],
    ];
    punkSpikes.forEach(([px, py, pz, rx, ry, rz, sx, sy]) => {
      hairGroup.add(
        createToonPart({
          geometry: geometries.cone,
          color: effectiveHairColor,
          gradientMap,
          outlineMat,
          position: [px, py, pz],
          rotation: [rx, ry, rz],
          scale: [sx, sy, sx],
        })
      );
    });
  }

  // Model B: Berantakan / Messy (Helai acak ke segala arah)
  if (resolvedHairStyle === 'messy') {
    const messySpikes = [
      [0.0, 0.58, 0.18, 0.45, 0.1, -0.15, 0.24, 0.34],
      [0.24, 0.48, 0.12, 0.25, 0.3, -0.65, 0.22, 0.32],
      [-0.24, 0.48, 0.12, 0.25, -0.3, 0.65, 0.22, 0.32],
      [0.18, 0.44, -0.22, -0.4, 0.2, -0.55, 0.24, 0.34],
      [-0.18, 0.44, -0.22, -0.4, -0.2, 0.55, 0.24, 0.34],
      [0.0, 0.36, -0.38, -0.75, 0, 0, 0.26, 0.34],
    ];
    messySpikes.forEach(([mx, my, mz, rx, ry, rz, sx, sy]) => {
      hairGroup.add(
        createToonPart({
          geometry: geometries.cone,
          color: effectiveHairColor,
          gradientMap,
          outlineMat,
          position: [mx, my, mz],
          rotation: [rx, ry, rz],
          scale: [sx, sy, sx],
        })
      );
    });
  }

  // Model C: Mohawk (Jambul Tengah Memanjang dari Depan ke Belakang)
  if (resolvedHairStyle === 'mohawk') {
    [-0.18, -0.02, 0.14, 0.28].forEach((mz, idx) => {
      hairGroup.add(
        createToonPart({
          geometry: geometries.cone,
          color: effectiveHairColor,
          gradientMap,
          outlineMat,
          position: [0, 0.58 - idx * 0.03, mz],
          rotation: [0.35 - idx * 0.28, 0, 0],
          scale: [0.16, 0.38, 0.22],
        })
      );
    });
  }

  // Model D: Bob Pendek Rapi (Potongan Sebahu Melengkung ke Dalam)
  if (resolvedHairStyle === 'bob') {
    hairGroup.add(
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [proportions.faceWidth * 0.88, -0.04, -0.04],
        rotation: [0, 0, -0.18],
        scale: [0.32, 0.34, 0.38],
      }),
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [-proportions.faceWidth * 0.88, -0.04, -0.04],
        rotation: [0, 0, 0.18],
        scale: [0.32, 0.34, 0.38],
      }),
      // Poni depan rata
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, 0.34, 0.38],
        rotation: [0.2, 0, Math.PI / 2],
        scale: [0.14, proportions.faceWidth * 0.88, 0.18],
      })
    );
  }

  // Model E: Kuncir Kuda (Ponytail Tinggi di Belakang)
  if (resolvedHairStyle === 'ponytail') {
    hairGroup.add(
      // Ikat rambut
      createToonPart({
        geometry: geometries.torus,
        color: '#f43f5e',
        gradientMap,
        outlineMat,
        position: [0, 0.36, -0.44],
        rotation: [0.5, 0, 0],
        scale: [0.18, 0.18, 0.18],
      }),
      // Ekor kuda menjuntai
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, 0.16, -0.58],
        rotation: [-0.35, 0, 0],
        scale: [0.24, 0.44, 0.24],
      })
    );
  }

  // Model 1: Jambul (Spiky)
  if (resolvedHairStyle === 'spiky') {
    hairGroup.add(
      createToonPart({
        geometry: geometries.cone,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0.05, 0.62, 0.15],
        rotation: [0.35, 0, -0.25],
        scale: [0.28, 0.38, 0.28],
      }),
      createToonPart({
        geometry: geometries.cone,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [-0.14, 0.58, 0.12],
        rotation: [0.3, 0, 0.35],
        scale: [0.22, 0.3, 0.22],
      })
    );
  }

  // Model 2: Kuncir Dua & Pita (Pigtails)
  if (resolvedHairStyle === 'pigtails') {
    hairGroup.add(
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [proportions.faceWidth * 1.15, 0.18, -0.1],
        scale: [0.24, 0.28, 0.24],
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [-proportions.faceWidth * 1.15, 0.18, -0.1],
        scale: [0.24, 0.28, 0.24],
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: '#f43f5e',
        gradientMap,
        outlineMat,
        position: [proportions.faceWidth * 0.98, 0.28, -0.02],
        scale: [0.09, 0.09, 0.09],
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: '#f43f5e',
        gradientMap,
        outlineMat,
        position: [-proportions.faceWidth * 0.98, 0.28, -0.02],
        scale: [0.09, 0.09, 0.09],
      })
    );
  }

  // Model 3: Rambut Panjang (Long)
  if (resolvedHairStyle === 'long') {
    hairGroup.add(
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [proportions.faceWidth * 0.85, -0.22, -0.14],
        rotation: [0, 0, -0.12],
        scale: [0.32, 0.52, 0.32],
      }),
      createToonPart({
        geometry: geometries.capsule,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [-proportions.faceWidth * 0.85, -0.22, -0.14],
        rotation: [0, 0, 0.12],
        scale: [0.32, 0.52, 0.32],
      }),
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, -0.18, -0.36],
        scale: [proportions.faceWidth * 0.95, 0.55, 0.32],
      })
    );
  }

  // Model 4: Sanggul (Bun)
  if (resolvedHairStyle === 'bun') {
    hairGroup.add(
      createToonPart({
        geometry: geometries.sphere,
        color: effectiveHairColor,
        gradientMap,
        outlineMat,
        position: [0, 0.48, -0.35],
        scale: [0.26, 0.26, 0.26],
      })
    );
  }

  // Model 5: Kribo / Afro Mengembang
  if (resolvedHairStyle === 'afro') {
    const puffs = [
      [0, 0.45, -0.05, 0.48],
      [proportions.faceWidth * 0.78, 0.32, -0.05, 0.36],
      [-proportions.faceWidth * 0.78, 0.32, -0.05, 0.36],
      [proportions.faceWidth * 0.55, 0.52, 0.08, 0.34],
      [-proportions.faceWidth * 0.55, 0.52, 0.08, 0.34],
      [0, 0.35, -0.38, 0.42],
    ];
    puffs.forEach(([px, py, pz, r]) => {
      hairGroup.add(
        createToonPart({
          geometry: geometries.sphere,
          color: effectiveHairColor,
          gradientMap,
          outlineMat,
          position: [px, py, pz],
          scale: [r, r, r],
        })
      );
    });
  }

  return {
    root,
    bodyPivot,
    headPivot,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    leftEye,
    rightEye,
    leftTear,
    rightTear,
    sweatDrop1,
    sweatDrop2,
    mouthPivot,
    talkingMouth,
    proportions,
  };
}

// ============================================================================
// 3. KOMPONEN VIEWPORT THREE.JS MURNI (TANPA KONFLIK VERSI REACT)
// ============================================================================

function ThreeCartoonViewport({ config, animation, outlineThickness, vibe, cinema }) {
  const containerRef = useRef(null);
  const sceneObjectsRef = useRef(null);
  const latestStateRef = useRef({ config, animation, outlineThickness, vibe, cinema });
  const shotTransitionRef = useRef({ active: false, shot: CAMERA_SHOTS[0], startTime: 0 });

  // Simpan state terbaru untuk dibaca di dalam animation loop tanpa me-restart renderer
  useEffect(() => {
    const prevCinema = latestStateRef.current.cinema;
    latestStateRef.current = { config, animation, outlineThickness, vibe, cinema };
    const objs = sceneObjectsRef.current;
    if (!objs) return;

    // Trigger transisi kamera mulus saat preset shot diubah
    if (prevCinema?.shot !== cinema?.shot) {
      const targetShot = CAMERA_SHOTS.find((s) => s.id === cinema.shot) || CAMERA_SHOTS[0];
      shotTransitionRef.current = {
        active: true,
        shot: targetShot,
        startTime: performance.now(),
      };
    }

    if (objs.outlineMat) {
      objs.outlineMat.userData.thickness.value = outlineThickness;
    }

    // Perbarui atmosfer panggung & pencahayaan berdasarkan Vibe (Normal vs Horor)
    const isHorror = vibe === 'horror';
    objs.scene.background.set(isHorror ? '#090412' : '#0f172a');
    objs.scene.fog.color.set(isHorror ? '#090412' : '#0f172a');
    objs.ambientLight.color.set(isHorror ? '#c084fc' : '#ffffff');
    objs.ambientLight.intensity = isHorror ? 0.55 : 0.85;
    objs.keyLight.color.set(isHorror ? '#fda4af' : '#ffffff');
    objs.keyLight.intensity = isHorror ? 1.25 : 1.6;
    objs.rimLight.color.set(isHorror ? '#dc2626' : '#38bdf8');
    objs.rimLight.intensity = isHorror ? 1.15 : 0.65;
    objs.podiumMesh.material.color.set(isHorror ? '#180c24' : '#1e293b');
    objs.podiumRing.material.color.set(isHorror ? '#ef4444' : '#38bdf8');
    objs.particles.material.color.set(isHorror ? '#f43f5e' : '#7dd3fc');
  }, [config, animation, outlineThickness, vibe, cinema]);

  // Inisialisasi Scene, Camera, Renderer, Lighting, Podium & OrbitControls sekali saja
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    // Scene & Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0f172a');
    scene.fog = new THREE.Fog('#0f172a', 10, 24);

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 4.3);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // OrbitControls 360 derajat
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 1.2;
    controls.maxDistance = 8.5;
    controls.minPolarAngle = Math.PI / 10;
    controls.maxPolarAngle = Math.PI / 1.85;
    controls.target.set(0, -0.1, 0);
    controls.update();

    // Pencahayaan Studio
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.6);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 0.65);
    rimLight.position.set(-4, 3, -4);
    scene.add(rimLight);

    // Material & Geometri Shared
    const gradientMap = createToonGradientTexture();
    const outlineMat = createCartoonOutlineMaterial(latestStateRef.current.outlineThickness);
    const geometries = {
      sphere: new THREE.SphereGeometry(1, 32, 32),
      sphereSmall: new THREE.SphereGeometry(1, 16, 16),
      sphereTiny: new THREE.SphereGeometry(1, 12, 12),
      capsule: new THREE.CapsuleGeometry(0.5, 1, 16, 24),
      cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 24),
      torus: new THREE.TorusGeometry(0.5, 0.14, 16, 32),
      cone: new THREE.ConeGeometry(0.6, 1, 24),
    };

    // Podium / Stage Karakter
    const stageGroup = new THREE.Group();
    stageGroup.position.set(0, -1.15, 0);
    scene.add(stageGroup);

    const podiumMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.48, 0.12, 48),
      new THREE.MeshToonMaterial({ color: '#1e293b', gradientMap })
    );
    podiumMesh.position.set(0, -0.06, 0);
    podiumMesh.receiveShadow = true;
    stageGroup.add(podiumMesh);

    const podiumRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.36, 0.025, 16, 64),
      new THREE.MeshBasicMaterial({ color: '#38bdf8' })
    );
    podiumRing.position.set(0, -0.055, 0);
    podiumRing.rotation.set(Math.PI / 2, 0, 0);
    stageGroup.add(podiumRing);

    // Bayangan Lantai Halus
    const floorShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.95, 32),
      new THREE.MeshBasicMaterial({ color: '#020617', transparent: true, opacity: 0.45 })
    );
    floorShadow.rotation.x = -Math.PI / 2;
    floorShadow.position.y = 0.004;
    stageGroup.add(floorShadow);

    // Partikel Latar Belakang (Sparkles)
    const particleCount = 40;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 7;
      particlePositions[i * 3 + 1] = (Math.random() - 0.3) * 4.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 7;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({ color: '#7dd3fc', size: 0.065, transparent: true, opacity: 0.45 })
    );
    scene.add(particles);

    // Bangun karakter awal
    const initialRig = buildCharacterRig(
      latestStateRef.current.config,
      geometries,
      gradientMap,
      outlineMat,
      latestStateRef.current.vibe
    );
    stageGroup.add(initialRig.root);

    sceneObjectsRef.current = {
      scene,
      camera,
      renderer,
      controls,
      stageGroup,
      geometries,
      gradientMap,
      outlineMat,
      floorShadow,
      ambientLight,
      keyLight,
      rimLight,
      podiumMesh,
      podiumRing,
      particles,
      rig: initialRig,
    };

    // Resize Observer agar Canvas selalu responsif tanpa distorsi
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Render & Animation Loop 60 FPS
    const clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      particles.rotation.y = t * 0.04;

      const currentRig = sceneObjectsRef.current?.rig;
      const { config: curCfg, animation: curAnim, vibe: curVibe, cinema: curCinema } = latestStateRef.current;

      // ==================== TEKNIK SINEMATOGRAFI & KAMERA ====================
      if (curCinema) {
        const activeShot = CAMERA_SHOTS.find((s) => s.id === curCinema.shot) || CAMERA_SHOTS[0];
        const lensObj = LENS_PRESETS.find((l) => l.id === curCinema.lens) || LENS_PRESETS[1];
        let targetFov = lensObj.fov;

        // 1. Transisi posisi & target kamera saat preset shot berubah
        if (shotTransitionRef.current.active) {
          const st = shotTransitionRef.current.shot;
          const desiredPos = new THREE.Vector3(...st.pos);
          const desiredTarget = new THREE.Vector3(...st.target);
          camera.position.lerp(desiredPos, 0.12);
          controls.target.lerp(desiredTarget, 0.12);
          if (camera.position.distanceTo(desiredPos) < 0.03) {
            shotTransitionRef.current.active = false;
          }
        }

        // 2. Pergerakan Kamera Otomatis (Camera Movements)
        const moveMode = curCinema.movement || 'manual';
        if (moveMode === 'orbit') {
          const radius = Math.hypot(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
          const angle = Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z) + 0.008;
          camera.position.x = controls.target.x + Math.sin(angle) * radius;
          camera.position.z = controls.target.z + Math.cos(angle) * radius;
        } else if (moveMode === 'push_in') {
          const baseZ = activeShot.pos[2];
          const zoomOffset = Math.sin(t * 0.9) * 0.45;
          const dir = new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
          const desiredDist = Math.max(1.3, baseZ - 0.35 + zoomOffset);
          const targetCamPos = new THREE.Vector3().copy(controls.target).addScaledVector(dir, desiredDist);
          camera.position.lerp(targetCamPos, 0.08);
        } else if (moveMode === 'dolly_zoom') {
          // Efek Vertigo (Hitchcock Zoom): FOV melebar saat kamera mendekat, FOV menyempit saat kamera menjauh
          const wave = (Math.sin(t * 1.4) + 1) * 0.5; // 0 .. 1
          targetFov = THREE.MathUtils.lerp(28, 66, wave);
          const dollyDist = THREE.MathUtils.lerp(5.2, 2.1, wave);
          const dir = new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
          const targetCamPos = new THREE.Vector3().copy(controls.target).addScaledVector(dir, dollyDist);
          camera.position.lerp(targetCamPos, 0.15);
        } else if (moveMode === 'handheld') {
          // Simulasi guncangan kamera genggam organik ( Handheld Camera Shake )
          const shakeX = (Math.sin(t * 7.3) * 0.015 + Math.cos(t * 13.1) * 0.008);
          const shakeY = (Math.cos(t * 6.1) * 0.015 + Math.sin(t * 11.7) * 0.008);
          controls.target.x = THREE.MathUtils.lerp(controls.target.x, activeShot.target[0] + shakeX, 0.25);
          controls.target.y = THREE.MathUtils.lerp(controls.target.y, activeShot.target[1] + shakeY, 0.25);
        }

        // 3. Interpolasi FOV Lensa
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.12);
          camera.updateProjectionMatrix();
        }

        controls.update();

        // 4. Terapkan Dutch Angle (Roll Kamera) setelah controls.update()
        const targetRoll = activeShot.roll + (moveMode === 'handheld' ? Math.sin(t * 4.5) * 0.025 : 0);
        if (Math.abs(targetRoll) > 0.001) {
          camera.rotateZ(targetRoll);
        }
      } else {
        controls.update();
      }

      if (currentRig) {
        const {
          root,
          bodyPivot,
          headPivot,
          leftArmPivot,
          rightArmPivot,
          leftLegPivot,
          rightLegPivot,
          leftEye,
          rightEye,
          leftTear,
          rightTear,
          sweatDrop1,
          sweatDrop2,
          mouthPivot,
          talkingMouth,
          proportions,
        } = currentRig;

        // 1. Kedip Mata Otomatis
        const blinkCycle = t % 3.6;
        const blinkScaleY = blinkCycle > 3.45 ? 0.12 : 1.0;
        leftEye.scale.y = THREE.MathUtils.lerp(leftEye.scale.y, blinkScaleY, 0.35);
        rightEye.scale.y = THREE.MathUtils.lerp(rightEye.scale.y, blinkScaleY, 0.35);

        // 2. Kalkulasi Pose Animasi & Lip-Sync Berbicara
        let rootY = 0;
        let bodyPitch = proportions.hunchAngle + (curVibe === 'horror' ? 0.12 : 0);
        let bodyRoll = 0;
        let headPitch = -proportions.hunchAngle * 0.6;
        let headYaw = 0;
        let headRoll = 0;
        let lArmX = 0;
        let lArmZ = 0.14;
        let rArmX = 0;
        let rArmZ = -0.14;
        let lLegX = 0;
        let rLegX = 0;

        if (curAnim === 'pocong_hop') {
          // Gerakan lompat-lompat kaku khas Pocong
          const hopCycle = Math.abs(Math.sin(t * 4.8));
          rootY = hopCycle * 0.42;
          bodyPitch = 0.14 - hopCycle * 0.18;
          bodyRoll = Math.sin(t * 4.8) * 0.06;
          headPitch = -0.08 + hopCycle * 0.12;
        } else if (curAnim === 'haunt') {
          // Pose menghantui melayang & kepala miring patah khas horor
          rootY = 0.22 + Math.sin(t * 2.6) * 0.09;
          bodyPitch += 0.26 + Math.sin(t * 2.6) * 0.04;
          bodyRoll = Math.sin(t * 1.8) * 0.07;
          headPitch = -0.15;
          headRoll = 0.28 + Math.sin(t * 3.1) * 0.06;
          headYaw = Math.sin(t * 1.9) * 0.18;
          lArmX = -1.35 + Math.sin(t * 3.2) * 0.12;
          rArmX = -1.35 + Math.cos(t * 3.2) * 0.12;
          lArmZ = 0.12;
          rArmZ = -0.12;
          lLegX = 0.22 + Math.sin(t * 2.6) * 0.08;
          rLegX = 0.32 + Math.cos(t * 2.6) * 0.08;

          // Efek menggeram/mulut terbuka menyeramkan saat animasi Hantui aktif
          const snarl = Math.abs(Math.sin(t * 5.5));
          talkingMouth.visible = true;
          talkingMouth.scale.set(0.095, 0.035 + snarl * 0.045, 0.045);
          mouthPivot.scale.y = 1.15 + snarl * 0.2;
        } else if (curAnim === 'sit') {
          // Pose Duduk Santai di Lantai / Bangku
          rootY = -proportions.legLength * 0.46 * proportions.heightScale;
          bodyPitch += 0.06;
          lLegX = -1.48;
          rLegX = -1.48;
          lArmX = -0.45;
          rArmX = -0.45;
          lArmZ = 0.22;
          rArmZ = -0.22;
          headYaw = Math.sin(t * 1.4) * 0.12;
          talkingMouth.visible = false;
        } else if (curAnim === 'eat') {
          // Pose Makan: Tangan kanan menyuap ke mulut + mulut mengunyah
          const chew = Math.abs(Math.sin(t * 7.5));
          const feedCycle = (Math.sin(t * 3.2) + 1) * 0.5;
          rootY = Math.sin(t * 3.2) * 0.02;
          bodyPitch += 0.1;
          headPitch += 0.08 - feedCycle * 0.12;
          // Tangan kiri memegang piring/mangkuk di depan dada
          lArmX = -0.95;
          lArmZ = 0.42;
          // Tangan kanan menyuap bolak-balik ke arah mulut
          rArmX = -0.85 - feedCycle * 1.05;
          rArmZ = -0.35 - feedCycle * 0.25;
          talkingMouth.visible = true;
          talkingMouth.scale.set(0.075, 0.015 + chew * 0.055, 0.045);
          mouthPivot.scale.y = 1 + chew * 0.18;
        } else if (curAnim === 'fight') {
          // Pose Bertengkar / Kuda-kuda Tinju & Melancarkan Pukulan Bergantian
          const punch = Math.sin(t * 9.5);
          rootY = Math.abs(Math.sin(t * 9.5)) * 0.06;
          bodyPitch += 0.22;
          bodyRoll = punch * 0.18;
          headPitch = -0.14;
          headYaw = -punch * 0.15;
          lArmX = -1.45 - Math.max(0, punch) * 0.55;
          rArmX = -1.45 - Math.max(0, -punch) * 0.55;
          lArmZ = 0.25;
          rArmZ = -0.25;
          lLegX = -0.35;
          rLegX = 0.42;
          talkingMouth.visible = true;
          talkingMouth.scale.set(0.09, 0.05, 0.045);
        } else if (curAnim === 'hug') {
          // Pose Pelukan Hangat: Kedua lengan terbuka & merangkul ke depan
          const breathe = Math.sin(t * 2.8) * 0.05;
          rootY = breathe * 0.3;
          bodyPitch += 0.12;
          headRoll = 0.14;
          headPitch = 0.06;
          lArmX = -1.28;
          rArmX = -1.28;
          lArmZ = -0.38 + breathe;
          rArmZ = 0.38 - breathe;
          talkingMouth.visible = false;
        } else if (curAnim === 'cry') {
          // Pose Menangis Tersedu-sedu
          const sob = Math.abs(Math.sin(t * 8.0));
          rootY = -sob * 0.03;
          bodyPitch += 0.24 + sob * 0.06;
          headPitch = 0.22 + sob * 0.08;
          headRoll = Math.sin(t * 4.0) * 0.08;
          // Tangan mengusap mata
          lArmX = -1.65 + sob * 0.12;
          rArmX = -1.65 - sob * 0.12;
          lArmZ = -0.18;
          rArmZ = 0.18;
          talkingMouth.visible = true;
          talkingMouth.scale.set(0.085, 0.04 + sob * 0.04, 0.045);
        } else if (curAnim === 'kneel') {
          // Pose Berlutut Memohon / Bersimpuh
          rootY = -proportions.legLength * 0.36 * proportions.heightScale;
          bodyPitch += 0.18;
          headPitch = -0.16;
          lLegX = 1.35;
          rLegX = 1.35;
          lArmX = -1.05;
          rArmX = -1.05;
          lArmZ = -0.25;
          rArmZ = 0.25;
          talkingMouth.visible = false;
        } else if (curAnim === 'jamet_dance') {
          // Joget Jamet / Pargoy Ugal-ugalan: goyang pinggul, angguk kepala cepat, tangan memompa
          const beat = t * 8.5;
          rootY = Math.abs(Math.sin(beat)) * 0.11;
          bodyRoll = Math.sin(beat * 0.5) * 0.22;
          bodyPitch += 0.14 + Math.sin(beat) * 0.08;
          headPitch = Math.sin(beat) * 0.24;
          headYaw = Math.cos(beat * 0.5) * 0.25;
          headRoll = -Math.sin(beat * 0.5) * 0.18;
          lArmX = -1.15 + Math.sin(beat) * 0.45;
          rArmX = -1.15 - Math.sin(beat) * 0.45;
          lArmZ = 0.45 + Math.cos(beat * 0.5) * 0.25;
          rArmZ = -0.45 + Math.cos(beat * 0.5) * 0.25;
          lLegX = Math.sin(beat * 0.5) * 0.38;
          rLegX = -Math.sin(beat * 0.5) * 0.38;
          talkingMouth.visible = false;
          mouthPivot.scale.y = 1.05;
        } else if (curAnim === 'talk') {
          // Gerakan mulut membuka-menutup ritmis seperti berbicara (lip-sync)
          const syllable = Math.abs(Math.sin(t * 13.5) * Math.cos(t * 5.2));
          talkingMouth.visible = true;
          talkingMouth.scale.set(
            0.075 + syllable * 0.03,
            0.015 + syllable * 0.075,
            0.045
          );
          mouthPivot.scale.y = 1 + syllable * 0.25;

          // Anggukan kepala & gestur tangan ekspresif saat berbicara
          rootY = Math.sin(t * 3.2) * 0.02;
          headPitch += Math.sin(t * 6.5) * 0.07;
          headYaw = Math.sin(t * 2.4) * 0.14;
          bodyRoll = Math.sin(t * 2.2) * 0.04;
          lArmX = -0.35 + Math.sin(t * 5.0) * 0.22;
          lArmZ = 0.32 + Math.cos(t * 4.2) * 0.12;
          rArmX = -0.35 + Math.cos(t * 4.8) * 0.22;
          rArmZ = -0.32 - Math.sin(t * 4.0) * 0.12;
        } else {
          talkingMouth.visible = false;
          mouthPivot.scale.y = THREE.MathUtils.lerp(mouthPivot.scale.y, 1, 0.25);

          if (curAnim === 'idle') {
            rootY = Math.sin(t * 2.4) * 0.025;
            bodyPitch += Math.sin(t * 2.4) * 0.02;
            headYaw = Math.sin(t * 1.1) * 0.08;
            lArmZ = 0.14 + Math.sin(t * 2.4) * 0.03;
            rArmZ = -0.14 - Math.sin(t * 2.4) * 0.03;
          } else if (curAnim === 'walk') {
            const speed = curCfg.age === 'tua' ? 4.2 : curCfg.age === 'anak' ? 7.2 : 5.8;
            const swing = curCfg.age === 'tua' ? 0.38 : 0.62;
            rootY = Math.abs(Math.sin(t * speed)) * 0.09;
            bodyRoll = Math.cos(t * speed) * 0.06;
            bodyPitch += 0.06;
            lLegX = Math.sin(t * speed) * swing;
            rLegX = -Math.sin(t * speed) * swing;
            lArmX = -Math.sin(t * speed) * (swing * 0.85);
            rArmX = Math.sin(t * speed) * (swing * 0.85);
            headYaw = Math.cos(t * speed) * 0.05;
          } else if (curAnim === 'wave') {
            rootY = Math.sin(t * 3) * 0.03;
            bodyRoll = -0.05;
            headYaw = 0.12;
            headPitch += Math.sin(t * 6) * 0.04;
            rArmZ = -2.55 + Math.sin(t * 7.5) * 0.35;
            rArmX = -0.2;
            lArmZ = 0.18;
          } else if (curAnim === 'jump') {
            const jumpPhase = (t * 4.2) % (Math.PI * 2);
            const jumpHeight = Math.max(0, Math.sin(jumpPhase));
            rootY = jumpHeight * 0.55;
            const inAir = jumpHeight > 0.05;
            lArmZ = inAir ? 2.4 : 0.2;
            rArmZ = inAir ? -2.4 : -0.2;
            lLegX = inAir ? -0.35 : 0;
            rLegX = inAir ? 0.35 : 0;
            bodyPitch += inAir ? -0.08 : 0.12;
          }
        }

        // 3. Efek Partikel Ekspresi (Air Mata saat Sedih/Menangis & Keringat Dingin saat Takut)
        const activeExpression = curCfg.expression || (curVibe === 'horror' ? 'creepy' : 'happy');
        const showTears = activeExpression === 'sad' || curAnim === 'cry';
        if (showTears) {
          const tearDrop = (t * 1.7) % 1;
          leftTear.visible = true;
          rightTear.visible = true;
          leftTear.position.y = 0.52 - tearDrop * 0.25;
          rightTear.position.y = 0.52 - ((tearDrop + 0.45) % 1) * 0.25;
        } else {
          leftTear.visible = false;
          rightTear.visible = false;
        }

        const showSweat = activeExpression === 'scared';
        if (showSweat) {
          const sweatCycle1 = (t * 1.35) % 1;
          const sweatCycle2 = ((t * 1.35) + 0.5) % 1;
          sweatDrop1.visible = true;
          sweatDrop2.visible = true;
          sweatDrop1.position.y = 0.8 - sweatCycle1 * 0.22;
          sweatDrop2.position.y = 0.74 - sweatCycle2 * 0.2;
          // Efek gemetar ringan saat ketakutan
          headYaw += Math.sin(t * 28) * 0.03;
          bodyRoll += Math.cos(t * 24) * 0.015;
        } else {
          sweatDrop1.visible = false;
          sweatDrop2.visible = false;
        }

        // Terapkan Interpolasi Halus (Lerp)
        root.position.y = THREE.MathUtils.lerp(root.position.y, rootY, 0.18);
        bodyPivot.rotation.x = THREE.MathUtils.lerp(bodyPivot.rotation.x, bodyPitch, 0.15);
        bodyPivot.rotation.z = THREE.MathUtils.lerp(bodyPivot.rotation.z, bodyRoll, 0.15);
        headPivot.rotation.x = THREE.MathUtils.lerp(headPivot.rotation.x, headPitch, 0.15);
        headPivot.rotation.y = THREE.MathUtils.lerp(headPivot.rotation.y, headYaw, 0.15);
        headPivot.rotation.z = THREE.MathUtils.lerp(headPivot.rotation.z, headRoll, 0.15);

        leftArmPivot.rotation.x = THREE.MathUtils.lerp(leftArmPivot.rotation.x, lArmX, 0.18);
        leftArmPivot.rotation.z = THREE.MathUtils.lerp(leftArmPivot.rotation.z, lArmZ, 0.18);
        rightArmPivot.rotation.x = THREE.MathUtils.lerp(rightArmPivot.rotation.x, rArmX, 0.18);
        rightArmPivot.rotation.z = THREE.MathUtils.lerp(rightArmPivot.rotation.z, rArmZ, 0.18);

        leftLegPivot.rotation.x = THREE.MathUtils.lerp(leftLegPivot.rotation.x, lLegX, 0.18);
        rightLegPivot.rotation.x = THREE.MathUtils.lerp(rightLegPivot.rotation.x, rLegX, 0.18);

        // Bayangan lantai mengecil saat melompat
        const shadowScale = Math.max(0.55, 1 - root.position.y * 0.65) * proportions.heightScale;
        floorShadow.scale.set(shadowScale, shadowScale, 1);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup saat komponen unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
      gradientMap.dispose();
      outlineMat.dispose();
      particleGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Re-build karakter setiap kali konfigurasi atau vibe berubah
  useEffect(() => {
    const objs = sceneObjectsRef.current;
    if (!objs) return;

    const { stageGroup, geometries, gradientMap, outlineMat, rig: oldRig } = objs;

    // Simpan rotasi/posisi sementara agar transisi mulus
    const prevY = oldRig ? oldRig.root.position.y : 0;

    if (oldRig) {
      stageGroup.remove(oldRig.root);
      oldRig.root.traverse((child) => {
        if (child.isMesh && child.material && child.material !== outlineMat) {
          child.material.dispose();
        }
      });
    }

    const newRig = buildCharacterRig(config, geometries, gradientMap, outlineMat, vibe);
    newRig.root.position.y = prevY;
    stageGroup.add(newRig.root);
    objs.rig = newRig;
  }, [config, vibe]);

  return <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}

// ============================================================================
// 4. APLIKASI UTAMA & PANEL KONTROL UI (BAHASA INDONESIA)
// ============================================================================

export default function App() {
  const [config, setConfig] = useState(PRESET_CHARACTERS[0].config);
  const [animation, setAnimation] = useState('idle');
  const [outlineThickness, setOutlineThickness] = useState(0.032);
  const [vibe, setVibe] = useState('normal');
  const [cinema, setCinema] = useState({
    shot: 'full',
    movement: 'manual',
    lens: 'normal',
    letterbox: false,
  });

  const updateCinema = (key, value) => {
    setCinema((prev) => ({ ...prev, [key]: value }));
  };

  const handleVibeChange = (nextVibe) => {
    setVibe(nextVibe);
    if (nextVibe === 'horror') {
      setConfig((prev) => ({
        ...prev,
        expression: 'angry',
      }));
      setAnimation('haunt');
    } else {
      setConfig((prev) => ({
        ...prev,
        expression: prev.expression === 'creepy' ? 'happy' : prev.expression,
      }));
      if (animation === 'haunt') setAnimation('idle');
    }
  };

  const updateConfig = (key, value) => {
    setConfig((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'age') {
        next.hasGlasses = value === 'tua';
        next.hasCane = value === 'tua' && prev.gender === 'laki';
        next.customHairOverride = false;
      }
      if (key === 'hairColor') {
        next.customHairOverride = true;
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col lg:flex-row w-full h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      
      {/* ==================== AREA VIEWPORT 3D (KIRI / ATAS) ==================== */}
      <div className="relative flex-1 h-[52vh] lg:h-full overflow-hidden">
        <ThreeCartoonViewport
          config={config}
          animation={animation}
          outlineThickness={outlineThickness}
          vibe={vibe}
          cinema={cinema}
        />

        {/* Letterbox Sinematik 2.39:1 (Anamorphic Black Bars) */}
        <div
          className={`pointer-events-none absolute top-0 left-0 right-0 bg-black transition-all duration-500 z-10 ${
            cinema.letterbox ? 'h-12 sm:h-16' : 'h-0'
          }`}
        />
        <div
          className={`pointer-events-none absolute bottom-0 left-0 right-0 bg-black transition-all duration-500 z-10 ${
            cinema.letterbox ? 'h-12 sm:h-16' : 'h-0'
          }`}
        />

        {/* HUD Viewfinder Kamera Sinematik (Saat mode sinematografi aktif) */}
        {(cinema.letterbox || cinema.movement !== 'manual' || cinema.shot !== 'full') && (
          <div className="pointer-events-none absolute inset-4 sm:inset-6 border border-white/15 rounded-lg flex flex-col justify-between p-3 z-10">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-white/70">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                REC • {CAMERA_SHOTS.find((s) => s.id === cinema.shot)?.label.toUpperCase()}
              </span>
              <span>
                {LENS_PRESETS.find((l) => l.id === cinema.lens)?.label.toUpperCase()} • 24 FPS
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-white/60">
              <span>{CAMERA_MOVEMENTS.find((m) => m.id === cinema.movement)?.label.toUpperCase()}</span>
              <span>{cinema.letterbox ? 'ANAMORPHIC 2.39:1' : '16:9'}</span>
            </div>
          </div>
        )}

        {/* Badge Header Mengambang */}
        <div className={`absolute ${cinema.letterbox ? 'top-14 sm:top-18' : 'top-4'} left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none transition-all duration-500 z-20`}>
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/70 px-4 py-2.5 rounded-2xl shadow-xl">
            <h1 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              {vibe === 'horror' ? (
                <Ghost className="w-4 h-4 text-rose-400" />
              ) : (
                <SparklesIcon className="w-4 h-4 text-sky-400" />
              )}
              Studio Karakter Kartun 3D {vibe === 'horror' ? '(Mode Horor)' : '(Three.js)'}
            </h1>
            <p className="text-xs text-slate-400">
              Cel-Shaded Toon • Geser layar untuk memutar 360°
            </p>
          </div>

          {/* Toggle Cepat Vibe Normal vs Horor */}
          <div className="pointer-events-auto flex items-center gap-1 bg-slate-900/85 backdrop-blur-md border border-slate-700/80 p-1 rounded-xl shadow-xl">
            <button
              onClick={() => handleVibeChange('normal')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                vibe === 'normal'
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Normal
            </button>
            <button
              onClick={() => handleVibeChange('horror')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                vibe === 'horror'
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Ghost className="w-3.5 h-3.5" />
              Horor
            </button>
          </div>
        </div>

        {/* Bar Tombol Animasi di Bawah Canvas */}
        <div className={`absolute ${cinema.letterbox ? 'bottom-14 sm:bottom-18' : 'bottom-4'} left-1/2 -translate-x-1/2 flex items-center gap-1 sm:gap-2 bg-slate-900/85 backdrop-blur-md border border-slate-700/80 p-1.5 rounded-2xl shadow-2xl max-w-[95vw] overflow-x-auto transition-all duration-500 z-20`}>
          {[
            { id: 'idle', label: 'Diam', icon: Smile },
            { id: 'sit', label: 'Duduk', icon: Users },
            { id: 'eat', label: 'Makan', icon: Smile },
            { id: 'fight', label: 'Bertengkar', icon: Hand },
            { id: 'hug', label: 'Pelukan', icon: Users },
            { id: 'cry', label: 'Menangis', icon: Meh },
            { id: 'kneel', label: 'Berlutut', icon: Footprints },
            { id: 'jamet_dance', label: 'Joget Jamet', icon: SparklesIcon },
            { id: 'pocong_hop', label: 'Lompat Pocong', icon: Ghost },
            { id: 'haunt', label: 'Hantui', icon: Ghost },
            { id: 'talk', label: 'Bicara', icon: MessageCircle },
            { id: 'walk', label: 'Jalan', icon: Footprints },
            { id: 'wave', label: 'Lambai', icon: Hand },
            { id: 'jump', label: 'Lompat', icon: ArrowUpCircle },
          ].map((anim) => {
            const Icon = anim.icon;
            const active = animation === anim.id;
            return (
              <button
                key={anim.id}
                onClick={() => {
                  setAnimation(anim.id);
                  if (anim.id === 'haunt' || anim.id === 'fight') {
                    updateConfig('expression', 'angry');
                  } else if (anim.id === 'cry') {
                    updateConfig('expression', 'sad');
                  } else if (anim.id === 'hug') {
                    updateConfig('expression', 'happy');
                  }
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                  active
                    ? anim.id === 'haunt' || anim.id === 'pocong_hop' || vibe === 'horror'
                      ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                      : anim.id === 'jamet_dance'
                      ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/30'
                      : 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/30'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{anim.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== PANEL KUSTOMISASI (KANAN / BAWAH) ==================== */}
      <div className="w-full lg:w-[400px] h-[48vh] lg:h-full bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 overflow-y-auto p-5 space-y-6">
        
        {/* 0. Teknik Sinematografi & Kamera */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Video className="w-3.5 h-3.5" />
              Teknik Sinematografi & Kamera
            </span>
            <button
              onClick={() => updateCinema('letterbox', !cinema.letterbox)}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                cinema.letterbox
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Film className="w-3 h-3" />
              Letterbox 2.39:1
            </button>
          </div>

          {/* Camera Framing / Angle */}
          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5">Sudut & Framing Kamera (Shot)</span>
            <div className="grid grid-cols-3 gap-1.5">
              {CAMERA_SHOTS.map((shot) => (
                <button
                  key={shot.id}
                  onClick={() => updateCinema('shot', shot.id)}
                  className={`py-1.5 px-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                    cinema.shot === shot.id
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
          </div>

          {/* Camera Movement */}
          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5">Pergerakan Kamera (Movement)</span>
            <div className="grid grid-cols-3 gap-1.5">
              {CAMERA_MOVEMENTS.map((mv) => (
                <button
                  key={mv.id}
                  onClick={() => updateCinema('movement', mv.id)}
                  className={`py-1.5 px-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                    cinema.movement === mv.id
                      ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                      : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {mv.label}
                </button>
              ))}
            </div>
          </div>

          {/* Focal Length / Lensa */}
          <div>
            <span className="block text-[11px] text-slate-400 mb-1.5 flex items-center gap-1">
              <Camera className="w-3 h-3 text-slate-400" />
              Lensa Kamera (Focal Length / FOV)
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {LENS_PRESETS.map((lens) => (
                <button
                  key={lens.id}
                  onClick={() => updateCinema('lens', lens.id)}
                  className={`py-1.5 px-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                    cinema.lens === lens.id
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {lens.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 1. Galeri Preset Cepat */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-sky-400" />
              Preset Karakter, Jamet & Hantu
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {PRESET_CHARACTERS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setConfig(preset.config);
                  if (preset.vibe === 'horror') {
                    setVibe('horror');
                    const nextAnim = preset.defaultAnim || 'haunt';
                    setAnimation(nextAnim);
                    if (nextAnim === 'haunt') {
                      setConfig({ ...preset.config, expression: 'angry' });
                    }
                  } else {
                    setVibe('normal');
                    if (preset.defaultAnim) {
                      setAnimation(preset.defaultAnim);
                    } else if (animation === 'haunt' || animation === 'pocong_hop' || animation === 'jamet_dance') {
                      setAnimation('idle');
                    }
                  }
                }}
                className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer group ${
                  preset.vibe === 'horror'
                    ? 'bg-rose-950/30 hover:bg-rose-950/50 border-rose-800/50 hover:border-rose-500/60'
                    : 'bg-slate-800/70 hover:bg-slate-800 border-slate-700/70 hover:border-sky-500/50'
                }`}
              >
                <div className={`text-xs font-bold transition-colors ${
                  preset.vibe === 'horror'
                    ? 'text-rose-200 group-hover:text-rose-400'
                    : 'text-slate-100 group-hover:text-sky-400'
                }`}>
                  {preset.name}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{preset.badge}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 1B. Pilihan Kostum Hantu Nusantara */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-rose-400 mb-2 flex items-center gap-1.5">
            <Ghost className="w-3.5 h-3.5" />
            Kostum / Tipe Hantu Nusantara
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {INDONESIAN_GHOSTS.map((gh) => (
              <button
                key={gh.id}
                onClick={() => {
                  updateConfig('ghostType', gh.id);
                  if (gh.id !== 'none') {
                    setVibe('horror');
                    if (gh.id === 'pocong') setAnimation('pocong_hop');
                  }
                }}
                className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                  (config.ghostType || 'none') === gh.id
                    ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {gh.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Jenis Kelamin */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            1. Jenis Kelamin
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'laki', label: 'Laki-laki' },
              { id: 'perempuan', label: 'Perempuan' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => updateConfig('gender', item.id)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  config.gender === item.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Kelompok Usia */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            2. Kelompok Usia
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'anak', label: 'Anak-anak' },
              { id: 'dewasa', label: 'Dewasa' },
              { id: 'tua', label: 'Tua / Lansia' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => updateConfig('age', item.id)}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  config.age === item.id
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Bentuk Tubuh */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            3. Bentuk Tubuh
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'kurus', label: 'Kurus' },
              { id: 'normal', label: 'Normal' },
              { id: 'gemuk', label: 'Gemuk' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => updateConfig('bodyType', item.id)}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  config.bodyType === item.id
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4B. Ekspresi Wajah */}
        <div className="pt-1 border-t border-slate-800">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
            <Meh className="w-3.5 h-3.5 text-amber-400" />
            4. Ekspresi Wajah (13 Emosi)
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {EXPRESSIONS.map((exp) => (
              <button
                key={exp.id}
                onClick={() => updateConfig('expression', exp.id)}
                className={`py-2 px-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                  (config.expression || 'happy') === exp.id
                    ? exp.id === 'creepy'
                      ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                      : exp.id === 'love'
                      ? 'bg-pink-500/20 border-pink-400 text-pink-300'
                      : 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {exp.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4C. Model & Warna Rambut */}
        <div className="space-y-2.5 pt-1 border-t border-slate-800">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Scissors className="w-3.5 h-3.5 text-pink-400" />
            5. Model & Warna Rambut
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {HAIR_STYLES.map((style) => (
              <button
                key={style.id}
                onClick={() => updateConfig('hairStyle', style.id)}
                className={`py-2 px-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                  (config.hairStyle || 'auto') === style.id
                    ? 'bg-pink-500/20 border-pink-400 text-pink-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-300">Warna Rambut</span>
            <div className="flex items-center gap-1.5">
              {HAIR_COLORS.map((col) => (
                <button
                  key={col}
                  onClick={() => updateConfig('hairColor', col)}
                  style={{ backgroundColor: col }}
                  className={`w-5 h-5 rounded-full border-2 transition-transform cursor-pointer ${
                    config.hairColor === col ? 'border-white scale-115' : 'border-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 5. Model Baju, Warna Kulit & Pakaian */}
        <div className="space-y-3 pt-1 border-t border-slate-800">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Shirt className="w-3.5 h-3.5 text-sky-400" />
            6. Model Baju & Warna Pakaian
          </label>

          {/* Pilihan Model Baju */}
          <div className="grid grid-cols-3 gap-1.5">
            {SHIRT_STYLES.map((item) => (
              <button
                key={item.id}
                onClick={() => updateConfig('shirtStyle', item.id)}
                className={`py-2 px-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                  (config.shirtStyle || 'tshirt') === item.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                    : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Warna Kulit */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-300">Warna Kulit</span>
            <div className="flex items-center gap-1.5">
              {SKIN_TONES.map((tone) => (
                <button
                  key={tone}
                  onClick={() => updateConfig('skinColor', tone)}
                  style={{ backgroundColor: tone }}
                  className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                    config.skinColor === tone ? 'border-white scale-115' : 'border-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Warna Baju */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-300">Warna Baju</span>
            <div className="flex items-center gap-1.5 flex-wrap justify-end">
              {OUTFIT_COLORS.map((col) => (
                <button
                  key={col}
                  onClick={() => updateConfig('shirtColor', col)}
                  style={{ backgroundColor: col }}
                  className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                    config.shirtColor === col ? 'border-white scale-115' : 'border-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 6. Aksesori Tambahan & Ketebalan Outline */}
        <div className="space-y-3 pt-1 border-t border-slate-800 pb-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
            7. Aksesori & Garis Tepi (Outline)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => updateConfig('hasGlasses', !config.hasGlasses)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                config.hasGlasses
                  ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              <Glasses className="w-4 h-4" />
              Kacamata Bulat
            </button>

            <button
              onClick={() => updateConfig('hasJametGlasses', !config.hasJametGlasses)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                config.hasJametGlasses
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              <Glasses className="w-4 h-4" />
              Kacamata Jamet
            </button>

            <button
              onClick={() => updateConfig('hasBandana', !config.hasBandana)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                config.hasBandana
                  ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              Ikat Kepala Ugal
            </button>

            <button
              onClick={() => updateConfig('hasStandardCap', !config.hasStandardCap)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                config.hasStandardCap
                  ? 'bg-blue-500/20 border-blue-400 text-blue-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              Topi Standar
            </button>

            <button
              onClick={() => updateConfig('hasJametCap', !config.hasJametCap)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                config.hasJametCap
                  ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              Topi Jamet
            </button>

            <button
              onClick={() => updateConfig('hasAcne', !config.hasAcne)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                config.hasAcne
                  ? 'bg-red-500/20 border-red-400 text-red-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              Muka Jerawatan
            </button>

            <button
              onClick={() => {
                const cur = config.hasEyelashes !== undefined ? config.hasEyelashes : config.gender === 'perempuan';
                updateConfig('hasEyelashes', !cur);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                (config.hasEyelashes !== undefined ? config.hasEyelashes : config.gender === 'perempuan')
                  ? 'bg-pink-500/20 border-pink-400 text-pink-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              Bulu Mata
            </button>

            <button
              onClick={() => {
                const cur = config.hasMustache !== undefined ? config.hasMustache : (config.age === 'tua' && config.gender === 'laki');
                updateConfig('hasMustache', !cur);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                (config.hasMustache !== undefined ? config.hasMustache : (config.age === 'tua' && config.gender === 'laki'))
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              Kumis
            </button>

            <button
              onClick={() => updateConfig('hasBeard', !config.hasBeard)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                config.hasBeard
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-400'
              }`}
            >
              Jenggot
            </button>

            {config.age === 'tua' && (
              <button
                onClick={() => updateConfig('hasCane', !config.hasCane)}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  config.hasCane
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400'
                }`}
              >
                Tongkat Lansia
              </button>
            )}
          </div>

          {/* Pilihan Ketebalan Outline */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-slate-300">Ketebalan Garis Kartun</span>
              <span className="text-[11px] font-semibold text-sky-400">
                {outlineThickness <= 0.02
                  ? 'Tipis'
                  : outlineThickness <= 0.035
                  ? 'Tegas (Default)'
                  : 'Tebal Komik'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: 0.018, label: 'Tipis' },
                { val: 0.032, label: 'Tegas' },
                { val: 0.05, label: 'Tebal Komik' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  onClick={() => setOutlineThickness(opt.val)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    outlineThickness === opt.val
                      ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                      : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}