---
name: Beny Animasi Style
description: Membuat animasi/video dengan karakter 3D kartun cel-shaded Three.js dari 3d_cartoon_character_studio.tsx — 15 preset (6 manusia, 6 horor, 3 jamet/punk), rig pivot 14 mode animasi (idle/talk/walk/wave/jump/pocong_hop/haunt/sit/eat/fight/hug/cry/kneel/jamet_dance), 8 gaya baju, ekspresi termasuk creepy, outline toon — ditambah pustaka aset pendukung prosedural 34 aset, pustaka fauna 41 spesies, dan studio animasi (kendaraan, hewan/dino, pohon, bangunan, set ruangan, perabot, lapangan, diorama desa/kota, timeline keyframe kamera). Gunakan saat user meminta animasi yang menampilkan karakter kartun 3D ini, menyebut skill/karakter ini, meminta props/lingkungan/diorama pendukung 3D, atau meminta karakter anak/dewasa/lansia bergaya toon Three.js ini, kecuali user menyebut style lain secara eksplisit.
---

# Beny Animasi Style — Karakter 3D Kartun (Cel-Shaded Three.js)

Skill ini membekukan karakter dari `3d_cartoon_character_studio.tsx` **versi `(3)`** agar konsisten di setiap video.

**Sumber kebenaran:** `references/kode-asal.tsx` (kode asli, disimpan utuh).
**Bedahan lengkap:** `references/spesifikasi.md` — WAJIB dibaca sebelum membuat animasi dengan skill ini.
**Cast bible (DISAHKAN 5 Desember 2026):** `references/cast-bible.md` — WAJIB dibaca bila prompt/naskah menyebut nama karakter tetap (Dito, Sari, Pak Rudi, Bu Maya, Kakek Darma, Nenek Wati). Nama selalu dipetakan ke config terkunci di sana; jangan menebak ulang dari deskripsi.
**Sinematografi & lighting:** `references/sinematografi.md` — WAJIB dibaca bila menyusun kamera, komposisi, atau lighting adegan.
**Pustaka aset pendukung:** `references/pustaka_aset_3d_three_js_r3f.html` (file asli versi `(1)`, disimpan utuh) dengan bedahan `references/pustaka-aset.md` — WAJIB dibaca bila adegan membutuhkan prop/lingkungan/hewan/bangunan/kendaraan pendukung.
**Studio, kamera & timeline:** `references/studio_animasi_3d_video_renderer.html` (file asli, disimpan utuh) dengan bedahan `references/aturan-kamera-studio.md` — WAJIB dibaca bila menyusun adegan, kamera, atau timeline animasi. File ini superset (57 aset: +2 awan, +10 perabot, +11 set ruangan komposit versi `(1)`) dengan factory yang ditulis ulang; untuk 34 `id` lama pustaka `(1)` tetap kanonis, dan 23 `id` baru (termasuk semua `set_*` ruangan) hanya ada di file studio — jangan mencampur dua implementasi factory untuk `id` yang sama dalam satu project. Set ruangan yang komposit memanggil factory lain (`AssetFactories.*`); saat mengekstraknya ke project, bawalah dependensinya juga.
**Pustaka fauna:** `references/pustaka_templet_hewan_fauna_dunia_3d.html` (file asli, disimpan utuh) dengan bedahan `references/pustaka-hewan.md` — WAJIB dibaca bila adegan memakai hewan dari pustaka fauna (41 spesies). Untuk 7 `id` tumpang-tindih dengan studio (`gajah`, `kura_kura`, `kupu_kupu`, `lebah`, `trex`, `triceratops`, `brachiosaurus`) geometri dan warnanya berbeda: default tetap versi studio, versi fauna dipilih eksplisit lewat `"source": "fauna"` — jangan mencampur dua implementasi untuk `id` yang sama dalam satu project.
Jangan mengarang ulang proporsi, palette, atau gaya dari ingatan: salin/pakai ulang fungsi dari kode asal — `createToonGradientTexture`, `createCartoonOutlineMaterial`, `createToonPart`, `computeProportions`, `buildCharacterRig` — dengan nama dan nilai yang sama.

## Yang TIDAK BOLEH diubah (identitas karakter)

- Material: `MeshToonMaterial` + gradient map 3 langkah (`85, 195, 255`), `NearestFilter`.
- Outline: inverted hull, `MeshBasicMaterial` warna `#09090f` sisi `BackSide`, digeser sepanjang normal dengan kompensasi skala (`uOutlineThickness / safeScale`, batas bawah skala `0.05`).
- Ketebalan outline default **`0.032` ("Tegas")**. Pilihan lain hanya yang ada di kode asal: `0.018` Tipis, `0.05` Tebal Komik.
- Geometri shared persis dari kode asal: sphere `(1, 32, 32)`, sphereSmall `(1, 16, 16)`, sphereTiny `(1, 12, 12)`, capsule `(0.5, 1, 16, 24)`, cylinder `(0.5, 0.5, 1, 24)`, torus `(0.5, 0.14, 16, 32)`, cone `(0.6, 1, 24)`.
- Semua bagian tubuh melewati `createToonPart` (grup + mesh utama + outline di grup yang sama), kecuali yang di kode asal ditandai `noOutline: true` (alis, bulu mata, air mata, jerawat, mulut, talkingMouth, kacamata, detail pakaian tipis, luka sundel bolong) atau material dasar mata (`MeshBasicMaterial` — sklera putih/`#fef08a`, pupil `#1e1b2e`/`#dc2626`).
- Proporsi selalu dari `computeProportions(config)` — jangan menimpa angka proporsi secara manual per video.
- Animasi hanya menggerakkan pivot yang dikembalikan rig: `root`, `bodyPivot`, `headPivot`, `leftArmPivot`, `rightArmPivot`, `leftLegPivot`, `rightLegPivot`, `leftEye`, `rightEye`, `mouthPivot`, `talkingMouth`. Jangan menggerakkan mesh individual kecuali menambah prop baru lewat `createToonPart` + outline.
- Bungkuk lansia selalu diterapkan: `bodyPitch` dasar = `hunchAngle`, `headPitch` dasar = `-hunchAngle * 0.6`; dalam `vibe='horror'`, `bodyPitch` dasar ditambah `0.12`.

