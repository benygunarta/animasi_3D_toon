# Kamera, Timeline & Studio — hasil bedahan `studio_animasi_3d_video_renderer.html`

Sumber: `studio_animasi_3d_video_renderer.html` **versi `(1)`** (255.474 byte, 4.445 baris, SHA-256 `C2B4B809…83B85`; murni tambahan 484 baris dari versi sebelumnya — kategori `ruangan` baru). File studio interaktif lengkap: inspeksi aset + diorama + **mode Studio Animasi** (panggung multi-objek, timeline keyframe, project JSON, render video).
Dokumen ini ringkasan terstruktur; bila ada perbedaan, file HTML yang menang.

## 1. Posisi file ini di skill

- File ini **superseded parsial** pustaka aset: katalognya kini **57 aset** (kendaraan 7, hewan 10, pohon 12 — bertambah `awan_kartun` & `awan_badai`, bangunan 4, **ruangan 11** (versi `(1)` — set komposit, lihat §1.1), **perabot 10** — sofa, tempat tidur, meja makan, dapur, kulkas, TV, lemari, meja belajar PC, mesin cuci, kipas+lampu — lapangan 3), dan semua factory ditulis ulang ringkas bergaya arrow (`id: (color, accent) => {...}`, memakai helper `makeMesh`) — geometri `id` yang sama **dapat berbeda** dari `pustaka_aset…(1).html`.
- Aturan sumber kebenaran: untuk **23 `id` baru** (`awan_*`, semua `perabot/*`, semua `set_*` ruangan) hanya ada di file ini. Untuk 34 `id` lama, pustaka `(1)` tetap kanonis untuk ekstraksi kode; **jangan mencampur dua implementasi factory untuk `id` yang sama dalam satu project**.
- Peran file ini di skill kita: **kanonis untuk kamera/timeline/studio** (§2–5). Perbedaan nilai yang harus diseragamkan ke karakter: file ini memakai gradient langkah pertama `90` dan `outlineThickness` default `0.03`; skill mengunci nilai karakter (`85, 195, 255` dan `0.032`) dengan satu `gradientMap`/`outlineMat` bersama.

### 1.1 Kategori `ruangan` (versi `(1)`) — 11 set komposit

Tambahan murni 484 baris: tombol kategori `ruangan`, 11 entri katalog, dan 11 factory arrow `set_*`. Semuanya `colorable: true` (parameter `(color, accent)`), dibangun dengan helper `makeMesh` yang sama, dan dirancang sebagai **diorama ruangan cutaway** (dinding L / terbuka ke kamera) agar interiornya terlihat.

| `id` | Nama | Warna default (primer/aksen) | camDist | Isi khas |
|---|---|---|---|---|
| `set_minimarket` | Set Minimarket Modern | `#2563eb` / `#ef4444` | 14 | lantai+dinding L, papan nama, 2 kulkas kaca, 3 rak gondola berisi produk warna-warni, meja kasir+POS |
| `set_sekolah` | Set Gedung Sekolah & Halaman | `#fef3c7` / `#dc2626` | 18 | gedung 2 lantai, halaman, tiang bendera Merah Putih (satu-satunya set baru dengan `animFn` sendiri — kibaran bendera) |
| `set_ruang_kelas` | Set Ruang Kelas Belajar | `#e2e8f0` / `#15803d` | 13 | papan tulis, meja guru, 6 set meja-kursi siswa |
| `set_ruang_guru` | Set Ruang Guru & Arsip | `#f1f5f9` / `#0284c7` | 13 | meja bersekat + komputer, berkas, lemari arsip, dispenser |
| `set_kamar_tidur` | Set Kamar Tidur Lengkap | `#bae6fd` / `#f43f5e` | 12 | **komposit**: merakit `tempat_tidur` + `lemari_pakaian` + `meja_belajar_pc` + karpet/dinding sendiri |
| `set_ruang_tamu` | Set Ruang Tamu & TV | `#fef3c7` / `#3b82f6` | 12 | **komposit**: `sofa_ruang_tamu` + `tv_kabinet` + `kipas_lampu_lantai`; `animFn` kipas diadopsi menjadi `animFn` set |
| `set_dapur_makan` | Set Dapur & Ruang Makan | `#f8fafc` / `#0d9488` | 12.5 | **komposit**: `set_dapur` + `kulkas_dua_pintu` + `meja_makan_set` |
| `set_toko` | Set Toko Ritel / Kelontong | `#f97316` / `#facc15` | 12.5 | kanopi bergaris 2 warna, etalase kaca, rak pajangan, meja kasir |
| `set_warung` | Set Warung Makan / Warkop | `#16a34a` / `#facc15` | 12 | etalase lauk, gerobak/kompor, meja panjang, bangku kayu, banner |
| `set_kantor` | Set Ruang Kantor Modern | `#e2e8f0` / `#4f46e5` | 14 | meja rapat kaca, kursi putar, kubikel, papan grafik |
| `set_kuburan` | Set Pemakaman / Kuburan & Beringin | `#365314` / `#94a3b8` | 15 | pagar, **komposit** `pohon_beringin` (animasi goyangnya diadopsi), deretan batu nisan beragam, lentera emissive |

