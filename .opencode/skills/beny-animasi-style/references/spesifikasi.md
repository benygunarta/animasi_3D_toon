# Spesifikasi Karakter 3D Kartun — hasil bedahan kode (v2)

Sumber: `kode-asal.tsx` = **`3d_cartoon_character_studio (2).tsx`** (85.336 byte, 2.577 baris, SHA-256 `53C74B51…454C0A`). Versi ini menggantikan kode v1 (55.826 byte) sepenuhnya. Dokumen ini ringkasan terstruktur; bila ada perbedaan, kode yang menang.

Perubahan besar v2: preset bertambah 6→13 (mode horor + 5 hantu Nusantara), gaya baju (`shirtStyle`), gaya rambut baru, ekspresi `creepy`, animasi `pocong_hop` & `haunt`, parameter `vibe` pada rig/viewport, **blush dihapus**, dan rambut `auto` laki-laki kini `neat` (bukan `spiky`).

## 1. Preset bawaan (`PRESET_CHARACTERS` — 13 preset)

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
| Sundel Bolong | horror / `haunt` | `sundel_bolong` | perempuan/dewasa/kurus | `#cbd5e1` | `#09090b` / long | `#f8fafc` / `#f8fafc` / `#cbd5e1` | creepy |

Semua preset horor: `customHairOverride: true`, tanpa kacamata (kecuali disebut), tongkat hanya Hantu Kakek.

Palette & daftar pilihan UI:
- `SKIN_TONES` = `#ffdbac, #f1c27d, #e0ac69, #c68642, #8d5524, #cbd5e1, #86efac` (2 terakhir untuk horor)
- `OUTFIT_COLORS` = `#3b82f6, #ec4899, #10b981, #f59e0b, #8b5cf6, #ef4444, #0d9488, #1e1b4b` (`#334155` versi lama diganti `#1e1b4b` hanya di palette UI)
- `HAIR_COLORS` = `#1e1b18, #3b2f2f, #7c2d12, #d97706, #e2e8f0, #ec4899, #3b82f6`
- `HAIR_STYLES` (12) = auto/Otomatis, **neat/Pendek Rapi**, **messy/Berantakan**, spiky/Jambul, **mohawk/Mohawk**, **bob/Bob Pendek**, **ponytail/Kuncir Kuda**, pigtails/Kuncir Dua, long/Panjang, bun/Sanggul, afro/Kribo, bald/Plontos
- `SHIRT_STYLES` (6) = tshirt/Kaos Oblong, shirt/Kemeja, hoodie/Jaket Hoodie, jacket/Jaket, overall/Baju Kodok, dress/Gaun-Tunik
- `EXPRESSIONS` (5) = happy/Senyum, surprised/Kaget, angry/Marah, sad/Sedih, **creepy/Seram**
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

Pivot yang dikembalikan tetap: `root, bodyPivot, headPivot, leftArmPivot, rightArmPivot, leftLegPivot, rightLegPivot, leftEye, rightEye, mouthPivot, talkingMouth, proportions` — tetapi untuk pocong/kuntilanak/sundel_bolong pivot lengan/kaki **ada sebagai grup kosong yang tidak ditempelkan** (lihat §4), jadi animasinya tidak terlihat.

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

Lengan: lengan pendek (capsule baju atas + capsule kulit bawah) hanya untuk manusia dengan `tshirt/overall/dress`; gaya lain — dan semua hantu non-pocong — lengan panjang satu capsule warna `sleeveColor` (kuntilanak/sundel `#f8fafc`, tuyul/genderuwo kulit efektif, manusia = `shirtColor`), telapak tangan sphere kulit di `y=-torsoHeight*0.65`. Pocong **tidak punya lengan sama sekali**.
Kaki normal: capsule celana + sepatu sphere di `y=-legLength*0.96, z=0.08`, skala sepatu `[limb*1.35, limb*0.85, limb*1.9]` (v1 sedikit berbeda). Tongkat lansia tidak berubah, menempel di `rightArmPivot`.

### Override per jenis hantu

| ghostType | Kaki | Badan/lengan | Kepala/rambut |
|---|---|---|---|
| `pocong` | Kain kafan capsule `#f8fafc` membungkus kedua kaki (skala `[torsoWidth*1.45, legLength*0.58, torsoDepth*1.35]`) + 2 torus tali `#cbd5e1` (di `y=-legLength*0.86` & `*0.35`); pivot kaki tidak ditempel | kerah kafan saja; **tanpa lengan**; tanpa perut buncit | tudung kafan sphere `[faceWidth*1.14, 0.66, 0.62]` + tali torus puncak `y=1.22` + jambul cone `y=1.38`; telinga disembunyikan; rambut `none` |
| `kuntilanak` | Gaun cone `#f8fafc` menjuntai menutupi kaki (`y=-legLength*0.45`, skala `[torsoWidth*1.65, legLength*1.15, torsoDepth*1.55]`); pivot kaki tidak ditempel | torso/lengan putih | rambut sesuai config (preset: `long`) |
| `sundel_bolong` | sama seperti kuntilanak | sama + **luka bolong di punggung**: 2 sphere `noOutline` `#450a0a` (luar, skala `0.22,0.34,0.08`) & `#09090b` (dalam) di `z=-torsoDepth*0.92..0.96`, `y=torsoHeight*0.48` — hanya terlihat dari belakang | sama |
| `tuyul` | Kaki & kaki/sepatu warna kulit efektif (telanjang); celana pendek putih capsule di `y=torsoHeight*0.12` | torso & lengan warna kulit efektif | rambut `none` (botak licin) |
| `genderuwo` | Kaki warna celana, **sepatu warna kulit efektif** `#1c1917` | 4 gumpalan bulu sphere `#09090b` di bahu/dada (skala ~0.26–0.28); torso/lengan kulit efektif | rambut sesuai config (preset `afro`) |