## Yang BOLEH berubah per video (config)

Objek `config` di `buildCharacterRig` — hanya field ini yang diganti antar video:

| Field | Nilai yang diizinkan |
|---|---|
| `gender` | `laki` \| `perempuan` |
| `age` | `anak` \| `dewasa` \| `tua` |
| `bodyType` | `kurus` \| `normal` \| `gemuk` |
| `skinColor` | dari `SKIN_TONES`: `#ffdbac` `#f1c27d` `#e0ac69` `#c68642` `#8d5524` `#cbd5e1` `#86efac` |
| `hairColor` | dari `HAIR_COLORS`: `#1e1b18` `#3b2f2f` `#7c2d12` `#d97706` `#e2e8f0` `#ec4899` `#3b82f6` |
| `hairStyle` | `auto` \| `punk` \| `mullet` \| `neat` \| `messy` \| `spiky` \| `mohawk` \| `bob` \| `ponytail` \| `pigtails` \| `long` \| `bun` \| `afro` \| `bald` |
| `expression` | `happy` \| `surprised` \| `angry` \| `sad` \| `creepy` \| `laugh` \| `love` \| `playful` \| `scared` \| `suspicious` \| `sleepy` \| `dizzy` \| `disgusted` |
| `ghostType` | `none` (default) \| `pocong` \| `kuntilanak` \| `genderuwo` \| `tuyul` \| `sundel_bolong` |
| `shirtStyle` | `tshirt` (default bila field absen) \| `oversize` \| `vest_ugal` \| `shirt` \| `hoodie` \| `jacket` \| `overall` \| `dress` — hanya dibangun untuk manusia (`ghostType='none'`) |
| `shirtColor` / `pantsColor` / `shoeColor` | dari `OUTFIT_COLORS` atau warna preset; celana+sepatu kontras wajar |
| `hasGlasses` | boolean (kacamata bulat) |
| `hasJametGlasses` / `hasBandana` / `hasStandardCap` / `hasJametCap` | boolean aksesori kepala v3, hanya bila aktif |
| `hasEyelashes` | boolean; default `gender==='perempuan'` bila field absen |
| `hasMustache` | boolean; default `age==='tua' && gender==='laki'` bila absen (nilai eksplisit menimpa default) |
| `hasBeard` / `hasAcne` | boolean jenggot / jerawat wajah, hanya bila aktif |
| `hasCane` | boolean, hanya tampil bila `age === 'tua'` |
| `customHairOverride` | boolean, lihat aturan rambut di bawah |
| `vibe` *(parameter fungsi, bukan field config)* | `'normal' \| 'horror'` diteruskan ke `buildCharacterRig(..., vibe)` dan viewport; preset horor membawanya di level preset |

Preset siap pakai (nilai lengkap di `references/spesifikasi.md` §1): 6 manusia — **Anak Laki-laki Kurus** (default kode asal), **Anak Perempuan Gemuk**, **Pria Dewasa Normal**, **Wanita Dewasa Kurus** (kacamata), **Kakek Tua Kurus** (kacamata + tongkat), **Nenek Tua Gemuk** (kacamata); 6 horor — **Boneka Terkutuk**, **Hantu Kakek Gentayangan**, **Pocong** (`defaultAnim: pocong_hop`), **Kuntilanak**, **Genderuwo**, **Tuyul** (`defaultAnim: walk`); dan 3 jamet/punk — **Jamet Laki-laki**, **Jamet Perempuan** (keduanya `jamet_dance`), **Anak Punk Pirang** (`fight`). Preset Sundel Bolong dihapus di v3 (tipenya tetap bisa dipakai manual). Pilih preset yang cocok dengan deskripsi user; jangan mencampur preset tanpa alasan. Preset horor & jamet/punk **bukan** bagian cast bible manusia kecuali user menyetujuinya sebagai entri cast baru.

## Cast tetap — nama dipetakan ke config terkunci

Cast bible (`references/cast-bible.md`, disahkan 5 Desember 2026) mengunci 6 karakter manusia: **Dito** (`dito`), **Sari** (`sari`), **Pak Rudi** (`rudi`), **Bu Maya** (`maya`), **Kakek Darma** (`darma`), **Nenek Wati** (`wati`) — masing-masing = satu preset manusia di atas dengan warna, aksesori, sifat, ekspresi khas, dan spesifikasi suara yang tetap.

