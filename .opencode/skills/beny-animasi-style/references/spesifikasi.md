# Spesifikasi Karakter 3D Kartun — hasil bedahan kode (v4)

Sumber: `kode-asal.tsx` = **`3d_cartoon_character_studio (4).tsx`** (129.234 byte, 3.784 baris, SHA-256 `D1474BD1…AB50DA01`). Versi ini menggantikan v3 (110.687 byte) sepenuhnya. Dokumen ini ringkasan terstruktur; bila ada perbedaan, kode yang menang.

Perubahan besar v4 di atas v3: **8 ekspresi baru** (`laugh/love/playful/scared/suspicious/sleepy/dizzy/disgusted` — total 13) dengan mata/kedip/mulut khusus (mata hati, mata X, wink, keringat), air mata kini juga untuk ekspresi `sad`, dan **sistem kamera sinematik di viewport studio**: 6 preset shot `CAMERA_SHOTS`, 5 gerakan `CAMERA_MOVEMENTS`, 3 preset lensa `LENS_PRESETS`, transisi antar-shot, roll Dutch, dan letterbox — semuanya dicatat di §7. Preset karakter tetap 15 dan config-nya tidak berubah dari v3.

## 1. Preset bawaan (`PRESET_CHARACTERS` — 15 preset)

Enam preset manusia **config-nya tidak berubah** dari v1 (belum ada field `shirtStyle`/`ghostType` → berlaku default `tshirt`/`none`). Semua preset manusia: `hairStyle: 'auto'`, `expression: 'happy'`, `customHairOverride: false`.

| Preset | gender | age | bodyType | skin | hair | shirt | pants | shoe | aksesori |
|---|---|---|---|---|---|---|---|---|---|
| Anak Laki-laki Kurus *(default aplikasi)* | laki | anak | kurus | `#ffdbac` | `#3b2f2f` | `#3b82f6` | `#1e3a8a` | `#ef4444` | — |
| Anak Perempuan Gemuk | perempuan | anak | gemuk | `#f1c27d` | `#1e1b18` | `#ec4899` | `#fbcfe8` | `#f43f5e` | — |
| Pria Dewasa Normal | laki | dewasa | normal | `#e0ac69` | `#27272a` | `#10b981` | `#334155` | `#0f172a` | — |
| Wanita Dewasa Kurus | perempuan | dewasa | kurus | `#ffdbac` | `#7c2d12` | `#8b5cf6` | `#4c1d95` | `#f8fafc` | kacamata |
| Kakek Tua Kurus | laki | tua | kurus | `#f1c27d` | `#e2e8f0` | `#d97706` | `#475569` | `#451a03` | kacamata, tongkat |
| Nenek Tua Gemuk | perempuan | tua | gemuk | `#ffdbac` | `#f1f5f9` | `#0d9488` | `#115e59` | `#1e293b` | kacamata |

Preset horor (field tambahan di luar `config`: `vibe: 'horror'`, sebagian `defaultAnim`):

| Preset | vibe/defaultAnim | ghostType | gender/age/body | skin | hairColor/Style | shirt/pants/shoe | expression |
|---|---|---|---|---|---|---|---|
| Boneka Terkutuk | horror / — | *(none)* | perempuan/anak/kurus | `#cbd5e1` | `#0f172a` / pigtails | `#4c1d95` / `#1e1b4b` / `#09090b` | creepy |
| Hantu Kakek Gentayangan | horror / — | *(none)* | laki/tua/kurus | `#94a3b8` | `#e2e8f0` / bald | `#1f2937` / `#111827` / `#030712` | creepy, tongkat |
| Pocong | horror / `pocong_hop` | `pocong` | laki/dewasa/normal | `#94a3b8` | `#f8fafc` / bald | `#f8fafc` / `#f8fafc` / `#e2e8f0` | creepy |
| Kuntilanak | horror / `haunt` | `kuntilanak` | perempuan/dewasa/kurus | `#cbd5e1` | `#09090b` / long | `#f1f5f9` / `#f1f5f9` / `#cbd5e1` | creepy |
| Genderuwo | horror / `haunt` | `genderuwo` | laki/dewasa/gemuk | `#1e1b18` | `#09090b` / afro | `#18181b` / `#18181b` / `#09090b` | angry |
| Tuyul | horror / `walk` | `tuyul` | laki/anak/kurus | `#94a3b8` | `#94a3b8` / bald | `#94a3b8` / `#f8fafc` / `#94a3b8` | creepy |

Semua preset horor: `customHairOverride: true`, tanpa kacamata (kecuali disebut), tongkat hanya Hantu Kakek. **Preset Sundel Bolong dihapus di v3** (di v2 ia preset terakhir) — `ghostType: 'sundel_bolong'` tetap didukung rig dan pemilih tipe hantu, hanya preset siap pakainya yang tidak ada.

Preset jamet/punk (bukan horor; `vibe` normal; `defaultAnim` menentukan animasi awalnya di UI):

