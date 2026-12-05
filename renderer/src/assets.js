// GENERATED oleh scripts/extract-sources.mjs dari references/studio_animasi_3d_video_renderer.html (versi (1))
// dan references/pustaka_templet_hewan_fauna_dunia_3d.html (AnimalFactories).
// Jangan edit manual — ubah file kanonisnya lalu jalankan: npm run extract
import * as THREE from 'three';

// Material bersama dengan karakter: gradientMap & outlineMat yang SAMA (di-set dari main.js).
let sharedGradientMap = null;
let sharedOutlineMat = null;
export function setSharedToonMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
}
// Versi toon dari createMat studio (mode 'toon' selalu dipakai di renderer ini).
// Opsi roughness/metalness/flatShading dari factory diabaikan seperti mode toon studio;
// emissive/transparent/opacity dipertahankan.
export function createMat(color, opts = {}) {
  if (!sharedGradientMap) throw new Error('setSharedToonMaterials() harus dipanggil sebelum membuat aset');
  return new THREE.MeshToonMaterial({
    color,
    gradientMap: sharedGradientMap,
    emissive: opts.emissive || 0x000000,
    emissiveIntensity: opts.emissiveIntensity || 0,
    transparent: opts.transparent || false,
    opacity: opts.opacity !== undefined ? opts.opacity : 1,
    side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
}
export function makeMesh(geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}
// Helper mata dari pustaka fauna (dipakai banyak factory hewan).
// Mata dinamis fauna (dari dynamic_expression_motion_export_code_sync.html):
// ekspresi aktif di-set controller per objek lewat setFaunaExpression sebelum factory dipanggil.
let faunaExpression = 'happy';
export function setFaunaExpression(expr) {
  faunaExpression = expr || 'happy';
}
export function addEyes(parent, xOff, y, z, size = 0.08, pupilColor = '#09090f') {
  const whiteMat = createMat('#ffffff');
  const pupilMat = createMat(pupilColor);
  const browMat = createMat('#09090f');
  const expr = faunaExpression;
  const isAngry = expr === 'angry';
  const isSad = expr === 'sad';
  const isScaredOrScream = expr === 'scared' || expr === 'scream' || expr === 'surprised';
  const isLove = expr === 'love';
  const isDizzy = expr === 'dizzy';
  const isLaugh = expr === 'laugh';
  const isPlayful = expr === 'playful';
  [-1, 1].forEach((side, idx) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * xOff, y, z);
    if (isLove) {
      const heartMat = createMat('#f43f5e');
      const h1 = makeMesh(new THREE.SphereGeometry(size * 0.65, 10, 10), heartMat, [-size * 0.35, size * 0.2, size * 0.5]);
      const h2 = makeMesh(new THREE.SphereGeometry(size * 0.65, 10, 10), heartMat, [size * 0.35, size * 0.2, size * 0.5]);
      const tip = makeMesh(new THREE.ConeGeometry(size * 0.95, size * 1.25, 8), heartMat, [0, -size * 0.35, size * 0.5], [Math.PI, 0, 0]);
      eyeGroup.add(h1, h2, tip);
    } else if (isDizzy) {
      const xMat = createMat('#ef4444');
      const b1 = makeMesh(new THREE.BoxGeometry(size * 1.8, size * 0.35, size * 0.35), xMat, [0, 0, size * 0.5], [0, 0, Math.PI / 4]);
      const b2 = makeMesh(new THREE.BoxGeometry(size * 1.8, size * 0.35, size * 0.35), xMat, [0, 0, size * 0.5], [0, 0, -Math.PI / 4]);
      eyeGroup.add(b1, b2);
    } else if (isLaugh || (isPlayful && idx === 1)) {
      const arch = makeMesh(new THREE.TorusGeometry(size * 0.85, size * 0.26, 8, 16, Math.PI), pupilMat, [0, -size * 0.1, size * 0.45]);
      eyeGroup.add(arch);
    } else {
      const sVal = isScaredOrScream ? size * 1.28 : size;
      const eye = makeMesh(new THREE.SphereGeometry(sVal, 10, 10), whiteMat, [0, 0, 0]);
      const pScale = isScaredOrScream ? 0.38 : 0.56;
      const pColor = isAngry ? '#dc2626' : pupilColor;
      const pupil = makeMesh(new THREE.SphereGeometry(sVal * pScale, 8, 8), createMat(pColor), [0, 0, sVal * 0.65]);
      const glint = makeMesh(new THREE.SphereGeometry(sVal * 0.22, 6, 6), whiteMat, [sVal * 0.25, sVal * 0.25, sVal * 0.95]);
      eyeGroup.add(eye, pupil, glint);
    }
    const browTilt = isAngry ? -side * 0.42 : isSad ? side * 0.36 : isScaredOrScream ? side * 0.25 : 0;
    const browY = y + size * 1.45 + (isScaredOrScream || isSad ? size * 0.25 : 0);
    const brow = makeMesh(
      new THREE.BoxGeometry(size * 1.75, size * 0.28, size * 0.28),
      browMat,
      [side * xOff, browY, z + size * 0.25],
      [0, 0, browTilt]
    );
    parent.add(eyeGroup, brow);
  });
}
// Mulut ekspresi fauna (dari fragmen yang sama): smile default, laugh/scream terbuka + lidah,
// angry frown, sad/scared wavy, surprised O, playful smile + lidah menjulur.
export function addExpressionMouth(parent, x, y, z, width = 0.24) {
  const mouthMat = createMat('#881337');
  const tongueMat = createMat('#fb7185');
  const mGroup = new THREE.Group();
  mGroup.position.set(x, y, z);
  if (faunaExpression === 'laugh' || faunaExpression === 'scream') {
    const openH = faunaExpression === 'scream' ? width * 0.95 : width * 0.65;
    const cavity = makeMesh(new THREE.SphereGeometry(width * 0.55, 12, 10), mouthMat, [0, 0, 0]);
    cavity.scale.set(1.15, openH / width, 0.55);
    const tongue = makeMesh(new THREE.SphereGeometry(width * 0.35, 10, 8), tongueMat, [0, -openH * 0.28, width * 0.14]);
    tongue.scale.set(1.0, 0.55, 0.45);
    mGroup.add(cavity, tongue);
  } else if (faunaExpression === 'angry') {
    const frown = makeMesh(new THREE.TorusGeometry(width * 0.5, width * 0.14, 8, 16, Math.PI), mouthMat, [0, -width * 0.22, 0], [Math.PI, 0, 0]);
    mGroup.add(frown);
  } else if (faunaExpression === 'sad' || faunaExpression === 'scared') {
    const wavy = makeMesh(new THREE.TorusGeometry(width * 0.48, width * 0.12, 8, 16, Math.PI), mouthMat, [0, -width * 0.25, 0], [Math.PI, 0, 0]);
    mGroup.add(wavy);
  } else if (faunaExpression === 'surprised') {
    const oMouth = makeMesh(new THREE.SphereGeometry(width * 0.28, 12, 12), mouthMat, [0, 0, 0]);
    oMouth.scale.set(0.95, 1.3, 0.5);
    mGroup.add(oMouth);
  } else if (faunaExpression === 'playful') {
    const smile = makeMesh(new THREE.TorusGeometry(width * 0.5, width * 0.13, 8, 16, Math.PI), mouthMat, [0, 0, 0], [0, 0, Math.PI]);
    const tongue = makeMesh(new THREE.CapsuleGeometry(width * 0.16, width * 0.22, 6, 8), tongueMat, [width * 0.1, -width * 0.22, width * 0.08], [0.3, 0, -0.2]);
    mGroup.add(smile, tongue);
  } else {
    const smile = makeMesh(new THREE.TorusGeometry(width * 0.5, width * 0.12, 8, 16, Math.PI), mouthMat, [0, 0, 0], [0, 0, Math.PI]);
    mGroup.add(smile);
  }
  parent.add(mGroup);
}
// Inverted-hull outline bersama karakter; mesh transparan tipis dikecualikan (seperti studio).
export function applyInvertedOutlines(group, outlineMat) {
  group.traverse((child) => {
    if (!child.isMesh || child.userData.noOutline || child.userData.isOutline) return;
    const mat = child.material;
    if (mat && mat.transparent && mat.opacity < 0.9) return;
    if (child.children.some((c) => c.userData.isOutline)) return;
    const outline = new THREE.Mesh(child.geometry, outlineMat);
    outline.userData.isOutline = true;
    outline.userData.noOutline = true;
    outline.castShadow = false;
    outline.receiveShadow = false;
    child.add(outline);
  });
}

