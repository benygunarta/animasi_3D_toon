# Pustaka Aset Pendukung 3D — hasil bedahan kode

Sumber kanonis skill: `pustaka_aset_3d_three_js_r3f.html` — **versi `(1)`** (162.766 byte, 3.172 baris; SHA-256 `12E99F3A…403840E`). Versi lama tanpa `(1)` (28 aset, 6 factory hilang, material PBR+EdgesGeometry) **sudah digantikan** dan tidak lagi dipakai. File HTML mandiri: Three.js r128 global + OrbitControls contoh lama, Tailwind & font dari CDN.
Dokumen ini ringkasan terstruktur; bila ada perbedaan, file HTML yang menang.

## 1. Isi pustaka — 34 aset, semua factory terdefinisi

`ASSET_CATALOG` mencantumkan **34 aset** dalam 5 kategori, dan `AssetFactories` mendefinisikan **ke-34 factory-nya** (termasuk 7 kendaraan yang di versi lama hanya ada `motor`).

| Kategori | Jumlah | Isi katalog (`id`) |
|---|---|---|
| kendaraan | 7 | `motor`, `sedan`, `suv`, `bus`, `truk`, `helikopter`, `pesawat` |
| hewan | 10 | `kupu_kupu`, `lebah`, `burung_elang`, `kucing_anjing`, `gajah`, `ikan_koi`, `kura_kura`, `trex`, `brachiosaurus`, `triceratops` |
| pohon | 10 | `pohon_rindang`, `pohon_beringin`, `pohon_sakura`, `pohon_pinus`, `pohon_kelapa`, `pohon_bambu`, `kaktus_gurun`, `rumput_liar`, `rumput_rawa`, `semak_batu` |
| bangunan | 4 | `rumah_modern`, `balai_pendopo`, `gedung_ruko`, `gerbang_menara` |
| lapangan | 3 | `lapangan_bola`, `lapangan_basket`, `fasilitas_taman` |

Setiap aset punya `id`, `name`, `colorable`, `camDist` (framing kamera inspeksi), `desc`, sebagian besar `defaultColor`/`defaultAccent`. Warna bawaan:

- Hewan: kupu-kupu `#f97316/#facc15`, lebah `#eab308/#1e293b`, elang `#92400e/#f8fafc`, kucing-anjing `#f59e0b/#fef3c7`, gajah `#64748b/#f8fafc`, koi `#ef4444/#f8fafc`, kura-kura `#15803d/#eab308`, T-Rex `#16a34a/#bbf7d0`, brachiosaurus `#0d9488/#99f6e4`, triceratops `#b45309/#fef08a`.
- Pohon (**semua sekarang `colorable: true`**): rindang `#16a34a/#22c55e` (camDist 8), beringin `#15803d/#166534` (10.5), sakura `#f472b6/#fbcfe8` (8.5), pinus `#15803d/#166534` (8.5), kelapa `#16a34a/#65a30d` (9.5), bambu `#22c55e/#84cc16` (8.5), kaktus `#16a34a/#f43f5e` (7.5), rumput liar `#22c55e/#eab308` (5.5), rumput rawa `#16a34a/#f472b6` (6.0), semak batu `#22c55e/#f43f5e` (5.5).
- Kendaraan tidak menulis `defaultColor` di katalog; default menempel di signature factory: motor `#ef4444`, sedan `#3b82f6`, suv `#10b981`, bus `#eab308`, truk `#8b5cf6`, helikopter `#ef4444`, pesawat `#3b82f6`. Bangunan: rumah & ruko colorable (signature `#f8fafc` / `#3b82f6`), pendopo & gerbang tetap. Lapangan: basket colorable (`#2563eb`), bola & fasilitas taman tetap.
- Utilitas warna UI: 8 pasangan `COLOR_PALETTE` — Merah Balap `#ef4444/#facc15`, Biru Samudra `#3b82f6/#38bdf8`, Kuning Emas `#eab308/#1e293b`, Hijau Dino `#16a34a/#86efac`, Putih Mutiara `#f8fafc/#64748b`, Abu Gajah/Hiu `#64748b/#cbd5e1`, Oranye Rubah/Koi `#f97316/#fef08a`, Ungu Kupu-kupu `#8b5cf6/#f472b6`. Aset `colorable` menerima pasangan `(primer, aksen)` lewat dua parameter pertama factory-nya.

## 2. Sistem material & outline — SUDAH selaras dengan karakter (versi `(1)`)