Aturan ekstraksi: set yang bersifat komposit memanggil factory lain lewat `AssetFactories.*` — salinan `.toString()` satu factory dari modal kode **tidak cukup** untuk set-set itu; bawalah factory dependensinya (atau seluruh `AssetFactories` file ini) ke project. Animasi internal hanya diteruskan pada `set_ruang_tamu` (kipas) dan `set_kuburan` (beringin); set komposit lain statis walau komponennya punya `animFn` sendiri.

## 2. Kamera — sistemnya keyframe track (bukan preset sudut bernama)

File ini **tidak mendefinisikan preset sudut kamera bernama**. Kamera digerakkan dengan merekam posisi+target `OrbitControls` pada detik timeline lalu menginterpolasinya:

- Format keyframe kamera: `{ time, pos: [x,y,z], target: [x,y,z] }`. `recordCameraKeyframe()` membaca `camera.position` & `controls.target` saat ini pada `timelineTime` (dibulatkan 2 desimal); keyframe dalam `< 0.08s` dari yang ada **menimpa**, sisanya disisipkan terurut. Hal yang sama untuk keyframe objek (§3).
- `evaluateTrack(keyframes, t)`: di luar rentang = keyframe pertama/terakhir (clamp); di dalam rentang, tiap array di-lerp dengan `smoothStep(alpha) = alpha²(3−2alpha)` (ease-in-out halus, nol kecepatan di kedua ujung — gerakan mendekati keyframe melambat berhenti, bukan cut).
- `applyStudioTimelineAt(t)`: bila sakelar **Ikuti Kamera** (`#toggle-cam-track`, default aktif) dan track tidak kosong — `camera.position.set(...pos)`, `controls.target.set(...target)`, `controls.update()`. Fungsi ini murni fungsi `t`: inilah bagian yang diadopsi pipeline kita (render per frame memanggilnya dengan `t = frame/fps`).
- Kamera dasar file: `PerspectiveCamera(45, aspect, 0.1, 300)`, posisi awal `(8, 6, 9)`; OrbitControls damping `0.06`, `maxPolarAngle = π/2 − 0.03`, jarak `2.5–85`. Framing inspeksi satu aset (`loadSingleAsset(resetCam)`) menempatkan kamera di `(0.9d, 0.65d, 1.05d)` menarget `(0, 0.16d, 0)` dengan `d = camDist` aset — berguna sebagai patokan jarak awal per aset.
- Contoh adegan bawaan (`loadSampleAnimationScene`, durasi 8s): kamera bergerak lateral melintasi dari `(13, 8.5, 14)` (t=0) → `(2, 6.5, 15)` (t=4) → `(−11, 8, 13)` (t=8), target tetap `(0, 1.5, 0)` — yaitu **truck/pan menyamping dengan target terkunci di tengah**, jenis gerakan kamera utama yang dicontohkan file ini.

### Kerangka preset shot 9:16 untuk produksi kita (aturan skill — diturunkan, WAJIB divalidasi stills)

Karena file sumber tidak punya preset sudut, skill ini menetapkan preset berikut di atas mekanisme keyframe di atas. `H` = tinggi total karakter terpasang di scene; FOV vertikal `45°` ⇒ tinggi frame pada bidang subjek ≈ `0.83 × jarak kamera`; lebar frame 9:16 ≈ `0.47 × jarak`. Sudut dinyatakan sebagai posisi kamera relatif target.

