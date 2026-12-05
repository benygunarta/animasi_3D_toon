# Cast Bible — Karakter Tetap (DISAHKAN)

> **Status:** **terkunci permanen sejak 5 Desember 2026** atas persetujuan user. Keenam nama, peran, dan config di bawah adalah identitas resmi Beny Animasi Style. Config karakter hanya boleh berubah lewat pembaruan file ini (bukan per project/video), dan setiap perubahan kostum/warna permanen harus dicatat di sini sebelum dipakai.

Prinsip: satu preset = satu karakter tetap. Nama dipanggil apa adanya di naskah/prompt (“Dito”, “Bu Maya”); skill memetakan nama → `castId` → config persis di bawah. Bila karakter tidak disebutkan, default tetap preset kode asal = **Dito**.

Semua karakter: `hairStyle: 'auto'`, `customHairOverride: false` kecuali disebut lain, dan `shirtStyle` default `tshirt` (field tidak diisi preset asalnya). Warna rambut lansia mengikuti aturan otomatis `#e2e8f0`. Catatan kode v3: rambut `auto` Dito & Pak Rudi tetap `neat`; blush **kembali** di v3 sehingga Sari & Bu Maya (keduanya non-horor) kini berpipi merona `#fb7185` secara bawaan, dan bulu mata aktif default untuk karakter perempuan; keenam config cast tidak berubah. Preset horor dan jamet/punk **belum** termasuk cast bible ini (preset Sundel Bolong sendiri sudah dihapus dari kode v3). Kode v4 menambah 8 ekspresi baru (`laugh/love/playful/scared/suspicious/sleepy/dizzy/disgusted`) yang boleh dipakai di track karakter cast — config cast tidak berubah karenanya.

## 1. Dito — host/penanya utama

- **Cast ID:** `dito` · **Preset asal:** Anak Laki-laki Kurus (default kode asal)
- **Config terkunci:** laki · anak · kurus · kulit `#ffdbac` · rambut `#3b2f2f` · baju `#3b82f6` · celana `#1e3a8a` · sepatu `#ef4444` · tanpa kacamata/tongkat
- **Peran:** protagonis cilik — yang bertanya, penasaran, memancing penjelasan. Suara penonton dalam cerita.
- **Sifat:** ceria, ingin tahu, cepat kagum. Ekspresi khas: `surprised` saat hook/pertama melihat fenomena, lalu `happy`.
- **Suara (target, engine TTS menyusul):** anak laki-laki, ceria jernih, tempo sedang-cepat, artikulasi jelas.
- **Relasi:** anak Pak Rudi; sahabat Sari; murid Bu Maya.

## 2. Sari — sahabat Dito

- **Cast ID:** `sari` · **Preset asal:** Anak Perempuan Gemuk
- **Config terkunci:** perempuan · anak · gemuk · kulit `#f1c27d` · rambut `#1e1b18` · baju `#ec4899` · celana `#fbcfe8` · sepatu `#f43f5e` · tanpa kacamata/tongkat (rambut `auto` → kuncir dua)
- **Peran:** teman sekelas Dito — yang membayangkan, menanggapi dengan heboh, dan memberi energi komedi ringan.
- **Sifat:** periang, berani, ekspresif. Ekspresi khas: `happy` (hampir selalu), `surprised` saat menimpali Dito.
- **Suara (target):** anak perempuan, terang ceria, tempo sedang.
- **Relasi:** sahabat Dito; murid Bu Maya.

## 3. Pak Rudi — ayah Dito / figur dewasa praktis

- **Cast ID:** `rudi` · **Preset asal:** Pria Dewasa Normal
- **Config terkunci:** laki · dewasa · normal · kulit `#e0ac69` · rambut `#27272a` · baju `#10b981` · celana `#334155` · sepatu `#0f172a` · tanpa kacamata/tongkat
- **Peran:** dewasa penyeimbang — menjawab hal-hal praktis sehari-hari, sesekali jadi narator dewasa.
- **Sifat:** tenang, praktis, sedikit humor datar. Ekspresi khas: `happy` tenang; `angry` hanya untuk bercanda sebentar.
- **Suara (target):** pria dewasa muda, hangat jernih, tempo sedang.
- **Relasi:** ayah Dito; tetangga Kakek Darma & Nenek Wati.

