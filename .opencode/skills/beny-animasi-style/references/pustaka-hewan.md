# Pustaka Templet Hewan Fauna Dunia — hasil bedahan kode

Sumber: `pustaka_templet_hewan_fauna_dunia_3d.html` (136.241 byte, 2.504 baris, SHA-256 `8C05E376…0EC6CD9C`). File studio interaktif seperti pustaka lain: inspeksi satu hewan + mode **Arboretum** (semua spesies dalam satu pulau).
Dokumen ini ringkasan terstruktur; bila ada perbedaan, file HTML yang menang.

## 1. Katalog — 41 spesies dalam 6 kelompok

`ANIMAL_CATALOG`: tiap entri `{ id, group, extinct, era?, name, defaultPrimary, defaultAccent, camDist, desc }`. Semua factory adalah arrow `(primary, accent) => Group` di `AnimalFactories`, dan **semuanya beranimasi** via `g.userData.animFn(dt)` (langkah kaki, kepakan, liukan, dsb. — pola akumulasi `dt` yang sama, diubah ke pose `t` untuk render deterministik). Palet UI `FAUNA_PALETTE` (8): Albino/Salju `#f8fafc/#fda4af`, Melanistik/Hitam `#1e293b/#475569`, Emas Sabana `#d97706/#78350f`, Rimau/Karat `#ea580c/#18181b`, Zamrud Tropis `#16a34a/#facc15`, Samudra Biru `#0284c7/#bae6fd`, Fosil/Purba `#a8a29e/#57534e`, Neon Fantasi `#8b5cf6/#22d3ee`.

| Kelompok | `id` — warna bawaan (primer/aksen), camDist |
|---|---|
| mamalia (10) | `singa` `#eab308/#78350f` 7.2 · `gajah` `#64748b/#f8fafc` 8.8 · `jerapah` `#f59e0b/#78350f` 9.8 · `zebra` `#f8fafc/#18181b` 7.4 · `serigala` `#64748b/#cbd5e1` 6.8 · `beruang` `#78350f/#d97706` 7.6 · `kanguru` `#c2410c/#fde68a` 7.5 · `paus_biru` `#0284c7/#e0f2fe` 10.5 · `lumba_lumba` `#38bdf8/#f1f5f9` 7.2 · `kelelawar` `#334155/#94a3b8` 6.5 |
| burung (5) | `elang` `#451a03/#f8fafc` 7.2 · `flamingo` `#f472b6/#18181b` 7.6 · `penguin` `#0f172a/#f8fafc` 6.4 · `burung_hantu` `#78350f/#facc15` 6.2 · `merak` `#1d4ed8/#10b981` 8.2 |
| reptil (5) | `buaya` `#365314/#84cc16` 8.5 · `kura_kura` `#4d7c0f/#78350f` 6.8 · `ular_kobra` `#1e293b/#eab308` 6.8 · `komodo` `#57534e/#a8a29e` 7.8 · `katak` `#22c55e/#ef4444` 5.8 |
| laut (6) | `hiu_putih` `#475569/#f8fafc` 8.2 · `pari_manta` `#1e293b/#e2e8f0` 8.4 · `gurita` `#dc2626/#fca5a5` 7.0 · `ubur_ubur` `#a855f7/#f472b6` 6.5 · `kuda_laut` `#eab308/#f97316` 6.0 · `kepiting` `#ef4444/#fdba74` 6.5 |
| serangga (5) | `kupu_kupu` `#f97316/#18181b` 6.0 · `kumbang_tanduk` `#1e1b4b/#4338ca` 6.2 · `lebah` `#facc15/#18181b` 5.8 · `laba_laba` `#292524/#ea580c` 6.4 · `kalajengking` `#18181b/#b91c1c` 6.6 |
| punah (10) | `trex` `#4d7c0f/#bef264` 9.2 (Kapur Akhir) · `triceratops` `#b45309/#fef3c7` 8.6 · `brachiosaurus` `#0d9488/#99f6e4` 11.5 (Jura Akhir) · `stegosaurus` `#65a30d/#dc2626` 8.6 · `pteranodon` `#7c2d12/#fdba74` 8.4 (Kapur Akhir) · `mammoth` `#78350f/#fef08a` 9.0 (Zaman Es) · `smilodon` `#d97706/#f8fafc` 7.4 (Pleistosen) · `megalodon` `#334155/#cbd5e1` 10.2 (Pliosen) · `dodo` `#64748b/#facc15` 6.2 (abad ke-17) · `trilobita` `#78716c/#d6d3d1` 6.2 (Permian) |

## 2. Sistem material — sudah toon, helper khas fauna