Versi ini pada dasarnya **menerapkan harmonisasi ke dalam pustakanya sendiri**:

- `createMat(color, options)`: bila `shaderStyle === 'toon'` (nilai awal/default file, bisa diganti UI ke `'pbr'`) mengembalikan `MeshToonMaterial({ color, gradientMap, emissive, emissiveIntensity, transparent, opacity })`; mode `'pbr'` mengembalikan `MeshStandardMaterial` lama (roughness/metalness/flatShading).
- Helper-nya **identik dengan kode karakter**: `createToonGradientTexture()` (3 langkah 85/195/255, `NearestFilter`) dan `createCartoonOutlineMaterial(thickness = 0.032)` — `MeshBasicMaterial` `#09090f` `BackSide`, shader kompensasi skala (`uOutlineThickness / safeScale`, batas `0.05`), uniform bersama lewat `mat.userData.thickness`. State `outlineThickness = 0.032` sama dengan default karakter.
- `applyCelOutlines(group, visible)` versi ini adalah **inverted hull**: menempelkan mesh outline (geometri sama, `cartoonOutlineMat` shared) sebagai child, melewati `userData.noOutline`/`isOutline` dan mesh transparan dengan `opacity < 0.9` (sayap lebah, kaca tipis). `applyWireframe` mengecualikan child outline.

Aturan pakai di project bersama karakter:

1. **Selalu mode `'toon'`** (default file). Mode `'pbr'` hanya untuk inspeksi aset sendirian di halaman HTML — jangan masuk frame campuran.
2. Helper di pustaka adalah **salinan identik** dari helper karakter: di project gabungan pakai **satu** `gradientMap` dan **satu** `outlineMat` bersama (dari modul karakter skill ini), jangan membuat instans kedua. Samakan juga `outlineThickness` di kedua sisi.
3. Mode wireframe & pedestal hanya alat inspeksi HTML, bukan render video.

## 3. Animasi aset (`userData.animFn`) — 24 dari 34 beranimasi

Pola sama seperti sebelumnya: closure `let t = 0`, `group.userData.animFn = (dt) => { t += dt * <faktor>; ... }` menggerakkan pivot internal factory. Yang beranimasi: **semua kendaraan** (roda; rotor helikopter/pesawat), **semua hewan** (sayap, langkah, belalai, ekor, liukan), dan **7 pohon/alalam** (`pohon_rindang`, `pohon_beringin`, `pohon_sakura`, `pohon_kelapa`, `pohon_bambu`, `rumput_liar`, `rumput_rawa` — goyangan tertiup angin). Yang statis: `pohon_pinus`, `kaktus_gurun`, `semak_batu`, keempat bangunan, ketiga lapangan.

Untuk render video deterministik, ubah akumulasi `dt` menjadi fungsi pose dari `t` absolut (`t = frame/fps`) dengan frekuensi asal dipertahankan (aturan yang sama seperti karakter). Slider kecepatan `0.2x–2.5x` di halaman HTML hanya alat inspeksi; UI juga punya pemilih gaya shader (Toon/PBR) dan ketebalan outline (`setShaderStyle`, `setOutlineThickness`).

## 4. Diorama bawaan (`buildDioramaScene`) — preset desa/kota