| Preset | defaultAnim | gender/age/body | skin | hairColor/Style | shirtStyle & warna (shirt/pants/shoe) | Aksesori/wajah khusus |
|---|---|---|---|---|---|---|
| Jamet Laki-laki | `jamet_dance` | laki/dewasa/kurus | `#e0ac69` | `#facc15` / mullet | oversize — `#f43f5e` / `#0f172a` / `#facc15` | `hasJametGlasses`, `hasBandana` |
| Jamet Perempuan | `jamet_dance` | perempuan/dewasa/kurus | `#ffdbac` | `#ec4899` / mullet | oversize — `#a855f7` / `#1e1b4b` / `#ec4899` | `hasJametGlasses`, `hasBandana` |
| Anak Punk Pirang | `fight` | laki/dewasa/kurus (nama "Anak", body di kode tetap dewasa) | `#e0ac69` | `#fde047` / punk | vest_ugal — `#ef4444` / `#09090b` / `#dc2626` | `hasAcne`, `hasBeard`, `hasMustache` |

Ketiga preset jamet/punk: `customHairOverride: true`, `hasGlasses: false`, tanpa tongkat; Anak Punk Pirang juga menulis `hasJametGlasses: false` dan `hasJametCap: false` eksplisit (topi jamet adalah field terpisah, lihat §4).

Palette & daftar pilihan UI:
- `SKIN_TONES` = `#ffdbac, #f1c27d, #e0ac69, #c68642, #8d5524, #cbd5e1, #86efac` (2 terakhir untuk horor)
- `OUTFIT_COLORS` = `#3b82f6, #ec4899, #10b981, #f59e0b, #8b5cf6, #ef4444, #0d9488, #1e1b4b` (`#334155` versi lama diganti `#1e1b4b` hanya di palette UI)
- `HAIR_COLORS` = `#1e1b18, #3b2f2f, #7c2d12, #d97706, #facc15, #e2e8f0, #ec4899, #38bdf8` (v3: + `#facc15`, `#3b82f6` diganti `#38bdf8`)
- `HAIR_STYLES` (14) = auto/Otomatis, **punk/Punk Duri**, **mullet/Mullet Jamet**, neat/Pendek Rapi, messy/Berantakan, spiky/Jambul, mohawk/Mohawk, bob/Bob Pendek, ponytail/Kuncir Kuda, pigtails/Kuncir Dua, long/Panjang, bun/Sanggul, afro/Kribo, bald/Plontos
- `SHIRT_STYLES` (8) = tshirt/Kaos Oblong, **oversize/Kaos Jamet**, **vest_ugal/Rompi Ugal**, shirt/Kemeja, hoodie/Jaket Hoodie, jacket/Jaket, overall/Baju Kodok, dress/Gaun-Tunik
- `EXPRESSIONS` (13) = happy/Senyum, surprised/Kaget, angry/Marah, sad/Sedih, creepy/Seram, **laugh/Ngakak**, **love/Jatuh Cinta**, **playful/Melet Tengil**, **scared/Takut**, **suspicious/Curiga**, **sleepy/Ngantuk**, **dizzy/Pusing K.O**, **disgusted/Jijik**
- `INDONESIAN_GHOSTS` = none/Manusia Biasa, pocong, kuntilanak, genderuwo, tuyul, sundel_bolong

## 2. Proporsi (`computeProportions`) — tidak berubah kecuali belly normal

Menurut usia (`heightScale`, `headScale`, `torsoHeight`, `legLength`, `cheekChub`, `hunchAngle`):

| age | heightScale | headScale | torsoHeight | legLength | cheekChub | hunchAngle |
|---|---|---|---|---|---|---|
| anak | 0.72 | 1.32 | 0.78 | 0.62 | 1.12 | 0 |
| dewasa | 1.00 | 0.96 | 1.12 | 0.92 | 1.00 | 0 |
| tua | 0.91 | 0.98 | 1.02 | 0.84 | 0.95 | 0.24 |

Menurut bentuk badan (`torsoWidth`, `torsoDepth`, `bellyBulge`, `limbThickness`, `faceWidth`):

| bodyType | torsoWidth | torsoDepth | bellyBulge | limbThickness | faceWidth |
|---|---|---|---|---|---|
| kurus | laki 0.36 / perempuan 0.33 | 0.25 | -0.04 | 0.105 | 0.51 |
| normal | laki 0.45 / perempuan 0.39 | 0.32 | **0.02** (v1: 0) | 0.14 | 0.56 |
| gemuk | 0.64 | 0.58 | 0.22 | 0.205 | 0.65 × cheekChub |

Turunan: `shoulderWidth` = laki `torsoWidth × (gemuk ? 0.95 : 1.12)`, perempuan `× 0.92`; `hipWidth` = perempuan `× 0.68`, laki `× 0.58`. `root.scale = heightScale`; `hipHeight = legLength + 0.12`.

## 3. Rig (`buildCharacterRig(config, geometries, gradientMap, outlineMat, vibe = 'normal')`)

`vibe` adalah parameter fungsi terpisah dari `config` (`'normal' | 'horror'`). Di dalam rig: `ghostType = config.ghostType || 'none'`; `isHorror = vibe === 'horror' || ghostType !== 'none'`.