- `createMat(color, opts)`: bercabang `renderStyle` — mode `'toon'` (default file) `MeshToonMaterial` + gradient map bersama, mode `'pbr'` standard. Di project gabungan **selalu toon** (aturan yang sama dengan pustaka/studio); hasil ekstraksi renderer memakai gradient+outline karakter yang sama. Perbedaan kecil: `createMat` fauna menyimpan `userData.origColor/opts` untuk pewarnaan ulang UI — tidak diperlukan di renderer (pewarnaan = bangun ulang factory dengan warna baru); dan mode toon-nya menghormati `opts.doubleSide`.
- `makeMesh(geo, mat, pos, rot, cast, receive)`: identik dengan studio.
- `addEyes(parent, xOff, y, z, size, pupilColor)`: helper khusus fauna — bola mata putih + pupil di depan, dipakai banyak factory hewan. Di renderer helper ini ikut diekstrak ke `assets.js`.
- `applyCelOutlines`: inverted hull seperti studio, tetapi ambang transparannya `< 0.75` (studio < 0.9). Nilai gradient langkah pertama & ketebalan outline file ini sama seperti studio (`90` / `0.03`) — di project gabungan tetap diseragamkan ke nilai karakter (`85` / `0.032`) dengan instans bersama.
- Generator kode template (`generateTemplateCode`) memakai `AnimalFactories[id].toString()` seperti biasa — factory fauna tidak saling memanggil factory lain (kecuali tidak ada), jadi salinan satu factory cukup dengan helper `createMat/makeMesh/addEyes` di atasnya.

## 3. Arboretum — preset adegan semua fauna

`buildArboretumScene()`: pulau cylinder radius `36/37` tinggi `0.6` warna `#365314` di `y=-0.3`, ring jalan `RingGeometry(15.5, 17.5)` `#cbd5e1` di `y=0.02`, lalu ke-41 hewan ditempatkan pada grid 7 kolom spasi `8.2` (`x=(col−3)*8.2`, `z=(row−2.5)*8.2`, 6 baris) dengan warna bawaan katalog; `animFn` semua hewan dikumpulkan ke `arboretumAnimators` dan outline diterapkan ke seluruh grup. Kamera arboretum di `(34, 26, 36)` target `(0, 1.5, 0)`.
Cahaya arboretum (`setArboretumLighting`): `day` bg `#38bdf8` fog `#bae6fd` 0.011 dir `#fffbeb` 1.3; `sunset` bg `#3b1742` fog `#fb923c` 0.015 dir `#fb923c` 1.55; `mist` bg `#cbd5e1` fog `#e2e8f0` 0.026 dir `#f8fafc` 1.1. Framing satu hewan: kamera `(0.85d, 0.58d, 1.0d)` target `(0, 0.2d, 0)`.

## 4. Tumpang-tindih dengan pustaka/studio & aturan sumber

7 `id` ditulis ulang di sini dengan geometri & warna bawaan **berbeda** dari versi studio (`studio_animasi…html`): `gajah`, `kura_kura`, `kupu_kupu`, `lebah`, `trex`, `triceratops`, `brachiosaurus`. Contoh beda aksen: kupu-kupu studio `#f97316/#facc15` vs fauna `#f97316/#18181b` (Monarch); kura-kura studio `#15803d/#eab308` vs fauna Galapagos `#4d7c0f/#78350f`.

Hanya ada di studio (tidak ada di fauna): `burung_elang` (fauna punya `elang` — factory berbeda!), `kucing_anjing`, `ikan_koi`.

Aturan sumber kebenaran untuk skill ini:

1. 34 `id` fauna yang baru **kanonis dari file ini** (singa s.d. trilobita di luar 7 tumpang-tindih).
2. Untuk 7 `id` tumpang-tindih: **jangan mencampur dua implementasi dalam satu project**. Default renderer/pre-existing scenes tetap studio; versi fauna dipilih eksplisit lewat field `"source": "fauna"` pada entri objek project JSON (di luar itu `id` selalu dicari di studio dulu, lalu fauna). Dokumentasikan sumber yang dipilih bila adegan memakai versi fauna dari `id` tumpang-tindih.
3. Nilai `camDist`, warna bawaan, dan `era` di atas adalah milik factory fauna — jangan dipakai untuk factory studio dengan `id` sama (dan sebaliknya).

## 5. Dynamic expression, motion & particles (fragmen `dynamic_expression_motion_export_code_sync.html`)

File ini adalah **fragmen patch, bukan HTML utuh** (diawali/diakhiri penanda `<!-- ... existing code ... -->` dan banyak bagiannya ter-elide) — disimpan verbatim sebagai referensi. Isinya mendefinisikan lapisan ekspresi dinamis untuk hewan di atas factory §1–4:

- **Ekspresi fauna** (`currentExpression` global): `happy` (default), `laugh`, `scream`, `angry`, `sad`, `scared`, `surprised`, `playful`, `love`, `dizzy` — digambar lewat `addEyes(parent, xOff, y, z, size, pupilColor)` dan `addExpressionMouth(parent, x, y, z, width)` yang kini bergantung ekspresi aktif:
  - Mata: `love` = hati merah muda (2 sphere + cone); `dizzy` = X merah (`#ef4444`, box bersilang); `laugh` dan `playful` (mata kanan sosok itu, `idx===1`) = busur torus tertutup; `scared/scream/surprised` = bola mata lebih besar (×1.28) dengan pupil kecil (×0.38); `angry` = pupil merah `#dc2626`.
  - Alis (selalu digambar bersama mata di versi dinamis): box di atas mata, kemiringan mengikuti ekspresi — `angry −side×0.42`, `sad +side×0.36`, `scared/scream/surprised +side×0.25` (naik untuk sad/scared).
  - Mulut: default senyum torus setengah; `laugh`/`scream` = rongga terbuka sphere `#881337` + lidah `#fb7185` (scream lebih tinggi); `angry` = frown; `sad/scared` = frown melengkung; `surprised` = O sphere lonjong; `playful` = senyum + lidah capsule menjulur.
  - Factory hewan baru (yang diperbarui di fragmen: antara lain `babi`, `kepiting`, `kumbang_tanduk`, `lebah`, `kalajengking`, `stegosaurus`) memanggil `addExpressionMouth` di posisi mulut yang spesifik setelah `addEyes`.
- **Gerakan tubuh reaktif per ekspresi** (di loop mode single): `scared/scream` = gemetar (`position.x = sin(t×42)×0.035`, `rotation.z = cos(t×36)×0.03`); `laugh` = pantulan `y = |sin(t×9)|×0.08`; `dizzy` = goyang `rotation.z = sin(t×4.5)×0.12`; ekspresi lain meluruhkan posisi kembali ke 0.
- **Partikel ekspresi** (`buildParticleSystem`/`updateParticleVisuals`): 90 titik `PointsMaterial` (default `#facc15`, ukuran 0,14) mengambang di sekitar hewan, mode dari `currentParticleMode` ('auto' mengikuti ekspresi atau override manual). Palet persisnya:

  | mode | warna | size | speedY | spread |
  |---|---|---|---|---|
  | sparkles | `#fde047` | 0.14 | 0.55 | 0.35 |
  | confetti | `#38bdf8` | 0.17 | 0.85 | 0.75 |
  | anger | `#ef4444` | 0.18 | 1.15 | 0.55 |
  | tears | `#60a5fa` | 0.13 | −0.95 | 0.25 |
  | sweat | `#bae6fd` | 0.13 | −0.75 | 0.35 |
  | shock | `#fb923c` | 0.19 | 1.35 | 0.95 |
  | hearts | `#f472b6` | 0.17 | 0.75 | 0.45 |
  | stars | `#c084fc` | 0.16 | 0.45 | 0.65 (mengorbit, bukan terbang naik) |

  Partikel hanya aktif di mode inspeksi single (bukan arboretum), posisinya terakumulasi dari `dt` dengan wrap ketinggian 0,25–3,8.

- **Export-code sync**: `generateTemplateCode` versi fragmen ini menyertakan metadata ekspresi/partikel di header salinan, TETAPI helper yang diekspor versi ringkas/statis (`addEyes` hanya mata+pupil+alis box tetap, `addExpressionMouth` hanya senyum) — perilaku dinamis tidak ikut terbawa ke kode hasil ekspor. Jangan mengandalkan salinan ekspor itu untuk ekspresi dinamis.

**Implementasi di skill/renderer ini** (bukan menyalin fragmen mentah):
- `addEyes` dinamis + `addExpressionMouth` disediakan `assets.js` hasil ekstraksi; controller menetapkan `setFaunaExpression(entry.expression)` sebelum memanggil factory objek, jadi ekspresi berlaku per objek di scene (`"expression": "angry"` pada entri objek fauna). Factory fauna `(1)` yang belum memanggil `addExpressionMouth` hanya mendapat mata/alis dinamis — mulutnya tetap bawaan factory-nya.
- Partikel diimplementasikan deterministik per objek (`"particleMode"` eksplisit, atau otomatis dari ekspresi): posisi adalah fungsi murni `t` dari posisi dasar seeded (bukan akumulasi `dt` + `Math.random` dari loop asal), palet dan rumus orbit `stars` sama seperti tabel di atas, dan hanya objek yang menyebut ekspresi/partikel yang berpartikel.
- Gerakan reaktif (gemetar/pantulan/goyang) diterapkan pada holder objek di `poseObject` dengan rumus yang sama persis.
- **Hewan baru `babi` (Babi Ternak/Celeng, `Sus scrofa`) hanya muncul sebagai fragmen factory di file ini** (badan, kepala, moncong, mata, mulut — sisanya ter-elide), jadi **belum bisa didaftarkan/dipakai** sampai factory lengkapnya diberikan; jangan mengarang sisa factory-nya dari tebakan.
- Validator scene (`scripts/validate-scene.mjs`) memeriksa `expression` fauna dan `particleMode` pada entri objek, serta daftar ekspresi karakter (13 ekspresi v4 — `scream` **tidak** valid untuk karakter manusia, hanya fauna).