- Pulau `44 × 44`: dasar `#78350f` (y=-0.75), permukaan rumput `#15803d` (y=-0.05). Jalan aspal `#334155` selebar `4.4` menyilang di `z=2` dan `x=-2`, marka putih tiap `2.5` (dilewati di persimpangan).
- Budaya: `balai_pendopo` di `(-12, 0.05, -10)`, `gerbang_menara` di `(-12, 0.05, -3.2)`.
- Olahraga: `lapangan_bola` di `(11.5, 0.05, -10.5)`, `lapangan_basket('#2563eb')` di `(11.5, 0.05, 11.5)` rotasi `y=π/2`.
- Perumahan: `rumah_modern('#f8fafc')` di `(-11, 0.05, 9)`, `rumah_modern('#fef3c7')` di `(-11, 0.05, 16)` rotasi `y=π`, `fasilitas_taman` di `(-6.5, 0.05, 12.5)` rotasi `y=π/2`.
- Alam tersebar di 14 titik (`treePlacements`): beringin `(-17.5,-16.5)`, sakura `(-7.5,-9.5)` & `(-16.5,-4.5)`, pinus `(-5.5,-17.5)` & `(2,-17.5)`, kelapa `(19,-16)` & `(19,-3)`, bambu `(-18.5,6.5)`, rindang `(-18,13.5)`, rumput rawa `(2.5,-11.5)`, rumput liar `(-15,-10)` & `(17.5,5.5)`, semak batu `(-7,-4)` & `(3,16)` — semua `y=0.05`, tanpa warna kustom (warna bawaan factory).
- Kendaraan bergerak (sekarang factory-nya ada): sedan `#ef4444` skala `0.75` di `(-15,0.12,3)` rotasi `y=π/2` kecepatan `+5.5`; bus `#eab308` `0.75` di `(15,0.12,1)` rotasi `-π/2` kecepatan `-4.2`; motor `#10b981` `0.8` di `(-1.1,0.12,-15)` kecepatan `+6.5` pada sumbu z; truk `#8b5cf6` `0.75` di `(-2.9,0.12,15)` rotasi `π` kecepatan `-4.0` pada sumbu z — semua wrap di `±20`.
- Udara: helikopter `#ef4444` & pesawat `#3b82f6` skala `0.85` mengorbit (`flightAngle += dt*0.45`; heli radius `11` tinggi `8.5`, pesawat radius `17` tinggi `13.5` rotasi miring `0.18`).
- Satwa: T-Rex & brachiosaurus & gajah skala `0.65`, anjing `0.75`, elang `0.75`, kupu-kupu `0.85`, ditempatkan dan dianimasikan via `animFn`-nya; elang & kupu-kupu juga mengorbit terpusat.

Cacat kecil versi ini (tercatat, tidak fatal): `ruko1 = gedung_ruko('#3b82f6')` dibuat dan diposisikan tetapi **tidak pernah ditambahkan** ke `dioramaGroup` (dan `ruko2` versi lama sudah tidak ada), jadi gedung ruko absen dari diorama bawaan — tambahkan sendiri bila perlu. Fungsi `toggleDioramaOutlines` terdefinisi dua kali; definisi kedua (yang sederhana, hanya toggle visibilitas outline) yang berlaku.

## 5. Pencahayaan & kamera bawaan (tidak berubah dari versi lama)

Scene awal: background `#090d16`, `FogExp2` `0.012`, kamera fov `45` di `(4.5, 3.5, 5.5)`, hemisphere `#e0f2fe/#1e293b` `0.75`, directional putih `1.15` di `(15, 25, 18)` shadow `2048`. Preset `setLightingPreset`:

| Preset | Background/fog | Hemisphere | Directional |
|---|---|---|---|
| day | diorama `#38bdf8`, inspeksi `#090d16` | `#e0f2fe/#1e293b`, `0.85` | putih `1.2` di `(15, 25, 18)` |
| sunset | bg `#4c1d95`, fog `#7c2d12` | `#fdba74/#311042`, `0.7` | `#fb923c` `1.35` di `(-22, 10, 14)` |
| night | `#020617` | `#1e3a8a/#090d16`, `0.45` | `#93c5fd` `0.55` di `(-10, 20, -15)` |

Framing inspeksi: kamera `(0.78d, 0.58d, 0.88d)`, target `(0, 0.16d, 0)`, `d = camDist`; pedestal disk `#1e293b` + ring emissive indigo diskalakan `d/6.5`. Kamera diorama `(26, 22, 28)` target `(0, 1, 0)`.

## 6. Generator kode di dalam HTML & kompatibilitas versi

Modal “Lihat & Salin Kode” (`generateSnippet`) kini menyertakan `toonHelpers` (gradient map + outline shader + `createMat` toon + `applyCartoonOutlines`) di salinan Vanilla maupun R3F (`useFrame` memanggil `animFn(delta)`, `<primitive>`, prop `outline` opsional). Catatan kecil: shader outline pada salinan memakai uniform sekali-nilai (`{ value: thickness }` per salinan), tidak berbagi referensi seperti di file utamanya — ketebalan hasil salinan tetap nilai saat dibuat, cukup untuk template.

Perhatian versi (tetap berlaku): HTML memakai Three.js **r128** global, kode karakter ESM modern (`CapsuleGeometry` tidak ada di r128). Dalam satu project gunakan **satu** versi Three.js modern ESM; factory pustaka hanya memakai geometri dasar sehingga mudah dipindah. Nilai intensitas cahaya r128 dapat berbeda rasa di r155+ (`useLegacyLights`) — kalibrasi ulang lewat still bila berpindah versi.