Warna efektif:
- `effectiveSkinColor`: genderuwo → `#1c1917`; selain itu bila `isHorror` dan kulit salah satu `#ffdbac/#f1c27d/#e0ac69` → `#cbd5e1`; selain itu = `config.skinColor` apa adanya.
- `effectiveHairColor`: tua & tidak override → `#e2e8f0` (tidak berubah).

Pivot yang dikembalikan: `root, bodyPivot, headPivot, leftArmPivot, rightArmPivot, leftLegPivot, rightLegPivot, leftEye, rightEye, mouthPivot, talkingMouth, leftTear, rightTear, proportions` (v3 menambah `leftTear/rightTear` untuk animasi `cry`, keduanya awalnya `visible=false`) — tetapi untuk pocong/kuntilanak/sundel_bolong pivot lengan/kaki **ada sebagai grup kosong yang tidak ditempelkan** (lihat §3), jadi animasinya tidak terlihat.

### Torso & pakaian (berubah dari v1)

Torso utama kini **capsule** `torsoColor` di `y=torsoHeight*0.46`, skala `[torsoWidth*2.05, torsoHeight*0.55, torsoDepth*2.05]` (v1: sphere dada + sphere pinggul terpisah). `torsoColor`: pocong/kuntilanak/sundel_bolong → `#f8fafc`; tuyul/genderuwo → `effectiveSkinColor`; manusia biasa → `shirtColor`.
Perut buncit menjadi sphere terpisah bila `bellyBulge > 0.01` dan bukan pocong (kini termasuk bodyType normal).
Detail gaya baju **hanya dibangun bila `ghostType === 'none'`** (pocong hanya dapat kerah kafan torus `#cbd5e1` skala `0.58,0.55,0.32` di `y=torsoHeight*0.92`); untuk hantu lain `shirtStyle` diabaikan:

| shirtStyle | Detail khas (semua warna dari kode) |
|---|---|
| `tshirt` (default bila field absen) | kerah torus putih `noOutline` skala `0.47,0.43,0.24` di `y=torsoHeight*0.91` |
| `shirt` | 2 kerah cone putih (V) + plaket capsule `#f8fafc` `noOutline` + 4 kancing sphereTiny `#1e293b` di `y=torsoHeight×[0.72,0.54,0.36,0.18]`, `frontZ = torsoDepth*0.98 + max(0, bellyBulge*0.55)` |
| `hoodie` | tudung torus warna baju di belakang leher (rot `x=π/2.6`, skala `0.68,0.72,0.58`), 2 tali serut putih `noOutline`, saku kanguru capsule rotasi `z=π/2` di perut depan |
| `jacket` | kerah tinggi torus `#1e293b`, resleting capsule `#cbd5e1` `noOutline`, ban pinggang torus `#1e293b` skala `[torsoWidth*1.98, torsoDepth*1.98, 0.28]` |
| `overall` | bib dada capsule warna `pantsColor`, 2 tali bahu torus warna bib, 2 kancing kuningan `#f59e0b` `noOutline` |
| `dress` | rok cone warna baju di `y=-legLength*0.16`, skala `[torsoWidth*1.62, legLength*0.65, torsoDepth*1.52]` + pita pinggang torus putih — **satu-satunya gaya yang memberi rok** (di v1 semua perempuan otomatis berrok) |
| `oversize` (baru v3) | potongan gombrong panjang: capsule ekstra lebar di `y=torsoHeight*0.28` skala `[torsoWidth*2.38, torsoHeight*0.68, torsoDepth*2.32]` + 2 motif cone `noOutline` di dada (`#facc15` & `#38bdf8`) + kalung rantai torus `#facc15` di leher |
| `vest_ugal` (baru v3) | rompi tanpa lengan `#18181b`: 2 panel capsule di sisi torso (`x=±torsoWidth*0.54`, skala `[torsoWidth*0.92, torsoHeight*0.56, torsoDepth*2.16]`) di atas torso warna baju + kalung rantai torus `#e2e8f0` |

Lengan: lengan pendek (capsule baju atas + capsule kulit bawah) hanya untuk manusia dengan `tshirt/oversize/vest_ugal/overall/dress`; gaya lain — dan semua hantu non-pocong — lengan panjang satu capsule warna `sleeveColor` (kuntilanak/sundel `#f8fafc`, tuyul/genderuwo kulit efektif, manusia = `shirtColor`), telapak tangan sphere kulit di `y=-torsoHeight*0.65`. Pocong **tidak punya lengan sama sekali**.
Kaki normal: capsule celana + sepatu sphere di `y=-legLength*0.96, z=0.08`, skala sepatu `[limb*1.35, limb*0.85, limb*1.9]` (v1 sedikit berbeda). Tongkat lansia tidak berubah, menempel di `rightArmPivot`.

### Override per jenis hantu