| Preset | Tinggi frame | Target (y) | Jarak ≈ | Posisi tipikal | Pakai untuk |
|---|---|---|---|---|---|
| `CUT_CLOSEUP_TALK` | 0.45H | 0.78H | 0.55H | depan, yaw ±12°, setinggi mata (y≈target) | bicara/lip-sync, reaksi wajah |
| `CUT_TALK_MEDIUM` | 0.95H | 0.58H | 1.15H | depan 3/4, yaw 15–25°, y≈target+0.05H | default dialog — gestur tangan terlihat |
| `CUT_FULL_WALK` | 1.35H | 0.50H | 1.6H | samping murni (yaw ±90° dari arah jalan), y≈0.55H | walk — kaki & ground contact terbaca |
| `CUT_TWO_SHOT` | 1.1H | 0.55H | 1.3H | depan 3/4, kedua karakter di sepertiga kiri-kanan | percakapan dua orang |
| `CUT_WIDE_SCENE` | 3–5H | 0.5H | 3.6–6H | depan 3/4 agak tinggi (+0.2H) | establishing diorama/landscape |
| `CUT_HIGH_DETAIL` | sesuai aset | tengah aset | dari `camDist` aset | diagonal `(0.9d, 0.65d, 1.05d)` | insert prop/kendaraan/hewan |

Aturan gerak kamera: satu shot = minimal satu keyframe awal & akhir dengan `smoothStep`; gerakan default pelan (perpindahan ≤ ~0.3H per shot kecuali truck mengikuti objek berjalan); target tidak melompat antar keyframe berurutan (perubahan target = pan, harus disadari). Animasi kamera **tidak** boleh mengandalkan damping OrbitControls saat render — pose kamera final per frame hanya dari `evaluateTrack(t)`.

### 2.1 Sistem kamera dinamis multi-shot (implementasi skill ini, di template renderer)

Satu track kamera pelan untuk seluruh adegan terasa monoton dan membuat animasi tidak menarik. Template renderer (`renderer/src/main.js`) karena itu mendukung dua bentuk, dengan bentuk kedua sebagai default untuk adegan baru:

1. **Track tunggal** (`cameraKeyframes`) — perilaku lama studio, dipertahankan untuk adegan pendek/uji.
2. **Multi-shot** (`shots[]`) — tiap shot: `{ time, end, preset, transition?: 'cut'|'whip', params?, fov?, shake?, cameraKeyframes: [{time, pos, target, fov?, shake?}] }`. Pada waktu `t`, shot aktif adalah shot terakhir dengan `time <= t`; kamera dievaluasi dari track shot itu (di luar rentang keyframe-nya di-clamp). Field numerik pada keyframe kini ikut di-lerp oleh `evaluateTrack` (sebelumnya hanya array), sehingga **`fov` per keyframe** bisa dipakai untuk dolly-zoom murni dari keyframe.

Preset gerakan shot (`preset` + `params`, semuanya fungsi dari `t` lokal shot — deterministik, tanpa damping OrbitControls):

| Preset | Efek | Parameter |
|---|---|---|
| `push_in` / `track_side` | tidak ada modifier — gerakan murni dari keyframe pos/target (mendekat / menyamping) | — |
| `orbit_arc` | posisi kamera diputar mengelilingi target pada sumbu Y sebesar `degrees × (ease(u) − 0.5)` (mulai −½ sudut, berakhir +½ sudut) | `degrees` (default 30) |
| `crane` | kamera naik mengikuti `ease(u)` | `rise` (default 1.2), `targetRise` (default 0) |
| `dolly_zoom` | FOV diinterpolasi `fovStart→fovEnd` dengan ease; gabungkan dengan posisi yang bergerak berlawanan agar ukuran subjek tetap (efek vertigo) | `fovStart` (60), `fovEnd` (28) — atau isi `fov` di keyframe |
| `handheld` | shake deterministik: offset posisi oleh jumlah sinus dari `t` (bukan `Math.random`), amplitudo `shake` | `shake` (default 0.04 bila 0) |

Transisi antar-shot: `cut` (default — lompatan kamera penuh di batas shot) atau `whip` (selama 0,22 detik pertama shot baru: yaw sisa membusuk `(1−p)² × 1.15 rad` di sekitar target + roll kamera `(1−p) × 0.22 rad`). Shake dari `shot.shake`/keyframe `shake` yang sama dipakai di kedua bentuk: offset x oleh `noise(t)`, y ×0.7, target x ×0.5 — noise adalah jumlah sinus berfrekuensi tetap dari `t`, jadi frame yang sama selalu sama.