## 7. Set tunggal: Ruang Tamu + Kerja Minimalis (`ruang_tamu_kerja_minimalis_3d.html`)

File ini **bukan pustaka factory**, melainkan satu set ruangan utuh yang dibangun prosedural dalam satu halaman studio (76.537 byte, 1.996 baris, SHA-256 `D012DF98…4A7D36A`), disimpan verbatim sebagai referensi. Isinya:

- **Arsitektur:** platform bertingkat 10×8,8m (lantai parket atasnya persis `y=0`), dinding belakang/kiri/depan/kanan tinggi 3,65m, jendela, dan anak tangga masuk di depan. Mode cutaway menyembunyikan dinding depan+kanan.
- **Tekstur prosedural kanvas:** parket kayu, artwork dinding, karpet, dan layar monitor.
- **Builder per bagian:** `buildPlatformAndArchitecture`, `buildSofaAndLounge` (sofa + bantal + meja kopi), `buildTables` (meja kerja monitor + kursi), `buildLamps` (lampu lantai & lampu meja dengan `PointLight` asli), `buildPlants` (tanaman lantai & meja, daunnya tergoyang di loop asalnya), `buildShelfAndArtwork` (rak, vas, artwork berbingkai).
- **Material ganda:** `createStylizedMaterial` membuat pasangan material toon+standard per material dan me-register mesh padanya, sehingga toggle shader tinggal mengganti material tiap mesh terdaftar; outline memakai mesh `BackSide` yang diskalakan (`1+thickness`, default 0,018, warna `#231d19`). Gradient toon sumbernya **4 langkah** (`82,146,212,255`), berbeda dari gradient skill (3 langkah 85/195/255).
- **Kamera sinematografi bawaan:** 4 preset — `overview` (9.6,6.4,10.2 → target −0.2,1.05,−0.35, fov 46), `hero` low-angle (3.6,1.55,6.6 → −1.35,1.0,1.65, fov 42), `meja` sudut meja & jendela (1.6,2.05,−0.55 → −2.45,1.22,−3.25, fov 35), `bird` bird's-eye (5.8,10.8,6.2 → −0.1,0.7,−0.2, fov 45) — dengan transisi lerp posisi/target/FOV per frame dan micro-drift idle.
- **Mode lighting interpolasi:** `siang` (sun `#fff4dc` 2,35 dari (−11.5,8.2,3.2), hemi 0,78, lampu lantai 0,35/meja 0,2, shaft 0,09), `senja` (sun `#ff8c42` 2,1 rendah dari (−12.5,4.2,5.4), lampu 2,5/1,6, shaft 0,14), `malam` (sun biru redup 0,3, lampu 4,5/3,2, shaft 0) — semua field di-lerp per frame menuju config aktif.

**Porting ke skill/renderer ini:** builder-b\setnya diekstrak oleh `renderer/scripts/extract-sources.mjs` menjadi `renderer/src/assets-room.js` sebagai factory set tunggal `ruang_tamu_kerja` (dipilih khusus di controller, bukan lewat `AssetFactories`), dengan adaptasi berikut: helper materialnya memakai `gradientMap` 3-langkah dan `outlineMat` hull **bersama** skill (bukan gradient 4-langkah dan outline per-mesh sumbernya); dinding depan+kanan **selalu disembunyikan** (mode cutaway permanen); intensitas point-light lampu lantai/meja tetap nilai bawaan builder (mode siang/senja/malam sumbernya tidak ikut — suasana adegan tetap lewat rig lighting controller); goyangan daun diterapkan ulang sebagai fungsi `t` di `poseObject`. Lokasi siap pakainya adalah `ruang-kerja` (set diskalakan 1,35 agar proporsional dengan rig karakter kita; lantai set di y=0), dengan sudut kamera `ruang-kerja-overview` dan `ruang-kerja-hero` di library kamera. Perbedaan `ruang-kerja` (set ini, detail dengan meja kerja) vs `ruang-tamu` (set studio sederhana) harus disengaja per scene — jangan mencampur keduanya dalam satu ruangan.

## 8. Set tunggal: Gubuk Tua (`gubuk_tua_3d_toon_shader.html`)

Set diorama tunggal (67.716 byte, 1.711 baris, SHA-256 `BD8F3082…F7EE`), disimpan verbatim sebagai referensi. Isinya:

- **Pulau tanah diorama:** alas tanah/batu berlapis, tutup rumput lumut dengan gundukan, batu retak, pagar kayu miring yang patah sebagian, tumpukan kayu bakar, tempayan tanah liat berair.
- **Gubuk panggung:** 8 tiang miring + penguat silang, dek papan tidak rata (y≈0,92), tangga batu/kayu 3 anak, dinding papan horizontal miring dengan cutout pintu+jendela depan dan jendela samping, **pintu kayu berengsel setengah terbuka statis (rotY 0,42)**, jendela berjeruji dengan slat patah menggantung, atap seng gelombang tambal-sulam dua tingkat + rusuk kayu + lumut + cerobong miring.
- **Lentera minyak** menggantung di beranda dengan `PointLight` hangat asli (flicker + ayunan di loop sumber), pohon bengkok (hidup & mati), 65 rumpun rumput, kepulan asap cerobong, kunang-kunang — semua animasi loop sumbernya akumulatif per frame.
- **Gradiasi 4 langkah** + texture grain kayu prosedural + mesh ganda toon/standard + ink edges/hull outline (sama seperti pola set §7).
- **Kamera bawaan:** 4 preset — establishing (8.2,4.3,9.6 → −0.35,1.95,0.15, fov 46), hero low-angle (−5.2,1.25,6.4 → 0.1,2.55,−0.2, fov 50), porch close-up (2.9,2.15,4.7 → 0.55,2.15,1.45, fov 34), auto-orbit — dengan transisi lerp dan mood interpolasi sore/malam/pagi.

**Porting ke skill/renderer ini:** buildernya diekstrak oleh `renderer/scripts/extract-sources.mjs` menjadi `renderer/src/assets-gubuk.js` sebagai factory set tunggal `gubuk_tua` (dipilih khusus di controller), dengan adaptasi yang sama seperti §7: material memakai gradient/outline bersama skill, tanpa pasangan standard/edges per-mesh; mode mood dan orbit kamera sumber tidak ikut (suasana lewat rig lighting controller — lokasi `gubuk-pemujaan` memakai rig horror dengan rim hijau kustom; lentera point-light hangat bawaannya tetap menyala dan berkelip). Animasi loop sumber diterapkan ulang sebagai fungsi `t` deterministik di `poseObject` controller: ayunan+flicker lentera, goyang daun/rumput, asap cerobong (posisi/skala/rotasi dari progress), dan kunang-kunang. **Skala set 1:1 skala diorama** — pintu badan 1,62 hanya setinggi pinggul karakter kita, jadi karakter tidak boleh masuk ke dalam/teras (kepala menembus atap teras); staging yang sah adalah di tanah depan tangga, dan interior dibaca dari luar lewat pintu ajar/jendela rusak (core interior set memang kotak gelap padat). Lokasi siap pakainya `gubuk-pemujaan` dengan sudut kamera `gubuk-establishing` dan `gubuk-hero` (preset sumber disesuaikan agar karakter di depan tangga tetap di frame).

## 9. Prop tunggal: Buku Tua Antik (`buku_tua_antik_3d_toon_shader.html`)

Prop tunggal berartikulasi di atas meja pedestal bundar (58.726 byte, 1.346 baris, SHA-256 `EF094F15…0984` — checksum salinan hasil penyalinan dari teks yang dikirim pengguna), disimpan verbatim sebagai referensi. Isinya:

- **Buku berengsel penuh:** sampul belakang + punggung melengkung dengan 5 rusuk + pita emas, blok halaman dua lapis dengan striasi, sampul depan berengsel dengan frame timbul, medali kuningan astrolabe 8-sisi, permata merah menyala, kait kuningan, sudut kuningan, dan pita penanda merah-emas.
- **Halaman membalik prosedural:** halaman perkamen bertekstur kanvas (3 desain spread: astrolabe, botani, kompas) yang membalik 173° dengan lengkung gelombang dinamis per-vertex; sampul atas dan blok halaman ikut berengsel membuka 0,96π.
- **Properti pendukung:** lilin kuningan menyala (`PointLight` hangat berkelip + nyala api beranimasi), botol tinta kaca + bulu pena, dan 42 motes debu emas melayang.
- **Interaksi sumber:** klik/spasi buka-tutup, F balik halaman, 4 preset kamera (establishing/hero cover/open pages/orbit), mood lilin/malam/pagi. **Gradiasi 4 langkah** sama seperti §7–§8.