- Nama disebut → pakai config cast itu persis (termasuk `shirtStyle` default `tshirt` dan rambut `auto` v2). Jangan mengganti warna/kostum per video; perubahan identitas harus diperbarui dulu di cast bible.
- Deskripsi generik tanpa nama (“anak perempuan”, “kakek”) → **jangan asal pakai cast yang ada**; pakai preset generik tanpa nama, atau tanyakan apakah maksudnya karakter cast tertentu.
- Karakter tidak disebutkan sama sekali → default Dito (preset Anak Laki-laki Kurus), dan sebutkan itu ke user.
- Yang tetap boleh berubah per scene: ekspresi, mode animasi, posisi/keyframe, kamera, dan `vibe` untuk adegan horor khusus — bukan identitas visual cast.

## Aturan otomatis — jangan dilanggar

1. **Rambut lansia memutih:** bila `age === 'tua'` dan `customHairOverride === false`, warna rambut efektif selalu `#e2e8f0`. Mengubah `hairColor` secara manual = `customHairOverride: true`.
2. **Rambut `auto`:** tua+laki → `bald` (samping/belakang saja); tua+perempuan → `bun`; anak+perempuan → `pigtails`; dewasa+perempuan → `long`; lainnya → `neat` (v2 — di v1 `spiky`). Pocong & tuyul selalu tanpa rambut (`none`) apa pun `hairStyle`-nya.
3. **Transisi usia (perilaku UI kode asal):** set `age = 'tua'` → `hasGlasses = true`, `hasCane = (gender === 'laki')`, `customHairOverride = false`.
4. **Rok hanya untuk `shirtStyle='dress'`** — tidak ada rok otomatis untuk perempuan. **Blush kembali di v3:** sphere `#fb7185` `noOutline` hanya bila `!isHorror && (anak || perempuan)` (posisi/skala persis di `spesifikasi.md` §3) — jangan menambahkan blush di luar syarat itu.
5. **Kumis** default hanya laki-laki tua, warna rambut efektif (`hasMustache` eksplisit menimpa default); **jenggot** (`hasBeard`) & **jerawat** (`hasAcne`) hanya bila field aktif. **Tongkat** hanya bila `age === 'tua' && hasCane`, menempel di `rightArmPivot`.
6. Catatan arah: di kode asal `leftArmPivot` berada di **+X** dan `rightArmPivot` di **−X** (sudut pandang karakter, bukan penonton). Pertahankan pemetaan ini persis seperti kode asal.
7. **Gaya baju:** `shirtStyle` hanya dibangun untuk `ghostType='none'` (pocong hanya mendapat kerah kafan); field absen = `tshirt`. Lengan pendek hanya untuk manusia ber-`tshirt`/`oversize`/`vest_ugal`/`overall`/`dress`; gaya lain dan semua hantu non-pocong berlengan panjang.
8. **Mode horor:** `isHorror = vibe==='horror' || ghostType!=='none'` — berlaku untuk Boneka Terkutuk & Hantu Kakek walau `ghostType`-nya `none`. Kulit hangat (`#ffdbac/#f1c27d/#e0ac69`) otomatis menjadi `#cbd5e1`, kecuali genderuwo (`#1c1917`); mata horor (sklera `#fef08a`, pupil `#dc2626`, cincin gelap) dan ekspresi default `creepy` mengikuti `isHorror`. Override hantu: pocong berkain kafan tanpa lengan/kaki/telinga/rambut yang bisa digerakkan (pivotnya grup kosong — jangan beri gestur lengan untuk pocong); kuntilanak & sundel bolong bergaun panjang menutupi kaki (sundel bolong + luka di punggung, hanya terlihat dari belakang); tuyul bercelana pendek putih dan berkulit polos; genderuwo berbulu dengan kaki berkulit. Detail di `references/spesifikasi.md` §3. Bulu mata mengikuti `hasEyelashes` (default perempuan).
9. **Partikel ekspresi (v4):** air mata terlihat bila ekspresi aktif `sad` **atau** animasi `cry` (bukan hanya `cry`); ekspresi `scared` memunculkan tetes keringat di dahi + gemetar halus kepala/badan. Mata khusus per ekspresi terikat di rig (hati untuk `love`, X untuk `dizzy`, busur/wink untuk `laugh`/`playful`) — ganti ekspresi hanya lewat track, jangan mengutak-atik geometri wajah.

## Animasi bawaan (semua dari kode asal)

Hanya 14 mode + kedip + bicara; jangan mengarang mode baru di luar daftar ini tanpa diminta user:

- `idle` — napas halus `sin(t*2.4)`, goyang kepala kecil.
- `talk` — lip-sync `talkingMouth` (`|sin(t*13.5)*cos(t*5.2)|`), anggukan kepala, gestur kedua lengan. Mulut ekspresi disembunyikan secara visual oleh `talkingMouth` yang aktif.
- `walk` — di tempat (tidak berpindah posisi): kecepatan-amplitudo ikut usia (anak `7.2/0.62`, dewasa `5.8/0.62`, tua `4.2/0.38`).
- `wave` — lengan kanan terangkat `rArmZ = -2.55 + sin(t*7.5)*0.35`.
- `jump` — pantulan `max(0, sin(t*4.2 % 2π)) * 0.55`, lengan melebar di udara.
- `pocong_hop` — lompat kaku khas pocong: `\|sin(t*4.8)\| * 0.42`, badan bergoyang mengikuti hop (hanya masuk akal untuk pocong, yang memang tanpa lengan/kaki terpisah).
- `haunt` — melayang menghantui: badan melayang + miring, kepala miring patah (`headRoll = 0.28 + sin(t*3.1)*0.06`), kedua lengan terangkat ke depan, mulut menggeram lewat `talkingMouth`. Dalam `vibe='horror'` semua mode lain juga mendapat `bodyPitch + 0.12`.
- `sit` — duduk: badan diturunkan sebatas lutut, kedua kaki tertekuk ke depan (`legX=-1.48`), tangan di lutut; mulut/air mata tersembunyi.
- `eat` — makan: tangan kanan menyuap berulang ke mulut, tangan kiri menahan di depan dada (tanpa mesh mangkuk di rig), mulut mengunyah ritmis.
- `fight` — bertengkar: kuda-kuda tinju, pukulan kedua lengan bergantian cepat (`sin(t*9.5)`), badan berputar mengikuti pukulan.
- `hug` — pelukan: kedua lengan terangkat merangkul ke depan dengan napas pelan, kepala miring lembut.
- `cry` — menangis: tersedu (`|sin(t*8)|`), tangan ke mata, mulut terbuka tersedu, **air mata mengalir** turun dari kedua mata bergantian fase.
- `kneel` — berlutut: badan diturunkan, kedua kaki tertekuk (`legX=1.35`), tangan memohon ke depan, kepala mendongak.
- `jamet_dance` — joget jamet: beat cepat `t*8.5`, pinggul/badan bergoyang, kepala angguk-miring, tangan memompa bergantian, kaki melangkah bergoyang.
- Kedip otomatis: siklus `3.6` detik, `scaleY 0.12` saat `t % 3.6 > 3.45`.
- Interpolasi pose memakai lerp `0.15` (badan/kepala) dan `0.18` (tangan/kaki/root) seperti kode asal.

Ekspresi mengubah mata (skala `surprised`/`scared`/`creepy` `1.24`, `angry`/`disgusted` `0.9`; pupil `surprised`/`scared`/`creepy` ×0.52; `love` = mata hati, `dizzy` = mata X, `laugh`/`playful` = busur/wink), alis (posisi/rotasi per sisi, asimetris untuk `suspicious`/`disgusted`), dan mulut (torus/sphere + warna; `creepy` = senyum lebar `#450a0a` berjahitan, `laugh`/`playful` = lidah `#fb7185`) — detail lengkap di `references/spesifikasi.md` §4. Ganti ekspresi per scene, bukan mengutak-atik geometri wajah.

## Aset pendukung (`pustaka_aset_3d_three_js_r3f.html`)

Pustaka prosedural **34 aset** (versi `(1)` — versi lama 28 aset sudah digantikan) dalam 5 kategori (`kendaraan` 7, `hewan` 10, `pohon` 10, `bangunan` 4, `lapangan` 3) — daftar `id`, warna bawaan, dan `camDist` lengkap di `references/pustaka-aset.md` §1. Ke-34 factory terdefinisi. Pilih aset berdasarkan `id` katalog ini; jangan mengarang aset baru di luar katalog kecuali user meminta. Aset `colorable` — kini termasuk semua pohon — menerima pasangan `(warna primer, aksen)`; yang non-colorable (pendopo, gerbang, lapangan bola, fasilitas taman) warnanya tetap. Di luar katalog pustaka ini, file studio menyediakan 23 `id` tambahan — termasuk 11 **set ruangan komposit** (`set_minimarket` s.d. `set_kuburan`, lihat `aturan-kamera-studio.md` §1.1) yang boleh dipakai sebagai lingkungan adegan dengan aturan dependensi factory-nya. Untuk hewan, file studio hanya membawa 10 spesies lama; **pustaka fauna** (`references/pustaka-hewan.md`) menambah 34 spesies baru (mamalia, burung, reptil, laut, serangga, punah) dan menulis ulang 7 spesies lama — pakai `"source": "fauna"` di entri objek bila versi faunanya yang dimaksud. Hewan fauna mendukung **ekspresi dinamis + partikel per objek** (`"expression"`/`"particleMode"` pada entri objek, mata/alis/mulut dan gerakan reaktif mengikuti ekspresi — detail dan batas fragmen sumbernya di `pustaka-hewan.md` §5).

- **Gaya sudah selaras (versi `(1)`):** `createMat` pustaka bercabang via `shaderStyle` dengan default `'toon'` → `MeshToonMaterial` + gradient map 3 langkah, dan outline-nya inverted hull dengan helper identik dengan karakter (`#09090f`, ketebalan default `0.032`). **Selalu pakai mode `'toon'`** bila aset tampil bersama karakter; mode `'pbr'` hanya untuk inspeksi aset sendirian. Di project gabungan pakai **satu** `gradientMap` dan **satu** `outlineMat` bersama (helper pustaka adalah salinan identik — deduplikasi), dan `applyCelOutlines` pustaka otomatis melewati mesh transparan `opacity < 0.9`. Detail di `references/pustaka-aset.md` §2.
- **Animasi aset:** 24 factory beranimasi (7 kendaraan, 10 hewan, 7 pohon/alam) memakai `userData.animFn(dt)` dengan waktu internal terakumulasi; sisanya statis. Untuk video, ubah menjadi pose dari `t` absolut `t = frame/fps` dengan frekuensi asal dipertahankan.
- **Diorama & cahaya:** komposisi desa/kota bawaan (pulau 44×44, jalan menyilang, kuadran budaya/olahraga/perumahan, 14 penempatan pohon, kendaraan berjalan, orbit hewan terbang) dan preset cahaya `day/sunset/night` ada di `references/pustaka-aset.md` §4–5 — pakai sebagai preset, kalibrasi skala dan pijakan kaki karakter (tanah `y=0`) lewat stills. Cacat kecil tercatat di §4 spesifikasinya (ruko bawaan tidak pernah ditambahkan ke diorama; `toggleDioramaOutlines` terdefinisi ganda).
- Satu project memakai **satu versi Three.js modern ESM** (pustaka aslinya r128 global, kode karakter ESM modern); generator salinan kode di dalam HTML kini ikut menyertakan helper toon-nya.