export const AssetFactories = {
            // ---------------- KENDARAAN ----------------
            motor: (color = '#ef4444', accent = '#facc15') => {
                const g = new THREE.Group();
                const bodyMat = createMat(color, { metalness: 0.3, roughness: 0.3 });
                const darkMat = createMat('#1e293b', { roughness: 0.7 });
                const tireMat = createMat('#0f172a', { roughness: 0.85 });
                const chromeMat = createMat('#e2e8f0', { metalness: 0.85, roughness: 0.2 });
                const lightMat = createMat('#fef08a', { emissive: '#fde047', emissiveIntensity: 0.8 });

                const wheelGeo = new THREE.TorusGeometry(0.42, 0.14, 12, 24);
                const wFront = makeMesh(wheelGeo, tireMat, [0, 0.56, 1.05], [0, Math.PI / 2, 0]);
                const wBack = makeMesh(wheelGeo, tireMat, [0, 0.56, -1.0], [0, Math.PI / 2, 0]);
                const rimGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.12, 16);
                g.add(wFront, wBack,
                    makeMesh(rimGeo, chromeMat, [0, 0.56, 1.05], [0, 0, Math.PI / 2]),
                    makeMesh(rimGeo, chromeMat, [0, 0.56, -1.0], [0, 0, Math.PI / 2])
                );

                g.add(
                    makeMesh(new THREE.BoxGeometry(0.46, 0.45, 1.45), bodyMat, [0, 0.95, -0.05]),
                    makeMesh(new THREE.BoxGeometry(0.42, 0.35, 0.75), bodyMat, [0, 1.15, -0.55], [-0.2, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.42, 0.16, 0.95), darkMat, [0, 1.24, -0.25]),
                    makeMesh(new THREE.BoxGeometry(0.48, 0.55, 0.48), bodyMat, [0, 1.25, 0.68], [0.25, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.035, 0.035, 1.0, 10), chromeMat, [0.16, 0.95, 0.88], [-0.35, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.035, 0.035, 1.0, 10), chromeMat, [-0.16, 0.95, 0.88], [-0.35, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 12), chromeMat, [0, 1.52, 0.65], [0, 0, Math.PI / 2]),
                    makeMesh(new THREE.SphereGeometry(0.14, 16, 16), lightMat, [0, 1.32, 0.92]),
                    makeMesh(new THREE.CylinderGeometry(0.07, 0.09, 0.85, 12), chromeMat, [0.28, 0.65, -0.75], [Math.PI / 2 - 0.15, 0, 0])
                );
                return g;
            },

            sedan: (color = '#3b82f6') => {
                const g = new THREE.Group();
                const paint = createMat(color, { metalness: 0.35, roughness: 0.28 });
                const glass = createMat('#0f172a', { metalness: 0.8, roughness: 0.1 });
                const tire = createMat('#111827', { roughness: 0.85 });
                const rim = createMat('#cbd5e1', { metalness: 0.8, roughness: 0.25 });
                const headLight = createMat('#fef9c3', { emissive: '#fef08a', emissiveIntensity: 0.8 });
                const tailLight = createMat('#ef4444', { emissive: '#dc2626', emissiveIntensity: 0.7 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(2.05, 0.62, 4.4), paint, [0, 0.68, 0]),
                    makeMesh(new THREE.BoxGeometry(1.78, 0.58, 2.2), paint, [0, 1.24, -0.15]),
                    makeMesh(new THREE.BoxGeometry(1.66, 0.46, 2.26), glass, [0, 1.23, -0.15]),
                    makeMesh(new THREE.BoxGeometry(1.82, 0.44, 1.55), glass, [0, 1.23, -0.15]),
                    makeMesh(new THREE.BoxGeometry(0.35, 0.14, 0.1), headLight, [0.68, 0.72, 2.21]),
                    makeMesh(new THREE.BoxGeometry(0.35, 0.14, 0.1), headLight, [-0.68, 0.72, 2.21]),
                    makeMesh(new THREE.BoxGeometry(0.4, 0.14, 0.1), tailLight, [0.66, 0.75, -2.21]),
                    makeMesh(new THREE.BoxGeometry(0.4, 0.14, 0.1), tailLight, [-0.66, 0.75, -2.21]),
                    makeMesh(new THREE.BoxGeometry(2.12, 0.18, 0.3), createMat('#1e293b'), [0, 0.42, 2.15]),
                    makeMesh(new THREE.BoxGeometry(2.12, 0.18, 0.3), createMat('#1e293b'), [0, 0.42, -2.15])
                );

                const wheelPositions = [[1.02, 0.42, 1.35], [-1.02, 0.42, 1.35], [1.02, 0.42, -1.35], [-1.02, 0.42, -1.35]];
                wheelPositions.forEach(pos => {
                    g.add(
                        makeMesh(new THREE.CylinderGeometry(0.42, 0.42, 0.28, 20), tire, pos, [0, 0, Math.PI / 2]),
                        makeMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 16), rim, pos, [0, 0, Math.PI / 2])
                    );
                });
                return g;
            },

            suv: (color = '#10b981') => {
                const g = new THREE.Group();
                const paint = createMat(color, { metalness: 0.3, roughness: 0.35 });
                const dark = createMat('#1e293b', { roughness: 0.7 });
                const glass = createMat('#0f172a', { metalness: 0.85, roughness: 0.1 });
                const tire = createMat('#090d16', { roughness: 0.9 });
                const rim = createMat('#e2e8f0', { metalness: 0.8, roughness: 0.2 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(2.2, 0.78, 4.6), paint, [0, 0.88, 0]),
                    makeMesh(new THREE.BoxGeometry(2.02, 0.72, 2.85), paint, [0, 1.6, -0.35]),
                    makeMesh(new THREE.BoxGeometry(1.9, 0.54, 2.9), glass, [0, 1.58, -0.35]),
                    makeMesh(new THREE.BoxGeometry(2.06, 0.5, 2.3), glass, [0, 1.58, -0.35]),
                    makeMesh(new THREE.BoxGeometry(1.6, 0.08, 2.2), dark, [0, 2.02, -0.4]),
                    makeMesh(new THREE.CylinderGeometry(0.45, 0.45, 0.26, 20), tire, [0, 1.15, -2.38], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 16), rim, [0, 1.15, -2.38], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(2.28, 0.22, 0.35), dark, [0, 0.55, 2.25]),
                    makeMesh(new THREE.BoxGeometry(2.28, 0.22, 0.35), dark, [0, 0.55, -2.25])
                );

                [[1.1, 0.52, 1.45], [-1.1, 0.52, 1.45], [1.1, 0.52, -1.45], [-1.1, 0.52, -1.45]].forEach(pos => {
                    g.add(
                        makeMesh(new THREE.CylinderGeometry(0.52, 0.52, 0.34, 20), tire, pos, [0, 0, Math.PI / 2]),
                        makeMesh(new THREE.CylinderGeometry(0.28, 0.28, 0.36, 16), rim, pos, [0, 0, Math.PI / 2])
                    );
                });
                return g;
            },

            bus: (color = '#eab308') => {
                const g = new THREE.Group();
                const paint = createMat(color, { roughness: 0.35 });
                const stripe = createMat('#1e293b');
                const glass = createMat('#0f172a', { metalness: 0.85, roughness: 0.1 });
                const tire = createMat('#111827');

                g.add(
                    makeMesh(new THREE.BoxGeometry(2.55, 2.35, 8.2), paint, [0, 1.65, 0]),
                    makeMesh(new THREE.BoxGeometry(2.6, 0.22, 8.26), stripe, [0, 1.15, 0]),
                    makeMesh(new THREE.BoxGeometry(2.35, 1.05, 0.1), glass, [0, 1.95, 4.11]),
                    makeMesh(new THREE.BoxGeometry(2.6, 0.85, 6.6), glass, [0, 1.95, -0.1])
                );

                for (let z = -2.6; z <= 2.6; z += 1.3) {
                    g.add(makeMesh(new THREE.BoxGeometry(2.64, 0.92, 0.14), paint, [0, 1.95, z]));
                }

                [[1.25, 0.55, 2.6], [-1.25, 0.55, 2.6], [1.25, 0.55, -2.5], [-1.25, 0.55, -2.5]].forEach(pos => {
                    g.add(makeMesh(new THREE.CylinderGeometry(0.55, 0.55, 0.36, 20), tire, pos, [0, 0, Math.PI / 2]));
                });
                return g;
            },

            truk: (color = '#ef4444') => {
                const g = new THREE.Group();
                const cabMat = createMat(color, { roughness: 0.35 });
                const boxMat = createMat('#f8fafc', { roughness: 0.5 });
                const chassis = createMat('#1e293b');
                const glass = createMat('#0f172a', { metalness: 0.8 });
                const tire = createMat('#111827');

                g.add(
                    makeMesh(new THREE.BoxGeometry(2.1, 0.32, 7.4), chassis, [0, 0.68, 0]),
                    makeMesh(new THREE.BoxGeometry(2.35, 2.05, 2.1), cabMat, [0, 1.78, 2.45]),
                    makeMesh(new THREE.BoxGeometry(2.15, 0.85, 0.1), glass, [0, 2.15, 3.51]),
                    makeMesh(new THREE.BoxGeometry(2.5, 2.55, 4.9), boxMat, [0, 2.12, -1.15]),
                    makeMesh(new THREE.BoxGeometry(2.56, 0.25, 4.96), cabMat, [0, 2.12, -1.15])
                );

                [[1.18, 0.52, 2.5], [-1.18, 0.52, 2.5], [1.18, 0.52, -1.4], [-1.18, 0.52, -1.4], [1.18, 0.52, -2.6], [-1.18, 0.52, -2.6]].forEach(pos => {
                    g.add(makeMesh(new THREE.CylinderGeometry(0.52, 0.52, 0.34, 20), tire, pos, [0, 0, Math.PI / 2]));
                });
                return g;
            },

            helikopter: (color = '#06b6d4') => {
                const g = new THREE.Group();
                const body = createMat(color, { metalness: 0.35, roughness: 0.3 });
                const glass = createMat('#0f172a', { metalness: 0.9, roughness: 0.1 });
                const metal = createMat('#94a3b8', { metalness: 0.7, roughness: 0.3 });

                g.add(
                    makeMesh(new THREE.SphereGeometry(1.35, 20, 16), body, [0, 1.65, 0.4], [0, 0, 0]),
                    makeMesh(new THREE.SphereGeometry(1.22, 20, 16), glass, [0, 1.72, 0.72]),
                    makeMesh(new THREE.CylinderGeometry(0.22, 0.45, 3.8, 16), body, [0, 1.75, -2.1], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.14, 1.15, 0.65), body, [0, 2.05, -3.85], [-0.25, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 3.4, 12), metal, [0.85, 0.35, 0.3], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 3.4, 12), metal, [-0.85, 0.35, 0.3], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 10), metal, [0.75, 0.7, 1.1], [0, 0, -0.25]),
                    makeMesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 10), metal, [-0.75, 0.7, 1.1], [0, 0, 0.25]),
                    makeMesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 10), metal, [0.75, 0.7, -0.5], [0, 0, -0.25]),
                    makeMesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 10), metal, [-0.75, 0.7, -0.5], [0, 0, 0.25])
                );

                const mainRotor = new THREE.Group();
                mainRotor.position.set(0, 3.15, 0.3);
                mainRotor.add(
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.14, 0.35, 12), metal, [0, -0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(7.2, 0.05, 0.28), metal, [0, 0.05, 0]),
                    makeMesh(new THREE.BoxGeometry(0.28, 0.05, 7.2), metal, [0, 0.05, 0])
                );

                const tailRotor = new THREE.Group();
                tailRotor.position.set(0.22, 2.1, -3.9);
                tailRotor.add(makeMesh(new THREE.BoxGeometry(0.05, 1.35, 0.14), metal, [0, 0, 0]));

                g.add(mainRotor, tailRotor);
                g.userData.animFn = (dt) => {
                    mainRotor.rotation.y += dt * 14;
                    tailRotor.rotation.x += dt * 18;
                };
                return g;
            },

            pesawat: (color = '#f8fafc', accent = '#3b82f6') => {
                const g = new THREE.Group();
                const hull = createMat(color, { metalness: 0.25, roughness: 0.25 });
                const stripe = createMat(accent, { roughness: 0.3 });
                const glass = createMat('#0f172a', { metalness: 0.9, roughness: 0.1 });
                const engineMat = createMat('#64748b', { metalness: 0.7, roughness: 0.3 });

                const fuselage = makeMesh(new THREE.CylinderGeometry(0.95, 0.95, 8.2, 24), hull, [0, 2.0, 0], [Math.PI / 2, 0, 0]);
                const nose = makeMesh(new THREE.SphereGeometry(0.95, 24, 16), hull, [0, 2.0, 4.1]);
                nose.scale.set(1, 1, 1.7);
                const tailCone = makeMesh(new THREE.ConeGeometry(0.95, 2.4, 24), hull, [0, 2.0, -5.3], [-Math.PI / 2, 0, 0]);

                g.add(
                    fuselage, nose, tailCone,
                    makeMesh(new THREE.SphereGeometry(0.75, 16, 12), glass, [0, 2.25, 4.45]),
                    makeMesh(new THREE.BoxGeometry(10.6, 0.16, 1.85), hull, [0, 1.85, 0.4]),
                    makeMesh(new THREE.BoxGeometry(10.6, 0.18, 0.35), stripe, [0, 1.86, -0.45]),
                    makeMesh(new THREE.BoxGeometry(3.8, 0.12, 0.95), hull, [0, 2.15, -4.8]),
                    makeMesh(new THREE.BoxGeometry(0.18, 2.3, 1.45), stripe, [0, 3.1, -4.6], [-0.3, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.42, 0.38, 1.45, 16), engineMat, [2.4, 1.45, 0.85], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.42, 0.38, 1.45, 16), engineMat, [-2.4, 1.45, 0.85], [Math.PI / 2, 0, 0])
                );
                return g;
            },

            // ---------------- HEWAN & DINOSAURUS ----------------
            kupu_kupu: (color = '#f97316', accent = '#facc15') => {
                const g = new THREE.Group();
                const bodyMat = createMat('#1e293b', { roughness: 0.6 });
                const wingMat = createMat(color, { roughness: 0.4, doubleSide: true });
                const spotMat = createMat(accent, { emissive: accent, emissiveIntensity: 0.25 });

                const thorax = makeMesh(new THREE.CylinderGeometry(0.1, 0.12, 0.65, 12), bodyMat, [0, 1.4, 0.1], [Math.PI / 2, 0, 0]);
                const abdomen = makeMesh(new THREE.CylinderGeometry(0.11, 0.06, 0.85, 12), bodyMat, [0, 1.38, -0.62], [Math.PI / 2 + 0.1, 0, 0]);
                const head = makeMesh(new THREE.SphereGeometry(0.14, 14, 14), bodyMat, [0, 1.44, 0.52]);
                g.add(
                    thorax, abdomen, head,
                    makeMesh(new THREE.CylinderGeometry(0.015, 0.015, 0.55, 8), bodyMat, [0.1, 1.72, 0.68], [0.45, 0, -0.25]),
                    makeMesh(new THREE.CylinderGeometry(0.015, 0.015, 0.55, 8), bodyMat, [-0.1, 1.72, 0.68], [0.45, 0, 0.25])
                );

                function createWingSide(sign) {
                    const pivot = new THREE.Group();
                    pivot.position.set(sign * 0.08, 1.45, 0.05);
                    const upperWing = makeMesh(new THREE.CylinderGeometry(0.72, 0.55, 0.03, 18), wingMat, [sign * 0.68, 0.02, 0.22], [0, 0, 0]);
                    upperWing.scale.set(1.25, 1, 0.82);
                    const lowerWing = makeMesh(new THREE.CylinderGeometry(0.52, 0.42, 0.03, 16), wingMat, [sign * 0.52, 0, -0.45], [0, 0, 0]);
                    lowerWing.scale.set(1.1, 1, 0.9);
                    const spot1 = makeMesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 12), spotMat, [sign * 0.78, 0.025, 0.25]);
                    const spot2 = makeMesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 12), spotMat, [sign * 0.55, 0.025, -0.45]);
                    pivot.add(upperWing, lowerWing, spot1, spot2);
                    return pivot;
                }

                const leftWing = createWingSide(1);
                const rightWing = createWingSide(-1);
                g.add(leftWing, rightWing);

                let phase = 0;
                g.userData.animFn = (dt) => {
                    phase += dt * 9;
                    const flap = Math.sin(phase) * 0.78;
                    leftWing.rotation.z = flap;
                    rightWing.rotation.z = -flap;
                    g.position.y = Math.sin(phase * 0.5) * 0.18;
                };
                return g;
            },

            lebah: (color = '#eab308', accent = '#1e293b') => {
                const g = new THREE.Group();
                const yellowMat = createMat(color, { roughness: 0.45 });
                const darkMat = createMat(accent, { roughness: 0.6 });
                const wingGlass = createMat('#e0f2fe', { transparent: true, opacity: 0.6, roughness: 0.1 });

                const body = makeMesh(new THREE.SphereGeometry(0.48, 20, 16), yellowMat, [0, 1.35, 0]);
                body.scale.set(0.95, 0.95, 1.45);
                g.add(
                    body,
                    makeMesh(new THREE.TorusGeometry(0.45, 0.06, 10, 24), darkMat, [0, 1.35, 0.15]),
                    makeMesh(new THREE.TorusGeometry(0.46, 0.06, 10, 24), darkMat, [0, 1.35, -0.15]),
                    makeMesh(new THREE.TorusGeometry(0.38, 0.055, 10, 24), darkMat, [0, 1.35, -0.42]),
                    makeMesh(new THREE.ConeGeometry(0.12, 0.35, 12), darkMat, [0, 1.32, -0.78], [-Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.SphereGeometry(0.32, 16, 16), darkMat, [0, 1.4, 0.72]),
                    makeMesh(new THREE.SphereGeometry(0.08, 12, 12), createMat('#ffffff'), [0.16, 1.46, 0.96]),
                    makeMesh(new THREE.SphereGeometry(0.08, 12, 12), createMat('#ffffff'), [-0.16, 1.46, 0.96]),
                    makeMesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 8), darkMat, [0.12, 1.76, 0.85], [0.4, 0, -0.2]),
                    makeMesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 8), darkMat, [-0.12, 1.76, 0.85], [0.4, 0, 0.2])
                );

                const wL = new THREE.Group();
                wL.position.set(0.25, 1.75, 0.1);
                const wLM = makeMesh(new THREE.SphereGeometry(0.45, 14, 12), wingGlass, [0.42, 0.05, -0.1]);
                wLM.scale.set(1.3, 0.06, 0.65);
                wL.add(wLM);

                const wR = new THREE.Group();
                wR.position.set(-0.25, 1.75, 0.1);
                const wRM = makeMesh(new THREE.SphereGeometry(0.45, 14, 12), wingGlass, [-0.42, 0.05, -0.1]);
                wRM.scale.set(1.3, 0.06, 0.65);
                wR.add(wRM);

                g.add(wL, wR);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 28;
                    const buzz = Math.sin(t) * 0.55;
                    wL.rotation.z = buzz + 0.2;
                    wR.rotation.z = -buzz - 0.2;
                    g.position.y = Math.sin(t * 0.25) * 0.14;
                };
                return g;
            },

            burung_elang: (color = '#92400e', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const feather = createMat(color, { roughness: 0.6 });
                const headMat = createMat(accent, { roughness: 0.45 });
                const beakMat = createMat('#facc15', { roughness: 0.35 });

                const torso = makeMesh(new THREE.SphereGeometry(0.45, 18, 16), feather, [0, 1.55, 0], [-0.25, 0, 0]);
                torso.scale.set(0.85, 0.85, 1.55);
                const head = makeMesh(new THREE.SphereGeometry(0.28, 16, 16), headMat, [0, 1.82, 0.72]);
                const beak = makeMesh(new THREE.ConeGeometry(0.11, 0.32, 12), beakMat, [0, 1.78, 1.04], [Math.PI / 2 + 0.2, 0, 0]);
                const tail = makeMesh(new THREE.BoxGeometry(0.65, 0.06, 0.75), headMat, [0, 1.38, -0.92], [-0.2, 0, 0]);

                g.add(torso, head, beak, tail);

                function buildBirdWing(sign) {
                    const innerPivot = new THREE.Group();
                    innerPivot.position.set(sign * 0.35, 1.68, 0.15);
                    innerPivot.add(makeMesh(new THREE.BoxGeometry(0.95, 0.08, 0.52), feather, [sign * 0.48, 0, -0.05]));

                    const outerPivot = new THREE.Group();
                    outerPivot.position.set(sign * 0.95, 0, 0);
                    outerPivot.add(makeMesh(new THREE.BoxGeometry(0.9, 0.06, 0.4), feather, [sign * 0.45, 0, -0.08]));
                    innerPivot.add(outerPivot);
                    return { innerPivot, outerPivot };
                }

                const wingL = buildBirdWing(1);
                const wingR = buildBirdWing(-1);
                g.add(wingL.innerPivot, wingR.innerPivot);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 6.5;
                    const flap = Math.sin(t) * 0.55;
                    wingL.innerPivot.rotation.z = flap;
                    wingR.innerPivot.rotation.z = -flap;
                    wingL.outerPivot.rotation.z = Math.sin(t - 0.6) * 0.45;
                    wingR.outerPivot.rotation.z = -Math.sin(t - 0.6) * 0.45;
                    g.position.y = Math.sin(t) * 0.16;
                };
                return g;
            },

            kucing_anjing: (color = '#f59e0b', accent = '#fef3c7') => {
                const g = new THREE.Group();
                const fur = createMat(color, { roughness: 0.65 });
                const belly = createMat(accent, { roughness: 0.6 });
                const noseMat = createMat('#1e293b', { roughness: 0.3 });

                const body = makeMesh(new THREE.BoxGeometry(0.68, 0.62, 1.35), fur, [0, 0.85, 0]);
                const chest = makeMesh(new THREE.BoxGeometry(0.58, 0.48, 0.65), belly, [0, 0.8, 0.38]);
                const head = makeMesh(new THREE.BoxGeometry(0.64, 0.58, 0.62), fur, [0, 1.35, 0.78]);
                const snout = makeMesh(new THREE.BoxGeometry(0.36, 0.26, 0.32), belly, [0, 1.24, 1.15]);
                const nose = makeMesh(new THREE.SphereGeometry(0.07, 10, 10), noseMat, [0, 1.32, 1.32]);
                const earL = makeMesh(new THREE.ConeGeometry(0.14, 0.32, 4), fur, [0.22, 1.76, 0.72], [0, 0, -0.15]);
                const earR = makeMesh(new THREE.ConeGeometry(0.14, 0.32, 4), fur, [-0.22, 1.76, 0.72], [0, 0, 0.15]);

                const tailPivot = new THREE.Group();
                tailPivot.position.set(0, 1.05, -0.68);
                tailPivot.add(makeMesh(new THREE.CylinderGeometry(0.06, 0.09, 0.68, 10), fur, [0, 0.25, -0.22], [-0.65, 0, 0]));

                const legGeo = new THREE.BoxGeometry(0.18, 0.58, 0.18);
                const legFL = makeMesh(legGeo, fur, [0.22, 0.29, 0.45]);
                const legFR = makeMesh(legGeo, fur, [-0.22, 0.29, 0.45]);
                const legBL = makeMesh(legGeo, fur, [0.22, 0.29, -0.45]);
                const legBR = makeMesh(legGeo, fur, [-0.22, 0.29, -0.45]);

                g.add(body, chest, head, snout, nose, earL, earR, tailPivot, legFL, legFR, legBL, legBR);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 7;
                    tailPivot.rotation.z = Math.sin(t * 1.8) * 0.45;
                    legFL.rotation.x = Math.sin(t) * 0.4;
                    legBR.rotation.x = Math.sin(t) * 0.4;
                    legFR.rotation.x = -Math.sin(t) * 0.4;
                    legBL.rotation.x = -Math.sin(t) * 0.4;
                };
                return g;
            },

            gajah: (color = '#64748b', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const skin = createMat(color, { roughness: 0.75 });
                const tuskMat = createMat(accent, { roughness: 0.25 });
                const earMat = createMat('#475569', { roughness: 0.8 });

                const body = makeMesh(new THREE.SphereGeometry(1.45, 22, 18), skin, [0, 2.05, -0.2]);
                body.scale.set(0.92, 0.98, 1.35);
                const head = makeMesh(new THREE.SphereGeometry(0.95, 20, 18), skin, [0, 2.45, 1.65]);

                const earL = makeMesh(new THREE.CylinderGeometry(0.75, 0.65, 0.12, 16), earMat, [0.95, 2.5, 1.45], [0, 0.45, Math.PI / 2]);
                const earR = makeMesh(new THREE.CylinderGeometry(0.75, 0.65, 0.12, 16), earMat, [-0.95, 2.5, 1.45], [0, -0.45, Math.PI / 2]);

                const tuskGeo = new THREE.ConeGeometry(0.11, 1.15, 12);
                const tuskL = makeMesh(tuskGeo, tuskMat, [0.42, 1.85, 2.55], [1.1, 0, -0.15]);
                const tuskR = makeMesh(tuskGeo, tuskMat, [-0.42, 1.85, 2.55], [1.1, 0, 0.15]);

                const trunkPivot = new THREE.Group();
                trunkPivot.position.set(0, 2.15, 2.45);
                trunkPivot.add(
                    makeMesh(new THREE.CylinderGeometry(0.28, 0.2, 1.1, 14), skin, [0, -0.45, 0.25], [0.35, 0, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.2, 0.14, 0.95, 14), skin, [0, -1.25, 0.45], [0.1, 0, 0])
                );

                const legGeo = new THREE.CylinderGeometry(0.36, 0.38, 1.45, 16);
                const lFL = makeMesh(legGeo, skin, [0.68, 0.72, 0.85]);
                const lFR = makeMesh(legGeo, skin, [-0.68, 0.72, 0.85]);
                const lBL = makeMesh(legGeo, skin, [0.68, 0.72, -1.15]);
                const lBR = makeMesh(legGeo, skin, [-0.68, 0.72, -1.15]);

                g.add(body, head, earL, earR, tuskL, tuskR, trunkPivot, lFL, lFR, lBL, lBR);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.5;
                    trunkPivot.rotation.x = Math.sin(t) * 0.28;
                    earL.rotation.y = 0.45 + Math.sin(t * 1.5) * 0.18;
                    earR.rotation.y = -0.45 - Math.sin(t * 1.5) * 0.18;
                    lFL.rotation.x = Math.sin(t) * 0.22;
                    lBR.rotation.x = Math.sin(t) * 0.22;
                    lFR.rotation.x = -Math.sin(t) * 0.22;
                    lBL.rotation.x = -Math.sin(t) * 0.22;
                };
                return g;
            },

            ikan_koi: (color = '#ef4444', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const mainMat = createMat(color, { roughness: 0.35, metalness: 0.1 });
                const patchMat = createMat(accent, { roughness: 0.35 });

                const body = makeMesh(new THREE.SphereGeometry(0.45, 20, 16), mainMat, [0, 1.2, 0.2]);
                body.scale.set(0.72, 0.92, 2.2);
                const patch = makeMesh(new THREE.SphereGeometry(0.46, 16, 14), patchMat, [0, 1.24, 0.35]);
                patch.scale.set(0.7, 0.9, 1.05);

                const dorsal = makeMesh(new THREE.BoxGeometry(0.05, 0.38, 0.85), patchMat, [0, 1.65, 0.05], [-0.2, 0, 0]);
                const pecL = makeMesh(new THREE.BoxGeometry(0.55, 0.04, 0.35), patchMat, [0.42, 1.05, 0.45], [0, -0.3, -0.35]);
                const pecR = makeMesh(new THREE.BoxGeometry(0.55, 0.04, 0.35), patchMat, [-0.42, 1.05, 0.45], [0, 0.3, 0.35]);

                const tailPivot = new THREE.Group();
                tailPivot.position.set(0, 1.2, -0.75);
                const tailFin = makeMesh(new THREE.ConeGeometry(0.48, 0.75, 4), patchMat, [0, 0, -0.45], [-Math.PI / 2, 0, 0]);
                tailFin.scale.set(0.15, 1, 1.2);
                tailPivot.add(tailFin);

                g.add(body, patch, dorsal, pecL, pecR, tailPivot);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 7.5;
                    tailPivot.rotation.y = Math.sin(t) * 0.55;
                    g.rotation.y = Math.sin(t - 0.5) * 0.12;
                };
                return g;
            },

            kura_kura: (color = '#15803d', accent = '#eab308') => {
                const g = new THREE.Group();
                const shellMat = createMat(color, { roughness: 0.55 });
                const skinMat = createMat(accent, { roughness: 0.65 });

                const shell = makeMesh(new THREE.SphereGeometry(0.95, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), shellMat, [0, 0.38, 0]);
                shell.scale.set(0.95, 0.78, 1.2);
                const rim = makeMesh(new THREE.CylinderGeometry(0.96, 0.98, 0.14, 16), skinMat, [0, 0.36, 0]);
                rim.scale.set(0.96, 1, 1.2);

                const headPivot = new THREE.Group();
                headPivot.position.set(0, 0.42, 1.05);
                headPivot.add(
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.16, 0.45, 12), skinMat, [0, 0.05, 0.18], [1.2, 0, 0]),
                    makeMesh(new THREE.SphereGeometry(0.22, 14, 14), skinMat, [0, 0.15, 0.42])
                );

                const flipGeo = new THREE.BoxGeometry(0.48, 0.14, 0.32);
                const fFL = makeMesh(flipGeo, skinMat, [0.85, 0.2, 0.65], [0, -0.35, 0]);
                const fFR = makeMesh(flipGeo, skinMat, [-0.85, 0.2, 0.65], [0, 0.35, 0]);
                const fBL = makeMesh(flipGeo, skinMat, [0.82, 0.2, -0.68], [0, 0.35, 0]);
                const fBR = makeMesh(flipGeo, skinMat, [-0.82, 0.2, -0.68], [0, -0.35, 0]);

                g.add(shell, rim, headPivot, fFL, fFR, fBL, fBR);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.5;
                    headPivot.position.z = 1.05 + Math.sin(t * 0.7) * 0.12;
                    fFL.rotation.y = -0.35 + Math.sin(t) * 0.3;
                    fBR.rotation.y = -0.35 + Math.sin(t) * 0.3;
                    fFR.rotation.y = 0.35 - Math.sin(t) * 0.3;
                    fBL.rotation.y = 0.35 - Math.sin(t) * 0.3;
                };
                return g;
            },

            trex: (color = '#16a34a', accent = '#bbf7d0') => {
                const g = new THREE.Group();
                const skin = createMat(color, { roughness: 0.65 });
                const belly = createMat(accent, { roughness: 0.6 });
                const toothMat = createMat('#ffffff', { roughness: 0.2 });

                const torso = makeMesh(new THREE.BoxGeometry(1.45, 1.55, 2.55), skin, [0, 2.35, 0], [-0.22, 0, 0]);
                const chest = makeMesh(new THREE.BoxGeometry(1.15, 1.25, 1.9), belly, [0, 2.15, 0.25], [-0.22, 0, 0]);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 3.35, 1.45);
                const upperSkull = makeMesh(new THREE.BoxGeometry(1.18, 0.85, 1.65), skin, [0, 0.22, 0.55]);
                const eyeL = makeMesh(new THREE.SphereGeometry(0.12, 10, 10), createMat('#facc15'), [0.6, 0.4, 0.35]);
                const eyeR = makeMesh(new THREE.SphereGeometry(0.12, 10, 10), createMat('#facc15'), [-0.6, 0.4, 0.35]);
                headGroup.add(upperSkull, eyeL, eyeR);

                for (let z = 0.2; z <= 1.2; z += 0.32) {
                    headGroup.add(
                        makeMesh(new THREE.ConeGeometry(0.06, 0.18, 6), toothMat, [0.46, -0.24, z], [Math.PI, 0, 0]),
                        makeMesh(new THREE.ConeGeometry(0.06, 0.18, 6), toothMat, [-0.46, -0.24, z], [Math.PI, 0, 0])
                    );
                }

                const jawPivot = new THREE.Group();
                jawPivot.position.set(0, -0.22, 0.1);
                jawPivot.add(makeMesh(new THREE.BoxGeometry(0.95, 0.34, 1.35), belly, [0, -0.12, 0.52]));
                headGroup.add(jawPivot);

                const armL = makeMesh(new THREE.BoxGeometry(0.22, 0.22, 0.65), skin, [0.82, 2.25, 1.25], [0.45, 0, 0]);
                const armR = makeMesh(new THREE.BoxGeometry(0.22, 0.22, 0.65), skin, [-0.82, 2.25, 1.25], [0.45, 0, 0]);

                const tailPivot = new THREE.Group();
                tailPivot.position.set(0, 2.55, -1.25);
                tailPivot.add(
                    makeMesh(new THREE.BoxGeometry(0.95, 0.95, 1.65), skin, [0, -0.1, -0.8], [-0.1, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.55, 0.55, 1.75), skin, [0, -0.22, -2.25], [-0.05, 0, 0])
                );

                function buildDinoLeg(xPos) {
                    const legPivot = new THREE.Group();
                    legPivot.position.set(xPos, 1.85, -0.15);
                    legPivot.add(
                        makeMesh(new THREE.BoxGeometry(0.55, 1.15, 0.72), skin, [0, -0.45, 0], [0.15, 0, 0]),
                        makeMesh(new THREE.BoxGeometry(0.38, 0.95, 0.42), skin, [0, -1.25, -0.15], [-0.1, 0, 0]),
                        makeMesh(new THREE.BoxGeometry(0.56, 0.24, 0.85), skin, [0, -1.72, 0.12])
                    );
                    return legPivot;
                }
                const legL = buildDinoLeg(0.68);
                const legR = buildDinoLeg(-0.68);

                g.add(torso, chest, headGroup, armL, armR, tailPivot, legL, legR);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.2;
                    jawPivot.rotation.x = 0.18 + Math.abs(Math.sin(t * 0.8)) * 0.35;
                    tailPivot.rotation.y = Math.sin(t) * 0.26;
                    legL.rotation.x = Math.sin(t) * 0.38;
                    legR.rotation.x = -Math.sin(t) * 0.38;
                    torso.position.y = 2.35 + Math.abs(Math.sin(t)) * 0.08;
                };
                return g;
            },

            brachiosaurus: (color = '#0d9488', accent = '#99f6e4') => {
                const g = new THREE.Group();
                const skin = createMat(color, { roughness: 0.65 });
                const spot = createMat(accent, { roughness: 0.55 });

                const body = makeMesh(new THREE.SphereGeometry(1.65, 20, 18), skin, [0, 2.55, -0.3], [-0.25, 0, 0]);
                body.scale.set(0.95, 1.05, 1.55);

                const neckPivot = new THREE.Group();
                neckPivot.position.set(0, 3.2, 1.35);
                neckPivot.add(
                    makeMesh(new THREE.CylinderGeometry(0.38, 0.68, 4.4, 16), skin, [0, 2.0, 0.75], [0.35, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.62, 0.55, 0.95), skin, [0, 4.15, 1.65]),
                    makeMesh(new THREE.SphereGeometry(0.28, 12, 12), spot, [0, 4.45, 1.55])
                );

                const tailPivot = new THREE.Group();
                tailPivot.position.set(0, 2.25, -2.35);
                tailPivot.add(makeMesh(new THREE.ConeGeometry(0.65, 3.6, 14), skin, [0, -0.35, -1.65], [-Math.PI / 2 - 0.18, 0, 0]));

                const lFL = makeMesh(new THREE.CylinderGeometry(0.36, 0.4, 2.35, 14), skin, [0.78, 1.18, 0.95]);
                const lFR = makeMesh(new THREE.CylinderGeometry(0.36, 0.4, 2.35, 14), skin, [-0.78, 1.18, 0.95]);
                const lBL = makeMesh(new THREE.CylinderGeometry(0.38, 0.42, 1.95, 14), skin, [0.78, 0.98, -1.45]);
                const lBR = makeMesh(new THREE.CylinderGeometry(0.38, 0.42, 1.95, 14), skin, [-0.78, 0.98, -1.45]);

                g.add(body, neckPivot, tailPivot, lFL, lFR, lBL, lBR);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.8;
                    neckPivot.rotation.x = Math.sin(t) * 0.14;
                    neckPivot.rotation.z = Math.cos(t * 0.7) * 0.08;
                    tailPivot.rotation.y = Math.sin(t) * 0.22;
                    lFL.rotation.x = Math.sin(t) * 0.18;
                    lBR.rotation.x = Math.sin(t) * 0.18;
                    lFR.rotation.x = -Math.sin(t) * 0.18;
                    lBL.rotation.x = -Math.sin(t) * 0.18;
                };
                return g;
            },

            triceratops: (color = '#b45309', accent = '#fef08a') => {
                const g = new THREE.Group();
                const skin = createMat(color, { roughness: 0.7 });
                const hornMat = createMat(accent, { roughness: 0.25 });

                const body = makeMesh(new THREE.BoxGeometry(1.55, 1.35, 2.65), skin, [0, 1.45, -0.2]);
                const headGroup = new THREE.Group();
                headGroup.position.set(0, 1.55, 1.35);

                const frill = makeMesh(new THREE.CylinderGeometry(1.05, 0.95, 0.22, 16), skin, [0, 0.55, -0.15], [0.45, 0, 0]);
                const skull = makeMesh(new THREE.BoxGeometry(0.95, 0.78, 1.15), skin, [0, 0.05, 0.45]);
                const hornL = makeMesh(new THREE.ConeGeometry(0.11, 1.15, 12), hornMat, [0.34, 0.42, 1.15], [1.15, 0, -0.12]);
                const hornR = makeMesh(new THREE.ConeGeometry(0.11, 1.15, 12), hornMat, [-0.34, 0.42, 1.15], [1.15, 0, 0.12]);
                const hornNose = makeMesh(new THREE.ConeGeometry(0.09, 0.48, 10), hornMat, [0, 0.25, 1.05], [0.6, 0, 0]);
                headGroup.add(frill, skull, hornL, hornR, hornNose);

                const tail = makeMesh(new THREE.ConeGeometry(0.45, 1.65, 12), skin, [0, 1.35, -2.15], [-Math.PI / 2 - 0.2, 0, 0]);

                const legGeo = new THREE.CylinderGeometry(0.28, 0.32, 0.95, 14);
                const lFL = makeMesh(legGeo, skin, [0.62, 0.48, 0.75]);
                const lFR = makeMesh(legGeo, skin, [-0.62, 0.48, 0.75]);
                const lBL = makeMesh(legGeo, skin, [0.62, 0.48, -1.05]);
                const lBR = makeMesh(legGeo, skin, [-0.62, 0.48, -1.05]);

                g.add(body, headGroup, tail, lFL, lFR, lBL, lBR);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.8;
                    headGroup.rotation.y = Math.sin(t * 0.6) * 0.18;
                    lFL.rotation.x = Math.sin(t) * 0.26;
                    lBR.rotation.x = Math.sin(t) * 0.26;
                    lFR.rotation.x = -Math.sin(t) * 0.26;
                    lBL.rotation.x = -Math.sin(t) * 0.26;
                };
                return g;
            },

            // ---------------- POHON & ALAM ----------------
            awan_kartun: (color = '#ffffff', accent = '#e0f2fe') => {
                const g = new THREE.Group();
                const cloudTop = createMat(color, { roughness: 0.85 });
                const cloudBase = createMat(accent, { roughness: 0.9 });

                const puffs = [
                    { pos: [0, 2.35, 0], r: 1.15, mat: cloudTop },
                    { pos: [1.05, 2.15, 0.15], r: 0.92, mat: cloudTop },
                    { pos: [-1.05, 2.18, -0.1], r: 0.95, mat: cloudTop },
                    { pos: [1.85, 1.92, -0.15], r: 0.68, mat: cloudBase },
                    { pos: [-1.85, 1.95, 0.15], r: 0.72, mat: cloudBase },
                    { pos: [0.45, 2.0, 0.65], r: 0.78, mat: cloudBase },
                    { pos: [-0.45, 2.02, -0.62], r: 0.76, mat: cloudBase }
                ];
                puffs.forEach(p => {
                    const m = makeMesh(new THREE.DodecahedronGeometry(p.r, 1), p.mat, p.pos, [0.2, 0.4, 0], false, false);
                    m.scale.set(1.15, 0.85, 1.05);
                    g.add(m);
                });

                let t = Math.random() * 10;
                g.userData.animFn = (dt) => {
                    t += dt * 1.4;
                    g.position.y += Math.sin(t) * dt * 0.12;
                };
                return g;
            },

            awan_badai: (color = '#64748b', accent = '#facc15') => {
                const g = new THREE.Group();
                const darkCloud = createMat(color, { roughness: 0.9 });
                const deepCloud = createMat('#334155', { roughness: 0.95 });
                const boltMat = createMat(accent, { emissive: accent, emissiveIntensity: 0.95 });

                [
                    { pos: [0, 2.55, 0], r: 1.2, mat: darkCloud },
                    { pos: [1.1, 2.35, 0.1], r: 0.95, mat: deepCloud },
                    { pos: [-1.1, 2.38, -0.1], r: 0.98, mat: deepCloud },
                    { pos: [1.85, 2.15, 0], r: 0.7, mat: deepCloud },
                    { pos: [-1.85, 2.15, 0], r: 0.7, mat: deepCloud }
                ].forEach(p => {
                    const m = makeMesh(new THREE.DodecahedronGeometry(p.r, 1), p.mat, p.pos, [0.1, 0.3, 0], false, false);
                    m.scale.set(1.15, 0.82, 1.05);
                    g.add(m);
                });

                const boltGroup = new THREE.Group();
                boltGroup.add(
                    makeMesh(new THREE.ConeGeometry(0.22, 1.1, 4), boltMat, [-0.1, 1.25, 0.2], [0, 0, -0.35], false, false),
                    makeMesh(new THREE.ConeGeometry(0.18, 1.15, 4), boltMat, [0.08, 0.65, 0.2], [Math.PI, 0, -0.25], false, false)
                );
                g.add(boltGroup);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.5;
                    boltGroup.visible = Math.sin(t * 2.3) > 0.25;
                };
                return g;
            },

            pohon_rindang: (color = '#16a34a', accent = '#22c55e') => {
                const g = new THREE.Group();
                const trunk = createMat('#78350f', { roughness: 0.9 });
                const leaf1 = createMat(color, { roughness: 0.75 });
                const leaf2 = createMat(accent, { roughness: 0.7 });

                g.add(
                    makeMesh(new THREE.CylinderGeometry(0.32, 0.52, 2.8, 12), trunk, [0, 1.4, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.18, 0.25, 1.4, 10), trunk, [0.45, 2.3, 0.2], [0.2, 0, -0.5]),
                    makeMesh(new THREE.CylinderGeometry(0.18, 0.25, 1.4, 10), trunk, [-0.45, 2.2, -0.2], [-0.2, 0, 0.5]),
                    makeMesh(new THREE.DodecahedronGeometry(1.75, 1), leaf1, [0, 3.6, 0]),
                    makeMesh(new THREE.DodecahedronGeometry(1.25, 1), leaf2, [1.1, 3.1, 0.5]),
                    makeMesh(new THREE.DodecahedronGeometry(1.3, 1), leaf2, [-1.05, 3.2, -0.45]),
                    makeMesh(new THREE.DodecahedronGeometry(1.15, 1), leaf1, [0.2, 4.45, -0.2])
                );
                return g;
            },

            pohon_beringin: (color = '#15803d', accent = '#166534') => {
                const g = new THREE.Group();
                const bark = createMat('#57534e', { roughness: 0.95 });
                const rootMat = createMat('#78350f', { roughness: 0.9 });
                const canopy1 = createMat(color, { roughness: 0.8 });
                const canopy2 = createMat(accent, { roughness: 0.75 });

                g.add(makeMesh(new THREE.CylinderGeometry(0.65, 1.15, 3.0, 14), bark, [0, 1.5, 0]));
                for (let i = 0; i < 6; i++) {
                    const a = (i / 6) * Math.PI * 2;
                    g.add(makeMesh(new THREE.CylinderGeometry(0.18, 0.35, 2.2, 8), bark, [Math.cos(a) * 0.75, 1.0, Math.sin(a) * 0.75], [Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3]));
                }

                const canopyGroup = new THREE.Group();
                canopyGroup.add(
                    makeMesh(new THREE.DodecahedronGeometry(2.55, 1), canopy1, [0, 4.1, 0]),
                    makeMesh(new THREE.DodecahedronGeometry(1.85, 1), canopy2, [1.85, 3.65, 0.6]),
                    makeMesh(new THREE.DodecahedronGeometry(1.85, 1), canopy2, [-1.85, 3.65, -0.5]),
                    makeMesh(new THREE.DodecahedronGeometry(1.75, 1), canopy1, [0.2, 3.7, 1.85]),
                    makeMesh(new THREE.DodecahedronGeometry(1.75, 1), canopy1, [-0.2, 3.7, -1.85])
                );

                for (let r = 0; r < 10; r++) {
                    const ang = (r / 10) * Math.PI * 2;
                    const rad = 1.6 + (r % 2) * 0.75;
                    const len = 1.8 + (r % 3) * 0.45;
                    canopyGroup.add(makeMesh(new THREE.CylinderGeometry(0.035, 0.025, len, 6), rootMat, [Math.cos(ang) * rad, 3.1 - len / 2, Math.sin(ang) * rad]));
                }

                g.add(canopyGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 1.5;
                    canopyGroup.rotation.z = Math.sin(t) * 0.025;
                };
                return g;
            },

            pohon_sakura: (color = '#f472b6', accent = '#fbcfe8') => {
                const g = new THREE.Group();
                const trunk = createMat('#451a03', { roughness: 0.9 });
                const blossom1 = createMat(color, { roughness: 0.6 });
                const blossom2 = createMat(accent, { roughness: 0.5 });

                g.add(
                    makeMesh(new THREE.CylinderGeometry(0.28, 0.48, 2.6, 12), trunk, [0, 1.3, 0], [0, 0, 0.08]),
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.22, 1.6, 10), trunk, [0.55, 2.35, 0.15], [0.1, 0, -0.55]),
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.22, 1.5, 10), trunk, [-0.55, 2.25, -0.15], [-0.15, 0, 0.55]),
                    makeMesh(new THREE.DodecahedronGeometry(1.65, 1), blossom1, [0, 3.65, 0]),
                    makeMesh(new THREE.DodecahedronGeometry(1.3, 1), blossom2, [1.15, 3.25, 0.4]),
                    makeMesh(new THREE.DodecahedronGeometry(1.25, 1), blossom2, [-1.1, 3.15, -0.45]),
                    makeMesh(new THREE.DodecahedronGeometry(1.1, 1), blossom1, [0.1, 4.35, -0.1])
                );

                const petals = [];
                for (let i = 0; i < 12; i++) {
                    const p = makeMesh(new THREE.BoxGeometry(0.1, 0.02, 0.1), blossom2, [
                        (Math.random() - 0.5) * 3.4,
                        1.0 + Math.random() * 2.5,
                        (Math.random() - 0.5) * 3.4
                    ]);
                    p.userData.offset = Math.random() * Math.PI * 2;
                    petals.push(p);
                    g.add(p);
                }

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 1.4;
                    petals.forEach(p => {
                        p.position.y -= dt * 0.55;
                        p.position.x += Math.sin(t + p.userData.offset) * dt * 0.45;
                        p.rotation.x += dt * 2;
                        p.rotation.z += dt * 1.8;
                        if (p.position.y < 0.15) p.position.y = 3.4;
                    });
                };
                return g;
            },

            pohon_pinus: (color = '#15803d', accent = '#166534') => {
                const g = new THREE.Group();
                const trunk = createMat('#713f12', { roughness: 0.9 });
                const pine1 = createMat(color, { roughness: 0.75 });
                const pine2 = createMat(accent, { roughness: 0.75 });

                g.add(
                    makeMesh(new THREE.CylinderGeometry(0.24, 0.38, 1.8, 12), trunk, [0, 0.9, 0]),
                    makeMesh(new THREE.ConeGeometry(1.85, 2.2, 10), pine1, [0, 2.3, 0]),
                    makeMesh(new THREE.ConeGeometry(1.45, 2.0, 10), pine2, [0, 3.5, 0]),
                    makeMesh(new THREE.ConeGeometry(1.0, 1.8, 10), pine1, [0, 4.6, 0])
                );
                return g;
            },

            pohon_kelapa: (color = '#16a34a', accent = '#65a30d') => {
                const g = new THREE.Group();
                const trunk = createMat('#92400e', { roughness: 0.85 });
                const frondMat = createMat(color, { roughness: 0.65 });
                const frondDark = createMat(accent, { roughness: 0.7 });
                const cocoMat = createMat('#451a03', { roughness: 0.7 });

                for (let i = 0; i < 7; i++) {
                    const y = i * 0.72 + 0.36;
                    const xOff = Math.sin(i * 0.22) * 0.55;
                    g.add(makeMesh(new THREE.CylinderGeometry(0.24 - i * 0.015, 0.3 - i * 0.015, 0.76, 12), trunk, [xOff, y, 0], [0, 0, -0.12]));
                }

                const topX = Math.sin(6 * 0.22) * 0.55;
                const crown = new THREE.Group();
                crown.position.set(topX, 5.15, 0);

                for (let k = 0; k < 4; k++) {
                    const ang = (k / 4) * Math.PI * 2;
                    crown.add(makeMesh(new THREE.SphereGeometry(0.18, 10, 10), cocoMat, [Math.cos(ang) * 0.28, -0.15, Math.sin(ang) * 0.28]));
                }

                for (let f = 0; f < 8; f++) {
                    const ang = (f / 8) * Math.PI * 2;
                    const frondGroup = new THREE.Group();
                    frondGroup.rotation.y = ang;
                    const blade = makeMesh(new THREE.BoxGeometry(0.45, 0.08, 2.3), f % 2 === 0 ? frondMat : frondDark, [0, -0.1, 1.15], [0.32, 0, 0]);
                    frondGroup.add(blade);
                    crown.add(frondGroup);
                }
                g.add(crown);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.0;
                    crown.rotation.z = Math.sin(t) * 0.06;
                };
                return g;
            },

            pohon_bambu: (color = '#22c55e', accent = '#84cc16') => {
                const g = new THREE.Group();
                const stalkMat = createMat(color, { roughness: 0.45 });
                const nodeMat = createMat('#15803d', { roughness: 0.7 });
                const leafMat = createMat(accent, { roughness: 0.55 });

                const stalks = [];
                const configs = [
                    { x: 0, z: 0, h: 5.2, tiltX: 0.04, tiltZ: -0.05 },
                    { x: 0.65, z: 0.35, h: 4.5, tiltX: 0.08, tiltZ: -0.09 },
                    { x: -0.6, z: 0.4, h: 4.8, tiltX: -0.05, tiltZ: 0.08 },
                    { x: 0.35, z: -0.6, h: 4.0, tiltX: -0.08, tiltZ: -0.04 },
                    { x: -0.45, z: -0.5, h: 4.3, tiltX: 0.06, tiltZ: 0.06 }
                ];

                configs.forEach(cfg => {
                    const sGroup = new THREE.Group();
                    sGroup.position.set(cfg.x, 0, cfg.z);
                    sGroup.rotation.set(cfg.tiltX, 0, cfg.tiltZ);

                    const segCount = Math.floor(cfg.h / 0.75);
                    for (let s = 0; s < segCount; s++) {
                        const y = s * 0.75 + 0.375;
                        sGroup.add(
                            makeMesh(new THREE.CylinderGeometry(0.11, 0.12, 0.72, 12), stalkMat, [0, y, 0]),
                            makeMesh(new THREE.TorusGeometry(0.115, 0.022, 8, 16), nodeMat, [0, s * 0.75 + 0.74, 0], [Math.PI / 2, 0, 0])
                        );
                        if (s >= segCount - 3) {
                            const dir = (s % 2 === 0) ? 1 : -1;
                            sGroup.add(
                                makeMesh(new THREE.BoxGeometry(0.75, 0.03, 0.16), leafMat, [dir * 0.42, y + 0.25, 0.1], [0, 0.3, dir * 0.25]),
                                makeMesh(new THREE.BoxGeometry(0.65, 0.03, 0.14), leafMat, [-dir * 0.38, y + 0.3, -0.1], [0, -0.4, -dir * 0.3])
                            );
                        }
                    }
                    stalks.push({ group: sGroup, baseZ: cfg.tiltZ });
                    g.add(sGroup);
                });

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.2;
                    stalks.forEach((st, idx) => {
                        st.group.rotation.z = st.baseZ + Math.sin(t + idx) * 0.045;
                    });
                };
                return g;
            },

            kaktus_gurun: (color = '#16a34a', accent = '#f43f5e') => {
                const g = new THREE.Group();
                const cactusMat = createMat(color, { roughness: 0.7 });
                const flowerMat = createMat(accent, { emissive: accent, emissiveIntensity: 0.2 });
                const sandMat = createMat('#eab308', { roughness: 0.95 });

                const sandMound = makeMesh(new THREE.SphereGeometry(1.65, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), sandMat, [0, 0, 0]);
                sandMound.scale.set(1.2, 0.32, 1.2);

                g.add(
                    sandMound,
                    makeMesh(new THREE.CylinderGeometry(0.36, 0.42, 3.6, 14), cactusMat, [0, 2.0, 0]),
                    makeMesh(new THREE.SphereGeometry(0.36, 14, 12), cactusMat, [0, 3.8, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.24, 0.26, 1.1, 12), cactusMat, [0.65, 2.3, 0], [0, 0, Math.PI / 2]),
                    makeMesh(new THREE.CylinderGeometry(0.24, 0.24, 1.35, 12), cactusMat, [1.1, 2.95, 0]),
                    makeMesh(new THREE.SphereGeometry(0.24, 12, 12), cactusMat, [1.1, 3.62, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.22, 0.25, 1.0, 12), cactusMat, [-0.6, 1.85, 0], [0, 0, Math.PI / 2]),
                    makeMesh(new THREE.CylinderGeometry(0.22, 0.22, 1.25, 12), cactusMat, [-1.02, 2.45, 0]),
                    makeMesh(new THREE.SphereGeometry(0.22, 12, 12), cactusMat, [-1.02, 3.08, 0]),
                    makeMesh(new THREE.DodecahedronGeometry(0.22, 0), flowerMat, [0, 4.22, 0]),
                    makeMesh(new THREE.DodecahedronGeometry(0.16, 0), flowerMat, [1.1, 3.92, 0])
                );
                return g;
            },

            rumput_liar: (color = '#22c55e', accent = '#eab308') => {
                const g = new THREE.Group();
                const grass1 = createMat(color, { roughness: 0.75 });
                const grass2 = createMat('#15803d', { roughness: 0.8 });
                const reedTop = createMat(accent, { roughness: 0.6 });
                const soilMat = createMat('#365314', { roughness: 0.95 });

                g.add(makeMesh(new THREE.CylinderGeometry(2.2, 2.3, 0.14, 24), soilMat, [0, 0.07, 0]));

                const blades = [];
                for (let i = 0; i < 38; i++) {
                    const ang = Math.random() * Math.PI * 2;
                    const rad = Math.random() * 1.95;
                    const x = Math.cos(ang) * rad;
                    const z = Math.sin(ang) * rad;
                    const isTallReed = (i % 5 === 0);
                    const h = isTallReed ? (1.6 + Math.random() * 0.7) : (0.65 + Math.random() * 0.55);

                    const bladeGroup = new THREE.Group();
                    bladeGroup.position.set(x, 0.12, z);
                    const baseTilt = (Math.random() - 0.5) * 0.35;
                    bladeGroup.rotation.z = baseTilt;
                    bladeGroup.rotation.y = Math.random() * Math.PI;

                    bladeGroup.add(makeMesh(new THREE.ConeGeometry(isTallReed ? 0.07 : 0.09, h, 5), i % 2 === 0 ? grass1 : grass2, [0, h / 2, 0]));
                    if (isTallReed) {
                        bladeGroup.add(makeMesh(new THREE.CylinderGeometry(0.06, 0.04, 0.42, 8), reedTop, [0, h + 0.1, 0]));
                    }
                    blades.push({ group: bladeGroup, baseTilt, phase: x * 0.8 + z * 0.5 });
                    g.add(bladeGroup);
                }

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.8;
                    blades.forEach(b => {
                        b.group.rotation.z = b.baseTilt + Math.sin(t + b.phase) * 0.14;
                    });
                };
                return g;
            },

            rumput_rawa: (color = '#16a34a', accent = '#f472b6') => {
                const g = new THREE.Group();
                const waterMat = createMat('#0284c7', { roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.85 });
                const padMat = createMat(color, { roughness: 0.65 });
                const lotusMat = createMat(accent, { roughness: 0.4 });
                const cattailMat = createMat('#78350f', { roughness: 0.9 });

                g.add(makeMesh(new THREE.CylinderGeometry(2.4, 2.4, 0.12, 32), waterMat, [0, 0.06, 0]));

                const padCoords = [[-0.6, 0.5, 0.55], [0.7, -0.4, 0.62], [0.1, 0.8, 0.45], [-0.8, -0.7, 0.5]];
                padCoords.forEach(([px, pz, r], idx) => {
                    g.add(makeMesh(new THREE.CylinderGeometry(r, r, 0.04, 16), padMat, [px, 0.14, pz]));
                    if (idx < 2) {
                        g.add(makeMesh(new THREE.DodecahedronGeometry(0.24, 0), lotusMat, [px, 0.26, pz]));
                    }
                });

                const reeds = [];
                for (let i = 0; i < 12; i++) {
                    const ang = (i / 12) * Math.PI * 2;
                    const rad = 1.45 + (i % 3) * 0.25;
                    const rGroup = new THREE.Group();
                    rGroup.position.set(Math.cos(ang) * rad, 0.1, Math.sin(ang) * rad);
                    const h = 1.4 + (i % 3) * 0.35;
                    rGroup.add(makeMesh(new THREE.CylinderGeometry(0.035, 0.05, h, 8), padMat, [0, h / 2, 0]));
                    if (i % 2 === 0) {
                        rGroup.add(makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 0.38, 10), cattailMat, [0, h - 0.15, 0]));
                    }
                    reeds.push({ group: rGroup, phase: i });
                    g.add(rGroup);
                }

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.2;
                    reeds.forEach(r => {
                        r.group.rotation.z = Math.sin(t + r.phase) * 0.09;
                    });
                };
                return g;
            },

            semak_batu: (color = '#22c55e', accent = '#f43f5e') => {
                const g = new THREE.Group();
                const rockMat = createMat('#64748b', { roughness: 0.9 });
                const bush1 = createMat(color, { roughness: 0.8 });
                const bush2 = createMat('#15803d', { roughness: 0.85 });
                const flower = createMat(accent, { emissive: accent, emissiveIntensity: 0.2 });

                g.add(
                    makeMesh(new THREE.DodecahedronGeometry(0.85, 0), rockMat, [-0.7, 0.45, 0.3], [0.2, 0.5, 0.1]),
                    makeMesh(new THREE.DodecahedronGeometry(0.55, 0), rockMat, [-1.2, 0.3, -0.3], [0.4, 0.1, 0.3]),
                    makeMesh(new THREE.DodecahedronGeometry(0.95, 1), bush1, [0.4, 0.65, 0]),
                    makeMesh(new THREE.DodecahedronGeometry(0.7, 1), bush2, [1.15, 0.48, 0.35]),
                    makeMesh(new THREE.DodecahedronGeometry(0.65, 1), bush1, [0.1, 0.45, -0.75]),
                    makeMesh(new THREE.SphereGeometry(0.14, 8, 8), flower, [0.5, 1.35, 0.2]),
                    makeMesh(new THREE.SphereGeometry(0.12, 8, 8), flower, [1.15, 1.05, 0.4]),
                    makeMesh(new THREE.SphereGeometry(0.12, 8, 8), flower, [0.1, 0.95, -0.65])
                );
                return g;
            },

            // ---------------- BANGUNAN & HUNIAN ----------------
            rumah_modern: (color = '#f8fafc') => {
                const g = new THREE.Group();
                const wall = createMat(color, { roughness: 0.6 });
                const wood = createMat('#b45309', { roughness: 0.75 });
                const roof = createMat('#1e293b', { roughness: 0.7 });
                const glass = createMat('#38bdf8', { metalness: 0.7, roughness: 0.15 });
                const terrace = createMat('#94a3b8', { roughness: 0.85 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(5.6, 0.25, 4.8), terrace, [0, 0.125, 0.2]),
                    makeMesh(new THREE.BoxGeometry(4.8, 2.2, 3.8), wall, [0, 1.35, -0.2]),
                    makeMesh(new THREE.BoxGeometry(2.6, 2.1, 3.6), wood, [-1.1, 3.45, -0.1]),
                    makeMesh(new THREE.BoxGeometry(2.4, 1.9, 3.4), wall, [1.2, 3.35, -0.2]),
                    makeMesh(new THREE.BoxGeometry(5.6, 0.22, 4.4), roof, [0, 4.55, -0.15], [0.08, 0, 0.06]),
                    makeMesh(new THREE.BoxGeometry(1.0, 1.75, 0.12), wood, [0.8, 1.12, 1.72]),
                    makeMesh(new THREE.BoxGeometry(1.6, 1.3, 0.12), glass, [-1.1, 1.35, 1.72]),
                    makeMesh(new THREE.BoxGeometry(1.7, 1.25, 0.12), glass, [-1.1, 3.45, 1.72]),
                    makeMesh(new THREE.BoxGeometry(1.3, 1.1, 0.12), glass, [1.2, 3.35, 1.52]),
                    makeMesh(new THREE.BoxGeometry(0.18, 2.2, 0.18), roof, [2.2, 1.35, 2.2])
                );
                return g;
            },

            balai_pendopo: () => {
                const g = new THREE.Group();
                const stone = createMat('#64748b', { roughness: 0.9 });
                const teak = createMat('#78350f', { roughness: 0.7 });
                const gold = createMat('#f59e0b', { metalness: 0.6, roughness: 0.3 });
                const tile = createMat('#991b1b', { roughness: 0.75 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(7.6, 0.45, 7.6), stone, [0, 0.225, 0]),
                    makeMesh(new THREE.BoxGeometry(6.8, 0.25, 6.8), createMat('#cbd5e1'), [0, 0.55, 0])
                );

                [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]].forEach(([x, z]) => {
                    g.add(
                        makeMesh(new THREE.CylinderGeometry(0.18, 0.22, 3.2, 12), teak, [x, 2.2, z]),
                        makeMesh(new THREE.BoxGeometry(0.42, 0.3, 0.42), gold, [x, 0.8, z])
                    );
                });

                for (let x = -2.8; x <= 2.8; x += 1.86) {
                    for (let z = -2.8; z <= 2.8; z += 1.86) {
                        if (Math.abs(x) > 2 || Math.abs(z) > 2) {
                            g.add(makeMesh(new THREE.CylinderGeometry(0.13, 0.16, 2.4, 10), teak, [x, 1.85, z]));
                        }
                    }
                }

                g.add(
                    makeMesh(new THREE.ConeGeometry(5.6, 1.6, 4), tile, [0, 3.7, 0], [0, Math.PI / 4, 0]),
                    makeMesh(new THREE.ConeGeometry(3.2, 1.8, 4), tile, [0, 5.1, 0], [0, Math.PI / 4, 0]),
                    makeMesh(new THREE.ConeGeometry(0.28, 0.7, 8), gold, [0, 6.2, 0])
                );
                return g;
            },

            gedung_ruko: (color = '#e2e8f0') => {
                const g = new THREE.Group();
                const wall = createMat(color, { roughness: 0.65 });
                const accent = createMat('#0284c7', { roughness: 0.4 });
                const glass = createMat('#0f172a', { metalness: 0.85, roughness: 0.15 });
                const roofTrim = createMat('#334155');

                g.add(
                    makeMesh(new THREE.BoxGeometry(5.4, 9.6, 4.6), wall, [0, 4.8, 0]),
                    makeMesh(new THREE.BoxGeometry(5.6, 0.45, 4.8), roofTrim, [0, 9.75, 0]),
                    makeMesh(new THREE.BoxGeometry(5.7, 0.35, 1.4), accent, [0, 2.45, 2.65], [0.15, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(3.6, 1.8, 0.15), glass, [0, 1.05, 2.31]),
                    makeMesh(new THREE.BoxGeometry(1.1, 0.75, 0.8), createMat('#94a3b8'), [1.4, 10.2, -0.8])
                );

                for (let floor = 1; floor <= 3; floor++) {
                    const y = 1.2 + floor * 2.35;
                    for (let x = -1.6; x <= 1.6; x += 1.6) {
                        g.add(makeMesh(new THREE.BoxGeometry(1.1, 1.35, 0.15), glass, [x, y, 2.32]));
                    }
                }
                return g;
            },

            gerbang_menara: () => {
                const g = new THREE.Group();
                const brick = createMat('#b91c1c', { roughness: 0.8 });
                const stone = createMat('#e2e8f0', { roughness: 0.7 });
                const roof = createMat('#1e293b', { roughness: 0.6 });
                const lantern = createMat('#fef08a', { emissive: '#f59e0b', emissiveIntensity: 0.9 });

                [-2.4, 2.4].forEach(x => {
                    g.add(
                        makeMesh(new THREE.BoxGeometry(1.4, 0.8, 1.4), stone, [x, 0.4, 0]),
                        makeMesh(new THREE.BoxGeometry(1.1, 4.8, 1.1), brick, [x, 3.2, 0]),
                        makeMesh(new THREE.BoxGeometry(1.35, 0.3, 1.35), stone, [x, 5.7, 0]),
                        makeMesh(new THREE.ConeGeometry(1.15, 1.0, 4), roof, [x, 6.35, 0], [0, Math.PI / 4, 0]),
                        makeMesh(new THREE.SphereGeometry(0.22, 12, 12), lantern, [x, 4.8, 0.7])
                    );
                });

                g.add(
                    makeMesh(new THREE.BoxGeometry(6.4, 0.65, 1.0), brick, [0, 4.7, 0]),
                    makeMesh(new THREE.BoxGeometry(6.8, 0.35, 1.35), roof, [0, 5.15, 0])
                );
                return g;
            },

            // ---------------- SET RUANGAN & LOKASI ----------------
            set_minimarket: (color = '#2563eb', accent = '#ef4444') => {
                const g = new THREE.Group();
                const floorMat = createMat('#e2e8f0', { roughness: 0.5 });
                const wallMat = createMat('#f8fafc', { roughness: 0.7 });
                const brandMain = createMat(color, { roughness: 0.4 });
                const brandAccent = createMat(accent, { roughness: 0.4 });
                const metalMat = createMat('#475569', { metalness: 0.6, roughness: 0.3 });
                const glassMat = createMat('#bae6fd', { transparent: true, opacity: 0.65 });

                // Lantai & Dinding Cutaway (L-Shape agar kamera leluasa melihat ke dalam)
                g.add(
                    makeMesh(new THREE.BoxGeometry(9.6, 0.2, 8.4), floorMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(9.6, 3.6, 0.25), wallMat, [0, 1.9, -4.1]),
                    makeMesh(new THREE.BoxGeometry(0.25, 3.6, 8.4), wallMat, [-4.7, 1.9, 0]),
                    // Lis Papan Nama Minimarket di atas dinding belakang
                    makeMesh(new THREE.BoxGeometry(9.6, 0.45, 0.3), brandMain, [0, 3.45, -4.08]),
                    makeMesh(new THREE.BoxGeometry(9.6, 0.18, 0.32), brandAccent, [0, 3.12, -4.08])
                );

                // 2 Kulkas Minuman Kaca di Dinding Belakang
                [-2.8, -1.1].forEach(kx => {
                    g.add(
                        makeMesh(new THREE.BoxGeometry(1.4, 2.5, 0.85), metalMat, [kx, 1.45, -3.5]),
                        makeMesh(new THREE.BoxGeometry(1.22, 2.1, 0.08), glassMat, [kx, 1.5, -3.05])
                    );
                    for (let shelf = 0; shelf < 4; shelf++) {
                        g.add(makeMesh(new THREE.BoxGeometry(1.15, 0.16, 0.4), shelf % 2 === 0 ? brandAccent : brandMain, [kx, 0.75 + shelf * 0.48, -3.35]));
                    }
                });

                // 3 Rak Gondola Tengah Berisi Produk Warna-warni
                const prodColors = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f97316'];
                [-1.8, 0.4, 2.6].forEach((gx, rIdx) => {
                    g.add(makeMesh(new THREE.BoxGeometry(0.75, 1.85, 3.4), metalMat, [gx, 1.12, -0.4]));
                    for (let lvl = 0; lvl < 3; lvl++) {
                        const y = 0.65 + lvl * 0.52;
                        for (let z = -1.6; z <= 0.8; z += 0.6) {
                            const pMat = createMat(prodColors[(rIdx + lvl + Math.abs(Math.round(z))) % prodColors.length]);
                            g.add(
                                makeMesh(new THREE.BoxGeometry(0.26, 0.28, 0.38), pMat, [gx + 0.35, y, z]),
                                makeMesh(new THREE.BoxGeometry(0.26, 0.28, 0.38), pMat, [gx - 0.35, y, z])
                            );
                        }
                    }
                });

                // Meja Kasir & Mesin POS di Depan Kanan
                g.add(
                    makeMesh(new THREE.BoxGeometry(2.4, 1.05, 0.85), brandMain, [2.6, 0.72, 2.6]),
                    makeMesh(new THREE.BoxGeometry(2.46, 0.1, 0.92), brandAccent, [2.6, 1.28, 2.6]),
                    makeMesh(new THREE.BoxGeometry(0.45, 0.38, 0.12), createMat('#0f172a'), [2.2, 1.52, 2.55]),
                    makeMesh(new THREE.BoxGeometry(0.42, 0.22, 0.42), metalMat, [3.1, 1.44, 2.6])
                );
                return g;
            },

            set_sekolah: (color = '#fef3c7', accent = '#dc2626') => {
                const g = new THREE.Group();
                const yardMat = createMat('#94a3b8', { roughness: 0.9 });
                const grassMat = createMat('#16a34a', { roughness: 0.9 });
                const wallMat = createMat(color, { roughness: 0.7 });
                const roofMat = createMat(accent, { roughness: 0.75 });
                const pillarMat = createMat('#f8fafc', { roughness: 0.5 });
                const glassMat = createMat('#38bdf8', { metalness: 0.6, roughness: 0.2 });

                // Halaman Sekolah & Taman
                g.add(
                    makeMesh(new THREE.BoxGeometry(14, 0.2, 12), yardMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(13.2, 0.04, 5.2), grassMat, [0, 0.21, 3.0]),
                    makeMesh(new THREE.BoxGeometry(7.5, 0.06, 4.2), createMat('#cbd5e1'), [0, 0.22, 2.8])
                );

                // Gedung Sekolah 2 Lantai
                g.add(
                    makeMesh(new THREE.BoxGeometry(11.6, 4.6, 3.8), wallMat, [0, 2.5, -3.2]),
                    makeMesh(new THREE.ConeGeometry(8.6, 1.8, 4), roofMat, [0, 5.7, -3.2], [0, Math.PI / 4, 0]),
                    // Teras & Pilar
                    makeMesh(new THREE.BoxGeometry(11.8, 0.22, 1.2), pillarMat, [0, 2.55, -0.9]),
                    // Papan Nama Sekolah
                    makeMesh(new THREE.BoxGeometry(4.2, 0.65, 0.16), createMat('#1e3a8a'), [0, 4.35, -1.25])
                );

                // Deretan Pilar & Jendela Kelas
                for (let x = -5.2; x <= 5.2; x += 2.6) {
                    g.add(makeMesh(new THREE.CylinderGeometry(0.14, 0.16, 4.5, 10), pillarMat, [x, 2.45, -0.5]));
                }
                for (let x = -4.0; x <= 4.0; x += 2.0) {
                    if (Math.abs(x) > 0.5) {
                        g.add(
                            makeMesh(new THREE.BoxGeometry(1.1, 1.0, 0.12), glassMat, [x, 1.45, -1.28]),
                            makeMesh(new THREE.BoxGeometry(1.1, 1.0, 0.12), glassMat, [x, 3.55, -1.28])
                        );
                    } else {
                        // Pintu Utama Sekolah
                        g.add(makeMesh(new THREE.BoxGeometry(1.3, 1.85, 0.14), createMat('#78350f'), [0, 1.12, -1.28]));
                    }
                }

                // Tiang Bendera & Bendera Merah Putih Berkibar
                g.add(
                    makeMesh(new THREE.CylinderGeometry(0.55, 0.68, 0.35, 16), pillarMat, [0, 0.38, 1.6]),
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.07, 4.8, 10), pillarMat, [0, 2.8, 1.6])
                );
                const flagGroup = new THREE.Group();
                flagGroup.position.set(0.05, 4.75, 1.6);
                flagGroup.add(
                    makeMesh(new THREE.BoxGeometry(1.25, 0.32, 0.04), createMat('#ef4444'), [0.62, 0.16, 0]),
                    makeMesh(new THREE.BoxGeometry(1.25, 0.32, 0.04), createMat('#ffffff'), [0.62, -0.16, 0])
                );
                g.add(flagGroup);

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.5;
                    flagGroup.rotation.y = Math.sin(t) * 0.22;
                };
                return g;
            },

            set_ruang_kelas: (color = '#e2e8f0', accent = '#15803d') => {
                const g = new THREE.Group();
                const floorMat = createMat('#cbd5e1', { roughness: 0.7 });
                const wallMat = createMat(color, { roughness: 0.75 });
                const boardMat = createMat(accent, { roughness: 0.6 });
                const woodMat = createMat('#b45309', { roughness: 0.7 });
                const bookMat = createMat('#3b82f6', { roughness: 0.5 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(8.8, 0.2, 8.2), floorMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(8.8, 3.4, 0.22), wallMat, [0, 1.8, -4.0]),
                    makeMesh(new THREE.BoxGeometry(0.22, 3.4, 8.2), wallMat, [-4.3, 1.8, 0]),
                    // Papan Tulis Besar & Bingkai Kayu
                    makeMesh(new THREE.BoxGeometry(4.4, 1.65, 0.12), woodMat, [0, 2.05, -3.86]),
                    makeMesh(new THREE.BoxGeometry(4.15, 1.42, 0.14), boardMat, [0, 2.05, -3.84]),
                    // Meja & Kursi Guru di Depan Kiri
                    makeMesh(new THREE.BoxGeometry(1.8, 0.85, 0.9), woodMat, [-2.5, 0.62, -2.5]),
                    makeMesh(new THREE.BoxGeometry(0.55, 0.52, 0.55), woodMat, [-2.5, 0.45, -3.15]),
                    makeMesh(new THREE.BoxGeometry(0.55, 0.65, 0.08), woodMat, [-2.5, 0.95, -3.38])
                );

                // 6 Set Meja & Kursi Siswa (2 Baris x 3 Kolom)
                [-2.2, 0.2, 2.6].forEach((sx, cIdx) => {
                    [-0.4, 1.8].forEach((sz, rIdx) => {
                        g.add(
                            makeMesh(new THREE.BoxGeometry(1.35, 0.08, 0.75), woodMat, [sx, 0.82, sz]),
                            makeMesh(new THREE.BoxGeometry(0.08, 0.62, 0.08), woodMat, [sx + 0.58, 0.51, sz + 0.28]),
                            makeMesh(new THREE.BoxGeometry(0.08, 0.62, 0.08), woodMat, [sx - 0.58, 0.51, sz + 0.28]),
                            makeMesh(new THREE.BoxGeometry(0.08, 0.62, 0.08), woodMat, [sx + 0.58, 0.51, sz - 0.28]),
                            makeMesh(new THREE.BoxGeometry(0.08, 0.62, 0.08), woodMat, [sx - 0.58, 0.51, sz - 0.28]),
                            // Buku di atas meja
                            makeMesh(new THREE.BoxGeometry(0.32, 0.04, 0.24), bookMat, [sx - 0.2, 0.88, sz]),
                            // Kursi Siswa
                            makeMesh(new THREE.BoxGeometry(0.52, 0.07, 0.48), woodMat, [sx, 0.54, sz + 0.68]),
                            makeMesh(new THREE.BoxGeometry(0.52, 0.55, 0.07), woodMat, [sx, 0.84, sz + 0.9])
                        );
                    });
                });
                return g;
            },

            set_ruang_guru: (color = '#f1f5f9', accent = '#0284c7') => {
                const g = new THREE.Group();
                const floorMat = createMat('#cbd5e1', { roughness: 0.7 });
                const wallMat = createMat(color, { roughness: 0.75 });
                const deskMat = createMat('#92400e', { roughness: 0.65 });
                const accentMat = createMat(accent, { roughness: 0.45 });
                const pcMat = createMat('#0f172a', { roughness: 0.3 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(8.6, 0.2, 7.8), floorMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(8.6, 3.3, 0.22), wallMat, [0, 1.75, -3.8]),
                    makeMesh(new THREE.BoxGeometry(0.22, 3.3, 7.8), wallMat, [-4.2, 1.75, 0]),
                    // Papan Pengumuman & Jadwal Pelajaran
                    makeMesh(new THREE.BoxGeometry(2.6, 1.35, 0.1), accentMat, [-1.4, 2.05, -3.66]),
                    // Lemari Arsip Dokumen Tinggi
                    makeMesh(new THREE.BoxGeometry(1.8, 2.4, 0.75), createMat('#475569'), [2.6, 1.4, -3.3]),
                    // Dispenser Galon Air di Sudut
                    makeMesh(new THREE.BoxGeometry(0.55, 1.15, 0.55), createMat('#f8fafc'), [-3.5, 0.78, -3.2]),
                    makeMesh(new THREE.CylinderGeometry(0.22, 0.22, 0.55, 14), createMat('#38bdf8', { transparent: true, opacity: 0.75 }), [-3.5, 1.62, -3.2])
                );

                // 4 Meja Kerja Guru Berhadapan (2x2 Cluster) dengan Komputer & Tumpukan Buku
                [[-1.5, -0.5], [1.6, -0.5], [-1.5, 1.8], [1.6, 1.8]].forEach(([dx, dz]) => {
                    g.add(
                        makeMesh(new THREE.BoxGeometry(2.1, 0.85, 1.05), deskMat, [dx, 0.62, dz]),
                        makeMesh(new THREE.BoxGeometry(0.65, 0.45, 0.08), pcMat, [dx - 0.35, 1.32, dz]),
                        makeMesh(new THREE.BoxGeometry(0.45, 0.22, 0.35), accentMat, [dx + 0.45, 1.16, dz + 0.1]),
                        makeMesh(new THREE.BoxGeometry(0.56, 0.55, 0.56), accentMat, [dx, 0.48, dz + 0.78])
                    );
                });
                return g;
            },

            set_kamar_tidur: (color = '#bae6fd', accent = '#f43f5e') => {
                const g = new THREE.Group();
                const floorMat = createMat('#d97706', { roughness: 0.75 });
                const wallMat = createMat(color, { roughness: 0.8 });
                const rugMat = createMat(accent, { roughness: 0.9 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(8.2, 0.2, 7.8), floorMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(8.2, 3.4, 0.22), wallMat, [0, 1.8, -3.8]),
                    makeMesh(new THREE.BoxGeometry(0.22, 3.4, 7.8), wallMat, [-4.0, 1.8, 0]),
                    // Jendela Kamar Bercahaya
                    makeMesh(new THREE.BoxGeometry(1.8, 1.45, 0.14), createMat('#fef9c3', { emissive: '#fef08a', emissiveIntensity: 0.6 }), [-1.4, 2.05, -3.66]),
                    // Karpet Bulat Tengah
                    makeMesh(new THREE.CylinderGeometry(2.1, 2.1, 0.04, 28), rugMat, [0.4, 0.22, 0.8])
                );

                // Gabungkan Perabot Tempat Tidur, Lemari Pakaian, dan Meja Belajar PC
                const bed = AssetFactories.tempat_tidur(accent, '#ffffff');
                bed.position.set(-1.6, 0.2, -1.8);

                const wardrobe = AssetFactories.lemari_pakaian('#78350f', '#e0f2fe');
                wardrobe.position.set(2.4, 0.2, -3.0);

                const desk = AssetFactories.meja_belajar_pc('#475569', '#38bdf8');
                desk.scale.set(0.85, 0.85, 0.85);
                desk.position.set(2.5, 0.2, 1.2);
                desk.rotation.y = -Math.PI / 2;

                g.add(bed, wardrobe, desk);
                return g;
            },

            set_ruang_tamu: (color = '#fef3c7', accent = '#3b82f6') => {
                const g = new THREE.Group();
                const floorMat = createMat('#e2e8f0', { roughness: 0.6 });
                const wallMat = createMat(color, { roughness: 0.8 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(8.4, 0.2, 7.8), floorMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(8.4, 3.4, 0.22), wallMat, [0, 1.8, -3.8]),
                    makeMesh(new THREE.BoxGeometry(0.22, 3.4, 7.8), wallMat, [-4.1, 1.8, 0]),
                    // Lukisan Dinding Dekoratif
                    makeMesh(new THREE.BoxGeometry(1.8, 1.1, 0.1), createMat('#78350f'), [0.2, 2.15, -3.66]),
                    makeMesh(new THREE.BoxGeometry(1.55, 0.88, 0.12), createMat(accent), [0.2, 2.15, -3.64])
                );

                const sofaSet = AssetFactories.sofa_ruang_tamu(accent, '#facc15');
                sofaSet.position.set(-0.6, 0.2, -1.6);

                const tvSet = AssetFactories.tv_kabinet('#92400e', '#38bdf8');
                tvSet.position.set(-0.6, 0.2, 2.4);
                tvSet.rotation.y = Math.PI;

                const lamp = AssetFactories.kipas_lampu_lantai('#0284c7', '#fef08a');
                lamp.position.set(2.8, 0.2, -2.5);

                g.add(sofaSet, tvSet, lamp);
                if (lamp.userData.animFn) g.userData.animFn = lamp.userData.animFn;
                return g;
            },

            set_dapur_makan: (color = '#f8fafc', accent = '#0d9488') => {
                const g = new THREE.Group();
                const floorMat = createMat('#cbd5e1', { roughness: 0.55 });
                const wallMat = createMat(color, { roughness: 0.75 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(8.6, 0.2, 7.8), floorMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(8.6, 3.4, 0.22), wallMat, [0, 1.8, -3.8]),
                    makeMesh(new THREE.BoxGeometry(0.22, 3.4, 7.8), wallMat, [-4.2, 1.8, 0])
                );

                const kitchen = AssetFactories.set_dapur(accent, '#e2e8f0');
                kitchen.position.set(-0.6, 0.2, -3.1);

                const fridge = AssetFactories.kulkas_dua_pintu('#e2e8f0', '#38bdf8');
                fridge.position.set(2.6, 0.2, -3.0);

                const dining = AssetFactories.meja_makan_set('#b45309', '#fef3c7');
                dining.position.set(0.2, 0.2, 1.3);

                g.add(kitchen, fridge, dining);
                return g;
            },

            set_toko: (color = '#f97316', accent = '#facc15') => {
                const g = new THREE.Group();
                const floorMat = createMat('#cbd5e1', { roughness: 0.65 });
                const wallMat = createMat('#fef3c7', { roughness: 0.75 });
                const awning1 = createMat(color, { roughness: 0.5 });
                const awning2 = createMat(accent, { roughness: 0.5 });
                const glassMat = createMat('#bae6fd', { transparent: true, opacity: 0.6 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(8.4, 0.2, 7.6), floorMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(8.4, 3.4, 0.22), wallMat, [0, 1.8, -3.7]),
                    makeMesh(new THREE.BoxGeometry(0.22, 3.4, 7.6), wallMat, [-4.1, 1.8, 0]),
                    // Rak Dinding Belakang Penuh Barang Dagangan
                    makeMesh(new THREE.BoxGeometry(6.8, 2.4, 0.55), createMat('#78350f'), [0.2, 1.4, -3.35])
                );

                for (let row = 0; row < 4; row++) {
                    for (let col = -2.8; col <= 3.2; col += 0.85) {
                        g.add(makeMesh(new THREE.BoxGeometry(0.55, 0.34, 0.42), (row + Math.round(col)) % 2 === 0 ? awning1 : awning2, [col, 0.65 + row * 0.52, -3.22]));
                    }
                }

                // Etalase Kaca Depan & Kanopi Bergaris
                g.add(
                    makeMesh(new THREE.BoxGeometry(4.4, 1.15, 0.95), glassMat, [-0.8, 0.78, 1.4]),
                    makeMesh(new THREE.BoxGeometry(4.5, 0.12, 1.05), awning1, [-0.8, 1.4, 1.4]),
                    // Meja Kasir Samping
                    makeMesh(new THREE.BoxGeometry(1.6, 1.05, 0.95), createMat('#78350f'), [2.4, 0.72, 1.4])
                );

                // Kanopi Bergaris di Atas Dinding Belakang
                for (let i = -3.6; i <= 3.6; i += 1.2) {
                    g.add(makeMesh(new THREE.BoxGeometry(1.18, 0.16, 1.1), Math.round(i) % 2 === 0 ? awning1 : awning2, [i, 3.1, -3.1], [0.35, 0, 0]));
                }
                return g;
            },

            set_warung: (color = '#16a34a', accent = '#facc15') => {
                const g = new THREE.Group();
                const groundMat = createMat('#78716c', { roughness: 0.9 });
                const woodMat = createMat('#92400e', { roughness: 0.75 });
                const bannerMat = createMat(color, { roughness: 0.5 });
                const trimMat = createMat(accent, { roughness: 0.5 });
                const glassMat = createMat('#e0f2fe', { transparent: true, opacity: 0.55 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(8.4, 0.2, 7.6), groundMat, [0, 0.1, 0]),
                    // Rangka Tiang & Atap Spanduk Warung
                    makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 3.1, 8), woodMat, [-3.6, 1.65, -3.1]),
                    makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 3.1, 8), woodMat, [3.6, 1.65, -3.1]),
                    makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 2.7, 8), woodMat, [-3.6, 1.45, 2.8]),
                    makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 2.7, 8), woodMat, [3.6, 1.45, 2.8]),
                    makeMesh(new THREE.BoxGeometry(7.8, 0.14, 6.6), bannerMat, [0, 3.05, -0.15], [0.07, 0, 0]),
                    // Spanduk Depan Warung
                    makeMesh(new THREE.BoxGeometry(7.6, 0.65, 0.08), trimMat, [0, 2.55, 2.85]),
                    // Meja Etalase Kaca Lauk-Pauk & Panci Kuah
                    makeMesh(new THREE.BoxGeometry(3.6, 0.95, 0.95), woodMat, [-1.2, 0.68, -1.8]),
                    makeMesh(new THREE.BoxGeometry(2.2, 0.85, 0.82), glassMat, [-1.8, 1.58, -1.8]),
                    makeMesh(new THREE.CylinderGeometry(0.34, 0.3, 0.45, 14), createMat('#cbd5e1'), [0.1, 1.38, -1.8]),
                    // Meja Makan Panjang & 2 Bangku Kayu Pelanggan
                    makeMesh(new THREE.BoxGeometry(3.8, 0.1, 1.05), woodMat, [0.4, 0.88, 1.1]),
                    makeMesh(new THREE.BoxGeometry(3.8, 0.08, 0.42), woodMat, [0.4, 0.52, 0.25]),
                    makeMesh(new THREE.BoxGeometry(3.8, 0.08, 0.42), woodMat, [0.4, 0.52, 1.95])
                );
                return g;
            },

            set_kantor: (color = '#e2e8f0', accent = '#4f46e5') => {
                const g = new THREE.Group();
                const floorMat = createMat('#475569', { roughness: 0.7 });
                const wallMat = createMat(color, { roughness: 0.75 });
                const accentMat = createMat(accent, { roughness: 0.45 });
                const glassMat = createMat('#38bdf8', { transparent: true, opacity: 0.65 });
                const deskMat = createMat('#f8fafc', { roughness: 0.4 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(9.2, 0.2, 8.2), floorMat, [0, 0.1, 0]),
                    makeMesh(new THREE.BoxGeometry(9.2, 3.4, 0.22), wallMat, [0, 1.8, -4.0]),
                    makeMesh(new THREE.BoxGeometry(0.22, 3.4, 8.2), wallMat, [-4.5, 1.8, 0]),
                    // Papan Grafik Presentasi
                    makeMesh(new THREE.BoxGeometry(3.2, 1.6, 0.12), createMat('#ffffff'), [-1.2, 2.05, -3.86]),
                    makeMesh(new THREE.BoxGeometry(0.35, 0.75, 0.14), accentMat, [-2.0, 1.85, -3.84]),
                    makeMesh(new THREE.BoxGeometry(0.35, 1.15, 0.14), createMat('#10b981'), [-1.3, 2.05, -3.84]),
                    makeMesh(new THREE.BoxGeometry(0.35, 0.95, 0.14), createMat('#f59e0b'), [-0.6, 1.95, -3.84]),
                    // Meja Rapat Besar & 6 Kursi Kantor
                    makeMesh(new THREE.BoxGeometry(4.2, 0.1, 1.65), glassMat, [0.4, 0.95, -1.4]),
                    makeMesh(new THREE.BoxGeometry(3.6, 0.75, 0.85), accentMat, [0.4, 0.55, -1.4])
                );

                [-1.1, 0.4, 1.9].forEach(cx => {
                    g.add(
                        makeMesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), createMat('#1e293b'), [cx, 0.48, -2.55]),
                        makeMesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), createMat('#1e293b'), [cx, 0.48, -0.25])
                    );
                });

                // 2 Kubikel Kerja Staf di Depan
                [-2.0, 1.8].forEach(kx => {
                    g.add(
                        makeMesh(new THREE.BoxGeometry(2.2, 0.08, 1.1), deskMat, [kx, 0.92, 2.2]),
                        makeMesh(new THREE.BoxGeometry(2.2, 1.25, 0.08), accentMat, [kx, 0.82, 1.65]),
                        makeMesh(new THREE.BoxGeometry(0.65, 0.42, 0.06), createMat('#0f172a'), [kx, 1.22, 2.05]),
                        makeMesh(new THREE.BoxGeometry(0.55, 0.52, 0.55), createMat('#1e293b'), [kx, 0.48, 2.95])
                    );
                });
                return g;
            },

            set_kuburan: (color = '#365314', accent = '#94a3b8') => {
                const g = new THREE.Group();
                const groundMat = createMat(color, { roughness: 0.95 });
                const stoneMat = createMat(accent, { roughness: 0.85 });
                const darkStone = createMat('#475569', { roughness: 0.9 });
                const flowerMat = createMat('#f43f5e', { roughness: 0.6 });
                const lanternMat = createMat('#fef08a', { emissive: '#f59e0b', emissiveIntensity: 0.85 });

                // Tanah Pemakaman & Jalan Setapak Batu
                g.add(
                    makeMesh(new THREE.BoxGeometry(11.5, 0.25, 10.5), groundMat, [0, 0.125, 0]),
                    makeMesh(new THREE.BoxGeometry(1.4, 0.04, 10.2), darkStone, [0, 0.26, 0])
                );

                // Pagar Batu & Gerbang Besi Rendah di Depan
                [-3.4, 3.4].forEach(px => {
                    g.add(
                        makeMesh(new THREE.BoxGeometry(4.2, 0.85, 0.28), darkStone, [px, 0.65, 4.9]),
                        makeMesh(new THREE.BoxGeometry(0.65, 1.45, 0.65), stoneMat, [px > 0 ? 1.1 : -1.1, 0.95, 4.9])
                    );
                });

                // Pohon Beringin Raksasa di Sudut Belakang Kiri
                const beringin = AssetFactories.pohon_beringin('#14532d', '#166534');
                beringin.scale.set(0.95, 0.95, 0.95);
                beringin.position.set(-3.2, 0.22, -2.8);
                g.add(beringin);

                // Deretan 6 Makam Lengkap dengan Gundukan Tanah, Batu Nisan, & Taburan Bunga
                const graveSpots = [
                    { x: -3.2, z: 1.4, tilt: 0.06, cross: false },
                    { x: -3.2, z: 3.3, tilt: -0.05, cross: true },
                    { x: 2.5, z: -2.8, tilt: 0.04, cross: false },
                    { x: 2.5, z: -0.6, tilt: -0.07, cross: false },
                    { x: 2.5, z: 1.6, tilt: 0.05, cross: true },
                    { x: 2.5, z: 3.5, tilt: -0.04, cross: false }
                ];

                graveSpots.forEach(gs => {
                    const grave = new THREE.Group();
                    grave.position.set(gs.x, 0.25, gs.z);
                    grave.rotation.y = gs.tilt;
                    grave.add(
                        // Bingkai & Gundukan Makam
                        makeMesh(new THREE.BoxGeometry(1.15, 0.22, 2.05), darkStone, [0, 0.11, 0]),
                        makeMesh(new THREE.BoxGeometry(0.85, 0.18, 1.75), createMat('#4d7c0f'), [0, 0.26, 0.05]),
                        // Taburan Bunga di Atas Makam
                        makeMesh(new THREE.SphereGeometry(0.14, 8, 8), flowerMat, [0, 0.36, 0.2]),
                        makeMesh(new THREE.SphereGeometry(0.12, 8, 8), createMat('#facc15'), [0.15, 0.35, -0.15])
                    );

                    if (gs.cross) {
                        // Nisan Bentuk Salib Batu
                        grave.add(
                            makeMesh(new THREE.BoxGeometry(0.18, 1.15, 0.16), stoneMat, [0, 0.72, -0.78]),
                            makeMesh(new THREE.BoxGeometry(0.68, 0.18, 0.16), stoneMat, [0, 0.92, -0.78])
                        );
                    } else {
                        // Nisan Kubah Lengkung Tradisional
                        grave.add(
                            makeMesh(new THREE.BoxGeometry(0.72, 0.85, 0.18), stoneMat, [0, 0.62, -0.78]),
                            makeMesh(new THREE.CylinderGeometry(0.36, 0.36, 0.18, 14), stoneMat, [0, 1.04, -0.78], [Math.PI / 2, 0, 0])
                        );
                    }
                    g.add(grave);
                });

                // 2 Lentera Batu Klasik di Sisi Jalan Setapak
                [[-1.1, 0.2], [1.1, -2.0]].forEach(([lx, lz]) => {
                    g.add(
                        makeMesh(new THREE.CylinderGeometry(0.16, 0.22, 1.2, 8), darkStone, [lx, 0.85, lz]),
                        makeMesh(new THREE.BoxGeometry(0.32, 0.34, 0.32), lanternMat, [lx, 1.6, lz]),
                        makeMesh(new THREE.ConeGeometry(0.28, 0.25, 4), darkStone, [lx, 1.9, lz], [0, Math.PI / 4, 0])
                    );
                });

                if (beringin.userData.animFn) g.userData.animFn = beringin.userData.animFn;
                return g;
            },

            // ---------------- PERABOT & BENDA DALAM RUMAH ----------------
            sofa_ruang_tamu: (color = '#3b82f6', accent = '#facc15') => {
                const g = new THREE.Group();
                const fabricMat = createMat(color, { roughness: 0.75 });
                const pillowMat = createMat(accent, { roughness: 0.65 });
                const woodMat = createMat('#78350f', { roughness: 0.7 });
                const rugMat = createMat('#e2e8f0', { roughness: 0.95 });

                g.add(makeMesh(new THREE.CylinderGeometry(2.65, 2.65, 0.04, 32), rugMat, [0, 0.02, 0.45]));

                g.add(
                    makeMesh(new THREE.BoxGeometry(3.4, 0.42, 1.15), fabricMat, [0, 0.42, -0.45]),
                    makeMesh(new THREE.BoxGeometry(3.4, 0.85, 0.32), fabricMat, [0, 0.98, -0.88], [-0.1, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.32, 0.68, 1.15), fabricMat, [1.65, 0.62, -0.45]),
                    makeMesh(new THREE.BoxGeometry(0.32, 0.68, 1.15), fabricMat, [-1.65, 0.62, -0.45])
                );

                [[1.45, -0.9], [-1.45, -0.9], [1.45, 0.0], [-1.45, 0.0]].forEach(([lx, lz]) => {
                    g.add(makeMesh(new THREE.CylinderGeometry(0.06, 0.04, 0.22, 8), woodMat, [lx, 0.11, lz]));
                });

                g.add(
                    makeMesh(new THREE.BoxGeometry(0.45, 0.42, 0.18), pillowMat, [1.18, 0.85, -0.62], [-0.25, -0.2, 0.15]),
                    makeMesh(new THREE.BoxGeometry(0.45, 0.42, 0.18), pillowMat, [-1.18, 0.85, -0.62], [-0.25, 0.2, -0.15])
                );

                g.add(
                    makeMesh(new THREE.BoxGeometry(1.75, 0.1, 0.95), woodMat, [0, 0.45, 1.15]),
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), woodMat, [0.72, 0.21, 1.5]),
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), woodMat, [-0.72, 0.21, 1.5]),
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), woodMat, [0.72, 0.21, 0.8]),
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), woodMat, [-0.72, 0.21, 0.8]),
                    makeMesh(new THREE.CylinderGeometry(0.11, 0.09, 0.16, 12), pillowMat, [0.25, 0.58, 1.15])
                );
                return g;
            },

            tempat_tidur: (color = '#ef4444', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const frameMat = createMat('#78350f', { roughness: 0.7 });
                const blanketMat = createMat(color, { roughness: 0.75 });
                const sheetMat = createMat(accent, { roughness: 0.65 });
                const lampGlow = createMat('#fef08a', { emissive: '#fde047', emissiveIntensity: 0.85 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(2.5, 0.34, 3.2), frameMat, [0, 0.32, 0]),
                    makeMesh(new THREE.BoxGeometry(2.55, 1.35, 0.18), frameMat, [0, 0.82, -1.55]),
                    makeMesh(new THREE.BoxGeometry(2.32, 0.32, 2.98), sheetMat, [0, 0.62, 0.02]),
                    makeMesh(new THREE.BoxGeometry(2.38, 0.35, 2.05), blanketMat, [0, 0.64, 0.52]),
                    makeMesh(new THREE.BoxGeometry(0.75, 0.16, 0.48), sheetMat, [0.58, 0.85, -1.08], [0.15, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.75, 0.16, 0.48), sheetMat, [-0.58, 0.85, -1.08], [0.15, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.72, 0.65, 0.65), frameMat, [1.75, 0.325, -1.2]),
                    makeMesh(new THREE.CylinderGeometry(0.08, 0.12, 0.22, 12), frameMat, [1.75, 0.75, -1.2]),
                    makeMesh(new THREE.ConeGeometry(0.24, 0.32, 16), lampGlow, [1.75, 0.98, -1.2])
                );
                return g;
            },

            meja_makan_set: (color = '#b45309', accent = '#fef3c7') => {
                const g = new THREE.Group();
                const woodMat = createMat(color, { roughness: 0.65 });
                const cushionMat = createMat(accent, { roughness: 0.7 });
                const plateMat = createMat('#ffffff', { roughness: 0.2 });

                g.add(makeMesh(new THREE.BoxGeometry(2.6, 0.12, 1.5), woodMat, [0, 0.95, 0]));
                [[1.12, 0.62], [-1.12, 0.62], [1.12, -0.62], [-1.12, -0.62]].forEach(([lx, lz]) => {
                    g.add(makeMesh(new THREE.BoxGeometry(0.12, 0.92, 0.12), woodMat, [lx, 0.46, lz]));
                });

                [[0.65, 0.38], [-0.65, 0.38], [0.65, -0.38], [-0.65, -0.38]].forEach(([px, pz]) => {
                    g.add(makeMesh(new THREE.CylinderGeometry(0.22, 0.18, 0.04, 16), plateMat, [px, 1.03, pz]));
                });

                const chairConfigs = [
                    { pos: [0.65, 0, 1.02], rotY: Math.PI },
                    { pos: [-0.65, 0, 1.02], rotY: Math.PI },
                    { pos: [0.65, 0, -1.02], rotY: 0 },
                    { pos: [-0.65, 0, -1.02], rotY: 0 }
                ];
                chairConfigs.forEach(cfg => {
                    const c = new THREE.Group();
                    c.position.set(...cfg.pos);
                    c.rotation.y = cfg.rotY;
                    c.add(
                        makeMesh(new THREE.BoxGeometry(0.58, 0.08, 0.56), cushionMat, [0, 0.55, 0]),
                        makeMesh(new THREE.BoxGeometry(0.58, 0.65, 0.08), woodMat, [0, 0.88, -0.24]),
                        makeMesh(new THREE.BoxGeometry(0.08, 0.52, 0.08), woodMat, [0.22, 0.26, 0.22]),
                        makeMesh(new THREE.BoxGeometry(0.08, 0.52, 0.08), woodMat, [-0.22, 0.26, 0.22]),
                        makeMesh(new THREE.BoxGeometry(0.08, 0.52, 0.08), woodMat, [0.22, 0.26, -0.22]),
                        makeMesh(new THREE.BoxGeometry(0.08, 0.52, 0.08), woodMat, [-0.22, 0.26, -0.22])
                    );
                    g.add(c);
                });
                return g;
            },

            set_dapur: (color = '#0d9488', accent = '#e2e8f0') => {
                const g = new THREE.Group();
                const cabMat = createMat(color, { roughness: 0.55 });
                const topMat = createMat(accent, { roughness: 0.35 });
                const metalMat = createMat('#475569', { metalness: 0.7, roughness: 0.3 });
                const potMat = createMat('#ef4444', { roughness: 0.4 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(3.6, 1.05, 0.95), cabMat, [0, 0.525, 0]),
                    makeMesh(new THREE.BoxGeometry(3.68, 0.08, 1.02), topMat, [0, 1.08, 0.02]),
                    makeMesh(new THREE.BoxGeometry(0.85, 0.06, 0.58), metalMat, [-0.95, 1.13, 0.02]),
                    makeMesh(new THREE.CylinderGeometry(0.03, 0.03, 0.38, 8), metalMat, [-0.95, 1.32, -0.22]),
                    makeMesh(new THREE.BoxGeometry(0.95, 0.08, 0.65), metalMat, [0.85, 1.14, 0.02]),
                    makeMesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 14), createMat('#1e293b'), [0.62, 1.19, 0.02]),
                    makeMesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 14), createMat('#1e293b'), [1.08, 1.19, 0.02]),
                    makeMesh(new THREE.CylinderGeometry(0.18, 0.16, 0.22, 14), potMat, [0.62, 1.31, 0.02]),
                    makeMesh(new THREE.BoxGeometry(1.6, 0.85, 0.52), cabMat, [-0.85, 2.35, -0.22]),
                    makeMesh(new THREE.ConeGeometry(0.55, 0.45, 4), topMat, [0.85, 2.25, -0.05], [0, Math.PI / 4, 0]),
                    makeMesh(new THREE.BoxGeometry(0.35, 0.65, 0.35), topMat, [0.85, 2.68, -0.15])
                );
                return g;
            },

            kulkas_dua_pintu: (color = '#e2e8f0', accent = '#38bdf8') => {
                const g = new THREE.Group();
                const bodyMat = createMat(color, { metalness: 0.35, roughness: 0.3 });
                const dispMat = createMat(accent, { emissive: accent, emissiveIntensity: 0.5 });
                const handleMat = createMat('#334155', { metalness: 0.8, roughness: 0.2 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(1.45, 2.75, 1.15), bodyMat, [0, 1.375, 0]),
                    makeMesh(new THREE.BoxGeometry(0.05, 2.68, 0.08), handleMat, [0, 1.38, 0.59]),
                    makeMesh(new THREE.BoxGeometry(0.06, 0.95, 0.08), handleMat, [0.14, 1.45, 0.63]),
                    makeMesh(new THREE.BoxGeometry(0.06, 0.95, 0.08), handleMat, [-0.14, 1.45, 0.63]),
                    makeMesh(new THREE.BoxGeometry(0.32, 0.48, 0.06), dispMat, [-0.42, 1.55, 0.59])
                );
                return g;
            },

            tv_kabinet: (color = '#b45309', accent = '#38bdf8') => {
                const g = new THREE.Group();
                const woodMat = createMat(color, { roughness: 0.65 });
                const bezelMat = createMat('#0f172a', { roughness: 0.3 });
                const screenMat = createMat(accent, { emissive: accent, emissiveIntensity: 0.65 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(3.2, 0.65, 0.78), woodMat, [0, 0.38, 0]),
                    makeMesh(new THREE.BoxGeometry(0.12, 0.1, 0.12), bezelMat, [1.4, 0.05, 0.28]),
                    makeMesh(new THREE.BoxGeometry(0.12, 0.1, 0.12), bezelMat, [-1.4, 0.05, 0.28]),
                    makeMesh(new THREE.BoxGeometry(0.12, 0.1, 0.12), bezelMat, [1.4, 0.05, -0.28]),
                    makeMesh(new THREE.BoxGeometry(0.12, 0.1, 0.12), bezelMat, [-1.4, 0.05, -0.28]),
                    makeMesh(new THREE.BoxGeometry(0.75, 0.18, 0.12), bezelMat, [0, 0.75, 0]),
                    makeMesh(new THREE.BoxGeometry(2.35, 1.35, 0.1), bezelMat, [0, 1.52, 0]),
                    makeMesh(new THREE.BoxGeometry(2.2, 1.2, 0.04), screenMat, [0, 1.52, 0.05]),
                    makeMesh(new THREE.BoxGeometry(0.34, 0.68, 0.38), bezelMat, [1.38, 1.04, 0.05]),
                    makeMesh(new THREE.BoxGeometry(0.34, 0.68, 0.38), bezelMat, [-1.38, 1.04, 0.05])
                );
                return g;
            },

            lemari_pakaian: (color = '#92400e', accent = '#bae6fd') => {
                const g = new THREE.Group();
                const woodMat = createMat(color, { roughness: 0.65 });
                const mirrorMat = createMat(accent, { metalness: 0.85, roughness: 0.1 });
                const knobMat = createMat('#facc15', { metalness: 0.8, roughness: 0.2 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(2.1, 3.1, 0.95), woodMat, [0, 1.55, 0]),
                    makeMesh(new THREE.BoxGeometry(2.22, 0.14, 1.05), woodMat, [0, 3.15, 0.02]),
                    makeMesh(new THREE.BoxGeometry(0.04, 2.25, 0.06), createMat('#451a03'), [0, 1.9, 0.49]),
                    makeMesh(new THREE.BoxGeometry(0.68, 1.85, 0.05), mirrorMat, [0.52, 1.92, 0.49]),
                    makeMesh(new THREE.SphereGeometry(0.05, 10, 10), knobMat, [0.14, 1.75, 0.54]),
                    makeMesh(new THREE.SphereGeometry(0.05, 10, 10), knobMat, [-0.14, 1.75, 0.54]),
                    makeMesh(new THREE.BoxGeometry(1.92, 0.55, 0.06), woodMat, [0, 0.42, 0.49]),
                    makeMesh(new THREE.SphereGeometry(0.05, 10, 10), knobMat, [0, 0.42, 0.55])
                );
                return g;
            },

            meja_belajar_pc: (color = '#475569', accent = '#22c55e') => {
                const g = new THREE.Group();
                const deskMat = createMat(color, { roughness: 0.6 });
                const pcMat = createMat('#0f172a', { roughness: 0.35 });
                const screenMat = createMat(accent, { emissive: accent, emissiveIntensity: 0.6 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(2.4, 0.1, 1.15), deskMat, [0, 1.05, -0.2]),
                    makeMesh(new THREE.BoxGeometry(0.1, 1.02, 1.05), deskMat, [1.1, 0.51, -0.2]),
                    makeMesh(new THREE.BoxGeometry(0.1, 1.02, 1.05), deskMat, [-1.1, 0.51, -0.2]),
                    makeMesh(new THREE.BoxGeometry(1.15, 0.68, 0.08), pcMat, [0, 1.55, -0.45]),
                    makeMesh(new THREE.BoxGeometry(1.05, 0.58, 0.03), screenMat, [0, 1.55, -0.4]),
                    makeMesh(new THREE.BoxGeometry(0.24, 0.25, 0.16), pcMat, [0, 1.18, -0.48]),
                    makeMesh(new THREE.BoxGeometry(0.75, 0.04, 0.28), pcMat, [0, 1.12, -0.05]),
                    makeMesh(new THREE.BoxGeometry(0.38, 0.72, 0.75), pcMat, [0.85, 1.46, -0.25]),
                    makeMesh(new THREE.BoxGeometry(0.62, 0.1, 0.62), deskMat, [0, 0.58, 0.68]),
                    makeMesh(new THREE.BoxGeometry(0.58, 0.72, 0.1), deskMat, [0, 0.96, 0.96]),
                    makeMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.48, 10), pcMat, [0, 0.32, 0.68]),
                    makeMesh(new THREE.CylinderGeometry(0.35, 0.35, 0.06, 12), pcMat, [0, 0.06, 0.68])
                );
                return g;
            },

            mesin_cuci: (color = '#f8fafc', accent = '#3b82f6') => {
                const g = new THREE.Group();
                const bodyMat = createMat(color, { roughness: 0.35 });
                const doorRing = createMat('#334155', { metalness: 0.7, roughness: 0.25 });
                const waterDrum = createMat(accent, { transparent: true, opacity: 0.75 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(1.25, 1.65, 1.18), bodyMat, [0, 0.825, 0]),
                    makeMesh(new THREE.BoxGeometry(1.26, 0.26, 1.2), createMat('#e2e8f0'), [0, 1.52, 0.01]),
                    makeMesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12), doorRing, [0.38, 1.52, 0.62], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.TorusGeometry(0.42, 0.07, 12, 24), doorRing, [0, 0.78, 0.6])
                );

                const drumSpin = makeMesh(new THREE.CylinderGeometry(0.38, 0.38, 0.08, 18), waterDrum, [0, 0.78, 0.58], [Math.PI / 2, 0, 0]);
                g.add(drumSpin);

                g.userData.animFn = (dt) => {
                    drumSpin.rotation.y += dt * 6.5;
                };
                return g;
            },

            kipas_lampu_lantai: (color = '#0284c7', accent = '#fef08a') => {
                const g = new THREE.Group();
                const fanMat = createMat(color, { roughness: 0.4 });
                const standMat = createMat('#e2e8f0', { roughness: 0.4 });
                const cageMat = createMat('#94a3b8', { transparent: true, opacity: 0.45 });
                const shadeMat = createMat(accent, { emissive: accent, emissiveIntensity: 0.75 });

                g.add(
                    makeMesh(new THREE.CylinderGeometry(0.45, 0.48, 0.08, 20), standMat, [-0.65, 0.04, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.06, 1.55, 12), standMat, [-0.65, 0.82, 0])
                );

                const headPivot = new THREE.Group();
                headPivot.position.set(-0.65, 1.65, 0);
                headPivot.add(
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.16, 0.35, 12), fanMat, [0, 0, -0.12], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.TorusGeometry(0.48, 0.03, 10, 24), cageMat, [0, 0, 0.12])
                );

                const blades = new THREE.Group();
                blades.position.set(0, 0, 0.12);
                for (let b = 0; b < 3; b++) {
                    const ang = (b / 3) * Math.PI * 2;
                    blades.add(makeMesh(new THREE.BoxGeometry(0.14, 0.38, 0.02), fanMat, [Math.sin(ang) * 0.2, Math.cos(ang) * 0.2, 0], [0, 0.3, -ang]));
                }
                headPivot.add(blades);
                g.add(headPivot);

                g.add(
                    makeMesh(new THREE.CylinderGeometry(0.32, 0.36, 0.06, 18), createMat('#78350f'), [0.75, 0.03, -0.2]),
                    makeMesh(new THREE.CylinderGeometry(0.04, 0.04, 2.25, 10), createMat('#78350f'), [0.75, 1.15, -0.2]),
                    makeMesh(new THREE.CylinderGeometry(0.28, 0.42, 0.52, 18), shadeMat, [0.75, 2.28, -0.2])
                );

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 1.8;
                    blades.rotation.z += dt * 15;
                    headPivot.rotation.y = Math.sin(t) * 0.55;
                };
                return g;
            },

            // ---------------- LAPANGAN & FASILITAS ----------------
            lapangan_bola: () => {
                const g = new THREE.Group();
                const grass1 = createMat('#16a34a', { roughness: 0.9 });
                const grass2 = createMat('#15803d', { roughness: 0.9 });
                const lineMat = createMat('#ffffff', { roughness: 0.4 });
                const postMat = createMat('#f8fafc', { metalness: 0.5, roughness: 0.3 });

                const w = 14, l = 21;
                const stripes = 7;
                const stripeLen = l / stripes;
                for (let i = 0; i < stripes; i++) {
                    const z = -l / 2 + stripeLen / 2 + i * stripeLen;
                    g.add(makeMesh(new THREE.BoxGeometry(w, 0.16, stripeLen), i % 2 === 0 ? grass1 : grass2, [0, 0.08, z]));
                }

                const lw = 0.14;
                g.add(
                    makeMesh(new THREE.BoxGeometry(w - 0.8, 0.02, lw), lineMat, [0, 0.17, (l - 0.8) / 2]),
                    makeMesh(new THREE.BoxGeometry(w - 0.8, 0.02, lw), lineMat, [0, 0.17, -(l - 0.8) / 2]),
                    makeMesh(new THREE.BoxGeometry(lw, 0.02, l - 0.8), lineMat, [(w - 0.8) / 2, 0.17, 0]),
                    makeMesh(new THREE.BoxGeometry(lw, 0.02, l - 0.8), lineMat, [-(w - 0.8) / 2, 0.17, 0]),
                    makeMesh(new THREE.BoxGeometry(w - 0.8, 0.02, lw), lineMat, [0, 0.17, 0])
                );

                const ring = makeMesh(new THREE.RingGeometry(1.9, 2.04, 32), lineMat, [0, 0.175, 0], [-Math.PI / 2, 0, 0]);
                g.add(ring);

                [-1, 1].forEach(dir => {
                    const gz = dir * ((l - 0.8) / 2);
                    g.add(
                        makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 1.35, 10), postMat, [-1.4, 0.84, gz]),
                        makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 1.35, 10), postMat, [1.4, 0.84, gz]),
                        makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 2.88, 10), postMat, [0, 1.5, gz], [0, 0, Math.PI / 2])
                    );
                });
                return g;
            },

            lapangan_basket: (color = '#2563eb') => {
                const g = new THREE.Group();
                const courtMat = createMat(color, { roughness: 0.7 });
                const keyMat = createMat('#ea580c', { roughness: 0.7 });
                const lineMat = createMat('#ffffff');
                const poleMat = createMat('#1e293b', { metalness: 0.6 });
                const rimMat = createMat('#f97316', { metalness: 0.5 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(10.5, 0.18, 17.5), courtMat, [0, 0.09, 0]),
                    makeMesh(new THREE.BoxGeometry(3.2, 0.02, 3.6), keyMat, [0, 0.19, 6.2]),
                    makeMesh(new THREE.BoxGeometry(3.2, 0.02, 3.6), keyMat, [0, 0.19, -6.2]),
                    makeMesh(new THREE.BoxGeometry(9.6, 0.025, 0.12), lineMat, [0, 0.195, 0]),
                    makeMesh(new THREE.RingGeometry(1.2, 1.32, 28), lineMat, [0, 0.195, 0], [-Math.PI / 2, 0, 0])
                );

                [-1, 1].forEach(dir => {
                    const zBase = dir * 8.3;
                    g.add(
                        makeMesh(new THREE.CylinderGeometry(0.12, 0.14, 2.8, 12), poleMat, [0, 1.5, zBase]),
                        makeMesh(new THREE.BoxGeometry(1.5, 0.95, 0.08), lineMat, [0, 2.75, zBase - dir * 0.45]),
                        makeMesh(new THREE.TorusGeometry(0.28, 0.035, 10, 20), rimMat, [0, 2.48, zBase - dir * 0.78], [Math.PI / 2, 0, 0])
                    );
                });
                return g;
            },

            fasilitas_taman: () => {
                const g = new THREE.Group();
                const wood = createMat('#b45309', { roughness: 0.75 });
                const iron = createMat('#1e293b', { metalness: 0.7, roughness: 0.4 });
                const lampGlow = createMat('#fef08a', { emissive: '#fde047', emissiveIntensity: 0.9 });

                g.add(
                    makeMesh(new THREE.BoxGeometry(2.4, 0.1, 0.65), wood, [-0.6, 0.55, 0.3]),
                    makeMesh(new THREE.BoxGeometry(2.4, 0.55, 0.1), wood, [-0.6, 0.95, -0.02], [-0.2, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.12, 0.55, 0.68), iron, [-1.6, 0.28, 0.3]),
                    makeMesh(new THREE.BoxGeometry(0.12, 0.55, 0.68), iron, [0.4, 0.28, 0.3]),
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.2, 0.4, 12), iron, [1.5, 0.2, -0.5]),
                    makeMesh(new THREE.CylinderGeometry(0.07, 0.09, 3.6, 12), iron, [1.5, 2.0, -0.5]),
                    makeMesh(new THREE.SphereGeometry(0.28, 16, 16), lampGlow, [1.5, 3.95, -0.5]),
                    makeMesh(new THREE.ConeGeometry(0.38, 0.25, 16), iron, [1.5, 4.22, -0.5]),
                    makeMesh(new THREE.CylinderGeometry(0.25, 0.2, 0.75, 14), createMat('#10b981'), [-2.3, 0.38, 0.3])
                );
                return g;
            }
        };

