// GENERATED oleh scripts/extract-sources.mjs dari references/ruang_tamu_kerja_minimalis_3d.html.
// Set tunggal ruang tamu + ruang kerja minimalis: tekstur prosedural kanvas dan builder per bagian
// (arsitektur, sofa, meja, lampu, tanaman, rak) disalin apa adanya; helper material/outline diadaptasi
// ke sistem bersama skill (satu gradientMap 3-langkah dan satu outlineMat hull untuk semua aset).
// Lampu titik bawaan builder (floor/desk) dipertahankan pada intensitas bawaannya; mode lighting
// siang/senja/malam file sumber tidak ikut (pengaturan cahaya adegan lewat rig lighting controller).
import * as THREE from 'three';

let scene = null;
let sharedGradientMap = null;
let sharedOutlineMat = null;
let toonGradientMap = null;
const stylizedMaterials = [];
const outlineMeshes = [];
const animatedLeaves = [];
let isToonEnabled = true;
let floorLampLight, deskLampLight, windowGlowLight;
let floorLampBulbMat, deskLampBulbMat, monitorScreenMat;
let sunShaftMesh, sunShaftMat;
let frontWallGroup, rightWallGroup, backWallGroup, leftWallGroup;

export function setRoomMaterials(gradientMap, outlineMat) {
  sharedGradientMap = gradientMap;
  toonGradientMap = gradientMap;
  sharedOutlineMat = outlineMat;
}

function createStylizedMaterial(options) {
  const toonMat = new THREE.MeshToonMaterial({
    color: options.color,
    map: options.map || null,
    gradientMap: sharedGradientMap,
    side: options.side || THREE.FrontSide,
    transparent: options.transparent || false,
    opacity: options.opacity !== undefined ? options.opacity : 1,
  });
  const entry = { toonMat, meshes: [] };
  stylizedMaterials.push(entry);
  return {
    get active() { return toonMat; },
    register(mesh) {
      entry.meshes.push(mesh);
      mesh.material = toonMat;
      return mesh;
    },
  };
}

function addToonOutline(mesh, thickness = 0.018, colorHex = 0x231d19) {
  if (!mesh || !mesh.geometry) return null;
  const outline = new THREE.Mesh(mesh.geometry, sharedOutlineMat);
  outline.userData.isOutline = true;
  outline.userData.noOutline = true;
  outline.visible = isToonEnabled;
  mesh.add(outline);
  outlineMeshes.push(outline);
  return outline;
}

function createParquetTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#9c6b43';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const rows = 16;
        const plankHeight = canvas.height / rows;
        const plankWidth = 256;
        const palette = ['#9b6941', '#a67349', '#8f5e38', '#ad7a50', '#96653e'];

        for (let r = 0; r < rows; r++) {
          const y = r * plankHeight;
          const offset = (r % 2) * (plankWidth * 0.5);

          for (let c = -1; c <= Math.ceil(canvas.width / plankWidth); c++) {
            const x = c * plankWidth + offset;
            const toneIndex = Math.abs(r * 3 + c * 7) % palette.length;
            ctx.fillStyle = palette[toneIndex];
            ctx.fillRect(x, y, plankWidth, plankHeight);

            ctx.strokeStyle = 'rgba(62, 36, 16, 0.18)';
            ctx.lineWidth = 1;
            for (let g = 0; g < 5; g++) {
              const gy = y + ((g + 1) / 6) * plankHeight;
              ctx.beginPath();
              ctx.moveTo(x, gy);
              ctx.bezierCurveTo(
                x + plankWidth * 0.33,
                gy + ((r + c + g) % 2 === 0 ? 2.2 : -2.2),
                x + plankWidth * 0.66,
                gy + ((r + g) % 2 === 0 ? -2.2 : 2.2),
                x + plankWidth,
                gy
              );
              ctx.stroke();
            }

            ctx.strokeStyle = 'rgba(42, 23, 10, 0.45)';
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 0.5, y + 0.5, plankWidth - 1, plankHeight - 1);
          }
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(3, 3);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
      }

      /**
       * Membuat tekstur lukisan dinding abstrak modern bernuansa hangat
       */
      function createArtworkTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 640;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#efe5d6';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = 'rgba(120, 95, 70, 0.04)';
        for (let i = 0; i < 600; i++) {
          ctx.fillRect((i * 73) % canvas.width, (i * 137) % canvas.height, 2, 2);
        }

        ctx.fillStyle = '#c86d44';
        ctx.beginPath();
        ctx.arc(256, 360, 145, Math.PI, 0, false);
        ctx.lineTo(401, 520);
        ctx.lineTo(111, 520);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#e0a94c';
        ctx.beginPath();
        ctx.arc(320, 210, 68, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4f634b';
        ctx.beginPath();
        ctx.roundRect(105, 130, 125, 220, 62);
        ctx.fill();

        ctx.strokeStyle = '#26211d';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(85, 540);
        ctx.lineTo(425, 540);
        ctx.stroke();

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
      }

      /**
       * Membuat tekstur karpet tenun minimalis
       */
      function createRugTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#dfd4c3';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = 'rgba(130, 108, 82, 0.14)';
        for (let y = 0; y < canvas.height; y += 8) {
          ctx.fillRect(0, y, canvas.width, 2);
        }

        ctx.strokeStyle = '#b99c7b';
        ctx.lineWidth = 10;
        ctx.strokeRect(26, 26, canvas.width - 52, canvas.height - 52);

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
      }

      /**
       * Membuat tekstur layar monitor kerja yang menyala lembut
       */
      function createMonitorTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 320;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, '#1e293b');
        grad.addColorStop(1, '#334155');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = 'rgba(248, 250, 252, 0.92)';
        ctx.beginPath();
        ctx.roundRect(42, 42, 270, 236, 12);
        ctx.fill();

        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.roundRect(66, 72, 110, 16, 8);
        ctx.fill();

        ctx.fillStyle = '#cbd5e1';
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.roundRect(66, 108 + i * 28, 210 - i * 18, 10, 5);
          ctx.fill();
        }

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.roundRect(334, 42, 136, 110, 12);
        ctx.fill();

        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.roundRect(334, 168, 136, 110, 12);
        ctx.fill();

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        return texture;
      }

      /**
       * Membangun platform bertingkat (plinth / raised deck) kokoh dengan list/bevel & anak tangga
       * Permukaan atas platform berada di y = 0.0 agar seluruh furnitur berdiri tepat di atasnya.
       */
      function buildPlatformAndArchitecture() {
        const archGroup = new THREE.Group();

        const plinthOuterMat = createStylizedMaterial({
          color: 0x3a322c,
          roughness: 0.72,
          metalness: 0.08
        });
        const plinthTrimMat = createStylizedMaterial({
          color: 0xc89d66,
          roughness: 0.45,
          metalness: 0.25
        });
        const floorMat = createStylizedMaterial({
          color: 0xffffff,
          map: createParquetTexture(),
          roughness: 0.52,
          metalness: 0.05
        });
        const wallMat = createStylizedMaterial({
          color: 0xf4ece1,
          roughness: 0.88,
          metalness: 0.02
        });
        const accentWallMat = createStylizedMaterial({
          color: 0xe8d8c4,
          roughness: 0.86,
          metalness: 0.02
        });
        const trimWoodMat = createStylizedMaterial({
          color: 0x7c5130,
          roughness: 0.55,
          metalness: 0.06
        });
        const frameMat = createStylizedMaterial({
          color: 0x3b2c22,
          roughness: 0.45,
          metalness: 0.12
        });

        const wallHeight = 3.65;
        const roomHalfW = 5.0; // Lebar ruangan 10m (-5 ke +5)
        const roomHalfD = 4.4; // Kedalaman ruangan 8.8m (-4.4 ke +4.4)
        const deckHeight = 0.36;

        // 1. Platform bertingkat utama (dari y = -0.36 hingga y = -0.02, lalu parket di atasnya hingga y = 0.0)
        const lowerPlinth = plinthOuterMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.22, 10.2), plinthOuterMat.active)
        );
        lowerPlinth.position.set(0, -deckHeight + 0.11, 0);
        lowerPlinth.castShadow = true;
        lowerPlinth.receiveShadow = true;
        addToonOutline(lowerPlinth, 0.012);
        archGroup.add(lowerPlinth);

        const upperPlinth = plinthOuterMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(10.85, 0.14, 9.65), plinthOuterMat.active)
        );
        upperPlinth.position.set(0, -deckHeight + 0.22 + 0.07, 0);
        upperPlinth.castShadow = true;
        upperPlinth.receiveShadow = true;
        addToonOutline(upperPlinth, 0.012);
        archGroup.add(upperPlinth);

        // List aksen tepi platform yang rapi
        const plinthLip = plinthTrimMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(10.94, 0.035, 9.74), plinthTrimMat.active)
        );
        plinthLip.position.set(0, -0.018, 0);
        plinthLip.castShadow = true;
        plinthLip.receiveShadow = true;
        archGroup.add(plinthLip);

        // Anak tangga / step masuk menyatu di sisi depan platform (z = +4.82 ke +5.55)
        const step1 = plinthOuterMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.42), plinthOuterMat.active)
        );
        step1.position.set(0.4, -deckHeight + 0.06, roomHalfD + 0.85);
        step1.castShadow = true;
        step1.receiveShadow = true;
        addToonOutline(step1, 0.015);
        archGroup.add(step1);

        const step1Tread = plinthTrimMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.025, 0.45), plinthTrimMat.active)
        );
        step1Tread.position.set(0.4, -deckHeight + 0.125, roomHalfD + 0.85);
        step1Tread.receiveShadow = true;
        archGroup.add(step1Tread);

        const step2 = plinthOuterMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.24, 0.42), plinthOuterMat.active)
        );
        step2.position.set(0.4, -deckHeight + 0.12, roomHalfD + 0.45);
        step2.castShadow = true;
        step2.receiveShadow = true;
        addToonOutline(step2, 0.015);
        archGroup.add(step2);

        const step2Tread = plinthTrimMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.025, 0.45), plinthTrimMat.active)
        );
        step2Tread.position.set(0.4, -deckHeight + 0.245, roomHalfD + 0.45);
        step2Tread.receiveShadow = true;
        archGroup.add(step2Tread);

        // Lantai kayu parket di atas platform (permukaan atas persis di y = 0.0)
        const floorMesh = floorMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(10.24, 0.04, 9.04), floorMat.active)
        );
        floorMesh.position.set(0, -0.02, 0);
        floorMesh.receiveShadow = true;
        archGroup.add(floorMesh);

        // 2. DINDING BELAKANG (z = -roomHalfD)
        backWallGroup = new THREE.Group();
        const backWall = wallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(roomHalfW * 2 + 0.24, wallHeight, 0.24), wallMat.active)
        );
        backWall.position.set(0, wallHeight / 2, -roomHalfD);
        backWall.castShadow = true;
        backWall.receiveShadow = true;
        backWallGroup.add(backWall);

        const backBaseboard = trimWoodMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(roomHalfW * 2, 0.14, 0.04), trimWoodMat.active)
        );
        backBaseboard.position.set(0, 0.07, -roomHalfD + 0.13);
        backBaseboard.receiveShadow = true;
        backWallGroup.add(backBaseboard);
        archGroup.add(backWallGroup);

        // 3. DINDING KIRI (x = -roomHalfW) dengan bukaan jendela besar
        leftWallGroup = new THREE.Group();
        const winStartZ = -1.65;
        const winEndZ = 2.15;
        const winWidth = winEndZ - winStartZ;
        const winBottomY = 0.85;
        const winTopY = 3.05;
        const winHeight = winTopY - winBottomY;

        const lowerWall = accentWallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.26, winBottomY, roomHalfD * 2), accentWallMat.active)
        );
        lowerWall.position.set(-roomHalfW, winBottomY / 2, 0);
        lowerWall.castShadow = true;
        lowerWall.receiveShadow = true;
        leftWallGroup.add(lowerWall);

        const upperHeight = wallHeight - winTopY;
        const upperWall = accentWallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.26, upperHeight, roomHalfD * 2), accentWallMat.active)
        );
        upperWall.position.set(-roomHalfW, winTopY + upperHeight / 2, 0);
        upperWall.castShadow = true;
        upperWall.receiveShadow = true;
        leftWallGroup.add(upperWall);

        const pillarBackLen = winStartZ - -roomHalfD;
        const pillarBack = accentWallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.26, winHeight, pillarBackLen), accentWallMat.active)
        );
        pillarBack.position.set(-roomHalfW, winBottomY + winHeight / 2, -roomHalfD + pillarBackLen / 2);
        pillarBack.castShadow = true;
        pillarBack.receiveShadow = true;
        leftWallGroup.add(pillarBack);

        const pillarFrontLen = roomHalfD - winEndZ;
        const pillarFront = accentWallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.26, winHeight, pillarFrontLen), accentWallMat.active)
        );
        pillarFront.position.set(-roomHalfW, winBottomY + winHeight / 2, winEndZ + pillarFrontLen / 2);
        pillarFront.castShadow = true;
        pillarFront.receiveShadow = true;
        leftWallGroup.add(pillarFront);

        // Ambang & bingkai jendela
        const sill = trimWoodMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, winWidth + 0.12), trimWoodMat.active)
        );
        sill.position.set(-roomHalfW + 0.03, winBottomY, (winStartZ + winEndZ) / 2);
        sill.castShadow = true;
        sill.receiveShadow = true;
        leftWallGroup.add(sill);

        const topFrame = frameMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, winWidth), frameMat.active)
        );
        topFrame.position.set(-roomHalfW, winTopY - 0.035, (winStartZ + winEndZ) / 2);
        topFrame.castShadow = true;
        leftWallGroup.add(topFrame);

        const bottomFrame = frameMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, winWidth), frameMat.active)
        );
        bottomFrame.position.set(-roomHalfW, winBottomY + 0.065, (winStartZ + winEndZ) / 2);
        bottomFrame.castShadow = true;
        leftWallGroup.add(bottomFrame);

        const mullionPositions = [winStartZ + 0.035, (winStartZ + winEndZ) / 2, winEndZ - 0.035];
        mullionPositions.forEach((zPos, idx) => {
          const isOuter = idx === 0 || idx === mullionPositions.length - 1;
          const mullion = frameMat.register(
            new THREE.Mesh(
              new THREE.BoxGeometry(0.12, winHeight - 0.12, isOuter ? 0.07 : 0.045),
              frameMat.active
            )
          );
          mullion.position.set(-roomHalfW, winBottomY + winHeight / 2, zPos);
          mullion.castShadow = true;
          mullion.receiveShadow = true;
          leftWallGroup.add(mullion);
        });

        const transom = frameMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, winWidth - 0.1), frameMat.active)
        );
        transom.position.set(-roomHalfW, winBottomY + winHeight * 0.58, (winStartZ + winEndZ) / 2);
        transom.castShadow = true;
        leftWallGroup.add(transom);

        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0xeaf6ff,
          transparent: true,
          opacity: 0.22,
          roughness: 0.08,
          metalness: 0.05,
          side: THREE.DoubleSide
        });
        const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(winWidth - 0.08, winHeight - 0.12), glassMat);
        glassPane.rotation.y = Math.PI / 2;
        glassPane.position.set(-roomHalfW, winBottomY + winHeight / 2, (winStartZ + winEndZ) / 2);
        leftWallGroup.add(glassPane);

        const windowBackPane = new THREE.Mesh(
          new THREE.PlaneGeometry(winWidth * 1.4, winHeight * 1.3),
          new THREE.MeshBasicMaterial({ color: 0xfff4d6, side: THREE.DoubleSide })
        );
        windowBackPane.rotation.y = Math.PI / 2;
        windowBackPane.position.set(-roomHalfW - 1.2, winBottomY + winHeight / 2 + 0.1, (winStartZ + winEndZ) / 2);
        leftWallGroup.add(windowBackPane);

        archGroup.add(leftWallGroup);

        // 4. DINDING KANAN (x = +roomHalfW) dengan panel aksen vertikal & lis bawah
        rightWallGroup = new THREE.Group();
        const rightWall = wallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.24, wallHeight, roomHalfD * 2 + 0.24), wallMat.active)
        );
        rightWall.position.set(roomHalfW, wallHeight / 2, 0);
        rightWall.castShadow = true;
        rightWall.receiveShadow = true;
        rightWallGroup.add(rightWall);

        const rightBaseboard = trimWoodMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, roomHalfD * 2), trimWoodMat.active)
        );
        rightBaseboard.position.set(roomHalfW - 0.13, 0.07, 0);
        rightBaseboard.receiveShadow = true;
        rightWallGroup.add(rightBaseboard);

        // Panel dekoratif di dinding kanan
        for (let p = 0; p < 3; p++) {
          const panel = accentWallMat.register(
            new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.85, 1.45), accentWallMat.active)
          );
          panel.position.set(roomHalfW - 0.13, 1.45, -2.1 + p * 1.9);
          panel.receiveShadow = true;
          rightWallGroup.add(panel);
        }
        archGroup.add(rightWallGroup);

        // 5. DINDING DEPAN (z = +roomHalfD) dengan bukaan pintu akses menuju anak tangga
        frontWallGroup = new THREE.Group();
        const doorCenterX = 0.4;
        const doorWidth = 1.45;
        const doorHeight = 2.35;
        const doorLeftX = doorCenterX - doorWidth / 2;
        const doorRightX = doorCenterX + doorWidth / 2;

        // Segmen kiri dinding depan
        const frontLeftLen = doorLeftX - -roomHalfW;
        const frontLeftWall = wallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(frontLeftLen, wallHeight, 0.24), wallMat.active)
        );
        frontLeftWall.position.set(-roomHalfW + frontLeftLen / 2, wallHeight / 2, roomHalfD);
        frontLeftWall.castShadow = true;
        frontLeftWall.receiveShadow = true;
        frontWallGroup.add(frontLeftWall);

        // Segmen kanan dinding depan
        const frontRightLen = roomHalfW - doorRightX;
        const frontRightWall = wallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(frontRightLen, wallHeight, 0.24), wallMat.active)
        );
        frontRightWall.position.set(doorRightX + frontRightLen / 2, wallHeight / 2, roomHalfD);
        frontRightWall.castShadow = true;
        frontRightWall.receiveShadow = true;
        frontWallGroup.add(frontRightWall);

        // Bagian atas bukaan pintu (lintel)
        const frontTopHeight = wallHeight - doorHeight;
        const frontTopWall = wallMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(doorWidth, frontTopHeight, 0.24), wallMat.active)
        );
        frontTopWall.position.set(doorCenterX, doorHeight + frontTopHeight / 2, roomHalfD);
        frontTopWall.castShadow = true;
        frontTopWall.receiveShadow = true;
        frontWallGroup.add(frontTopWall);

        // Kusen bukaan pintu yang rapi
        const doorPostLeft = frameMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.08, doorHeight, 0.28), frameMat.active)
        );
        doorPostLeft.position.set(doorLeftX + 0.04, doorHeight / 2, roomHalfD);
        doorPostLeft.castShadow = true;
        frontWallGroup.add(doorPostLeft);

        const doorPostRight = frameMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.08, doorHeight, 0.28), frameMat.active)
        );
        doorPostRight.position.set(doorRightX - 0.04, doorHeight / 2, roomHalfD);
        doorPostRight.castShadow = true;
        frontWallGroup.add(doorPostRight);

        const doorHeader = frameMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(doorWidth + 0.08, 0.08, 0.28), frameMat.active)
        );
        doorHeader.position.set(doorCenterX, doorHeight - 0.04, roomHalfD);
        doorHeader.castShadow = true;
        frontWallGroup.add(doorHeader);

        const frontBaseboardLeft = trimWoodMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(frontLeftLen, 0.14, 0.04), trimWoodMat.active)
        );
        frontBaseboardLeft.position.set(-roomHalfW + frontLeftLen / 2, 0.07, roomHalfD - 0.13);
        frontWallGroup.add(frontBaseboardLeft);

        const frontBaseboardRight = trimWoodMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(frontRightLen, 0.14, 0.04), trimWoodMat.active)
        );
        frontBaseboardRight.position.set(doorRightX + frontRightLen / 2, 0.07, roomHalfD - 0.13);
        frontWallGroup.add(frontBaseboardRight);

        archGroup.add(frontWallGroup);

        // Berkas cahaya matahari volumetrik halus dari jendela
        const shaftGeo = new THREE.BoxGeometry(6.2, 2.0, winWidth * 0.88);
        sunShaftMat = new THREE.MeshBasicMaterial({
          color: 0xfff3cf,
          transparent: true,
          opacity: 0.09,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide
        });
        sunShaftMesh = new THREE.Mesh(shaftGeo, sunShaftMat);
        sunShaftMesh.position.set(-1.7, 1.45, (winStartZ + winEndZ) / 2);
        sunShaftMesh.rotation.z = -0.22;
        archGroup.add(sunShaftMesh);

        // Karpet tenun area ruang tamu
        const rugMat = createStylizedMaterial({
          color: 0xffffff,
          map: createRugTexture(),
          roughness: 0.92,
          metalness: 0.0
        });
        const rug = rugMat.register(new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.025, 2.8), rugMat.active));
        rug.position.set(-0.6, 0.0125, 1.35);
        rug.receiveShadow = true;
        archGroup.add(rug);

        scene.add(archGroup);
      }

      /**
       * Membangun sofa modern & kursi santai di area ruang tamu
       */
      function buildSofaAndLounge() {
        const sofaGroup = new THREE.Group();

        const fabricMat = createStylizedMaterial({ color: 0xc87d55, roughness: 0.88 });
        const cushionMat = createStylizedMaterial({ color: 0xd48b63, roughness: 0.85 });
        const legWoodMat = createStylizedMaterial({ color: 0x4a2e1b, roughness: 0.5 });
        const pillowCreamMat = createStylizedMaterial({ color: 0xf2e8d9, roughness: 0.86 });
        const pillowOliveMat = createStylizedMaterial({ color: 0x5d7052, roughness: 0.86 });

        sofaGroup.position.set(-1.35, 0, 2.35);
        sofaGroup.rotation.y = Math.PI;

        const sofaW = 2.55;
        const sofaD = 0.95;

        const legPositions = [
          [-sofaW / 2 + 0.14, 0.08, -sofaD / 2 + 0.14],
          [sofaW / 2 - 0.14, 0.08, -sofaD / 2 + 0.14],
          [-sofaW / 2 + 0.14, 0.08, sofaD / 2 - 0.14],
          [sofaW / 2 - 0.14, 0.08, sofaD / 2 - 0.14]
        ];
        legPositions.forEach(([lx, ly, lz]) => {
          const leg = legWoodMat.register(
            new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.16, 12), legWoodMat.active)
          );
          leg.position.set(lx, ly, lz);
          leg.castShadow = true;
          sofaGroup.add(leg);
        });

        const base = fabricMat.register(new THREE.Mesh(new THREE.BoxGeometry(sofaW, 0.24, sofaD), fabricMat.active));
        base.position.set(0, 0.28, 0);
        base.castShadow = true;
        base.receiveShadow = true;
        addToonOutline(base, 0.014);
        sofaGroup.add(base);

        const backrest = fabricMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(sofaW, 0.52, 0.22), fabricMat.active)
        );
        backrest.position.set(0, 0.56, sofaD / 2 - 0.11);
        backrest.castShadow = true;
        backrest.receiveShadow = true;
        addToonOutline(backrest, 0.014);
        sofaGroup.add(backrest);

        [-1, 1].forEach((dir) => {
          const arm = fabricMat.register(
            new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.42, sofaD), fabricMat.active)
          );
          arm.position.set(dir * (sofaW / 2 - 0.1), 0.48, 0);
          arm.castShadow = true;
          arm.receiveShadow = true;
          addToonOutline(arm, 0.014);
          sofaGroup.add(arm);
        });

        for (let i = -1; i <= 1; i++) {
          const seatCushion = cushionMat.register(
            new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.16, sofaD - 0.26), cushionMat.active)
          );
          seatCushion.position.set(i * 0.72, 0.47, -0.06);
          seatCushion.castShadow = true;
          seatCushion.receiveShadow = true;
          sofaGroup.add(seatCushion);

          const backCushion = cushionMat.register(
            new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.34, 0.16), cushionMat.active)
          );
          backCushion.position.set(i * 0.72, 0.68, sofaD / 2 - 0.27);
          backCushion.rotation.x = -0.14;
          backCushion.castShadow = true;
          backCushion.receiveShadow = true;
          sofaGroup.add(backCushion);
        }

        const p1 = pillowCreamMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.14), pillowCreamMat.active)
        );
        p1.position.set(-0.92, 0.68, sofaD / 2 - 0.34);
        p1.rotation.set(-0.2, 0.28, -0.12);
        p1.castShadow = true;
        sofaGroup.add(p1);

        const p2 = pillowOliveMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.14), pillowOliveMat.active)
        );
        p2.position.set(0.92, 0.67, sofaD / 2 - 0.34);
        p2.rotation.set(-0.2, -0.32, 0.12);
        p2.castShadow = true;
        sofaGroup.add(p2);

        scene.add(sofaGroup);

        // Kursi aksen di sisi kanan ruang tamu
        const chairGroup = new THREE.Group();
        chairGroup.position.set(1.65, 0, 1.35);
        chairGroup.rotation.y = -0.65;

        const chairSeat = pillowCreamMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.74), pillowCreamMat.active)
        );
        chairSeat.position.set(0, 0.42, 0);
        chairSeat.castShadow = true;
        chairSeat.receiveShadow = true;
        addToonOutline(chairSeat, 0.015);
        chairGroup.add(chairSeat);

        const chairBack = pillowCreamMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.16), pillowCreamMat.active)
        );
        chairBack.position.set(0, 0.66, 0.29);
        chairBack.rotation.x = -0.12;
        chairBack.castShadow = true;
        chairBack.receiveShadow = true;
        addToonOutline(chairBack, 0.015);
        chairGroup.add(chairBack);

        [
          [-0.31, 0.17, -0.29],
          [0.31, 0.17, -0.29],
          [-0.31, 0.17, 0.29],
          [0.31, 0.17, 0.29]
        ].forEach(([x, y, z]) => {
          const cLeg = legWoodMat.register(
            new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.34, 10), legWoodMat.active)
          );
          cLeg.position.set(x, y, z);
          cLeg.castShadow = true;
          chairGroup.add(cLeg);
        });

        scene.add(chairGroup);
      }

      /**
       * Membangun meja kopi & meja kerja minimalis lengkap dengan monitor
       */
      function buildTables() {
        const woodTopMat = createStylizedMaterial({ color: 0x8b5a36, roughness: 0.45 });
        const darkMetalMat = createStylizedMaterial({ color: 0x262626, roughness: 0.35, metalness: 0.75 });
        const ceramicMat = createStylizedMaterial({ color: 0xe8dfd1, roughness: 0.32 });
        const drawerMat = createStylizedMaterial({ color: 0x764b2c, roughness: 0.55 });
        const bookMat = createStylizedMaterial({ color: 0x4f634b, roughness: 0.7 });
        const chairClothMat = createStylizedMaterial({ color: 0x3f4e4f, roughness: 0.78 });

        // Meja Kopi
        const coffeeTable = new THREE.Group();
        coffeeTable.position.set(-0.95, 0, 1.05);

        const topBoard = woodTopMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.055, 0.72), woodTopMat.active)
        );
        topBoard.position.set(0, 0.41, 0);
        topBoard.castShadow = true;
        topBoard.receiveShadow = true;
        addToonOutline(topBoard, 0.015);
        coffeeTable.add(topBoard);

        const lowerShelf = woodTopMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.03, 0.58), woodTopMat.active)
        );
        lowerShelf.position.set(0, 0.16, 0);
        lowerShelf.castShadow = true;
        lowerShelf.receiveShadow = true;
        coffeeTable.add(lowerShelf);

        [
          [-0.58, 0.2, -0.29],
          [0.58, 0.2, -0.29],
          [-0.58, 0.2, 0.29],
          [0.58, 0.2, 0.29]
        ].forEach(([x, y, z]) => {
          const leg = darkMetalMat.register(
            new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.4, 0.04), darkMetalMat.active)
          );
          leg.position.set(x, y, z);
          leg.castShadow = true;
          coffeeTable.add(leg);
        });

        const tray = ceramicMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.02, 24), ceramicMat.active)
        );
        tray.position.set(0.26, 0.448, 0.06);
        tray.castShadow = true;
        tray.receiveShadow = true;
        coffeeTable.add(tray);

        const mug = woodTopMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.042, 0.09, 18), woodTopMat.active)
        );
        mug.position.set(0.26, 0.502, 0.06);
        mug.castShadow = true;
        coffeeTable.add(mug);

        const book = bookMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.032, 0.21), bookMat.active)
        );
        book.position.set(-0.24, 0.453, -0.05);
        book.rotation.y = 0.24;
        book.castShadow = true;
        coffeeTable.add(book);

        scene.add(coffeeTable);

        // Meja Kerja Minimalis
        const deskGroup = new THREE.Group();
        deskGroup.position.set(-2.35, 0, -3.35);

        const deskTop = woodTopMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.055, 0.82), woodTopMat.active)
        );
        deskTop.position.set(0, 0.76, 0);
        deskTop.castShadow = true;
        deskTop.receiveShadow = true;
        addToonOutline(deskTop, 0.015);
        deskGroup.add(deskTop);

        const drawerUnit = drawerMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.62, 0.72), drawerMat.active)
        );
        drawerUnit.position.set(0.64, 0.42, 0.02);
        drawerUnit.castShadow = true;
        drawerUnit.receiveShadow = true;
        addToonOutline(drawerUnit, 0.015);
        deskGroup.add(drawerUnit);

        [
          [-0.82, 0.365, -0.32],
          [-0.82, 0.365, 0.32],
          [0.86, 0.365, -0.32],
          [0.86, 0.365, 0.32]
        ].forEach(([x, y, z]) => {
          const dLeg = darkMetalMat.register(
            new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.73, 0.045), darkMetalMat.active)
          );
          dLeg.position.set(x, y, z);
          dLeg.castShadow = true;
          deskGroup.add(dLeg);
        });

        const monitorStandBase = darkMetalMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.015, 0.18), darkMetalMat.active)
        );
        monitorStandBase.position.set(-0.18, 0.795, -0.14);
        monitorStandBase.castShadow = true;
        deskGroup.add(monitorStandBase);

        const monitorNeck = darkMetalMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.24, 0.03), darkMetalMat.active)
        );
        monitorNeck.position.set(-0.18, 0.91, -0.18);
        monitorNeck.castShadow = true;
        deskGroup.add(monitorNeck);

        const monitorBezel = darkMetalMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.46, 0.035), darkMetalMat.active)
        );
        monitorBezel.position.set(-0.18, 1.12, -0.14);
        monitorBezel.rotation.y = 0.14;
        monitorBezel.castShadow = true;
        addToonOutline(monitorBezel, 0.015);
        deskGroup.add(monitorBezel);

        monitorScreenMat = new THREE.MeshStandardMaterial({
          map: createMonitorTexture(),
          emissiveMap: createMonitorTexture(),
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.42,
          roughness: 0.2
        });
        const monitorScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.73, 0.41), monitorScreenMat);
        monitorScreen.position.set(-0.175, 1.12, -0.121);
        monitorScreen.rotation.y = 0.14;
        deskGroup.add(monitorScreen);

        const keyboard = ceramicMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.015, 0.13), ceramicMat.active)
        );
        keyboard.position.set(-0.18, 0.795, 0.12);
        keyboard.rotation.y = 0.14;
        keyboard.castShadow = true;
        deskGroup.add(keyboard);

        const mouse = ceramicMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.025, 0.095), ceramicMat.active)
        );
        mouse.position.set(0.14, 0.8, 0.14);
        mouse.castShadow = true;
        deskGroup.add(mouse);

        const officeChair = new THREE.Group();
        officeChair.position.set(-0.15, 0, 0.72);
        officeChair.rotation.y = 2.85;

        const ocSeat = chairClothMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.08, 0.5), chairClothMat.active)
        );
        ocSeat.position.set(0, 0.46, 0);
        ocSeat.castShadow = true;
        officeChair.add(ocSeat);

        const ocBack = chairClothMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 0.06), chairClothMat.active)
        );
        ocBack.position.set(0, 0.68, 0.22);
        ocBack.rotation.x = -0.15;
        ocBack.castShadow = true;
        officeChair.add(ocBack);

        const ocStem = darkMetalMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 12), darkMetalMat.active)
        );
        ocStem.position.set(0, 0.22, 0);
        ocStem.castShadow = true;
        officeChair.add(ocStem);

        for (let k = 0; k < 4; k++) {
          const angle = (k * Math.PI) / 2 + Math.PI / 4;
          const baseArm = darkMetalMat.register(
            new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.03), darkMetalMat.active)
          );
          baseArm.position.set(Math.cos(angle) * 0.15, 0.04, Math.sin(angle) * 0.15);
          baseArm.rotation.y = -angle;
          baseArm.castShadow = true;
          officeChair.add(baseArm);
        }

        deskGroup.add(officeChair);
        scene.add(deskGroup);
      }

      /**
       * Membangun lampu lantai hangat & lampu meja kerja dengan PointLight
       */
      function buildLamps() {
        const brassMat = createStylizedMaterial({ color: 0xc59b52, roughness: 0.32, metalness: 0.82 });
        const darkBaseMat = createStylizedMaterial({ color: 0x24211e, roughness: 0.4, metalness: 0.7 });
        const shadeMat = createStylizedMaterial({
          color: 0xf6ebd9,
          roughness: 0.75,
          side: THREE.DoubleSide
        });

        floorLampBulbMat = new THREE.MeshStandardMaterial({
          color: 0xfff3d1,
          emissive: new THREE.Color(0xffb347),
          emissiveIntensity: 0.4,
          roughness: 0.2
        });

        const floorLampGroup = new THREE.Group();
        floorLampGroup.position.set(-3.35, 0, 2.55);

        const flBase = darkBaseMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.04, 24), darkBaseMat.active)
        );
        flBase.position.set(0, 0.02, 0);
        flBase.castShadow = true;
        flBase.receiveShadow = true;
        floorLampGroup.add(flBase);

        const flPole = brassMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 1.62, 16), brassMat.active)
        );
        flPole.position.set(0, 0.83, 0);
        flPole.castShadow = true;
        floorLampGroup.add(flPole);

        const flShade = shadeMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 0.34, 28, 1, true), shadeMat.active)
        );
        flShade.position.set(0, 1.68, 0);
        flShade.castShadow = true;
        addToonOutline(flShade, 0.015);
        floorLampGroup.add(flShade);

        const flBulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), floorLampBulbMat);
        flBulb.position.set(0, 1.64, 0);
        floorLampGroup.add(flBulb);

        floorLampLight = new THREE.PointLight(0xffad52, 0.35, 9.5, 1.6);
        floorLampLight.position.set(0, 1.62, 0);
        floorLampLight.castShadow = true;
        floorLampLight.shadow.mapSize.width = 1024;
        floorLampLight.shadow.mapSize.height = 1024;
        floorLampLight.shadow.bias = -0.0008;
        floorLampGroup.add(floorLampLight);

        scene.add(floorLampGroup);

        deskLampBulbMat = new THREE.MeshStandardMaterial({
          color: 0xfff3d1,
          emissive: new THREE.Color(0xffb347),
          emissiveIntensity: 0.4,
          roughness: 0.2
        });

        const deskLampGroup = new THREE.Group();
        deskLampGroup.position.set(-3.08, 0.7875, -3.25);

        const dlBase = brassMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.025, 20), brassMat.active)
        );
        dlBase.position.set(0, 0.0125, 0);
        dlBase.castShadow = true;
        deskLampGroup.add(dlBase);

        const dlArm = brassMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 12), brassMat.active)
        );
        dlArm.position.set(0.04, 0.19, 0.02);
        dlArm.rotation.z = -0.22;
        dlArm.castShadow = true;
        deskLampGroup.add(dlArm);

        const dlHead = brassMat.register(
          new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.14, 24, 1, true), brassMat.active)
        );
        dlHead.position.set(0.11, 0.36, 0.04);
        dlHead.rotation.z = 0.55;
        dlHead.castShadow = true;
        deskLampGroup.add(dlHead);

        const dlBulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), deskLampBulbMat);
        dlBulb.position.set(0.13, 0.32, 0.045);
        deskLampGroup.add(dlBulb);

        deskLampLight = new THREE.PointLight(0xffb45c, 0.2, 6.0, 1.7);
        deskLampLight.position.set(0.14, 0.3, 0.05);
        deskLampGroup.add(deskLampLight);

        scene.add(deskLampGroup);
      }

      /**
       * Membangun tanaman hias pot dengan daun yang berayun halus
       */
      function buildPlants() {
        const potTerracottaMat = createStylizedMaterial({ color: 0xb85d3b, roughness: 0.78 });
        const potCeramicMat = createStylizedMaterial({ color: 0xe6ddd0, roughness: 0.4 });
        const soilMat = createStylizedMaterial({ color: 0x3b281c, roughness: 0.95 });
        const leafMatA = createStylizedMaterial({
          color: 0x3f623b,
          roughness: 0.52,
          side: THREE.DoubleSide
        });
        const leafMatB = createStylizedMaterial({
          color: 0x527a4b,
          roughness: 0.48,
          side: THREE.DoubleSide
        });

        const floorPlant = new THREE.Group();
        floorPlant.position.set(-4.15, 0, -3.55);

        const potMesh = potTerracottaMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.52, 24), potTerracottaMat.active)
        );
        potMesh.position.set(0, 0.26, 0);
        potMesh.castShadow = true;
        potMesh.receiveShadow = true;
        addToonOutline(potMesh, 0.015);
        floorPlant.add(potMesh);

        const soilMesh = soilMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 20), soilMat.active)
        );
        soilMesh.position.set(0, 0.51, 0);
        floorPlant.add(soilMesh);

        const leafGroup = new THREE.Group();
        leafGroup.position.set(0, 0.52, 0);
        floorPlant.add(leafGroup);

        for (let i = 0; i < 11; i++) {
          const angle = (i / 11) * Math.PI * 2 + (i % 2) * 0.25;
          const heightScale = 0.65 + (i % 4) * 0.22;
          const tilt = 0.35 + (i % 3) * 0.22;

          const stemPivot = new THREE.Group();
          stemPivot.rotation.y = angle;

          const stem = leafMatA.register(
            new THREE.Mesh(
              new THREE.CylinderGeometry(0.012, 0.016, 0.55 * heightScale, 8),
              leafMatA.active
            )
          );
          stem.position.set(0, 0.26 * heightScale, 0.08);
          stem.rotation.x = tilt * 0.5;
          stem.castShadow = true;
          stemPivot.add(stem);

          const chosenLeafMat = i % 2 === 0 ? leafMatA : leafMatB;
          const leaf = chosenLeafMat.register(
            new THREE.Mesh(new THREE.SphereGeometry(0.18 * heightScale, 14, 10), chosenLeafMat.active)
          );
          leaf.scale.set(0.85, 0.14, 1.45);
          leaf.position.set(0, 0.5 * heightScale, 0.18 + tilt * 0.22);
          leaf.rotation.x = tilt;
          leaf.castShadow = true;
          leaf.receiveShadow = true;
          addToonOutline(leaf, 0.02);
          stemPivot.add(leaf);

          leafGroup.add(stemPivot);
        }

        animatedLeaves.push(leafGroup);
        scene.add(floorPlant);

        const deskPlant = new THREE.Group();
        deskPlant.position.set(-1.55, 0.7875, -3.52);

        const smallPot = potCeramicMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.15, 18), potCeramicMat.active)
        );
        smallPot.position.set(0, 0.075, 0);
        smallPot.castShadow = true;
        deskPlant.add(smallPot);

        const smallLeaves = new THREE.Group();
        smallLeaves.position.set(0, 0.15, 0);
        deskPlant.add(smallLeaves);

        for (let j = 0; j < 6; j++) {
          const a = (j / 6) * Math.PI * 2;
          const lMesh = leafMatB.register(
            new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), leafMatB.active)
          );
          lMesh.scale.set(0.75, 0.18, 1.2);
          lMesh.position.set(Math.cos(a) * 0.06, 0.08 + (j % 2) * 0.04, Math.sin(a) * 0.06);
          lMesh.rotation.y = -a;
          lMesh.rotation.z = -0.45;
          lMesh.castShadow = true;
          smallLeaves.add(lMesh);
        }

        animatedLeaves.push(smallLeaves);
        scene.add(deskPlant);
      }

      /**
       * Membangun rak dinding kayu dan bingkai lukisan abstrak modern
       */
      function buildShelfAndArtwork() {
        const shelfWoodMat = createStylizedMaterial({ color: 0x845432, roughness: 0.5 });
        const frameMat = createStylizedMaterial({ color: 0x2b241e, roughness: 0.45, metalness: 0.15 });
        const artMat = createStylizedMaterial({
          color: 0xffffff,
          map: createArtworkTexture(),
          roughness: 0.65
        });
        const vaseMat = createStylizedMaterial({ color: 0xe6ddd0, roughness: 0.35 });
        const boxMat = createStylizedMaterial({ color: 0xc49a6c, roughness: 0.65 });
        const orbMat = createStylizedMaterial({ color: 0x5c7258, roughness: 0.45 });

        const artGroup = new THREE.Group();
        artGroup.position.set(-0.35, 2.02, -4.26);

        const frameOuter = frameMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.46, 0.05), frameMat.active)
        );
        frameOuter.castShadow = true;
        frameOuter.receiveShadow = true;
        addToonOutline(frameOuter, 0.015);
        artGroup.add(frameOuter);

        const artCanvas = artMat.register(
          new THREE.Mesh(new THREE.PlaneGeometry(1.06, 1.34), artMat.active)
        );
        artCanvas.position.set(0, 0, 0.027);
        artGroup.add(artCanvas);

        scene.add(artGroup);

        const shelfGroup = new THREE.Group();
        shelfGroup.position.set(2.15, 1.82, -4.22);

        const board1 = shelfWoodMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.045, 0.28), shelfWoodMat.active)
        );
        board1.position.set(0, 0, 0);
        board1.castShadow = true;
        board1.receiveShadow = true;
        addToonOutline(board1, 0.015);
        shelfGroup.add(board1);

        const board2 = shelfWoodMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.045, 0.26), shelfWoodMat.active)
        );
        board2.position.set(0.1, 0.58, -0.01);
        board2.castShadow = true;
        board2.receiveShadow = true;
        addToonOutline(board2, 0.015);
        shelfGroup.add(board2);

        [-0.65, 0.65].forEach((bx) => {
          const bracket = frameMat.register(
            new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.2, 0.22), frameMat.active)
          );
          bracket.position.set(bx, -0.11, -0.02);
          bracket.castShadow = true;
          shelfGroup.add(bracket);
        });

        const bookColors = [0xc86d44, 0x4f634b, 0xd9a84e, 0x3b4d5e];
        bookColors.forEach((col, idx) => {
          const bMat = createStylizedMaterial({ color: col, roughness: 0.72 });
          const bMesh = bMat.register(new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.24, 0.18), bMat.active));
          bMesh.position.set(-0.55 + idx * 0.062, 0.1425, 0.01);
          bMesh.rotation.z = idx === 3 ? -0.18 : 0;
          if (idx === 3) bMesh.position.x += 0.02;
          bMesh.castShadow = true;
          shelfGroup.add(bMesh);
        });

        const vase = vaseMat.register(
          new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.085, 0.24, 20), vaseMat.active)
        );
        vase.position.set(0.45, 0.1425, 0.01);
        vase.castShadow = true;
        shelfGroup.add(vase);

        const upperBox = boxMat.register(
          new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.2), boxMat.active)
        );
        upperBox.position.set(-0.15, 0.6825, 0);
        upperBox.castShadow = true;
        shelfGroup.add(upperBox);

        const upperOrb = orbMat.register(
          new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), orbMat.active)
        );
        upperOrb.position.set(0.38, 0.6975, 0);
        upperOrb.castShadow = true;
        shelfGroup.add(upperOrb);

        scene.add(shelfGroup);
      }

      /**
       * Menginisialisasi pencahayaan utama, bayangan, dan cahaya ambient/hemisphere
       */

export function buildRuangTamuKerja() {
  const root = new THREE.Group();
  scene = root;
  buildPlatformAndArchitecture();
  buildSofaAndLounge();
  buildTables();
  buildLamps();
  buildPlants();
  buildShelfAndArtwork();
  // Mode cutaway permanen untuk renderer: dinding depan & kanan disembunyikan
  // (di file sumbernya ini toggle UI applyWallVisibility) agar kamera bisa melihat interior.
  if (frontWallGroup) frontWallGroup.visible = false;
  if (rightWallGroup) rightWallGroup.visible = false;
  return root;
}

export function getAnimatedLeaves() {
  return animatedLeaves;
}