## Tempat latar (location)

Set pertunjukan disimpan **satu file per tempat** di template renderer (`renderer/src/locations/<nama>.js`, terdaftar di `locations/index.js`): backdrop/fog, ground, rig lighting, atmosfer, penempatan objek, dan `marks` (titik berdiri karakter). Scene menyebutnya lewat `"location": "<nama>"` — field scene selalu menang, objek scene ditambahkan di atas objek lokasi. Lokasi siap pakai saat ini: `kelas`, `sabana`, `kuburan`, `ruang-tamu`, `ruang-kerja`, `gubuk-pemujaan`, `gubuk-dalam` (detail + aturan menyusun set dan daftar yang perlu disiapkan untuk lokasi baru ada di `sinematografi.md` §8). Prop/set khusus lain yang terdaftar: `altar_pemujaan` (set paviliun altar+sesajen, `assets-altar.js`, skala penuh — figur pengrajin bawaannya latar saja) dan `surat_kuno` (surat perkamen tiga lipatan bertekstur teks kanvas, `assets-surat.js`, dikendalikan `letterTimeline` fold/unfold seperti `bookTimeline` pada `buku_tua`). `gubuk-pemujaan` memakai set tunggal `gubuk_tua` (gubuk panggung diorama dari `references/gubuk_tua_3d_toon_shader.html`, portingnya di `assets-gubuk.js`; skala diorama 1:1 — karakter hanya di tanah depan tangga, tidak masuk interior/teras). Prop `buku_tua` (buku tua antik berartikulasi dari `references/buku_tua_antik_3d_toon_shader.html`, portingnya di `assets-book.js`) dikendalikan lewat `bookTimeline` pada entri objek (`open`/`close`/`flip` sebagai fungsi t, lihat `pustaka-aset.md` §9). `ruang-kerja` memakai set tunggal `ruang_tamu_kerja` (ruang tamu+kerja minimalis bertekstur prosedural dari `references/ruang_tamu_kerja_minimalis_3d.html`, portingnya di `assets-room.js` renderer dengan gradient/outline bersama skill — bedakan dari `ruang-tamu` studio yang lebih sederhana; jangan mencampur keduanya dalam satu ruangan). Jangan menanam penempatan set yang panjang inline di scene baru — buat/daftarkan file lokasi atau pakai yang sudah ada. Bila user hanya memberi cerita, **AI menyusun latarnya sendiri** mengikuti alur `sinematografi.md` §8.1 (pilih/buat lokasi dari factory terdaftar saja, tata tiga lapis + marks berhadapan, rig lighting dari suasana, lalu validasi dengan `scripts/validate-scene.mjs` + stills) — user cukup memberi cerita, elemen wajib, dan referensi bila ada.

## Sinematografi & lighting

Detail lengkap di `references/sinematografi.md` — WAJIB dibaca sebelum menyusun shot/lighting adegan apa pun. Ringkasan yang mengikat:

- **Ukuran shot dari tinggi frame vs tinggi karakter `H`** (tabel ECU s.d. extreme wide di §1 file itu); di 9:16 **lebar frame adalah batasan utama** — hitung jarak dari lebar kepala/subjek, bukan hanya tinggi.
- **Zona aman vertikal:** wajah utama di ~25–45% dari atas; 20–25% terbawah adalah zona UI/caption platform — jangan jadikan titik fokus diam di sana. Dua karakter disusun **berjenjang kedalaman (diagonal)**, bukan sejajar horizontal.
- **Kesinambungan:** 180° axis, eyeline pembicara, arah gerak konsisten antar-cut, dan cut pada puncak aksi (§3 file itu). Wajah pembicara harus terlihat kamera (sudut hadap ≤~45°) kecuali memang over-shoulder.
- **Lighting:** satu rig bernama per adegan lewat field scene `"lighting"` — `studio_clean` (default), `day_soft`, `golden_hour`, `night_moody`, `horror` (dengan flicker deterministik), `noir`, `neon`, `greenscreen_even` — atau objek override per-lampu. Urutan penerapan: backdrop (bg/fog) → rig → override. Satu motivasi key yang konsisten antar-shot dalam satu adegan; rim wajib ada bila subjek senada dengan latar; jangan menumpuk total cahaya >~2.5 sampai kulit pecah. Tabel nilai tiap rig ada di §5 file itu dan terimplementasi di template renderer.
- **Atmosfer:** `scene.atmosphere` (`sun`, `godRays`, `motes` seeded, `groundMist`) hanya untuk wide luar ruang; interior/close-up bebas partikel. Fog interior praktis 0.