| ghostType | Kaki | Badan/lengan | Kepala/rambut |
|---|---|---|---|
| `pocong` | Kain kafan capsule `#f8fafc` membungkus kedua kaki (skala `[torsoWidth*1.45, legLength*0.58, torsoDepth*1.35]`) + 2 torus tali `#cbd5e1` (di `y=-legLength*0.86` & `*0.35`); pivot kaki tidak ditempel | kerah kafan saja; **tanpa lengan**; tanpa perut buncit | tudung kafan sphere `[faceWidth*1.14, 0.66, 0.62]` + tali torus puncak `y=1.22` + jambul cone `y=1.38`; telinga disembunyikan; rambut `none` |
| `kuntilanak` | Gaun cone `#f8fafc` menjuntai menutupi kaki (`y=-legLength*0.45`, skala `[torsoWidth*1.65, legLength*1.15, torsoDepth*1.55]`); pivot kaki tidak ditempel | torso/lengan putih | rambut sesuai config (preset: `long`) |
| `sundel_bolong` | sama seperti kuntilanak | sama + **luka bolong di punggung**: 2 sphere `noOutline` `#450a0a` (luar, skala `0.22,0.34,0.08`) & `#09090b` (dalam) di `z=-torsoDepth*0.92..0.96`, `y=torsoHeight*0.48` — hanya terlihat dari belakang | sama |
| `tuyul` | Kaki & kaki/sepatu warna kulit efektif (telanjang); celana pendek putih capsule di `y=torsoHeight*0.12` | torso & lengan warna kulit efektif | rambut `none` (botak licin) |
| `genderuwo` | Kaki warna celana, **sepatu warna kulit efektif** `#1c1917` | 4 gumpalan bulu sphere `#09090b` di bahu/dada (skala ~0.26–0.28); torso/lengan kulit efektif | rambut sesuai config (preset `afro`) |

Blush **kembali di v3** (sempat dihapus di v2): bila `!isHorror && (age='anak' || gender='perempuan')`, 2 sphere `#fb7185` `noOutline` di `(±0.32, 0.44, 0.45)` skala `0.075,0.045,0.02` — posisi pipi yang lebih kecil/rapat dari blush v1 (`#fda4af` di `±faceWidth*0.56`).

## 4. Wajah & ekspresi

Kepala/leher/telinga/kacamata bulat tidak berubah dari v1, kecuali: blush kembali di v3 dengan syarat §3; telinga pocong disembunyikan; semua bagian kulit kini memakai `effectiveSkinColor`. Kumis tidak lagi otomatis dari usia saja — kini lewat `showMustache` (default: tua+laki). Detail wajah tambahan ada di §4.1 di bawah.

Mata kini dibuat `createEye(xPos, isLeft)` (argumen sisi dipakai untuk wink & bulu mata). Bila `isHorror`: cincin gelap `#1e1b2e` di belakang mata (skala `0.125,0.145,0.045`, `z=-0.008`), sklera `#fef08a`, pupil `#dc2626` (catchlight horor `#fca5a5` di v3 kini putih lagi di v4).
- `love`: mata diganti **hati merah muda** `#f43f5e` (2 lobus sphereSmall + cone ujung terbalik, semua `MeshBasicMaterial`) — tanpa sklera/pupil sama sekali; `return` awal dari `createEye`.
- `dizzy`: mata **X** — 2 capsule `#1e1b2e` bersilang (±π/4) berbentuk X; tanpa sklera/pupil.
- `laugh` (kedua mata) dan `playful` (**hanya mata kanan**, `!isLeft`): mata **busur tertutup** — torus `#1e1b2e` skala `0.13,0.12,0.06` di `(0,-0.01,0.02)` (wink untuk playful).
- selain itu mata normal: skala grup `surprised/scared/creepy` `1.24`, `angry/disgusted` `0.9`, lain `1.0`; pupil mengecil `×0.52` untuk `surprised/scared/creepy`; offset pupil: `suspicious` `x+0.024`, `sad` `y−0.015`, `sleepy` `y−0.02` (catchlight mengikuti offset pupil). Bulu mata kini menempel **di dalam eyeGroup** sebagai 2 capsule `MeshBasicMaterial #09090f` di sudut luar atas mata (posisi bergantung `isLeft`) — bukan lagi part terpisah di headPivot seperti v3, dan hanya digambar pada jalur mata normal (tidak pada hati/X/busur).

Alis (`noOutline`, warna rambut efektif) kini per-sisi (`leftBrowY/rightBrowY` terpisah): bawaan `y=0.72` (tua rotZ `±0.12`, lain `∓0.08`); `surprised/laugh/love` `0.77, ±0.14`; `scared` `0.76, +0.34/−0.34`; `angry` `0.69, ∓0.34`; `suspicious` **asimetris** kiri `0.77/+0.24`, kanan `0.69/+0.28`; `disgusted` asimetris kiri `0.74/−0.18`, kanan `0.68/+0.36`; `sleepy` `0.70, ±0.06`; `sad/dizzy` `0.73, ±0.28`; `creepy` `0.75, −0.28/+0.28`. (Format rotZ: kiri/kanan; untuk uncomfortable/suspicious kedua alis miring searah — satu naik satu turun.)