Blush v1 **dihapus total** di v2 (tidak ada lagi pipi merona untuk anak/perempuan).

## 4. Wajah & ekspresi

Kepala/leher/telinga/kumis/kacamata tidak berubah dari v1, kecuali: tidak ada blush; telinga pocong disembunyikan; semua bagian kulit kini memakai `effectiveSkinColor`.

Mata di `x=±0.21, y=0.58, z=0.48`. Bila `isHorror`: cincin gelap `#1e1b2e` di belakang mata (skala `0.125,0.145,0.045`, `z=-0.008`), sklera `#fef08a`, pupil `#dc2626`, catchlight `#fca5a5`. Skala mata: `surprised`/`creepy` `1.24`, `angry` `0.92`; pupil mengecil `×0.55` untuk `surprised` **dan** `creepy` (v1: surprised ×0.72).

Alis (`noOutline`, warna rambut efektif): happy/normal `y=0.72` (tua `±0.12`, lain `∓0.08`); surprised `0.77, ±0.14`; angry `0.69, ∓0.34`; sad `0.73, ±0.28`; **creepy `y=0.75`, rotZ kiri `−0.28`, kanan `+0.28`**.

Mulut di `mouthPivot` (`y=0.38, z=0.49`), semua `noOutline`. happy/surprised/angry/sad tidak berubah dari v1. **creepy**: torus senyum lebar `#450a0a` di `y=0.03` rotasi `(0.15, 0, π)` skala `0.19,0.14,0.08` + 5 jahitan capsule vertikal `#09090f` di `x∈[−0.10..0.10]`. Default ekspresi bila field absen: `isHorror ? 'creepy' : 'happy'`.

## 5. Rambut

Resolusi `auto`: tua+laki → `bald`; tua+perempuan → `bun`; anak+perempuan → `pigtails`; dewasa+perempuan → `long`; **lainnya → `neat`** (v1: `spiky`). Pocong & tuyul selalu `none` (tanpa grup rambut). Dasar rambut penutup kepala & rambut samping untuk `bald` tidak berubah.

Model-model (di luar dasar di atas; posisi relatif `hairGroup` di `y=0.58`):
- `neat`: capsule belah samping di `(-0.08, 0.44, 0.24)` rot `(0.35,0.2,1.25)` skala `0.22,0.34,0.24` + sphere `(0.18,0.42,0.26)` skala `0.22,0.16,0.22`.
- `messy`: 6 cone helai acak (posisi/rotasi tetap di kode, rentang `x ±0.24`, `y 0.36–0.58`).
- `mohawk`: 4 cone tengah membujur dari depan ke belakang (`z −0.18..0.28`, `y` menurun `0.03` per cone), skala `0.16,0.38,0.22`.
- `bob`: 2 capsule samping di `±faceWidth*0.88, y=-0.04` skala `0.32,0.34,0.38` + poni depan capsule horizontal di `(0, 0.34, 0.38)`.
- `ponytail`: torus ikat `#f43f5e` di `(0, 0.36, -0.44)` + capsule ekor di `(0, 0.16, -0.58)` rot `x=-0.35`.
- `spiky`, `pigtails` (+ pita `#f43f5e`), `long`, `bun`, `afro` (6 puff): tidak berubah dari v1.

## 6. Animasi (loop viewport)

Kedip, interpolasi lerp, dan mode lama `idle/talk/walk/wave/jump` tidak berubah rumusnya, dengan tiga penyesuaian: kompensasi kepala lansia kini `headPitch` dasar `= -hunchAngle × 0.6` (v1 ×0.65); ada variabel `headRoll` yang ikut di-lerp ke `headPivot.rotation.z`; dan bila `vibe === 'horror'`, `bodyPitch` dasar ditambah `0.12` (bungkuk menyeramkan) — kecuali `pocong_hop` yang menimpa `bodyPitch` langsung.