## Kamera, timeline & studio

Sumber file studio ini (`references/aturan-kamera-studio.md`) — WAJIB dibaca sebelum menyusun scene apa pun:

- **Kamera = keyframe track:** `{ time, pos:[x,y,z], target:[x,y,z] }`, diinterpolasi `smoothStep` oleh `evaluateTrack` (clamp di luar rentang, melambat di setiap keyframe); keyframe baru menimpa yang ada dalam `<0.08s`. Kode v4 kini menyediakan preset sudut studio `CAMERA_SHOTS` (full/medium/closeup/low/high/dutch dalam koordinat panggung podium) dan `LENS_PRESETS` (wide 62°/normal 42°/tele 26°) — di scene dunia terjemahkan sebagai posisi relatif subjek, jangan disalin mentah. Preset shot 9:16 skill ini (`CUT_CLOSEUP_TALK`, `CUT_TALK_MEDIUM`, `CUT_FULL_WALK`, `CUT_TWO_SHOT`, `CUT_WIDE_SCENE`, `CUT_HIGH_DETAIL`) diturunkan dari tinggi karakter `H` dan FOV 45° di §2 spesifikasinya dan **wajib divalidasi dengan stills**; jangan mengklaim preset itu berasal dari file studio. Adegan wajib **multi-shot dinamis** (bukan satu track pelan monoton): template renderer mendukung `shots[]` dengan transisi cut/whip dan preset gerakan `orbit_arc`/`crane`/`dolly_zoom`/`handheld`/`push_in`/`track_side`, `fov` per keyframe, dan shake deterministik — skema lengkap di `aturan-kamera-studio.md` §2.1, contohnya di ketiga scene sampel renderer. **Setiap sudut kamera adalah file sendiri** (`renderer/src/cameras/<nama>.js`, terdaftar di `cameras/index.js`): scene JSON hanya menyebut namanya sebagai string atau `{ "ref": "<nama>", ...override }` — jangan menanam definisi shot panjang inline di scene baru; pecah shot inline lama dengan `node scripts/split-cameras.mjs`.
- **Shot mengikuti narasi:** tentukan fungsi tiap shot dari beat cerita dulu (tabel pemetaan beat→shot, urutan establishing→dialog→reaksi/reveal, dan aturan anti-kesalahan visual di `sinematografi.md` §9), baru pilih preset kameranya. Setiap scene baru wajib lolos `scripts/validate-scene.mjs` (pembicara di dalam frame, kepala tidak terpotong di tengah shot, tanpa celah shot, dialog berhadapan) dan stills titik-potong diperiksa sebelum render penuh.
- **Staging terukur (jarak, kendaraan, anti-bocor):** jarak dialog origin-ke-origin wajib masuk zona `sinematografi.md` §10.1 (normal 1,4–2,4 m; <0,65 m dilarang — validator menandainya). Pengendara **selalu** memakai `"mount": { "assetId": "motor", "seat": "driver"|"passenger" }` + animasi `ride`/`ride_talk` (§10.2) — jangan keyframe manual, dan **jangan** menaruh karakter di dalam sedan/SUV/bus/truk (kabin factory padat tanpa interior). Bocor visual ditangani urut: perbaiki penyebabnya dulu, masking kamera (§10.3: sektor kamera, perketat frame, foreground occluder, sudut, transisi) hanya untuk keterbatasan inheren set; verifikasi stills awal–tengah–akhir tiap shot.
- **Shoot kaki vs seluruh badan dipilih dari informasi beat-nya (§17):** detail kaki (jejak, langkah ragu, menginjak) memakai shoot kaki `framing:"feet"`; emosi+aksi bersamaan (lari, jatuh, masuk ruangan) memakai `framing:"full-body"`; dialog memakai medium atas. Validator memeriksa tag framing tsb. pada tengah shot (kepala+kaki utuh untuk full-body, kaki di frame untuk feet) bila shot memuatnya. Jangan potong ke kaki untuk dialog, jangan pakai full-body untuk detail yang hanya terbaca dari dekat.
- **Kamera mengikuti gerakan karakter:** untuk subjek yang berpindah (lari §14, berkendara §10.2, berjalan), kamera memakai field `follow: {character: <castId|indeks>, lag?}` pada shot/scene — pos/target keyframe menjadi offset dari posisi karakter per frame, dan preset `orbit_arc`/`crane`/`handheld`/`whip` tetap bekerja di atasnya (§16). Alternatif sah: keyframe kamera manual yang disamakan batas segmennya dengan lintasan, atau kamera statis saat karakter melintas. Validator mencerminkan follow yang sama untuk framing/cue dan menandai follow ke karakter yang tidak ada.
- **Penyebutan narasi ≠ wajib tampil:** narasi menyebut karakter tidak otomatis memunculkannya di kamera (§15). Penyebutan pertama karakter baru/penting wajib disertai tampilnya dalam beat yang sama; karakter yang sudah established boleh disebut off-screen (voiceover menjembatani, kamera di pendengar/objek); yang sengaja ditahan memakai anti-reveal (§13) dengan jangkar visual lain. Untuk adegan bernarasi, deklarasikan `narrationCues: [{t, character, onScreen, text}]` — validator memeriksa cue `onScreen:true` benar-benar di frame dan menandai cue tanpa keputusan onScreen. Jangan memotong ke wajah hanya karena nama disebut (satu ide per shot, §9).
- **Berlari dengan kecepatan langkah yang cocok:** animasi `run` punya kecepatan langkah terukur (dewasa 4,95 m/s, anak 2,90, tua 2,07; `walk` 2,23/1,42/0,87 — rumus stride dan aturan lintasan di `sinematografi.md` §14). Lintasan lurus ditulis satu segmen (dua keyframe) dengan jarak = kecepatan langkah × Δt, hadap = arah gerak, dan batas segmen kamera pengikut disamakan dengan batas segmen karakter; validator menandai rasio kecepatan di luar 0,55–1,55×, hadap ≠ arah gerak, dan `talk` sambil bergerak >1 m/s. Jangan menambah bounce di keyframe (pose sudah punya) dan jangan bicara sambil berlari — berhenti dulu atau pakai narasi.
- **Flashback, kontak tangan & ancaman tak terlihat:** flashback adalah scene terpisah satu era dengan rig sendiri, disambung dengan cut on matched object — tanpa dissolve (§12.1, bukti `scenes/sample-flashback.json`). Genggaman tangan memakai pose `hold_hand` (berhadapan, setara tinggi) atau `hold_hand_l`/`hold_hand_r` berdampingan searah untuk beda tinggi (nenek–cucu 0,65–0,85 m), diverifikasi dari still (§12.2). Ancaman bersuara tanpa sumber memakai anti-reveal: kamera menahan pendengar, sumber di luar frame, boleh satu shot diam 3–6 detik sebagai pengecualian multi-shot, dan kamera tidak boleh mengintip ke mulut sumur (validator menandai) (§13, bukti `scenes/sample-sumur-diam.json`).
- **Timeline objek:** keyframe `{ time, pos, rot, scale }` per instance; durasi adegan dari project JSON. Pose kamera & objek final per frame selalu dari evaluasi track pada `t` — bukan dari damping OrbitControls atau gizmo.
- **Format adegan kanonis = project JSON v1.0** studio (`duration`, `cameraKeyframes`, `objects[]` berisi `assetId/color/accentColor/pos/rot/scale/keyframes`) — contoh lengkap di §4 spesifikasinya. Entri karakter (`characters[]`: `castId`/`config`, `vibe`, keyframe transform, dan `tracks` animasi+ekspresi) sudah diimplementasikan template renderer — skema di `aturan-kamera-studio.md` §4; jangan mengubah makna field v1.0.
- **Panggung & suasana:** lantai studio + backdrop `greenscreen/day/sunset/night` (nilai studio berbeda dari preset cahaya diorama pustaka — jangan dicampur tanpa disengaja), atmosfer sinematik (matahari+halo, god-ray, partikel, kabut tanah). Partikel `Math.random()` dan drift awan di file sumber wajib dibuat seeded/fungsi `t` untuk render deterministik. Grid studio adalah alat bantu — jangan sampai ikut ter-render.
- **Render:** keputusan skill = **Three.js frame-by-frame + ffmpeg** (1080×1920, 30fps default). Dari file studio diadopsi model datanya (timeline, JSON, staging, backdrop); cara rekam bawaannya (`captureStream`/`MediaRecorder` real-time) **tidak dipakai**. `preserveDrawingBuffer: true` dipertahankan agar tangkapan per frame persis. Template implementasinya ada di repo `animasi_3D_toon` folder `renderer/` (`src/main.js` menyediakan `window.__setTime(t)` deterministik; `scripts/render.mjs` menangkap PNG per frame lalu menggabungkannya dengan ffmpeg) — entri `characters[]` pada project JSON memakai skema di `aturan-kamera-studio.md` §4. **Adaptor Remotion (jalur A)** tersedia di repo yang sama folder `remotion/`: `BenyScene` memanggil `controller.setTime(frame/fps)` yang sama lalu menyalin canvas WebGL ke tekstur komposisi 2D (komposisi `BenyScene`/`BenySit`/`BenyFauna`, audio/caption Remotion bisa ditambahkan di atasnya) — terverifikasi render still dan video 1080×1920; frame Remotion dirender paralel/tidak berurutan, jadi jangan pernah mengandalkan akumulasi antar-frame di luar warm-up deterministik controller.
- **Seragamkan nilai:** file studio memakai gradient langkah pertama `90` dan outline `0.03` — di project gabungan selalu pakai nilai karakter (`85` dan `0.032`) dengan satu `gradientMap`/`outlineMat` bersama. Tone mapping ACES `1.08` di file studio adalah patokan awal template, kalibrasi lewat stills (studio karakter asal tidak memakai tone mapping).