Mulut di `mouthPivot` (`y=0.38, z=0.49`), semua `noOutline`. Yang lama tidak berubah: happy & love torus `#be123c` skala `0.14,0.11,0.08` (`love` berbagi cabang happy persis); surprised sphere `#881337` skala `0.065,0.085,0.04` di `(0,-0.01,0)`; angry torus `#9f1239` skala `0.14,0.09,0.08`; sad torus `#be123c` skala `0.13,0.09,0.08`; creepy torus senyum lebar `#450a0a` di `y=0.03` rotasi `(0.15, 0, π)` skala `0.19,0.14,0.08` + 5 jahitan capsule `#09090f` miring bergantian (±0.15). Mulut baru v4: **laugh** — mulut terbuka lebar sphere `#881337` skala `0.115,0.085,0.04` di `(0,-0.015,0.005)` + lidah sphere `#fb7185` di bawahnya; **playful** — senyum happy + lidah capsule `#fb7185` menjulur miring di `(−0.025,−0.048,0.035)`; **scared & dizzy** — mulut menganga sphere `#881337` skala `0.095,0.065,0.04` di `(0,-0.02,0)`; **suspicious** — smirk torus `#be123c` miring di `(0.01,0.015,0)` rotasi `(0.2,0,π+0.28)` skala `0.13,0.08,0.08`; **disgusted** — capsule `#881337` horizontal miring (rot `z=π/2+0.22`) skala `0.032,0.13,0.03` di `(0,-0.025,0.01)`; **sleepy** — berbagi cabang surprised dengan skala y lebih tinggi `0.095`. `talkingMouth` awal di `(0,-0.015,0.015)` skala `0.08,0.05,0.045`, `visible=false` di luar mode yang memakainya. Default ekspresi bila field absen: `isHorror ? 'creepy' : 'happy'`.

### 4.1 Wajah & aksesori tambahan (v3, semua field boolean di `config`)

- `hasEyelashes`: default `gender==='perempuan'` bila field absen. Di v4 bulu mata adalah 2 capsule `MeshBasicMaterial #09090f` **di dalam eyeGroup** (lokal terhadap mata, posisi bergantung `isLeft`: sekitar `(±0.088, 0.068, 0.022)` & `(±0.068, 0.085, 0.024)`, skala ~`0.012,0.045,0.012`) — hanya pada jalur mata normal.
- Air mata: `leftTear/rightTear` sphereSmall `#38bdf8` `noOutline` di `(±0.22, 0.46, 0.51)` skala `0.028,0.048,0.025`. Di v4 loop menentukan visibilitasnya **setelah** cabang animasi: terlihat bila ekspresi aktif `sad` **atau** animasi `cry`, jatuh dengan `tearDrop=(t*1.7)%1` sejauh `0.25` (kanan offset fase `+0.45`) — jadi ekspresi `sad` saja sudah meneteskan air mata tanpa pose cry.
- Keringat (v4, bukan field config): `sweatDrop1/2` — grup berisi sphereSmall + cone `#bae6fd` (tetes di ujung), awalnya di `(0.39,0.78,0.34)` dan `(−0.37,0.72,0.36)`, awal `visible=false`. Loop hanya menampilkannya saat ekspresi aktif `scared`: kedua tetes turun bergantian (`(t*1.35)%1` dan offset `+0.5`, jatuh `0.22/0.20`) disertai gemetar kepala/badan (`headYaw += sin(t*28)*0.03`, `bodyRoll += cos(t*24)*0.015` — ditambahkan ke target pose sebelum lerp). Rig mengembalikan keduanya sebagai `sweatDrop1, sweatDrop2`.
- `hasMustache`: default `tua && laki` bila absen; bila field ada nilainya yang dipakai (jadi bisa dipaksa tampil/sembunyi). Capsule warna rambut efektif horizontal di `(0,0.43,0.53)` skala `0.075,0.24,0.07` — sama seperti kumis v1/v2 kecuali warnanya kini rambut efektif, bukan selalu putih.
- `hasBeard`: jenggot sphere di dagu `(0,0.22,0.34)` skala `[faceWidth*0.74, 0.24, 0.34]` + cone lancip bawah `(0,0.07,0.38)` rotasi `x=π`, warna rambut efektif.
- `hasAcne`: 9 spot sphereTiny `#ef4444` `noOutline` (6 di pipi `x≈±0.28..0.38`, 3 di dahi `y≈0.82..0.86`), skala mengikuti radius tiap spot (`0.018–0.024`, z ×0.65).
- `hasJametGlasses`: kacamata clout — frame torus putih `noOutline` skala `0.29,0.22,0.16` di `x=±0.21`, lensa sphere `#09090b` skala `0.115,0.085,0.025`, jembatan capsule putih; grup miring `rotZ=-0.06` di `(0,0.58,0.53)`. Terpisah dari `hasGlasses` (bulat biasa) — keduanya boleh aktif bersamaan di kode.
- `hasBandana`: torus `#ef4444` di dahi `(0,0.78,-0.01)` rotasi `(π/2.15, 0.06, 0)` skala `[faceWidth*1.98, 1.08, 0.42]` + 2 cone simpul pita di belakang kepala `(±0.08, 0.72, -0.58)`.
- `hasStandardCap`: topi baseball — mahkota sphere `#1d4ed8` skala `[faceWidth*1.05, 0.34, 0.56]` + lidah cylinder `#1e3a8a` ke depan + kancing puncak sphereTiny `#facc15` `noOutline`; grup di `(0,0.96,-0.02)`.
- `hasJametCap`: snapback miring — mahkota sphere `#f43f5e`, lidah rata cylinder `#facc15` ke depan, emblem cone `#38bdf8` `noOutline`; grup di `(0.03,0.97,-0.03)` rotasi `(-0.18, 0.42, -0.18)`.