| Mode | Rumus inti |
|---|---|
| `pocong_hop` (baru) | `hop = \|sin(t*4.8)\|`; `rootY = hop*0.42`; `bodyPitch = 0.14 − hop*0.18`; `bodyRoll = sin(t*4.8)*0.06`; `headPitch = −0.08 + hop*0.12` (kaku melompat-lompat; lengan/kaki tidak bergerak — memang tidak ada) |
| `haunt` (baru) | melayang `rootY = 0.22 + sin(t*2.6)*0.09`; `bodyPitch += 0.26 + sin(t*2.6)*0.04`; `bodyRoll = sin(t*1.8)*0.07`; kepala miring patah `headRoll = 0.28 + sin(t*3.1)*0.06`, `headPitch = −0.15`, `headYaw = sin(t*1.9)*0.18`; kedua lengan terangkat `l/rArmX = −1.35 ± sin/cos(t*3.2)*0.12`; kaki sedikit menekuk; **mulut menggeram**: `talkingMouth` dipaksa terlihat, skala `(0.095, 0.035+\|sin(t*5.5)\|*0.045, 0.045)`, `mouthPivot.scale.y = 1.15 + snarl*0.2` |
| `idle` | `rootY=sin(t*2.4)*0.025`; `bodyPitch+=sin(t*2.4)*0.02`; `headYaw=sin(t*1.1)*0.08`; lengan `±0.03` ikut napas |
| `talk` | `syllable=\|sin(t*13.5)*cos(t*5.2)\|`; `talkingMouth.scale=(0.075+0.03s, 0.015+0.075s, 0.045)`; `mouthPivot.scaleY=1+0.25s`; `rootY=sin(t*3.2)*0.02`; `headPitch+=sin(t*6.5)*0.07`; `headYaw=sin(t*2.4)*0.14`; `bodyRoll=sin(t*2.2)*0.04`; lengan `x=-0.35±0.22`, `z=±(0.32±0.12)` |
| `walk` | kecepatan `anak 7.2 / dewasa 5.8 / tua 4.2`; ayunan `anak-dewasa 0.62 / tua 0.38`; `rootY=\|sin(t*v)\|*0.09`; `bodyRoll=cos(t*v)*0.06`; `bodyPitch+=0.06`; kaki berlawanan `±swing`, lengan `∓swing*0.85` |
| `wave` | `rootY=sin(t*3)*0.03`; `bodyRoll=-0.05`; `headYaw=0.12`; `headPitch+=sin(t*6)*0.04`; `rArmZ=-2.55+sin(t*7.5)*0.35`, `rArmX=-0.2`; `lArmZ=0.18` |
| `jump` | fase `(t*4.2) % 2π`, tinggi `max(0,sin)*0.55`; di udara lengan `±2.4`, kaki `lLegX=-0.35`, badan `pitch-=0.08`; mendarat `pitch+=0.12` |

Pose dasar tiap frame (di luar mode di atas): `bodyPitch = hunchAngle (+0.12 bila vibe horor)`, `headPitch = -hunchAngle*0.6`, lengan jatuh alami `lArmZ=0.14`, `rArmZ=-0.14`, `headRoll=0`. Lerp: root `0.18`, body/head `0.15`, lengan/kaki `0.18`. Kedip: siklus `3.6s`, `scaleY 0.12` pada `t%3.6 > 3.45`.

## 7. Viewport studio & perilaku UI (hanya konteks studio, bukan rig)

Scene/kamera/podium/partikel studio tidak berubah dari v1 untuk `vibe='normal'` (bg/fog `#0f172a`, fov 42 di `(0,0.5,4.3)`, ambient `0.85`, key `1.6` di `(4,7,5)`, rim `#38bdf8` `0.65`, podium `#1e293b` + ring `#38bdf8` di `y=-1.15`). Untuk `vibe='horror'` viewport mengubah atmosfernya: bg/fog `#090412`, ambient `#c084fc` `0.55`, key `#fda4af` `1.25`, rim `#dc2626` `1.15`, podium `#180c24`, ring `#ef4444`, partikel `#f43f5e`. Rig dibangun ulang bila `config` **atau `vibe`** berubah.

Perilaku panel UI (tidak berlaku untuk rig produksi — di produksi `vibe`, `expression`, dan animasi ditetapkan eksplisit per scene):
- Memilih preset horor: `vibe='horror'` dan animasi = `preset.defaultAnim || 'haunt'`; **bila animasinya `haunt`, ekspresi ditimpa menjadi `angry`** (preset Kuntilanak/Sundel Bolong yang tertulis `creepy` pun menjadi angry di UI; Pocong yang `pocong_hop` tetap creepy).
- Toggle Horor manual: ekspresi dipaksa `angry` + animasi `haunt`. Kembali ke Normal: `creepy→happy`, dan `haunt→idle` (tetapi `pocong_hop` tidak ikut direset).
- Tombol animasi `haunt` juga memaksa ekspresi `angry`.
- Memilih tipe hantu: `vibe='horror'`, dan tipe pocong langsung animasi `pocong_hop`; memilih `none` tidak mengembalikan vibe.