## Mengadaptasi dari studio interaktif → render video

Kode asal adalah aplikasi studio (React state, `OrbitControls`, `requestAnimationFrame`, `THREE.Clock`). Untuk video:

1. Ambil hanya helper + `buildCharacterRig(..., vibe)`; panel UI tidak perlu dibawa (termasuk perilaku UI-nya yang memaksa ekspresi `angry` untuk `haunt` — di produksi `vibe`/ekspresi/animasi ditetapkan eksplisit per scene).
2. Driven oleh waktu frame yang **deterministik**: `t = frame / fps`. Jangan memakai jam dinding/`Math.random()` dalam pose — termasuk posisi partikel latar kode asal (40 titik `#7dd3fc`, atau `#f43f5e` dalam vibe horor), yang harus dibuat dari posisi tetap/seeded agar antar-frame stabil.
3. Bila pose dihitung dengan lerp akumulatif, renderlah frame secara berurutan dengan langkah tetap; lebih aman hitung pose langsung dari fungsi `t`.
4. Ganti config **atau `vibe`** = bangun ulang rig (pola di kode asal), lalu dispose material lama **kecuali** `outlineMat` shared. Jangan dispose geometri shared dan gradient map.
5. Studio default bila dibutuhkan (detail `spesifikasi.md` §5): background/fog `#0f172a`, kamera fov `42` di `(0, 0.5, 4.3)`, ambient `0.85`, key light `1.6` di `(4, 7, 5)`, rim `#38bdf8` `0.65`, podium `#1e293b` + ring `#38bdf8` di `y=-1.15`. Varian horornya (detail `spesifikasi.md` §7): bg/fog `#090412`, ambient `#c084fc` `0.55`, key `#fda4af` `1.25`, rim `#dc2626` `1.15`, podium `#180c24` + ring `#ef4444`, partikel `#f43f5e`. Lingkungan/scene video boleh berganti; identitas karakter tidak.