**Porting ke skill/renderer ini:** buildernya diekstrak oleh `extract-sources.mjs` menjadi `renderer/src/assets-book.js` sebagai factory prop tunggal `buku_tua` (dipilih khusus di controller), dengan adaptasi: material memakai gradient/outline bersama skill (tekstur kulit/kayu/perkamen kanvas sumber dipertahankan); kode HUD/DOM/raycaster dibuang. Buka-tutup dan balik halaman dikendalikan data lewat field `bookTimeline: [{time, action: "open"|"close"|"flip"}]` pada entri objek dan diterapkan controller sebagai fungsi `t` murni (pendekatan eksponensial mengikuti rate loop sumber; balik halaman 1/1,45 detik dengan lengkung dari posisi dasar) — tanpa timeline, buku terbuka statis. Nyala lilin berkelip dan motes debu juga fungsi `t`. Adegan prototipe: `scenes/sample-buku.json` (tertutup → terbuka → membalik dua kali). **Belum termasuk:** teks nama terbaca di halaman (tekstur sumber hanya goresan kaligrafi dekoratif + inisial) — varian tekstur berisi nama Sari/Bayu/Yuda/"Tumbal" untuk beat EP01 masih perlu dibuat sebagai turunan teksturnya (lihat `sinematografi.md` §18).

## 10. Set tunggal: Interior Gubuk Tua (`interior_gubuk_tua_3d_toon_shader.html`)

Set interior satu ruangan (62.660 byte, 1.408 baris, SHA-256 `798BFC2F…C490C9A`), disimpan verbatim. Isinya: ruangan 4,4×3,8m dinding papan (tinggi 2,35) dengan **mode cutaway** (dinding depan+kanan bisa disembunyikan), tungku batu sudut belakang-kanan dengan bara menyala dan asap, **meja kerja hero** (buku antik, surat bersegel lilin merah, lentera minyak point-light), ranjang kayu + rak dinding + properti penyimpanan, poros cahaya volumetrik dari jendela kiri, dan debu melayang. Kamera bawaan: wide (3.45,2.75,4.15 → −0.15,1.05,−0.25, fov 48), desk, hearth, cot, orbit; mood sore/malam/pagi terinterpolasi.

**Porting:** diekstrak oleh `extract-sources.mjs` menjadi `renderer/src/assets-interior.js` sebagai factory set tunggal `interior_gubuk` (dipilih khusus di controller), dengan adaptasi material bersama skill (grain kayu dipertahankan sebagai map). `cutawayWallsGroup` (dinding depan+kanan+pintu) **selalu disembunyikan** — kamera hanya dari sisi terbuka. Lentera meja + api tungku berkelip, nyala api tungku naik-turun, asap tungku, dan debu diterapkan ulang sebagai fungsi `t` di `poseObject`. Lokasi siap pakainya `gubuk-dalam` dengan set **diskalakan 1,5** (dinding 2,35→3,53 agar kepala karakter 3,2 tidak menembus balok; kamera sumber juga diskalakan 1,5) dan sudut `gubuk-dalam-wide`/`gubuk-dalam-desk`. Meja kerja set ini sudah berisi buku dan surat bersegel sebagai properti bawaan (statis) — untuk buku/surat beranimasi gunakan factory §9/§11 sebagai objek tambahan di scene.

## 11. Prop tunggal: Surat Kuno & Amplop Perkamen (`surat_kuno_amplop_perkamen_3d.html`)

Prop surat perkamen tiga lipatan berartikulasi di atas meja pedestal (70.359 byte, 1.575 baris, SHA-256 `08A88768…B3F1A`), disimpan verbatim. Isinya: panel perkamen bertekstur kanvas penuh 1024² (tanggal+crest, salam drop-cap, badan teks word-wrap, stempel biru "ARSIP LEMBAH TERSEGEL", tanda tangan) yang dipotong UV menjadi tiga panel; **lipatan tiga** berengsel (flap atas turun dulu lalu flap bawah menumpang, segel lilin timbul merah di lipatan terakhir); lilin point-light, tinta+bulu, dan dust motes sebagai penyangga. Interaksi sumber: klik/F lipat-buka dengan pendekatan eksponensial (rate 5,5); kamera establishing/waxseal (segel)/reading/orbit.