## 4. Bu Maya — guru / penjelas ahli

- **Cast ID:** `maya` · **Preset asal:** Wanita Dewasa Kurus
- **Config terkunci:** perempuan · dewasa · kurus · kulit `#ffdbac` · rambut `#7c2d12` · baju `#8b5cf6` · celana `#4c1d95` · sepatu `#f8fafc` · **kacamata** (rambut `auto` → panjang)
- **Peran:** penjelas utama — yang membawakan fakta sains/logika dengan bahasa sederhana.
- **Sifat:** cerdas, sabar, kredibel. Ekspresi khas: `happy` ramah saat menjelaskan; `surprised` sesaat untuk menekankan hal menakjubkan.
- **Suara (target):** wanita dewasa, tenang dan jelas, tempo agak pelan agar mudah diikuti.
- **Relasi:** guru Dito & Sari; sering berduet dengan Kakek Darma (fakta vs cerita).

## 5. Kakek Darma — sesepuh bijak

- **Cast ID:** `darma` · **Preset asal:** Kakek Tua Kurus
- **Config terkunci:** laki · tua · kurus · kulit `#f1c27d` · rambut `#e2e8f0` · baju `#d97706` · celana `#475569` · sepatu `#451a03` · **kacamata + tongkat** (rambut `auto` → plontos + kumis putih bawaan, bungkuk bawaan)
- **Peran:** pencerita — membawa sudut pandang pengalaman/tradisi dan analogi kehidupan.
- **Sifat:** bijak, pelan, hangat. Ekspresi khas: `happy` lembut; jarang `sad` untuk momen serius.
- **Suara (target):** pria lansia, berat pelan, ada jeda antar kalimat.
- **Relasi:** tetangga keluarga Rudi; pasangan peran dengan Nenek Wati.

## 6. Nenek Wati — sesepuh hangat

- **Cast ID:** `wati` · **Preset asal:** Nenek Tua Gemuk
- **Config terkunci:** perempuan · tua · gemuk · kulit `#ffdbac` · rambut `#f1f5f9` · baju `#0d9488` · celana `#115e59` · sepatu `#1e293b` · **kacamata** (rambut `auto` → sanggul + rok/tunik bawaan)
- **Peran:** pengasuh suasana — menguatkan pesan moral/praktis dengan bahasa rumahan yang mudah diingat.
- **Sifat:** hangat, sabar, humor lembut. Ekspresi khas: `happy`; `surprised` saat menanggapi kehebohan Dito/Sari.
- **Suara (target):** wanita lansia, lembut hangat, tempo pelan-sedang.
- **Relasi:** tetangga keluarga Rudi; pasangan peran dengan Kakek Darma.

## Aturan pakai (berlaku)

1. Nama karakter di prompt/naskah selalu dipetakan ke `castId` + config di atas — jangan menebak ulang preset dari deskripsi (“anak perempuan” tanpa nama = tanya/propose entri baru, bukan asal pakai Sari).
2. Warna pakaian/kulit/rambut, kacamata, dan tongkat adalah identitas visual: menggantinya = perubahan kostum permanen, harus disetujui dan dicatat di file ini sebelum dipakai.
3. Yang boleh berubah per scene hanya yang memang variabel rig: `expression`, mode animasi (`idle/talk/walk/wave/jump`), posisi/keyframe, dan kamera.
4. Suara di atas adalah **spesifikasi target**; pemetaan ke engine/voice TTS nyata dilakukan saat pipeline audio dibangun, dan hasilnya dicatat di sini (nama voice + parameter) agar suara antar episode tetap sama.
5. Karakter tamu (dibutuhkan satu video saja) memakai preset tanpa nama tetap dan tidak seharusnya memakai nama cast di atas.