Keterbatasan yang diketahui (jangan ditambal diam-diam dengan gaya baru): lengan/kaki satu kapsul tanpa siku/lutut/jemari, `walk` di tempat, wajah tanpa variasi hidung selain bulatan kecil bawaan.

## Workflow membuat animasi

1. Baca `references/spesifikasi.md`, lalu salin fungsi dari `references/kode-asal.tsx`.
2. Petakan karakter: nama cast → config terkunci di `cast-bible.md`; tanpa nama → preset yang cocok dari deskripsi; tanpa karakter sama sekali → default Dito, dan sebutkan itu ke user.
3. Bila adegan butuh pendukung, pilih aset dari pustaka versi `(1)`, pastikan mode `'toon'`, dan pakai `gradientMap`/`outlineMat` bersama karakter (bukan instans kedua dari helper pustaka).
4. Susun scene sebagai project JSON: pilih preset shot `CUT_*`, tulis keyframe kamera `{time,pos,target}` dan keyframe objek, lalu timeline pose karakter per scene (mode animasi + ekspresi + `t`, termasuk `animFn` aset yang diubah ke pose `t`).
5. Render stills dulu dan cek daftar di bawah; baru render video penuh.

### Checklist konsistensi (cek di stills)

- [ ] Outline tegas merata di semua bagian (`0.032`), tidak putus pada skala tidak seragam
- [ ] Toon 3 langkah: bayangan gelap tegas, sisi terang bersih — bukan gradasi halus
- [ ] Proporsi cocok usia/bentuk badan (kepala besar anak `1.32`, bungkuk lansia, perut `gemuk`)
- [ ] Aturan rambut/usia/kacamata/tongkat/kumis sesuai §Aturan otomatis (blush v3 hanya non-horor anak/perempuan; rok hanya `dress`; bulu mata default perempuan)
- [ ] `ghostType`/`shirtStyle`/`vibe` cocok adegan: pocong tanpa lengan yang digerakkan, gaya baju hanya untuk manusia, kulit & mata horor hanya dalam mode horor
- [ ] Mata: sklera putih basic (horor `#fef08a`), pupil `#1e1b2e` (horor `#dc2626`), catchlight kecil (`love`=hati, `dizzy`=mata X, `laugh`/`playful`=busur/wink); alis mengikuti ekspresi (`creepy` = senyum berjahitan); air mata saat `sad`/`cry`, keringat+gemetar saat `scared`
- [ ] Gerakan hanya lewat pivot rig; kedip, lip-sync saat bicara/makan/bertengkar, dan air mata (hanya `cry`) bekerja; mode duduk/berlutut tidak menembus lantai
- [ ] Bayangan lantai mengecil saat melompat; tidak ada jitter antar frame
- [ ] Aset pendukung berada di mode `'toon'` dengan `gradientMap`/`outlineMat` bersama karakter (bukan mode `'pbr'`) dalam frame yang sama
- [ ] Skala/pijakan aset vs karakter wajar di still (kaki menapak tanah, tidak melayang/menembus)
- [ ] Karakter yang berdialog **saling berhadapan** (`rotY = atan2(dx,dz)` ke pasangan, cheat ke kamera maks ~35%) — verifikasi dari still bahwa garis pandang bertemu di wajah lawan bicara, bukan ke lensa
- [ ] Kamera dievaluasi dari keyframe track pada `t` yang sama dengan pose karakter (target tidak melompat), framing 9:16 aman (wajah tidak terpotong di preset `CUT_*`); untuk adegan >3 detik ada variasi shot (cut/whip + minimal satu gerakan dinamis orbit/crane/dolly-zoom/handheld), bukan satu track pelan yang monoton
- [ ] Satu rig lighting bernama per adegan (`scene.lighting`), arah key konsisten antar-shot, rim memisahkan subjek dari latar, dan tidak ada highlight pecah di wajah pada still terdekat (ceklist lengkap `sinematografi.md` §7)
- [ ] Tidak ada gizmo/grid studio yang ikut ter-render; partikel/awan deterministik (seeded), outline `0.032` dan gradient `85` yang dipakai

Bila user mengubah karakter secara permanen (preset baru, warna baru yang menetap), perbarui dulu file di skill ini — jangan hanya mengubah satu project.