Contoh terpasang: `scenes/sample.json` memakai establishing `push_in` (0–2s) → cut-whip ke close-up `handheld` Dito (2–4,2s) → whip ke `orbit_arc` 32° two-shot saat Maya melambai (4,2–6s); `sample-fauna.json` memakai wide push-in → orbit 40° mengelilingi singa. Aturan pakai: adegan >3 detik wajib terdiri dari ≥2 shot dengan minimal satu preset gerakan dinamis; satu track pelan hanya untuk establishing yang disengaja.

Pengaturan file kamera (template renderer): setiap sudut adalah satu file di `renderer/src/cameras/<nama>.js` berisi satu objek shot (`export const shot = {...}`), terdaftar di `cameras/index.js` sebagai `CAMERA_LIBRARY`. Scene menyebutnya dengan nama string (`"shots": ["sample-wide", ...]`) atau objek `{ "ref": "<nama>", ... }` yang me-merge override di atas definisi file; shot inline tetap diterima untuk kompatibilitas. Controller menyelesaikannya sekali saat scene dibuat (`resolveSceneShots`), sehingga pipeline PNG maupun Remotion memakai file yang sama. Untuk memecah scene lama yang shot-nya masih inline, tambahkan mapping nama di `PLAN` lalu jalankan `node scripts/split-cameras.mjs` (skrip itu menulis file per-sudut, mendaftarkannya, dan mengganti shot inline di scene dengan namanya).

## 3. Timeline objek & panggung studio

- Keyframe objek: `{ time, pos:[x,y,z], rot:[x,y,z] (Euler radian), scale:[x,y,z] }` per instance; `evaluateTrack` yang sama menginterpolasinya. Instance studio dibuat lewat `createStudioInstance(assetId, color, accent, pos, rot, scale, keyframes)` — keyframe bawaan satu titik di t=0 bila tidak diberikan.
- UI timeline: durasi pilihan `5 / 8 / 15 / 30` detik (default 8), scrubber langkah `0.05`, marker titik untuk keyframe objek terpilih & kamera (amber), tombol rekam ◆ Keyframe Objek / 🎥 Keyframe Kamera, putar/jeda memakai jam `requestAnimationFrame` (di `animate()`: `timelineTime += dt` dari `THREE.Clock`, berhenti di akhir durasi).
- Penataan manual: `TransformControls` gizmo (mode translate/rotate/scale, drag menonaktifkan OrbitControls), klik raycast untuk memilih objek, panel inspector angka untuk pos/rotasi/skala, daftar objek, duplikat/hapus, dan tombol kosongkan panggung.
- Panggung studio bawaan: lantai cylinder radius `24` (atas di `y=0`) hijau `#16a34a`, `GridHelper(44)` opacity `0.28` di `y=0.01` (alat bantu — **tidak boleh ikut ter-render**), 4 awan kartun melayang di ketinggian 10.5–13 dengan kecepatan drift `0.35–0.52`.
- Backdrop studio (`setStudioBackdrop`): `greenscreen` (`.bg/fog #00b140`, fog 0, lantai & grid disamakan hijau, atmosfer+awan mati, hemi `1.0`, dir `1.1`), `day` (bg `#38bdf8`, fog `#bae6fd` × kepadatan slider default `0.011`), `sunset` (bg `#3b1742`, fog `#fb923c` × 1.25, dir `#fb923c` `1.6`, rim `#f472b6` `1.1`), `night` (bg `#050918`, fog `#0f172a` × 1.15, hemi `#1e3a8a` `0.48`, dir `#93c5fd` `0.72`, rim `#38bdf8` `0.95`) — nilai studio ini **berbeda** dari preset cahaya diorama di pustaka; jangan dicampur dalam satu adegan tanpa disengaja.
- Atmosfer sinematik (`buildCinematicAtmosphere`, satu grup): matahari/bulan sphere + halo, 3 berkas god-ray additive (opacity dasar per preset), 140 partikel cahaya melayang, 18 sprite kabut tanah. **Posisi partikel memakai `Math.random()`** dan drift awan/cahaya memakai akumulasi `dt` — untuk render deterministik semuanya wajib di-seed/diubah jadi fungsi pose `t`. Menghubungkan slider kabut: opacity sprite = `min(0.65, density × 18)`.

## 4. Format project JSON — format adegan kita

`exportProjectJSON()` menghasilkan (dan `importProjectJSON` membaca) struktur v1.0 berikut — **format kanonis scene/timeline skill ini**:

```json
{
  "version": "1.0",
  "duration": 8.0,
  "cameraKeyframes": [
    { "time": 0, "pos": [13, 8.5, 14], "target": [0, 1.5, 0] },
    { "time": 4, "pos": [2, 6.5, 15], "target": [0, 1.5, 0] },
    { "time": 8, "pos": [-11, 8.0, 13], "target": [0, 1.5, 0] }
  ],
  "objects": [
    {
      "assetId": "sedan", "color": "#ef4444", "accentColor": "#facc15",
      "pos": [-11, 0, 3.5], "rot": [0, 1.5708, 0], "scale": [0.9, 0.9, 0.9],
      "keyframes": [
        { "time": 0, "pos": [-11, 0, 3.5], "rot": [0, 1.5708, 0], "scale": [0.9, 0.9, 0.9] },
        { "time": 8, "pos": [11, 0, 3.5], "rot": [0, 1.5708, 0], "scale": [0.9, 0.9, 0.9] }
      ]
    }
  ]
}
```

Catatan: v1.0 hanya mengenal objek aset. **Ekstensi karakter sudah diimplementasikan** di template renderer repo ini (`renderer/`): top-level `"characters": [{"castId": "dito", "config": { /* override opsional */ }, "vibe": "normal", "pos": [...], "rot": [...], "scale": [...], "keyframes": [{"time":0,"pos":[...],"rot":[...],"scale":[...]}], "tracks": [{"time":0,"animation":"talk","expression":"happy"}]}]` sejajar `objects`, tanpa mengubah makna field v1.0. `castId` mengambil config terkunci dari cast bible (`renderer/src/cast.js`); ganti ekspresi di tengah adegan berarti rig dibangun ulang pada titik itu (geometri wajah memang terikat ekspresi); contoh lengkap di `renderer/scenes/sample.json` dan `sample-sit.json`.

## 5. Renderer file ini vs pipeline kita (keputusan yang sudah diambil)

- Bawaan file: tombol render memakai **real-time** `canvas.captureStream(fps)` + `MediaRecorder` (kandidat mime `video/mp4;codecs=avc1` → `video/mp4` → `video/webm;codecs=vp9` → `video/webm`, bitrate `8 Mbps`), pilihan resolusi `1280x720 / 1920x1080 / 1080x1920`, fps `30/60`; selama merekam, gizmo disembunyikan, aspek kamera disetel ke rasio target, timeline diputar dari 0 dengan jam dinding, monitor interval `100ms` menghentikan recorder di akhir durasi; output `animasi-kartun-3d-<W>x<H>.mp4|webm`.
- **Pipeline skill ini (keputusan user): frame-by-frame + ffmpeg**, bukan MediaRecorder. Yang diadopsi dari file ini adalah model datanya (`evaluateTrack`, `applyStudioTimelineAt`, project JSON, staging, backdrop) — cara merekamnya diganti: untuk frame `n`, hitung `t = n/fps`, terapkan timeline, pose karakter dan `animFn` aset sebagai fungsi `t`, lalu tangkap canvas (file ini sudah menyalakan `preserveDrawingBuffer: true`, yang memang diperlukan untuk tangkapan persis per frame) menjadi PNG berurutan, kemudian gabung ffmpeg pada fps tetap. Hasilnya deterministik dan bebas jitter/waktu frame hilang.
- Konfigurasi renderer file ini sebagai patokan awal template kita: antialias, pixelRatio maks 2, shadow `PCFSoft` 2048 (ortho ±30, bias `-0.0005`), **ACES tone mapping exposure `1.08`** (perhatikan: studio karakter asal tidak memakai tone mapping — pilih satu konfigurasi dan kunci di template, kalibrasi warna lewat stills), lampu ambient `0.45`, hemisphere `0.55`, key `#fffbeb` `1.25` di `(18, 28, 16)`, rim `#38bdf8` `0.85` di `(-18, 14, -20)`.
- Modal kode di file ini (`generateTemplateCode`) mengekspor satu factory (`AssetFactories[id].toString()`) sebagai Vanilla ESM (`export const create_<id> = …`) atau komponen R3F; salinannya memakai helper toon versi file ini (gradient `90`, tanpa emissive di `createMat` salinan) — seragamkan ke nilai skill (`85`, `0.032`, emissive dipertahankan) saat dipakai di project gabungan.
