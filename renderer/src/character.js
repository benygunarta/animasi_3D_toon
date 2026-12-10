// GENERATED oleh scripts/extract-sources.mjs dari references/kode-asal.tsx (karakter v3).
// Jangan edit manual — ubah kode kanonisnya lalu jalankan: npm run extract
import * as THREE from 'three';

export function createToonGradientTexture() {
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
export function createCartoonOutlineMaterial(thickness = 0.045) {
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
export function createToonPart({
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
export function computeProportions(config) {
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

export function buildCharacterRig(config, geometries, gradientMap, outlineMat, vibe = 'normal') {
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
    const eyeScaleY = expression === 'calm' ? eyeScale * 0.62 : expression === 'dry' ? eyeScale * 0.72 : eyeScale;
    eyeGroup.scale.set(eyeScale, eyeScaleY, 1);

    const sclera = new THREE.Mesh(
      geometries.sphereSmall,
      new THREE.MeshBasicMaterial({ color: isHorror ? '#fef08a' : '#ffffff' })
    );
    sclera.scale.set(0.095, 0.115, 0.05);

    const pupil = new THREE.Mesh(
      geometries.sphereSmall,
      new THREE.MeshBasicMaterial({ color: isHorror ? '#dc2626' : '#1e1b2e' })
    );
    const pupilOffsetX = expression === 'suspicious' ? 0.024 : expression === 'confused' ? (isLeft ? 0.012 : -0.012) : 0;
    const pupilOffsetY = expression === 'sad' ? -0.015 : expression === 'sleepy' ? -0.02 : expression === 'calm' ? -0.012 : expression === 'confused' ? 0.008 : 0;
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
  } else if (expression === 'confused') {
    // BARU (EP03): alis bingung — satu terangkat tinggi miring, satu turun datar (asimetris kuat, beda dari suspicious)
    leftBrowY = 0.80;
    rightBrowY = 0.70;
    leftBrowRotZ = 0.35;
    rightBrowRotZ = 0.10;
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
  } else if (expression === 'calm') {
    leftBrowY = 0.71;
    rightBrowY = 0.71;
    leftBrowRotZ = 0.02;
    rightBrowRotZ = -0.02;
  } else if (expression === 'dry') {
    // BARU (EP03): alis senyum kering — datar deadpan, satu sisi sedikit terangkat
    leftBrowY = 0.72;
    rightBrowY = 0.70;
    leftBrowRotZ = 0.05;
    rightBrowRotZ = -0.12;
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
  } else if (expression === 'calm') {
    // Senyum tipis rileks (tenang/mager): busur torus lebih kecil & datar dari 'happy'
    mouthPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#be123c',
        gradientMap,
        outlineMat,
        position: [0, 0.015, 0],
        rotation: [0.2, 0, Math.PI],
        scale: [0.11, 0.065, 0.08],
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
  } else if (expression === 'confused') {
    // BARU (EP03): mulut ragu datar miring kecil (kapsul horizontal sedikit miring)
    mouthPivot.add(
      createToonPart({
        geometry: geometries.capsule,
        color: '#881337',
        gradientMap,
        outlineMat,
        position: [0.005, -0.02, 0.01],
        rotation: [0, 0, Math.PI / 2 + 0.18],
        scale: [0.03, 0.11, 0.03],
        noOutline: true,
      })
    );
  } else if (expression === 'dry') {
    // BARU (EP03): senyum kering satu sisi — smirk lebih kecil & datar dari 'suspicious'
    mouthPivot.add(
      createToonPart({
        geometry: geometries.torus,
        color: '#be123c',
        gradientMap,
        outlineMat,
        position: [0.015, 0.01, 0],
        rotation: [0.2, 0, Math.PI + 0.18],
        scale: [0.11, 0.06, 0.08],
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

export function createSharedGeometries() {
  return {
    sphere: new THREE.SphereGeometry(1, 32, 32),
    sphereSmall: new THREE.SphereGeometry(1, 16, 16),
    sphereTiny: new THREE.SphereGeometry(1, 12, 12),
    capsule: new THREE.CapsuleGeometry(0.5, 1, 16, 24),
    cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 24),
    torus: new THREE.TorusGeometry(0.5, 0.14, 16, 32),
    cone: new THREE.ConeGeometry(0.6, 1, 24),
  };
}