## 5. Rambut

Resolusi `auto`: tua+laki → `bald`; tua+perempuan → `bun`; anak+perempuan → `pigtails`; dewasa+perempuan → `long`; **lainnya → `neat`** (v1: `spiky`). Pocong & tuyul selalu `none` (tanpa grup rambut). Dasar rambut penutup kepala & rambut samping untuk `bald` tidak berubah.

Model-model (di luar dasar di atas; posisi relatif `hairGroup` di `y=0.58`):
- `neat`: capsule belah samping di `(-0.08, 0.44, 0.24)` rot `(0.35,0.2,1.25)` skala `0.22,0.34,0.24` + sphere `(0.18,0.42,0.26)` skala `0.22,0.16,0.22`.
- `messy`: 6 cone helai acak (posisi/rotasi tetap di kode, rentang `x ±0.24`, `y 0.36–0.58`).
- `mohawk`: 4 cone tengah membujur dari depan ke belakang (`z −0.18..0.28`, `y` menurun `0.03` per cone), skala `0.16,0.38,0.22`.
- `bob`: 2 capsule samping di `±faceWidth*0.88, y=-0.04` skala `0.32,0.34,0.38` + poni depan capsule horizontal di `(0, 0.34, 0.38)`.
- `ponytail`: torus ikat `#f43f5e` di `(0, 0.36, -0.44)` + capsule ekor di `(0, 0.16, -0.58)` rot `x=-0.35`.
- `mullet` (baru v3): jambul depan 2 cone (utama warna rambut di `(0.04,0.62,0.24)`, highlight di `(-0.14,0.56,0.26)`) + ekor belakang panjang capsule di `(0,-0.22,-0.36)` skala `[faceWidth*0.92, 0.65, 0.28]` + 2 cone highlight bawah. Warna highlight: `#f43f5e` bila rambut `#facc15`, selain itu `#facc15`.
- `punk` (baru v3): 8 cone spike liberty tinggi berbaris depan→belakang dan menyamping (`y 0.56–0.78`, skala tinggi `0.46–0.64`), semua warna rambut efektif.
- `spiky`, `pigtails` (+ pita `#f43f5e`), `long`, `bun`, `afro` (6 puff): tidak berubah dari v1.

## 6. Animasi (loop viewport)

Kedip, interpolasi lerp, dan mode lama `idle/talk/walk/wave/jump` tidak berubah rumusnya. Rantai percabangannya kini berurutan: `pocong_hop` → `haunt` → `sit` → `eat` → `fight` → `hug` → `cry` → `kneel` → `jamet_dance` → `talk` → else (`idle/walk/wave/jump`). Di v4 visibilitas air mata & keringat **ditentukan loop setelah cabang pose** dari ekspresi aktif (`sad`/`cry` → air mata; `scared` → keringat + gemetar), menimpa pengaturan cabang mana pun — porting pose renderer wajib mengikuti urutan itu (di renderer: cabang menyembunyikan air mata, lalu lapisan ekspresi menyalakannya lagi untuk `sad`/`cry`). Cabang animasi tetap mengatur `talkingMouth.visible` sendiri, dengan penyesuaian lama: kompensasi kepala lansia kini `headPitch` dasar `= -hunchAngle × 0.6` (v1 ×0.65); ada variabel `headRoll` yang ikut di-lerp ke `headPivot.rotation.z`; dan bila `vibe === 'horror'`, `bodyPitch` dasar ditambah `0.12` (bungkuk menyeramkan) — kecuali `pocong_hop` yang menimpa `bodyPitch` langsung.