**Porting:** diekstrak menjadi `renderer/src/assets-surat.js` sebagai factory prop tunggal `surat_kuno`; HUD/editor teks/raycaster dibuang. Lipat-buka dikendalikan lewat field `letterTimeline: [{time, action: "fold"|"unfold"}]` pada entri objek dan diterapkan controller sebagai fungsi `t` murni dengan rumus flap sumbernya persis; tanpa timeline surat terbuka. Nyala lilin berkelip dan dust motes juga fungsi `t`. Adegan prototipe: `scenes/sample-surat.json` (tersegel → terbuka terbaca penuh; teks sumbernya berbahasa Indonesia bertema lembah — varian teks untuk surat bapak/catatan hutang EP01 tinggal mengganti generator tekstur kanvasnya, mekanisme lipatannya sudah siap). Ini menutup data "surat" dari §11 sinematografi untuk mekaniknya; isi surat EP01 tetap keputusan kreatif per scene.

## 12. Set tunggal: Altar Pemujaan & Sesajen (`altar_pemujaan_sesajen_3d_toon_shader.html`)

Set paviliun bale lengkap (57.379 byte, 1.413 baris, SHA-256 `6ED18636…FABBCB7`), disimpan verbatim. Isinya: lantai batu 28×28 + dinding belakang terakota; **pelinggih altar banten bertingkat** dengan ukiran frieze, tiang berbalut wastra pink/emas, atap tumpang, dan wajah Kala/Boma emas; mahkota janur sampian radial; nampan sesajen/canang sari/jaja Bali/buah; **lilin pilar berkelip + pembakar dupa berasap** (wisp asap toon naik berputar); rak sanggar dengan keranjang janur; dan tiga pengrajin duduk menganyam janur. Kamera bawaan: Establishing, Altar Hero, Sesajen & Lilin, Sanggar Perajin, Auto-Orbit. Material sumbernya **shader GLSL kustom** (bukan MeshToonMaterial) dengan grain prosedural di fragment shader.

**Porting:** diekstrak menjadi `renderer/src/assets-altar.js` sebagai factory set tunggal `altar_pemujaan` (dipilih khusus di controller). Shader GLSL diganti `MeshToonMaterial` bersama skill (gradient 3-langkah + outlineMat controller; `emissiveBoost` sumber dipetakan ke emissive warna dasar, grain shader diabaikan); `Math.random` sumber diganti RNG ber-seed agar deterministik. Nyala lilin berkelip dan asap dupa diterapkan ulang sebagai fungsi `t` di `poseObject` dengan rumus loop sumbernya. Adegan prototipe: `scenes/sample-altar.json` (preset Establishing + Sesajen & Lilin sumber). Perhatian skala: set ini skala penuh paviliun (lantai 28) — karakter rig kita (kepala 3,2) berdiri di depannya secara visual masuk akal untuk altar raksasa, tetapi pengrajin bawaan set ini adalah figur primitif kecil yang tidak boleh dicampur sebagai lawan bicara karakter kita; perlakukan sebagai latar pendleton. Cahaya hijau tanpa sumber dari narasi EP01 **belum** tertutup oleh set ini (lilinnya hangat alami) — tetap lewat rig lighting scene.

## 13. Set tunggal: Bangunan Kos 5 Kamar & Kamar Kos Tunggal

Tiga berkas sumber kos tersimpan verbatim di references: `bangunan_kos_5_kamar_3d_anime_cel_shaded.html` (versi pertama, ±65,6 KB), `bangunan_kos_5_kamar_3d_anime_cel_shaded_v2.html` (±69,8 KB, SHA-256 `68B1DFF7C38D…` — ini berkas versi `(1)` terbaru yang diganti namanya; **inilah sumber utama**, versi pertama hanya riwayat) dan `3d_kamar_kos_anime_cel_shaded.html` (58.758 byte, 1.084 baris, SHA-256 `778EE508A231…` — diorama **satu kamar kos**: kasur+bantal guling, boneka plush, meja laptop, lampu, mug, lemari pakaian, pantry; judul sumber "Kamar Kos 3D - Anime Cel-Shaded Diorama"). Bangunan 5 kamar v2 berisi lima kamar berdinding dengan pintu/jendela/lemari berengsel, poster kamar, dan kipas; kamar tengahnya adalah Kamar 13 (papan nomor 11–15).