export const AnimalFactories = {
            // 1. Singa Afrika
            singa: (primary = '#eab308', accent = '#78350f') => {
                const g = new THREE.Group();
                const bodyMat = createMat(primary);
                const maneMat = createMat(accent);
                const muzzleMat = createMat('#fef3c7');

                const body = makeMesh(new THREE.BoxGeometry(1.15, 0.95, 2.0), bodyMat, [0, 1.35, 0]);
                const headGroup = new THREE.Group();
                headGroup.position.set(0, 1.75, 1.15);
                const mane = makeMesh(new THREE.DodecahedronGeometry(0.75, 1), maneMat, [0, 0, -0.05]);
                const head = makeMesh(new THREE.BoxGeometry(0.72, 0.68, 0.75), bodyMat, [0, 0.02, 0.25]);
                const muzzle = makeMesh(new THREE.BoxGeometry(0.42, 0.32, 0.35), muzzleMat, [0, -0.12, 0.65]);
                const nose = makeMesh(new THREE.BoxGeometry(0.18, 0.12, 0.1), maneMat, [0, -0.02, 0.82]);
                addEyes(headGroup, 0.2, 0.12, 0.62, 0.075);
                headGroup.add(mane, head, muzzle, nose);

                const legs = [];
                [[-0.38, 1], [0.38, 1], [-0.38, -1], [0.38, -1]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.16, 0.14, 0.95, 10), bodyMat, [lx, 0.48, lz * 0.7]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 1.5, -1.0);
                tailGroup.add(
                    makeMesh(new THREE.CylinderGeometry(0.05, 0.06, 1.1, 8), bodyMat, [0, -0.35, -0.35], [0.7, 0, 0]),
                    makeMesh(new THREE.DodecahedronGeometry(0.16, 0), maneMat, [0, -0.75, -0.75])
                );

                g.add(body, headGroup, tailGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.0;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.35);
                    tailGroup.rotation.z = Math.sin(t * 1.4) * 0.25;
                    headGroup.rotation.y = Math.sin(t * 0.5) * 0.12;
                };
                return g;
            },

            // 2. Gajah Afrika
            gajah: (primary = '#64748b', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const ivory = createMat(accent);

                const torso = makeMesh(new THREE.DodecahedronGeometry(1.35, 1), skin, [0, 1.75, 0]);
                torso.scale.set(0.95, 0.95, 1.35);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 2.05, 1.45);
                const head = makeMesh(new THREE.DodecahedronGeometry(0.78, 1), skin, [0, 0, 0]);
                addEyes(headGroup, 0.38, 0.12, 0.55, 0.08);

                // Telinga Lebar Afrika
                [-1, 1].forEach(s => {
                    const ear = makeMesh(new THREE.CylinderGeometry(0.65, 0.55, 0.1, 14), skin, [s * 0.85, 0.1, -0.1], [0, 0, Math.PI / 2]);
                    headGroup.add(ear);
                    // Gading melengkung
                    const tusk = makeMesh(new THREE.ConeGeometry(0.09, 1.1, 10), ivory, [s * 0.34, -0.35, 0.72], [1.1, 0, -s * 0.15]);
                    headGroup.add(tusk);
                });

                // Belalai bersegmen
                const trunkGroup = new THREE.Group();
                trunkGroup.position.set(0, -0.25, 0.65);
                for (let i = 0; i < 5; i++) {
                    const seg = makeMesh(new THREE.CylinderGeometry(0.18 - i * 0.02, 0.16 - i * 0.02, 0.35, 10), skin, [0, -i * 0.28, i * 0.08], [0.25 * i, 0, 0]);
                    trunkGroup.add(seg);
                }
                headGroup.add(trunkGroup);

                const legs = [];
                [[-0.65, 0.95], [0.65, 0.95], [-0.65, -0.95], [0.65, -0.95]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.28, 0.3, 1.25, 12), skin, [lx, 0.62, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(torso, headGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.0;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.25);
                    trunkGroup.rotation.x = Math.sin(t * 1.2) * 0.25;
                };
                return g;
            },

            // 3. Jerapah
            jerapah: (primary = '#f59e0b', accent = '#78350f') => {
                const g = new THREE.Group();
                const coat = createMat(primary);
                const spot = createMat(accent);

                const body = makeMesh(new THREE.BoxGeometry(0.95, 0.95, 1.65), coat, [0, 1.9, 0]);
                // Tutul pada tubuh
                [[-0.49, 2.0, 0.3], [0.49, 1.85, -0.2], [-0.49, 1.75, -0.4], [0.49, 2.05, 0.4]].forEach(p => {
                    g.add(makeMesh(new THREE.BoxGeometry(0.05, 0.35, 0.35), spot, p));
                });

                const neckGroup = new THREE.Group();
                neckGroup.position.set(0, 2.25, 0.65);
                const neck = makeMesh(new THREE.CylinderGeometry(0.22, 0.36, 2.5, 12), coat, [0, 1.2, 0.15], [0.12, 0, 0]);
                const head = makeMesh(new THREE.BoxGeometry(0.42, 0.38, 0.72), coat, [0, 2.45, 0.45]);
                addEyes(neckGroup, 0.22, 2.52, 0.55, 0.065);
                [-0.12, 0.12].forEach(hx => {
                    neckGroup.add(makeMesh(new THREE.CylinderGeometry(0.035, 0.04, 0.28, 8), spot, [hx, 2.75, 0.25]));
                });
                neckGroup.add(neck, head);

                const legs = [];
                [[-0.32, 0.6], [0.32, 0.6], [-0.32, -0.6], [0.32, -0.6]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.11, 0.09, 1.55, 10), coat, [lx, 0.78, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, neckGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.2;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.3);
                    neckGroup.rotation.x = Math.sin(t * 0.8) * 0.08;
                };
                return g;
            },

            // 4. Zebra Sabana
            zebra: (primary = '#f8fafc', accent = '#18181b') => {
                const g = new THREE.Group();
                const whiteMat = createMat(primary);
                const stripeMat = createMat(accent);

                const body = makeMesh(new THREE.BoxGeometry(0.88, 0.85, 1.75), whiteMat, [0, 1.45, 0]);
                for (let s = -0.6; s <= 0.6; s += 0.3) {
                    g.add(makeMesh(new THREE.BoxGeometry(0.92, 0.87, 0.11), stripeMat, [0, 1.45, s]));
                }

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 1.85, 0.85);
                headGroup.add(
                    makeMesh(new THREE.CylinderGeometry(0.24, 0.34, 1.0, 10), whiteMat, [0, 0.35, 0.1], [0.35, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.38, 0.38, 0.72), whiteMat, [0, 0.85, 0.42]),
                    makeMesh(new THREE.BoxGeometry(0.1, 0.85, 0.18), stripeMat, [0, 0.55, -0.08], [0.35, 0, 0])
                );
                addEyes(headGroup, 0.2, 0.92, 0.48, 0.06);

                const legs = [];
                [[-0.3, 0.65], [0.3, 0.65], [-0.3, -0.65], [0.3, -0.65]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.11, 0.09, 1.1, 10), whiteMat, [lx, 0.55, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, headGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.5;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.38);
                };
                return g;
            },

            // 5. Serigala Abu-abu
            serigala: (primary = '#64748b', accent = '#cbd5e1') => {
                const g = new THREE.Group();
                const fur = createMat(primary);
                const chest = createMat(accent);

                const body = makeMesh(new THREE.BoxGeometry(0.75, 0.72, 1.55), fur, [0, 1.1, 0]);
                const chestMesh = makeMesh(new THREE.BoxGeometry(0.78, 0.65, 0.55), chest, [0, 1.12, 0.52]);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 1.48, 0.82);
                headGroup.add(
                    makeMesh(new THREE.BoxGeometry(0.55, 0.52, 0.58), fur, [0, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.28, 0.24, 0.42), chest, [0, -0.1, 0.42]),
                    makeMesh(new THREE.ConeGeometry(0.12, 0.28, 4), fur, [-0.18, 0.36, -0.05]),
                    makeMesh(new THREE.ConeGeometry(0.12, 0.28, 4), fur, [0.18, 0.36, -0.05])
                );
                addEyes(headGroup, 0.16, 0.08, 0.3, 0.055, '#facc15');

                const tail = makeMesh(new THREE.ConeGeometry(0.15, 0.9, 8), fur, [0, 1.0, -1.05], [-2.2, 0, 0]);
                const legs = [];
                [[-0.25, 0.55], [0.25, 0.55], [-0.25, -0.55], [0.25, -0.55]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.1, 0.08, 0.82, 8), fur, [lx, 0.41, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, chestMesh, headGroup, tail);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.5;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.36);
                    tail.rotation.z = Math.sin(t * 1.5) * 0.25;
                };
                return g;
            },

            // 6. Beruang Grizzly
            beruang: (primary = '#78350f', accent = '#d97706') => {
                const g = new THREE.Group();
                const fur = createMat(primary);
                const snout = createMat(accent);

                const body = makeMesh(new THREE.DodecahedronGeometry(1.1, 1), fur, [0, 1.35, 0]);
                body.scale.set(1.0, 0.95, 1.35);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 1.65, 1.25);
                headGroup.add(
                    makeMesh(new THREE.DodecahedronGeometry(0.58, 1), fur, [0, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.35, 0.28, 0.35), snout, [0, -0.1, 0.52]),
                    makeMesh(new THREE.SphereGeometry(0.14, 10, 10), fur, [-0.36, 0.42, 0]),
                    makeMesh(new THREE.SphereGeometry(0.14, 10, 10), fur, [0.36, 0.42, 0])
                );
                addEyes(headGroup, 0.2, 0.1, 0.5, 0.06);

                const legs = [];
                [[-0.48, 0.72], [0.48, 0.72], [-0.48, -0.72], [0.48, -0.72]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.24, 0.22, 0.9, 10), fur, [lx, 0.45, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, headGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.2;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.28);
                };
                return g;
            },

            // 7. Kanguru Merah
            kanguru: (primary = '#c2410c', accent = '#fde68a') => {
                const g = new THREE.Group();
                const fur = createMat(primary);
                const belly = createMat(accent);

                const bodyGroup = new THREE.Group();
                bodyGroup.add(
                    makeMesh(new THREE.CylinderGeometry(0.36, 0.56, 1.45, 12), fur, [0, 1.45, 0], [0.25, 0, 0]),
                    makeMesh(new THREE.SphereGeometry(0.42, 12, 12), belly, [0, 1.25, 0.28]),
                    makeMesh(new THREE.BoxGeometry(0.36, 0.36, 0.58), fur, [0, 2.35, 0.35]),
                    makeMesh(new THREE.ConeGeometry(0.09, 0.45, 6), fur, [-0.14, 2.7, 0.15]),
                    makeMesh(new THREE.ConeGeometry(0.09, 0.45, 6), fur, [0.14, 2.7, 0.15]),
                    makeMesh(new THREE.CylinderGeometry(0.08, 0.22, 1.65, 10), fur, [0, 0.75, -0.75], [-1.0, 0, 0])
                );
                addEyes(bodyGroup, 0.18, 2.4, 0.48, 0.055);

                [-0.36, 0.36].forEach(lx => {
                    bodyGroup.add(
                        makeMesh(new THREE.CylinderGeometry(0.16, 0.12, 0.65, 10), fur, [lx, 0.72, -0.05]),
                        makeMesh(new THREE.BoxGeometry(0.16, 0.12, 0.62), fur, [lx, 0.38, 0.18])
                    );
                });

                g.add(bodyGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.5;
                    bodyGroup.position.y = Math.abs(Math.sin(t)) * 0.65;
                    bodyGroup.rotation.x = Math.cos(t) * 0.12;
                };
                return g;
            },

            // 8. Paus Biru
            paus_biru: (primary = '#0284c7', accent = '#e0f2fe') => {
                const g = new THREE.Group();
                const topMat = createMat(primary);
                const bellyMat = createMat(accent);

                const body = makeMesh(new THREE.SphereGeometry(1.05, 18, 14), topMat, [0, 1.65, 0.4]);
                body.scale.set(0.95, 0.85, 2.3);
                const belly = makeMesh(new THREE.SphereGeometry(0.98, 16, 12), bellyMat, [0, 1.48, 0.45]);
                belly.scale.set(0.9, 0.65, 2.15);

                addEyes(g, 0.82, 1.68, 1.55, 0.08);
                [-1, 1].forEach(s => {
                    g.add(makeMesh(new THREE.BoxGeometry(1.35, 0.1, 0.45), topMat, [s * 1.25, 1.35, 0.75], [0, -s * 0.3, -s * 0.25]));
                });

                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 1.65, -1.75);
                tailGroup.add(
                    makeMesh(new THREE.CylinderGeometry(0.22, 0.55, 1.35, 12), topMat, [0, 0, -0.6], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(1.85, 0.1, 0.62), topMat, [0, 0, -1.25])
                );

                g.add(body, belly, tailGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.5;
                    tailGroup.rotation.x = Math.sin(t) * 0.32;
                    g.position.y = Math.sin(t * 0.8) * 0.15;
                };
                return g;
            },

            // 9. Lumba-lumba
            lumba_lumba: (primary = '#38bdf8', accent = '#f1f5f9') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const belly = createMat(accent);

                const body = makeMesh(new THREE.SphereGeometry(0.65, 16, 12), skin, [0, 1.6, 0.1]);
                body.scale.set(0.85, 0.85, 2.1);
                const bellyMesh = makeMesh(new THREE.SphereGeometry(0.6, 14, 10), belly, [0, 1.46, 0.15]);
                bellyMesh.scale.set(0.8, 0.65, 1.9);
                const beak = makeMesh(new THREE.CylinderGeometry(0.08, 0.18, 0.55, 10), skin, [0, 1.52, 1.52], [Math.PI / 2, 0, 0]);
                const dorsal = makeMesh(new THREE.ConeGeometry(0.22, 0.55, 6), skin, [0, 2.22, 0], [-0.35, 0, 0]);
                addEyes(g, 0.45, 1.65, 0.95, 0.065);

                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 1.6, -1.1);
                tailGroup.add(
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.35, 0.95, 10), skin, [0, 0, -0.45], [Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(1.15, 0.08, 0.4), skin, [0, 0, -0.92])
                );

                g.add(body, bellyMesh, beak, dorsal, tailGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.0;
                    tailGroup.rotation.x = Math.sin(t) * 0.38;
                    g.rotation.x = Math.cos(t) * 0.12;
                };
                return g;
            },

            // 10. Kelelawar Buah
            kelelawar: (primary = '#334155', accent = '#94a3b8') => {
                const g = new THREE.Group();
                const fur = createMat(primary);
                const membrane = createMat(accent, { doubleSide: true });

                const body = makeMesh(new THREE.SphereGeometry(0.38, 12, 12), fur, [0, 1.85, 0]);
                body.scale.set(0.9, 1.35, 0.85);
                const head = makeMesh(new THREE.SphereGeometry(0.28, 12, 12), fur, [0, 2.42, 0.08]);
                addEyes(g, 0.12, 2.45, 0.32, 0.05, '#facc15');
                [-0.14, 0.14].forEach(ex => {
                    g.add(makeMesh(new THREE.ConeGeometry(0.08, 0.3, 4), fur, [ex, 2.72, 0.05]));
                });

                const wings = [];
                [-1, 1].forEach(s => {
                    const wg = new THREE.Group();
                    wg.position.set(s * 0.25, 2.05, 0);
                    wg.add(makeMesh(new THREE.BoxGeometry(1.65, 0.03, 0.78), membrane, [s * 0.82, 0, -0.1]));
                    wings.push({ group: wg, side: s });
                    g.add(wg);
                });

                g.add(body, head);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 6.5;
                    wings.forEach(w => w.group.rotation.z = Math.sin(t) * 0.55 * w.side);
                    g.position.y = Math.sin(t) * 0.14;
                };
                return g;
            },

            // 11. Elang Rajawali
            elang: (primary = '#451a03', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const feather = createMat(primary);
                const headMat = createMat(accent);
                const beakMat = createMat('#facc15');

                const body = makeMesh(new THREE.CylinderGeometry(0.34, 0.24, 1.15, 12), feather, [0, 1.85, 0], [0.55, 0, 0]);
                const head = makeMesh(new THREE.SphereGeometry(0.28, 12, 12), headMat, [0, 2.45, 0.38]);
                const beak = makeMesh(new THREE.ConeGeometry(0.11, 0.32, 6), beakMat, [0, 2.4, 0.72], [Math.PI / 2 + 0.25, 0, 0]);
                const tail = makeMesh(new THREE.BoxGeometry(0.55, 0.05, 0.65), headMat, [0, 1.35, -0.58], [0.4, 0, 0]);
                addEyes(g, 0.15, 2.48, 0.55, 0.05, '#facc15');

                const wings = [];
                [-1, 1].forEach(s => {
                    const wg = new THREE.Group();
                    wg.position.set(s * 0.25, 2.1, 0.1);
                    wg.add(makeMesh(new THREE.BoxGeometry(1.75, 0.06, 0.68), feather, [s * 0.88, 0, -0.1]));
                    wings.push({ group: wg, side: s });
                    g.add(wg);
                });

                g.add(body, head, beak, tail);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 5.0;
                    wings.forEach(w => w.group.rotation.z = Math.sin(t) * 0.48 * w.side);
                    g.position.y = Math.sin(t) * 0.16;
                };
                return g;
            },

            // 12. Flamingo
            flamingo: (primary = '#f472b6', accent = '#18181b') => {
                const g = new THREE.Group();
                const pink = createMat(primary);
                const tip = createMat(accent);

                const body = makeMesh(new THREE.SphereGeometry(0.52, 14, 12), pink, [0, 1.75, 0]);
                body.scale.set(0.85, 0.85, 1.45);
                const neck = makeMesh(new THREE.CylinderGeometry(0.07, 0.09, 1.25, 10), pink, [0, 2.45, 0.55], [-0.18, 0, 0]);
                const head = makeMesh(new THREE.SphereGeometry(0.16, 10, 10), pink, [0, 3.05, 0.45]);
                const beak = makeMesh(new THREE.ConeGeometry(0.08, 0.35, 6), tip, [0, 2.95, 0.65], [2.2, 0, 0]);
                addEyes(g, 0.11, 3.08, 0.54, 0.04);

                const leg1 = makeMesh(new THREE.CylinderGeometry(0.035, 0.03, 1.5, 8), pink, [-0.14, 0.75, 0]);
                const leg2 = makeMesh(new THREE.CylinderGeometry(0.035, 0.03, 0.85, 8), pink, [0.14, 1.15, 0.1], [0.55, 0, 0]);

                g.add(body, neck, head, beak, leg1, leg2);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.4;
                    head.position.y = 3.05 + Math.sin(t) * 0.06;
                };
                return g;
            },

            // 13. Penguin Kaisar
            penguin: (primary = '#0f172a', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const black = createMat(primary);
                const white = createMat(accent);
                const beakMat = createMat('#f97316');

                const body = makeMesh(new THREE.CylinderGeometry(0.42, 0.52, 1.35, 14), black, [0, 0.9, 0]);
                const belly = makeMesh(new THREE.CylinderGeometry(0.36, 0.45, 1.2, 14), white, [0, 0.88, 0.14]);
                const head = makeMesh(new THREE.SphereGeometry(0.4, 14, 12), black, [0, 1.68, 0]);
                const beak = makeMesh(new THREE.ConeGeometry(0.1, 0.34, 6), beakMat, [0, 1.62, 0.48], [Math.PI / 2, 0, 0]);
                addEyes(g, 0.16, 1.74, 0.34, 0.055);

                [-1, 1].forEach(s => {
                    g.add(
                        makeMesh(new THREE.BoxGeometry(0.1, 0.75, 0.26), black, [s * 0.52, 0.95, 0], [0, 0, -s * 0.25]),
                        makeMesh(new THREE.BoxGeometry(0.24, 0.08, 0.38), beakMat, [s * 0.22, 0.05, 0.12])
                    );
                });

                g.add(body, belly, head, beak);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 5.0;
                    g.rotation.z = Math.sin(t) * 0.14;
                };
                return g;
            },

            // 14. Burung Hantu
            burung_hantu: (primary = '#78350f', accent = '#facc15') => {
                const g = new THREE.Group();
                const feather = createMat(primary);
                const eyeMat = createMat(accent);

                const body = makeMesh(new THREE.CylinderGeometry(0.42, 0.48, 1.15, 14), feather, [0, 0.85, 0]);
                const head = makeMesh(new THREE.SphereGeometry(0.45, 14, 12), feather, [0, 1.55, 0]);
                const beak = makeMesh(new THREE.ConeGeometry(0.08, 0.22, 4), eyeMat, [0, 1.48, 0.45], [Math.PI / 2 + 0.3, 0, 0]);

                [-1, 1].forEach(s => {
                    head.add(
                        makeMesh(new THREE.ConeGeometry(0.1, 0.28, 4), feather, [s * 0.28, 0.42, 0]),
                        makeMesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 12), eyeMat, [s * 0.18, 0.04, 0.4], [Math.PI / 2, 0, 0])
                    );
                });

                g.add(body, head, beak);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 1.8;
                    head.rotation.y = Math.sin(t) * 0.55;
                };
                return g;
            },

            // 15. Burung Merak
            merak: (primary = '#1d4ed8', accent = '#10b981') => {
                const g = new THREE.Group();
                const blue = createMat(primary);
                const emerald = createMat(accent);
                const gold = createMat('#facc15');

                const body = makeMesh(new THREE.SphereGeometry(0.45, 12, 12), blue, [0, 1.0, 0]);
                body.scale.set(0.85, 0.85, 1.45);
                const neck = makeMesh(new THREE.CylinderGeometry(0.1, 0.16, 0.95, 10), blue, [0, 1.55, 0.45], [0.2, 0, 0]);
                const head = makeMesh(new THREE.SphereGeometry(0.18, 10, 10), blue, [0, 2.05, 0.55]);
                addEyes(g, 0.11, 2.08, 0.65, 0.04);

                // Kipas Bulu Ekor Raksasa
                const fanGroup = new THREE.Group();
                fanGroup.position.set(0, 1.15, -0.45);
                for (let f = -5; f <= 5; f++) {
                    const ang = f * 0.24;
                    const plume = new THREE.Group();
                    plume.rotation.z = ang;
                    plume.add(
                        makeMesh(new THREE.BoxGeometry(0.24, 1.85, 0.04), emerald, [0, 0.92, -0.05]),
                        makeMesh(new THREE.CircleGeometry(0.09, 10), gold, [0, 1.65, -0.02])
                    );
                    fanGroup.add(plume);
                }

                g.add(body, neck, head, fanGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.5;
                    fanGroup.rotation.x = -0.25 + Math.sin(t) * 0.1;
                };
                return g;
            },

            // 16. Buaya Muara
            buaya: (primary = '#365314', accent = '#84cc16') => {
                const g = new THREE.Group();
                const scaleMat = createMat(primary);
                const ridgeMat = createMat(accent);

                const body = makeMesh(new THREE.BoxGeometry(0.95, 0.45, 2.1), scaleMat, [0, 0.42, 0]);
                const snout = makeMesh(new THREE.BoxGeometry(0.62, 0.32, 1.25), scaleMat, [0, 0.38, 1.55]);
                addEyes(g, 0.25, 0.62, 1.1, 0.065, '#facc15');

                for (let r = -0.8; r <= 0.8; r += 0.32) {
                    g.add(makeMesh(new THREE.ConeGeometry(0.09, 0.18, 4), ridgeMat, [0, 0.72, r]));
                }

                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 0.4, -1.05);
                tailGroup.add(makeMesh(new THREE.ConeGeometry(0.42, 1.85, 6), scaleMat, [0, 0, -0.9], [-Math.PI / 2, 0, 0]));

                const legs = [];
                [[-0.58, 0.72], [0.58, 0.72], [-0.58, -0.72], [0.58, -0.72]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.BoxGeometry(0.38, 0.28, 0.28), scaleMat, [lx, 0.22, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, snout, tailGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.5;
                    tailGroup.rotation.y = Math.sin(t) * 0.28;
                    legs.forEach(l => l.mesh.rotation.y = Math.sin(t + l.phase) * 0.25);
                };
                return g;
            },

            // 17. Kura-kura Raksasa
            kura_kura: (primary = '#4d7c0f', accent = '#78350f') => {
                const g = new THREE.Group();
                const shellMat = createMat(accent);
                const skinMat = createMat(primary);

                const shell = makeMesh(new THREE.SphereGeometry(1.15, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), shellMat, [0, 0.42, 0]);
                shell.scale.set(0.95, 0.8, 1.2);
                const rim = makeMesh(new THREE.CylinderGeometry(1.15, 1.15, 0.14, 18), skinMat, [0, 0.42, 0]);
                rim.scale.set(0.95, 1, 1.2);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 0.52, 1.35);
                headGroup.add(
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.16, 0.55, 10), skinMat, [0, 0.05, 0.15], [1.2, 0, 0]),
                    makeMesh(new THREE.SphereGeometry(0.22, 10, 10), skinMat, [0, 0.16, 0.42])
                );
                addEyes(headGroup, 0.14, 0.22, 0.52, 0.05);

                [[-0.65, 0.72], [0.65, 0.72], [-0.65, -0.72], [0.65, -0.72]].forEach(([lx, lz]) => {
                    g.add(makeMesh(new THREE.CylinderGeometry(0.18, 0.2, 0.45, 10), skinMat, [lx, 0.22, lz]));
                });

                g.add(shell, rim, headGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.0;
                    headGroup.position.z = 1.25 + Math.sin(t) * 0.14;
                };
                return g;
            },

            // 18. Ular Kobra
            ular_kobra: (primary = '#1e293b', accent = '#eab308') => {
                const g = new THREE.Group();
                const bodyMat = createMat(primary);
                const hoodMat = createMat(accent);

                const baseCoil = makeMesh(new THREE.TorusGeometry(0.75, 0.18, 10, 24), bodyMat, [0, 0.18, 0], [Math.PI / 2, 0, 0]);
                const upperGroup = new THREE.Group();
                upperGroup.position.set(0, 0.3, 0.45);
                const neck = makeMesh(new THREE.CylinderGeometry(0.15, 0.18, 1.45, 10), bodyMat, [0, 0.72, 0]);
                const hood = makeMesh(new THREE.CylinderGeometry(0.45, 0.25, 0.85, 12), hoodMat, [0, 1.15, -0.04]);
                hood.scale.set(1.2, 1, 0.25);
                const head = makeMesh(new THREE.BoxGeometry(0.32, 0.24, 0.48), bodyMat, [0, 1.55, 0.15]);
                addEyes(upperGroup, 0.14, 1.6, 0.28, 0.05, '#ef4444');
                upperGroup.add(neck, hood, head);

                g.add(baseCoil, upperGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.2;
                    upperGroup.rotation.z = Math.sin(t) * 0.18;
                };
                return g;
            },

            // 19. Komodo
            komodo: (primary = '#57534e', accent = '#a8a29e') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const belly = createMat(accent);

                const body = makeMesh(new THREE.BoxGeometry(0.82, 0.52, 1.85), skin, [0, 0.55, 0]);
                const head = makeMesh(new THREE.BoxGeometry(0.48, 0.38, 0.85), skin, [0, 0.65, 1.25]);
                const tongue = makeMesh(new THREE.BoxGeometry(0.06, 0.02, 0.42), createMat('#ef4444'), [0, 0.56, 1.82]);
                addEyes(g, 0.22, 0.74, 1.35, 0.055);

                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 0.5, -0.9);
                tailGroup.add(makeMesh(new THREE.ConeGeometry(0.32, 1.65, 8), belly, [0, -0.08, -0.8], [-Math.PI / 2, 0, 0]));

                const legs = [];
                [[-0.5, 0.65], [0.5, 0.65], [-0.5, -0.65], [0.5, -0.65]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.14, 0.12, 0.52, 8), skin, [lx, 0.26, lz], [0, 0, lx > 0 ? -0.35 : 0.35]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, head, tongue, tailGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.8;
                    tailGroup.rotation.y = Math.sin(t) * 0.26;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.3);
                };
                return g;
            },

            // 20. Katak Pohon
            katak: (primary = '#22c55e', accent = '#ef4444') => {
                const g = new THREE.Group();
                const green = createMat(primary);
                const eyeMat = createMat(accent);

                const body = makeMesh(new THREE.SphereGeometry(0.58, 14, 12), green, [0, 0.52, 0], [-0.35, 0, 0]);
                body.scale.set(1.05, 0.85, 1.3);

                [-1, 1].forEach(s => {
                    g.add(
                        makeMesh(new THREE.SphereGeometry(0.15, 10, 10), eyeMat, [s * 0.32, 0.88, 0.42]),
                        makeMesh(new THREE.CylinderGeometry(0.12, 0.1, 0.58, 8), green, [s * 0.58, 0.32, -0.25], [0.65, 0, 0]),
                        makeMesh(new THREE.CylinderGeometry(0.08, 0.07, 0.52, 8), green, [s * 0.42, 0.26, 0.42])
                    );
                });

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.2;
                    g.position.y = Math.max(0, Math.sin(t)) * 0.55;
                };
                return g;
            },

            // 21. Hiu Putih Raksasa
            hiu_putih: (primary = '#475569', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const topMat = createMat(primary);
                const bellyMat = createMat(accent);

                const body = makeMesh(new THREE.SphereGeometry(0.75, 16, 14), topMat, [0, 1.65, 0.2]);
                body.scale.set(0.85, 0.9, 2.35);
                const belly = makeMesh(new THREE.SphereGeometry(0.7, 14, 12), bellyMat, [0, 1.48, 0.25]);
                belly.scale.set(0.82, 0.65, 2.15);
                const dorsal = makeMesh(new THREE.ConeGeometry(0.32, 0.85, 5), topMat, [0, 2.45, 0.1], [-0.25, 0, 0]);
                addEyes(g, 0.52, 1.7, 1.25, 0.065);

                [-1, 1].forEach(s => {
                    g.add(makeMesh(new THREE.BoxGeometry(1.15, 0.08, 0.45), topMat, [s * 0.95, 1.38, 0.45], [0, -s * 0.35, -s * 0.25]));
                });

                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 1.65, -1.4);
                tailGroup.add(
                    makeMesh(new THREE.ConeGeometry(0.38, 1.25, 10), topMat, [0, 0, -0.55], [-Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.1, 1.35, 0.48), topMat, [0, 0.1, -1.15], [0.35, 0, 0])
                );

                g.add(body, belly, dorsal, tailGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.2;
                    tailGroup.rotation.y = Math.sin(t) * 0.35;
                };
                return g;
            },

            // 22. Ikan Pari Manta
            pari_manta: (primary = '#1e293b', accent = '#e2e8f0') => {
                const g = new THREE.Group();
                const topMat = createMat(primary);
                const bellyMat = createMat(accent);

                const center = makeMesh(new THREE.SphereGeometry(0.75, 14, 10), topMat, [0, 1.65, 0]);
                center.scale.set(1.2, 0.35, 1.4);
                const tail = makeMesh(new THREE.CylinderGeometry(0.02, 0.06, 1.5, 6), topMat, [0, 1.62, -1.55], [Math.PI / 2, 0, 0]);

                const wings = [];
                [-1, 1].forEach(s => {
                    const wg = new THREE.Group();
                    wg.position.set(s * 0.65, 1.65, 0);
                    const wing = makeMesh(new THREE.ConeGeometry(0.85, 1.75, 4), topMat, [s * 0.85, 0, -0.1], [0, 0, -s * Math.PI / 2]);
                    wing.scale.set(0.15, 1, 1);
                    wg.add(wing);
                    wings.push({ group: wg, side: s });
                    g.add(wg);
                    g.add(makeMesh(new THREE.BoxGeometry(0.12, 0.1, 0.45), bellyMat, [s * 0.42, 1.6, 1.05]));
                });

                g.add(center, tail);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.2;
                    wings.forEach(w => w.group.rotation.z = Math.sin(t) * 0.32 * w.side);
                };
                return g;
            },

            // 23. Gurita Raksasa
            gurita: (primary = '#dc2626', accent = '#fca5a5') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const sucker = createMat(accent);

                const mantle = makeMesh(new THREE.SphereGeometry(0.78, 16, 14), skin, [0, 1.65, -0.1]);
                mantle.scale.set(0.95, 1.25, 1.05);
                addEyes(g, 0.42, 1.22, 0.55, 0.09, '#facc15');

                const tentacles = [];
                for (let i = 0; i < 8; i++) {
                    const ang = (i / 8) * Math.PI * 2;
                    const tg = new THREE.Group();
                    tg.position.set(Math.cos(ang) * 0.48, 0.95, Math.sin(ang) * 0.48);
                    tg.rotation.y = -ang;
                    tg.add(
                        makeMesh(new THREE.CylinderGeometry(0.12, 0.04, 1.45, 8), skin, [0.55, -0.45, 0], [0, 0, 1.15]),
                        makeMesh(new THREE.SphereGeometry(0.06, 6, 6), sucker, [0.45, -0.42, 0])
                    );
                    tentacles.push({ group: tg, phase: i * 0.7 });
                    g.add(tg);
                }

                g.add(mantle);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.5;
                    tentacles.forEach(tc => tc.group.rotation.z = Math.sin(t + tc.phase) * 0.25);
                    g.position.y = Math.sin(t * 0.8) * 0.16;
                };
                return g;
            },

            // 24. Ubur-ubur Bulan
            ubur_ubur: (primary = '#a855f7', accent = '#f472b6') => {
                const g = new THREE.Group();
                const bellMat = createMat(primary, { transparent: true, opacity: 0.82 });
                const tentMat = createMat(accent);

                const bell = makeMesh(new THREE.SphereGeometry(0.95, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), bellMat, [0, 1.85, 0]);
                g.add(bell);

                const strands = [];
                for (let s = 0; s < 10; s++) {
                    const a = (s / 10) * Math.PI * 2;
                    const r = 0.25 + (s % 2) * 0.28;
                    const st = makeMesh(new THREE.CylinderGeometry(0.025, 0.015, 1.45, 6), tentMat, [Math.cos(a) * r, 1.15, Math.sin(a) * r]);
                    strands.push({ mesh: st, phase: s * 0.6 });
                    g.add(st);
                }

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.0;
                    const pulse = 1 + Math.sin(t) * 0.14;
                    bell.scale.set(pulse, 1 / pulse, pulse);
                    g.position.y = Math.sin(t) * 0.22;
                };
                return g;
            },

            // 25. Kuda Laut
            kuda_laut: (primary = '#eab308', accent = '#f97316') => {
                const g = new THREE.Group();
                const bodyMat = createMat(primary);
                const finMat = createMat(accent);

                for (let s = 0; s < 7; s++) {
                    const r = 0.26 - Math.abs(s - 3) * 0.03;
                    g.add(makeMesh(new THREE.CylinderGeometry(r, r, 0.22, 10), bodyMat, [0, 0.85 + s * 0.22, Math.sin(s * 0.4) * 0.12]));
                }
                const head = makeMesh(new THREE.BoxGeometry(0.32, 0.34, 0.55), bodyMat, [0, 2.48, 0.22]);
                const snout = makeMesh(new THREE.CylinderGeometry(0.06, 0.09, 0.42, 8), bodyMat, [0, 2.42, 0.62], [Math.PI / 2, 0, 0]);
                const tailCoil = makeMesh(new THREE.TorusGeometry(0.24, 0.06, 8, 16, Math.PI * 1.5), bodyMat, [0, 0.58, 0.12], [0, Math.PI / 2, 0]);
                const fin = makeMesh(new THREE.BoxGeometry(0.04, 0.45, 0.32), finMat, [0, 1.55, -0.35]);
                addEyes(g, 0.16, 2.52, 0.32, 0.05);

                g.add(head, snout, tailCoil, fin);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 8.0;
                    fin.rotation.y = Math.sin(t) * 0.45;
                    g.position.y = Math.sin(t * 0.25) * 0.15;
                };
                return g;
            },

            // 26. Kepiting Raja
            kepiting: (primary = '#ef4444', accent = '#fdba74') => {
                const g = new THREE.Group();
                const shellMat = createMat(primary);
                const clawMat = createMat(accent);

                const shell = makeMesh(new THREE.CylinderGeometry(0.85, 0.72, 0.38, 12), shellMat, [0, 0.45, 0]);
                shell.scale.set(1.25, 1, 0.88);
                addEyes(g, 0.25, 0.72, 0.58, 0.065);

                [-1, 1].forEach(s => {
                    // Capit Besar
                    g.add(
                        makeMesh(new THREE.BoxGeometry(0.45, 0.26, 0.32), clawMat, [s * 0.95, 0.48, 0.65], [0, -s * 0.45, 0]),
                        makeMesh(new THREE.BoxGeometry(0.38, 0.14, 0.22), shellMat, [s * 1.15, 0.56, 0.85], [0, -s * 0.3, 0.2])
                    );
                    // 4 Kaki per sisi
                    for (let l = 0; l < 4; l++) {
                        g.add(makeMesh(new THREE.CylinderGeometry(0.04, 0.03, 0.72, 6), shellMat, [s * 1.05, 0.28, 0.25 - l * 0.24], [0, 0, -s * 0.85]));
                    }
                });

                g.add(shell);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.5;
                    g.position.x = Math.sin(t) * 0.35;
                };
                return g;
            },

            // 27. Kupu-kupu Monarch
            kupu_kupu: (primary = '#f97316', accent = '#18181b') => {
                const g = new THREE.Group();
                const wingMat = createMat(primary, { doubleSide: true });
                const trimMat = createMat(accent);

                const thorax = makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 0.95, 8), trimMat, [0, 1.65, 0], [Math.PI / 2, 0, 0]);
                const wings = [];
                [-1, 1].forEach(s => {
                    const wg = new THREE.Group();
                    wg.position.set(s * 0.08, 1.68, 0);
                    wg.add(
                        makeMesh(new THREE.BoxGeometry(1.15, 0.03, 0.72), wingMat, [s * 0.6, 0, 0.22]),
                        makeMesh(new THREE.BoxGeometry(0.85, 0.03, 0.58), wingMat, [s * 0.45, 0, -0.38]),
                        makeMesh(new THREE.BoxGeometry(1.18, 0.035, 0.08), trimMat, [s * 0.6, 0, 0.56])
                    );
                    wings.push({ group: wg, side: s });
                    g.add(wg);
                });

                g.add(thorax);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 7.5;
                    wings.forEach(w => w.group.rotation.z = Math.sin(t) * 0.68 * w.side);
                    g.position.y = Math.sin(t) * 0.16;
                };
                return g;
            },

            // 28. Kumbang Tanduk
            kumbang_tanduk: (primary = '#1e1b4b', accent = '#4338ca') => {
                const g = new THREE.Group();
                const shell = createMat(primary);
                const hornMat = createMat(accent);

                const abdomen = makeMesh(new THREE.SphereGeometry(0.68, 14, 12), shell, [0, 0.58, -0.25]);
                abdomen.scale.set(0.95, 0.75, 1.35);
                const head = makeMesh(new THREE.SphereGeometry(0.42, 12, 12), shell, [0, 0.55, 0.65]);
                const horn1 = makeMesh(new THREE.ConeGeometry(0.09, 0.85, 8), hornMat, [0, 0.88, 1.05], [0.85, 0, 0]);
                const horn2 = makeMesh(new THREE.ConeGeometry(0.08, 0.65, 8), hornMat, [0, 1.05, 0.78], [1.15, 0, 0]);

                [-1, 1].forEach(s => {
                    for (let l = 0; l < 3; l++) {
                        g.add(makeMesh(new THREE.CylinderGeometry(0.04, 0.03, 0.65, 6), hornMat, [s * 0.65, 0.28, 0.35 - l * 0.42], [0, 0, -s * 0.75]));
                    }
                });

                g.add(abdomen, head, horn1, horn2);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.5;
                    horn1.rotation.x = 0.85 + Math.sin(t) * 0.14;
                };
                return g;
            },

            // 29. Lebah Madu
            lebah: (primary = '#facc15', accent = '#18181b') => {
                const g = new THREE.Group();
                const yellow = createMat(primary);
                const black = createMat(accent);
                const wingMat = createMat('#e0f2fe', { transparent: true, opacity: 0.75, doubleSide: true });

                const body = makeMesh(new THREE.SphereGeometry(0.55, 14, 12), yellow, [0, 1.65, 0]);
                body.scale.set(0.95, 0.95, 1.45);
                [-0.25, 0.15].forEach(z => {
                    g.add(makeMesh(new THREE.CylinderGeometry(0.54, 0.54, 0.14, 14), black, [0, 1.65, z], [Math.PI / 2, 0, 0]));
                });
                const stinger = makeMesh(new THREE.ConeGeometry(0.08, 0.32, 6), black, [0, 1.65, -0.88], [-Math.PI / 2, 0, 0]);
                addEyes(g, 0.24, 1.72, 0.68, 0.08);

                const wings = [];
                [-1, 1].forEach(s => {
                    const wg = new THREE.Group();
                    wg.position.set(s * 0.25, 2.05, 0.1);
                    wg.add(makeMesh(new THREE.BoxGeometry(0.95, 0.02, 0.45), wingMat, [s * 0.48, 0, 0]));
                    wings.push({ group: wg, side: s });
                    g.add(wg);
                });

                g.add(body, stinger);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 16.0;
                    wings.forEach(w => w.group.rotation.z = Math.sin(t) * 0.55 * w.side);
                    g.position.y = Math.sin(t * 0.2) * 0.15;
                };
                return g;
            },

            // 30. Laba-laba Tarantula
            laba_laba: (primary = '#292524', accent = '#ea580c') => {
                const g = new THREE.Group();
                const fur = createMat(primary);
                const stripe = createMat(accent);

                const abdomen = makeMesh(new THREE.SphereGeometry(0.65, 14, 12), fur, [0, 0.58, -0.45]);
                abdomen.scale.set(1, 0.85, 1.25);
                const cephalothorax = makeMesh(new THREE.SphereGeometry(0.42, 12, 12), fur, [0, 0.52, 0.38]);
                addEyes(g, 0.14, 0.62, 0.72, 0.045, '#ef4444');

                const legs = [];
                [-1, 1].forEach(s => {
                    for (let l = 0; l < 4; l++) {
                        const lg = new THREE.Group();
                        lg.position.set(s * 0.35, 0.52, 0.35 - l * 0.22);
                        lg.add(
                            makeMesh(new THREE.CylinderGeometry(0.05, 0.04, 0.75, 6), fur, [s * 0.35, 0.2, 0], [0, 0, -s * 0.9]),
                            makeMesh(new THREE.CylinderGeometry(0.04, 0.02, 0.82, 6), stripe, [s * 0.78, -0.18, 0], [0, 0, s * 0.28])
                        );
                        legs.push({ group: lg, phase: (l + (s > 0 ? 1 : 0)) * Math.PI * 0.5 });
                        g.add(lg);
                    }
                });

                g.add(abdomen, cephalothorax);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 5.5;
                    legs.forEach(l => l.group.rotation.y = Math.sin(t + l.phase) * 0.22);
                };
                return g;
            },

            // 31. Kalajengking Kaisar
            kalajengking: (primary = '#18181b', accent = '#b91c1c') => {
                const g = new THREE.Group();
                const armor = createMat(primary);
                const stingerMat = createMat(accent);

                const body = makeMesh(new THREE.BoxGeometry(0.68, 0.28, 1.25), armor, [0, 0.35, 0]);
                [-1, 1].forEach(s => {
                    g.add(
                        makeMesh(new THREE.BoxGeometry(0.32, 0.22, 0.55), armor, [s * 0.55, 0.38, 0.82], [0, -s * 0.35, 0]),
                        makeMesh(new THREE.ConeGeometry(0.14, 0.42, 6), stingerMat, [s * 0.68, 0.38, 1.15], [Math.PI / 2, 0, 0])
                    );
                });

                // Ekor Beruas Melengkung ke Atas
                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 0.42, -0.65);
                for (let seg = 0; seg < 5; seg++) {
                    const ang = seg * 0.45;
                    tailGroup.add(makeMesh(new THREE.SphereGeometry(0.14 - seg * 0.012, 8, 8), armor, [0, Math.sin(ang) * 0.75 + 0.15, -Math.cos(ang) * 0.45 + 0.25]));
                }
                tailGroup.add(makeMesh(new THREE.ConeGeometry(0.1, 0.35, 6), stingerMat, [0, 0.92, 0.32], [2.2, 0, 0]));

                g.add(body, tailGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.5;
                    tailGroup.rotation.x = Math.sin(t) * 0.18;
                };
                return g;
            },

            // 32. T-Rex (Punah)
            trex: (primary = '#4d7c0f', accent = '#bef264') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const belly = createMat(accent);

                const torso = makeMesh(new THREE.BoxGeometry(0.95, 1.05, 1.75), skin, [0, 1.75, 0], [-0.25, 0, 0]);
                const bellyMesh = makeMesh(new THREE.BoxGeometry(0.88, 0.85, 1.55), belly, [0, 1.58, 0.05], [-0.25, 0, 0]);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 2.55, 1.05);
                headGroup.add(
                    makeMesh(new THREE.BoxGeometry(0.72, 0.52, 1.05), skin, [0, 0.15, 0.35]),
                    makeMesh(new THREE.BoxGeometry(0.58, 0.24, 0.92), belly, [0, -0.22, 0.32])
                );
                addEyes(headGroup, 0.35, 0.22, 0.35, 0.075, '#facc15');

                // Lengan mungil khas T-Rex
                [-0.48, 0.48].forEach(ax => {
                    g.add(makeMesh(new THREE.BoxGeometry(0.12, 0.12, 0.42), belly, [ax, 1.75, 0.88], [0.4, 0, 0]));
                });

                const tail = makeMesh(new THREE.ConeGeometry(0.45, 2.25, 8), skin, [0, 1.65, -1.75], [-1.45, 0, 0]);
                const legs = [];
                [-0.44, 0.44].forEach((lx, i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.26, 0.18, 1.35, 10), skin, [lx, 0.68, -0.05]);
                    legs.push({ mesh: leg, phase: i * Math.PI });
                    g.add(leg);
                });

                g.add(torso, bellyMesh, headGroup, tail);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.8;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.42);
                    headGroup.rotation.x = Math.sin(t * 0.8) * 0.12;
                };
                return g;
            },

            // 33. Triceratops (Punah)
            triceratops: (primary = '#b45309', accent = '#fef3c7') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const hornMat = createMat(accent);

                const body = makeMesh(new THREE.DodecahedronGeometry(1.15, 1), skin, [0, 1.35, 0]);
                body.scale.set(0.95, 0.85, 1.45);

                const headGroup = new THREE.Group();
                headGroup.position.set(0, 1.35, 1.35);
                const frill = makeMesh(new THREE.CylinderGeometry(0.85, 0.72, 0.14, 14), skin, [0, 0.45, -0.05], [1.1, 0, 0]);
                const skull = makeMesh(new THREE.BoxGeometry(0.65, 0.55, 0.88), skin, [0, 0, 0.35]);
                // 3 Tanduk
                headGroup.add(
                    frill, skull,
                    makeMesh(new THREE.ConeGeometry(0.08, 0.92, 8), hornMat, [-0.25, 0.32, 0.85], [1.25, 0, 0]),
                    makeMesh(new THREE.ConeGeometry(0.08, 0.92, 8), hornMat, [0.25, 0.32, 0.85], [1.25, 0, 0]),
                    makeMesh(new THREE.ConeGeometry(0.06, 0.35, 8), hornMat, [0, 0.12, 0.82], [0.4, 0, 0])
                );
                addEyes(headGroup, 0.32, 0.12, 0.42, 0.065);

                const tail = makeMesh(new THREE.ConeGeometry(0.32, 1.35, 8), skin, [0, 1.25, -1.65], [-1.7, 0, 0]);
                const legs = [];
                [[-0.52, 0.78], [0.52, 0.78], [-0.52, -0.78], [0.52, -0.78]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.2, 0.18, 0.9, 10), skin, [lx, 0.45, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, headGroup, tail);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.2;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.28);
                };
                return g;
            },

            // 34. Brachiosaurus (Punah)
            brachiosaurus: (primary = '#0d9488', accent = '#99f6e4') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const belly = createMat(accent);

                const body = makeMesh(new THREE.DodecahedronGeometry(1.35, 1), skin, [0, 1.85, 0], [-0.2, 0, 0]);
                body.scale.set(0.95, 1.0, 1.5);

                const neckGroup = new THREE.Group();
                neckGroup.position.set(0, 2.35, 0.95);
                neckGroup.add(
                    makeMesh(new THREE.CylinderGeometry(0.26, 0.52, 3.4, 12), skin, [0, 1.55, 0.35], [0.22, 0, 0]),
                    makeMesh(new THREE.SphereGeometry(0.36, 12, 12), belly, [0, 3.25, 0.78])
                );
                addEyes(neckGroup, 0.24, 3.3, 0.95, 0.065);

                const tail = makeMesh(new THREE.ConeGeometry(0.45, 2.5, 10), skin, [0, 1.45, -2.15], [-1.75, 0, 0]);
                const legs = [];
                [[-0.6, 0.85], [0.6, 0.85], [-0.6, -0.85], [0.6, -0.85]].forEach(([lx, lz], i) => {
                    const h = lz > 0 ? 1.55 : 1.25;
                    const leg = makeMesh(new THREE.CylinderGeometry(0.24, 0.22, h, 10), skin, [lx, h / 2, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, neckGroup, tail);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 2.5;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.22);
                    neckGroup.rotation.x = Math.sin(t * 0.7) * 0.08;
                };
                return g;
            },

            // 35. Stegosaurus (Punah)
            stegosaurus: (primary = '#65a30d', accent = '#dc2626') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const plateMat = createMat(accent);

                const body = makeMesh(new THREE.DodecahedronGeometry(1.15, 1), skin, [0, 1.35, 0]);
                body.scale.set(0.88, 1.0, 1.45);
                const head = makeMesh(new THREE.BoxGeometry(0.32, 0.28, 0.55), skin, [0, 0.95, 1.55]);
                const tail = makeMesh(new THREE.ConeGeometry(0.34, 1.75, 8), skin, [0, 1.15, -1.75], [-1.65, 0, 0]);

                // Lempeng Tulang Punggung Ganda
                for (let p = -3; p <= 3; p++) {
                    const sz = 0.45 - Math.abs(p) * 0.05;
                    [-0.18, 0.18].forEach(side => {
                        const plate = makeMesh(new THREE.BoxGeometry(0.06, sz, sz), plateMat, [side, 2.25 - Math.abs(p) * 0.12, p * 0.38], [0, 0, Math.PI / 4]);
                        g.add(plate);
                    });
                }

                // Duri Ekor (Thagomizer)
                [-1, 1].forEach(s => {
                    g.add(makeMesh(new THREE.ConeGeometry(0.05, 0.48, 6), plateMat, [s * 0.22, 1.18, -2.35], [-1.2, 0, -s * 0.65]));
                });

                const legs = [];
                [[-0.48, 0.72], [0.48, 0.72], [-0.48, -0.72], [0.48, -0.72]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.18, 0.16, 0.92, 10), skin, [lx, 0.46, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, head, tail);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.0;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.26);
                };
                return g;
            },

            // 36. Pteranodon (Punah)
            pteranodon: (primary = '#7c2d12', accent = '#fdba74') => {
                const g = new THREE.Group();
                const skin = createMat(primary);
                const wingMat = createMat(accent, { doubleSide: true });

                const body = makeMesh(new THREE.CylinderGeometry(0.24, 0.18, 0.95, 10), skin, [0, 1.85, 0], [Math.PI / 2, 0, 0]);
                const beak = makeMesh(new THREE.ConeGeometry(0.12, 0.95, 6), wingMat, [0, 1.92, 0.88], [Math.PI / 2, 0, 0]);
                const crest = makeMesh(new THREE.ConeGeometry(0.14, 1.05, 5), skin, [0, 2.08, -0.05], [-1.15, 0, 0]);
                addEyes(g, 0.14, 1.96, 0.42, 0.05);

                const wings = [];
                [-1, 1].forEach(s => {
                    const wg = new THREE.Group();
                    wg.position.set(s * 0.18, 1.9, 0.15);
                    wg.add(makeMesh(new THREE.ConeGeometry(0.55, 2.1, 4), wingMat, [s * 1.05, 0, -0.15], [0, 0, -s * Math.PI / 2]));
                    wings.push({ group: wg, side: s });
                    g.add(wg);
                });

                g.add(body, beak, crest);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.8;
                    wings.forEach(w => w.group.rotation.z = Math.sin(t) * 0.45 * w.side);
                    g.position.y = Math.sin(t) * 0.18;
                };
                return g;
            },

            // 37. Woolly Mammoth (Punah)
            mammoth: (primary = '#78350f', accent = '#fef08a') => {
                const g = new THREE.Group();
                const wool = createMat(primary);
                const tuskMat = createMat(accent);

                const body = makeMesh(new THREE.DodecahedronGeometry(1.38, 1), wool, [0, 1.85, -0.1]);
                body.scale.set(0.95, 1.05, 1.3);
                const headGroup = new THREE.Group();
                headGroup.position.set(0, 2.15, 1.25);
                headGroup.add(
                    makeMesh(new THREE.DodecahedronGeometry(0.75, 1), wool, [0, 0.15, 0]),
                    makeMesh(new THREE.CylinderGeometry(0.14, 0.08, 1.55, 10), wool, [0, -0.65, 0.55], [0.2, 0, 0])
                );
                addEyes(headGroup, 0.34, 0.18, 0.52, 0.07);

                // Sepasang Gading Raksasa Melingkar
                [-1, 1].forEach(s => {
                    const tusk = makeMesh(new THREE.TorusGeometry(0.78, 0.085, 8, 18, Math.PI * 1.15), tuskMat, [s * 0.42, -0.25, 0.72], [0.35, Math.PI / 2, -0.4]);
                    headGroup.add(tusk);
                });

                const legs = [];
                [[-0.6, 0.85], [0.6, 0.85], [-0.6, -0.85], [0.6, -0.85]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.28, 0.3, 1.25, 10), wool, [lx, 0.62, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, headGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.0;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.25);
                };
                return g;
            },

            // 38. Smilodon / Harimau Bertaring Pedang (Punah)
            smilodon: (primary = '#d97706', accent = '#f8fafc') => {
                const g = new THREE.Group();
                const fur = createMat(primary);
                const fangMat = createMat(accent);

                const body = makeMesh(new THREE.BoxGeometry(1.05, 0.92, 1.85), fur, [0, 1.32, 0]);
                const headGroup = new THREE.Group();
                headGroup.position.set(0, 1.65, 1.12);
                headGroup.add(makeMesh(new THREE.BoxGeometry(0.68, 0.62, 0.75), fur, [0, 0, 0]));
                addEyes(headGroup, 0.2, 0.1, 0.38, 0.07);

                // Sepasang Taring Pedang Panjang
                [-0.16, 0.16].forEach(fx => {
                    headGroup.add(makeMesh(new THREE.ConeGeometry(0.055, 0.55, 6), fangMat, [fx, -0.35, 0.32], [Math.PI, 0, 0]));
                });

                const legs = [];
                [[-0.38, 0.65], [0.38, 0.65], [-0.38, -0.65], [0.38, -0.65]].forEach(([lx, lz], i) => {
                    const leg = makeMesh(new THREE.CylinderGeometry(0.18, 0.15, 0.9, 10), fur, [lx, 0.45, lz]);
                    legs.push({ mesh: leg, phase: i * Math.PI * 0.5 });
                    g.add(leg);
                });

                g.add(body, headGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.2;
                    legs.forEach(l => l.mesh.rotation.x = Math.sin(t + l.phase) * 0.36);
                };
                return g;
            },

            // 39. Megalodon (Punah)
            megalodon: (primary = '#334155', accent = '#cbd5e1') => {
                const g = new THREE.Group();
                const topMat = createMat(primary);
                const bellyMat = createMat(accent);

                const body = makeMesh(new THREE.SphereGeometry(1.05, 16, 14), topMat, [0, 1.8, 0.25]);
                body.scale.set(0.95, 1.0, 2.45);
                const belly = makeMesh(new THREE.SphereGeometry(0.98, 14, 12), bellyMat, [0, 1.58, 0.3]);
                belly.scale.set(0.9, 0.72, 2.25);
                const dorsal = makeMesh(new THREE.ConeGeometry(0.42, 1.15, 5), topMat, [0, 2.85, 0.1], [-0.25, 0, 0]);
                addEyes(g, 0.75, 1.92, 1.65, 0.085);

                [-1, 1].forEach(s => {
                    g.add(makeMesh(new THREE.BoxGeometry(1.55, 0.1, 0.58), topMat, [s * 1.25, 1.48, 0.55], [0, -s * 0.35, -s * 0.25]));
                });

                const tailGroup = new THREE.Group();
                tailGroup.position.set(0, 1.8, -1.75);
                tailGroup.add(
                    makeMesh(new THREE.ConeGeometry(0.52, 1.55, 10), topMat, [0, 0, -0.75], [-Math.PI / 2, 0, 0]),
                    makeMesh(new THREE.BoxGeometry(0.12, 1.75, 0.62), topMat, [0, 0.15, -1.45], [0.35, 0, 0])
                );

                g.add(body, belly, dorsal, tailGroup);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.6;
                    tailGroup.rotation.y = Math.sin(t) * 0.32;
                };
                return g;
            },

            // 40. Burung Dodo (Punah)
            dodo: (primary = '#64748b', accent = '#facc15') => {
                const g = new THREE.Group();
                const feather = createMat(primary);
                const beakMat = createMat(accent);

                const body = makeMesh(new THREE.SphereGeometry(0.68, 14, 12), feather, [0, 0.95, -0.05]);
                body.scale.set(0.95, 0.95, 1.25);
                const neck = makeMesh(new THREE.CylinderGeometry(0.18, 0.26, 0.65, 10), feather, [0, 1.55, 0.42], [0.25, 0, 0]);
                const head = makeMesh(new THREE.SphereGeometry(0.28, 12, 12), feather, [0, 1.88, 0.52]);
                const bigBeak = makeMesh(new THREE.BoxGeometry(0.22, 0.24, 0.58), beakMat, [0, 1.82, 0.88]);
                const tailPlume = makeMesh(new THREE.DodecahedronGeometry(0.25, 0), createMat('#f8fafc'), [0, 1.25, -0.85]);
                addEyes(g, 0.16, 1.92, 0.68, 0.055);

                [-0.25, 0.25].forEach(lx => {
                    g.add(makeMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.52, 8), beakMat, [lx, 0.26, 0]));
                });

                g.add(body, neck, head, bigBeak, tailPlume);
                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 4.5;
                    g.rotation.z = Math.sin(t) * 0.12;
                };
                return g;
            },

            // 41. Trilobita Purba (Punah)
            trilobita: (primary = '#78716c', accent = '#d6d3d1') => {
                const g = new THREE.Group();
                const shell = createMat(primary);
                const ridge = createMat(accent);

                const headShield = makeMesh(new THREE.CylinderGeometry(0.85, 0.95, 0.28, 14, 1, false, -Math.PI / 2, Math.PI), shell, [0, 0.22, 0.55]);
                addEyes(g, 0.42, 0.36, 0.72, 0.075);

                for (let s = 0; s < 7; s++) {
                    const w = 0.85 - s * 0.07;
                    g.add(
                        makeMesh(new THREE.BoxGeometry(w * 2, 0.2, 0.2), shell, [0, 0.18, 0.35 - s * 0.22]),
                        makeMesh(new THREE.BoxGeometry(w * 0.65, 0.26, 0.18), ridge, [0, 0.22, 0.35 - s * 0.22])
                    );
                }

                let t = 0;
                g.userData.animFn = (dt) => {
                    t += dt * 3.0;
                    g.position.z = Math.sin(t) * 0.22;
                };
                return g;
            }
        };

// Pilih factory berdasarkan sumber: 'studio' (default, termasuk 7 id tumpang-tindih),
// 'fauna' (versi pustaka_templet_hewan), atau tanpa sumber = studio dulu lalu fauna.
export function resolveFactory(assetId, source) {
  if (source === 'fauna') return AnimalFactories[assetId];
  if (source === 'studio') return AssetFactories[assetId];
  return AssetFactories[assetId] || AnimalFactories[assetId];
}