| Mode | Rumus inti |
|---|---|
| `pocong_hop` (baru) | `hop = \|sin(t*4.8)\|`; `rootY = hop*0.42`; `bodyPitch = 0.14 − hop*0.18`; `bodyRoll = sin(t*4.8)*0.06`; `headPitch = −0.08 + hop*0.12` (kaku melompat-lompat; lengan/kaki tidak bergerak — memang tidak ada) |
| `haunt` (baru) | melayang `rootY = 0.22 + sin(t*2.6)*0.09`; `bodyPitch += 0.26 + sin(t*2.6)*0.04`; `bodyRoll = sin(t*1.8)*0.07`; kepala miring patah `headRoll = 0.28 + sin(t*3.1)*0.06`, `headPitch = −0.15`, `headYaw = sin(t*1.9)*0.18`; kedua lengan terangkat `l/rArmX = −1.35 ± sin/cos(t*3.2)*0.12`; kaki sedikit menekuk; **mulut menggeram**: `talkingMouth` dipaksa terlihat, skala `(0.095, 0.035+\|sin(t*5.5)\|*0.045, 0.045)`, `mouthPivot.scale.y = 1.15 + snarl*0.2` |
| `sit` (baru v3) | duduk: `rootY = -legLength*0.46*heightScale`; kedua kaki `legX=-1.48`; lengan `x=-0.45, z=±0.22`; `bodyPitch+=0.06`; `headYaw=sin(t*1.4)*0.12`; mulut/air mata tersembunyi |
| `eat` (baru v3) | makan: `chew=\|sin(t*7.5)\|`, `feed=(sin(t*3.2)+1)*0.5`; `bodyPitch+=0.1`; `headPitch += 0.08−feed*0.12`; tangan kiri penahan mangkuk `(-0.95, +0.42)` (tidak ada mesh mangkuk di rig — tangan kosong), tangan kanan menyuap `x=-0.85−feed*1.05`; `talkingMouth` terlihat skala `(0.075, 0.015+chew*0.055, 0.045)` |
| `fight` (baru v3) | bertengkar: `punch=sin(t*9.5)`; `rootY=\|sin(t*9.5)\|*0.06`; `bodyPitch+=0.22`, `bodyRoll=punch*0.18`; `headPitch=−0.14`, `headYaw=−punch*0.15`; pukulan bergantian `armX=−1.45−max(0,±punch)*0.55`; kuda-kuda `legX=-0.35/+0.42`; `talkingMouth` terlihat tetap `(0.09,0.05,0.045)` |
| `hug` (baru v3) | pelukan: `breathe=sin(t*2.8)*0.05`; `rootY=breathe*0.3`; `bodyPitch+=0.12`; `headRoll=0.14`, `headPitch=0.06`; kedua lengan `x=-1.28` merangkul ke dalam (`lArmZ=-0.38+breathe`, `rArmZ=0.38−breathe`) |
| `cry` (baru v3) | menangis: `sob=\|sin(t*8)\|`; `rootY=-sob*0.03`; `bodyPitch+=0.24+sob*0.06`; `headPitch=0.22+sob*0.08`; tangan ke mata `armX=-1.65∓sob*0.12`; `talkingMouth` skala `(0.085, 0.04+sob*0.04, 0.045)`; **air mata terlihat**: `tearDrop=(t*1.8)%1`, kiri `y=0.52−tearDrop*0.24`, kanan offset phase `+0.4 mod 1` |
| `kneel` (baru v3) | berlutut: `rootY=-legLength*0.36*heightScale`; `bodyPitch+=0.18`; `headPitch=-0.16` (mendongak memohon); kedua kaki `legX=1.35`; lengan `x=-1.05, z=∓0.25` |
| `jamet_dance` (baru v3) | joget: `beat=t*8.5`; `rootY=\|sin(beat)\|*0.11`; `bodyRoll=sin(beat*0.5)*0.22`; `bodyPitch+=0.14+sin(beat)*0.08`; kepala `pitch=sin(beat)*0.24`, `yaw=cos(beat*0.5)*0.25`, `roll=−sin(beat*0.5)*0.18`; tangan memompa bergantian `x=-1.15±sin(beat)*0.45`; kaki bergoyang `±sin(beat*0.5)*0.38`; `mouthPivot.scale.y=1.05` tetap |
| `idle` | `rootY=sin(t*2.4)*0.025`; `bodyPitch+=sin(t*2.4)*0.02`; `headYaw=sin(t*1.1)*0.08`; lengan `±0.03` ikut napas |
| `talk` | `syllable=\|sin(t*13.5)*cos(t*5.2)\|`; `talkingMouth.scale=(0.075+0.03s, 0.015+0.075s, 0.045)`; `mouthPivot.scaleY=1+0.25s`; `rootY=sin(t*3.2)*0.02`; `headPitch+=sin(t*6.5)*0.07`; `headYaw=sin(t*2.4)*0.14`; `bodyRoll=sin(t*2.2)*0.04`; lengan `x=-0.35±0.22`, `z=±(0.32±0.12)` |
| `walk` | kecepatan `anak 7.2 / dewasa 5.8 / tua 4.2`; ayunan `anak-dewasa 0.62 / tua 0.38`; `rootY=\|sin(t*v)\|*0.09`; `bodyRoll=cos(t*v)*0.06`; `bodyPitch+=0.06`; kaki berlawanan `±swing`, lengan `∓swing*0.85` |
| `wave` | `rootY=sin(t*3)*0.03`; `bodyRoll=-0.05`; `headYaw=0.12`; `headPitch+=sin(t*6)*0.04`; `rArmZ=-2.55+sin(t*7.5)*0.35`, `rArmX=-0.2`; `lArmZ=0.18` |
| `jump` | fase `(t*4.2) % 2π`, tinggi `max(0,sin)*0.55`; di udara lengan `±2.4`, kaki `lLegX=-0.35`, badan `pitch-=0.08`; mendarat `pitch+=0.12` |

Pose dasar tiap frame (di luar mode di atas): `bodyPitch = hunchAngle (+0.12 bila vibe horor)`, `headPitch = -hunchAngle*0.6`, lengan jatuh alami `lArmZ=0.14`, `rArmZ=-0.14`, `headRoll=0`. Lerp: root `0.18`, body/head `0.15`, lengan/kaki `0.18`. Kedip: siklus `3.6s`, `scaleY 0.12` pada `t%3.6 > 3.45`.