**Porting:** bangunan diporting ke `renderer/src/assets-kos.js` sebagai dua factory di `KosFactories` — `kos_5_kamar` (atap tertutup) dan `kos_5_kamar_terbuka` (atap terangkat untuk kamera interior) — terdaftar lewat `ExtraFactories`, dengan adaptasi: material memakai gradientMap + outlineMat BERSAMA karakter (bukan gradient 4-langkah + OutlineEffect sumber); raycast/UI sumber dibuang sehingga pintu/jendela/lemari diposisikan statis per varian; animasi kipas diteruskan sebagai `userData.animFn(dt)` deterministik via stepping controller. Lokasi siap pakainya `renderer/src/locations/kos-melati.js`: bangunan diskalakan 1,7× sehingga lantai kamar berada di y≈0,41 (keyframe karakter/properti di dalam kamar memakai tinggi lantai itu — validator akan menandainya "melayang", abaikan bila memang di lantai kos). Adegan prototipe: `scenes/sample-kos.json`. **Kamar kos tunggal (`3d_kamar_kos_anime_cel_shaded.html`) BELUM diporting ke factory** — berkasnya tersimpan sebagai bahan bila kelak perlu interior satu kamar close-up; jangan mengarang `id` untuknya sebelum diporting.

## 14. Properti Seri Kamar 13: Koleksi P1 & Galeri 22 Aset

Dua berkas sumber properti seri "Kamar 13" tersimpan verbatim. Koleksi P1 `kamar_13_koleksi_properti_3d_p1_toon_shader.html` (65.619 byte, 1.458 baris, SHA-256 `CA4A1A409659…`) diporting ke `renderer/src/assets-kamar13.js` (`Kamar13Factories`, lewat `ExtraFactories`) sebagai 6 factory: `buku_besar_ledger` (termasuk kuitansi fotokopi + asli bertekstur), `kotak_perkakas_r`, `meteran_listrik` (kedip percikan), `dapur_umum` (konter + kompor + rak piring + galon, nyala kompor berdenyut), `live_kit` (tripod action cam + LED REC berkedip, CCTV, tablet, router, dua senter), `papan_kunci` (kunci berayun). Galeri 22 aset `kamar_kos_13_galeri_22_aset_3d_p0_p1_p2_toon_shader.html` (86.376 byte, 1.919 baris, SHA-256 `C3A99C8D9344…`) diporting ke `renderer/src/assets-galeri22.js` (`Galeri22Factories`, lewat `ExtraFactories`) sebagai 23 `id` — P0 inti cerita: `poster_panel_rahasia` (poster berengsel + kompartemen berisi map & kunci), `amplop_kuitansi` (close-up bersegel + stempel LUNAS), `kaca_berembun`, `set_kamar_mandi`, `jejak_kaki_basah`, `lingkaran_garam`, `papan_nama_penghuni`/`papan_nama_pulih` (dua keadaan papan nama, dicoret vs bersih), `lemari_kamar13` (pintu bergetar + cahaya cyan), `siluet_hantu_raka`; P1/P2: `album_foto_raka`, `kaus_motif_2019`, `bukti_korsleting`, `monitor_live_stream`, `monitor_cctv`, `layar_hp`, `mangkuk_mi_instan`, `dupa_air_suci`, `papan_aturan_kos`, `karung_beras_garam`, `tangga_lipat`, `poster_miring`, `genangan_basah`.

**Adaptasi kedua portingan:** material memakai gradientMap + outlineMat BERSAMA karakter (bukan gradient 4-langkah dan bukan OutlineEffect/EdgesGeometry sumber — helper `addToonOutline` di kedua file itu no-op karena outline inverted-hull diterapkan controller); penempatan diorama sumber dibuang sehingga tiap factory ber-origin di propertinya sendiri; klik/raycast UI sumber tidak ikut; tekstur kanvas prosedural sumber dipertahankan apa adanya (di galeri22 dibuat lazy agar aman dimuat validator Node); animasi sumber (lemari bergetar membuka, siluet melayang, kunci berayun, nyala kompor) diteruskan sebagai fungsi `userData.animFn(dt)` deterministik via stepping controller. Monitor live/CCTV digambar **diam sekali** pada t=2,5 dtk — UI live yang bergerak penuh tetap overlay Remotion. **Belum diporting:** sistem partikel asap/bara section 12 sumber P1. Perhatian: `siluet_hantu_raka` hanyalah manekin demo dari galeri, **bukan** karakter — hantu Raka produksi adalah rig karakter biasa yang dimainkan opasitasnya (field `config.opacity` + track `opacity` di controller; lihat aturan opasitas hantu di SKILL.md). Adegan prototipe: `scenes/sample-kamar13-props.json` (P1 + contoh galeri di lokasi `kos-melati`) dan `scenes/sample-hantu-opasitas.json`.