## 7. Viewport studio & perilaku UI (hanya konteks studio, bukan rig)

Scene/kamera/podium/partikel studio tidak berubah dari v1 untuk `vibe='normal'` (bg/fog `#0f172a`, fov 42 di `(0,0.5,4.3)`, ambient `0.85`, key `1.6` di `(4,7,5)`, rim `#38bdf8` `0.65`, podium `#1e293b` + ring `#38bdf8` di `y=-1.15`). Untuk `vibe='horror'` viewport mengubah atmosfernya: bg/fog `#090412`, ambient `#c084fc` `0.55`, key `#fda4af` `1.25`, rim `#dc2626` `1.15`, podium `#180c24`, ring `#ef4444`, partikel `#f43f5e`. Rig dibangun ulang bila `config` **atau `vibe`** berubah.

Perilaku panel UI (tidak berlaku untuk rig produksi — di produksi `vibe`, `expression`, dan animasi ditetapkan eksplisit per scene):
- Memilih preset horor: `vibe='horror'` dan animasi = `preset.defaultAnim || 'haunt'`; **bila animasinya `haunt`, ekspresi ditimpa menjadi `angry`** (preset Kuntilanak yang tertulis `creepy` pun menjadi angry di UI; Pocong yang `pocong_hop` tetap creepy). Memilih preset non-horor: `vibe='normal'`, animasi = `preset.defaultAnim` bila ada (preset jamet/punk: `jamet_dance`/`fight`, tanpa timpa ekspresi), selain itu `haunt/pocong_hop/jamet_dance` yang sedang aktif direset ke `idle`.
- Toggle Horor manual: ekspresi dipaksa `angry` + animasi `haunt`. Kembali ke Normal: `creepy→happy`, dan `haunt→idle` (tetapi `pocong_hop` tidak ikut direset).
- Tombol animasi `haunt` juga memaksa ekspresi `angry`.
- Memilih tipe hantu: `vibe='horror'`, dan tipe pocong langsung animasi `pocong_hop`; memilih `none` tidak mengembalikan vibe.

### Sistem kamera sinematik viewport (v4 — `cinema`)

State di App: `{ shot: 'full', movement: 'manual', lens: 'normal', letterbox: false }`, diteruskan ke `ThreeCartoonViewport({..., cinema})`. Koordinat `CAMERA_SHOTS` adalah koordinat **panggung studio** (karakter di podium asal, kamera default fov 42 di `(0,0.5,4.3)` target `(0,-0.1,0)`) — bila dipakai di scene dunia, terjemahkan sebagai posisi/target relatif subjek, jangan disalin mentah:

| Shot | pos | target | roll |
|---|---|---|---|
| `full` Full Body | `[0, 0.5, 4.3]` | `[0, -0.1, 0]` | 0 |
| `medium` | `[0, 0.55, 2.55]` | `[0, 0.35, 0]` | 0 |
| `closeup` | `[0, 0.72, 1.55]` | `[0, 0.65, 0]` | 0 |
| `low_angle` | `[0.35, -0.75, 2.85]` | `[0, 0.35, 0]` | 0 |
| `high_angle` | `[0, 2.55, 2.75]` | `[0, -0.15, 0]` | 0 |
| `dutch` | `[0.65, 0.25, 2.9]` | `[0, 0.15, 0]` | 0.32 |

Transisi antar-shot: saat shot berubah, `shotTransitionRef` aktif dan tiap frame loop me-lerp `camera.position` dan `controls.target` sebesar `0.12` menuju preset baru sampai jarak < 0.03 (transisi eksponensial, bukan tween waktu-tetap).
`CAMERA_MOVEMENTS`: `manual` (tidak ada modifier); `orbit` — sudut azimut kamera terhadap target ditambah `0.008 rad/frame` (loop studio ~60fps ⇒ ±27°/detik, satu putaran penuh ~13 detik); `push_in` — jarak target `max(1.3, baseZ−0.35+sin(t*0.9)*0.45)` di-lerp `0.08` (napas maju-mundur sinuidal, bukan push satu arah); `dolly_zoom` — gelombang `sin(t*1.4)` memetakan jarak `5.2→2.1` (lerp `0.15`) dan FOV `28→66` sekaligus (vertigo); `handheld` — target digeser shake sinus (`sin(t*7.3)*0.015+cos(t*13.1)*0.008`, y serupa) di-lerp `0.25`, posisi kamera tidak digeser. `LENS_PRESETS`: `wide` 24mm fov 62, `normal` 50mm fov 42, `tele` 85mm fov 26 — FOV di-lerp `0.12` per frame menuju preset lensa (atau rentang dolly-zoom). Roll Dutch diterapkan **setelah** `controls.update()` via `camera.rotateZ(roll + guncangan handheld sin(t*4.5)*0.025)` — di renderer produksi roll dipertahankan hanya pada transisi whip/Dutch yang disengaja. Letterbox 2.39:1 adalah overlay DOM UI (dua bar hitam di viewport web), **bukan** bagian dari canvas — jangan dipakai pada output 9:16 final kecuali memang diinginkan sebagai crop sinematik yang disengaja.
