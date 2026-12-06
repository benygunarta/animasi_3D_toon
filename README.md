# Beny Animasi Style — Animasi 3D Toon

Skill OpenCode untuk membuat animasi/video dengan karakter 3D kartun cel-shaded Three.js yang konsisten di semua video: karakter + pustaka aset pendukung + studio kamera/timeline + cast bible yang sudah disahkan.

## Isi repo

```text
.opencode/skills/beny-animasi-style/
├── SKILL.md                        # aturan wajib skill (pemicu otomatis OpenCode)
└── references/
    ├── kode-asal.tsx               # kode karakter kanonis (v3: 15 preset, mode horor, 8 gaya baju, 14 animasi)
    ├── spesifikasi.md              # bedahan lengkap karakter v3
    ├── cast-bible.md               # DISAHKAN 5 Des 2026: Dito, Sari, Pak Rudi, Bu Maya, Kakek Darma, Nenek Wati
    ├── pustaka_aset_3d_three_js_r3f.html  # pustaka 34 aset (versi (1), toon)
    ├── pustaka-aset.md             # bedahan pustaka aset
    ├── studio_animasi_3d_video_renderer.html  # studio (1): 57 aset, timeline kamera/objek, project JSON
    ├── aturan-kamera-studio.md     # bedahan kamera, timeline, panggung studio, preset shot 9:16
    ├── sinematografi.md            # teknik sinematografi, komposisi vertikal, rig lighting, atmosfer
    ├── pustaka-hewan.md            # bedahan pustaka fauna 41 spesies + pustaka_templet_hewan_fauna_dunia_3d.html
    └── dynamic_expression_motion_export_code_sync.html  # fragmen patch: ekspresi dinamis fauna + partikel (lihat pustaka-hewan.md §5)
```

## Cara memakai

**Sebagai skill project (repo ini):** buka folder repo ini di OpenCode — skill langsung terdeteksi dari `.opencode/skills/beny-animasi-style/`. Sebutkan misalnya `@beny-animasi-style` atau langsung minta: *“Buatkan animasi Bu Maya menjelaskan di ruang kelas, Dito dan Sari mendengarkan.”*

## Renderer template (`renderer/`)

Project Three.js deterministik yang mengimplementasikan pipeline skill ini: membaca project JSON (format studio v1.0 + entri `characters[]` untuk cast), menempatkan kamera/objek/karakter pada `t` yang sama tiap frame, menangkap PNG per frame (Chrome/Edge headless), lalu menggabungkannya menjadi MP4 dengan ffmpeg.

```text
renderer/
├── package.json                 # three + puppeteer-core (browser diambil dari Chrome/Edge terpasang)
├── index.html                   # halaman render (importmap three)
├── scenes/
│   ├── sample.json              # contoh multi-shot: kelas — wide → close-up Dito → orbit Maya/Dito
│   ├── sample-sit.json          # contoh: Sari duduk di meja (pose sit) → close-up Dito
│   ├── sample-ride.json         # contoh berkendara: driver+penumpang bermount di motor bergerak (pose ride/ride_talk)
│   ├── sample-flashback.json    # contoh flashback: nenek–cucu bergandengan tangan (hold_hand_l/r), era hangat terpisah
│   ├── sample-sumur-diam.json   # contoh anti-reveal: satu shot diam di sumur, sumber suara di luar frame (§13)
│   ├── sample-run.json          # contoh walk→run: kecepatan lintasan disamakan ke langkah (2,23→4,95 m/s), kamera mengikuti (§14)
│   ├── sample-sebut.json        # contoh cue narasi: disebut tampil (onScreen) vs disebut off-screen disengaja (§15)
│   ├── sample-kaki.json         # contoh pilihan framing: full-body → shoot kaki, keduanya bertag & terverifikasi (§17)
│   ├── sample-gubuk.json        # contoh set gubuk_tua: Kyai menyapa di depan tangga (lokasi gubuk-pemujaan)
│   ├── sample-buku.json         # contoh buku_tua: tertutup → terbuka → halaman membalik via bookTimeline
│   ├── sample-gubuk-dalam.json  # contoh interior_gubuk: Kyai & Bayu di dalam gubuk (lokasi gubuk-dalam)
│   ├── sample-surat.json        # contoh surat_kuno: tersegel → terbuka terbaca via letterTimeline
│   └── sample-altar.json        # contoh altar_pemujaan: paviliun altar, sesajen, lilin & dupa
│   └── sample-fauna.json        # contoh fauna: singa/jerapah/merak/penguin (source fauna) + orbit
├── scripts/
│   ├── extract-sources.mjs      # generate src/character.js & src/assets.js dari file kanonis skill
│   ├── split-cameras.mjs        # pecah shot inline scene menjadi file per-sudut di src/cameras/
│   ├── validate-scene.mjs       # validasi scene: aset/cast dikenal, cakupan shot, melayang, hadap & jarak dialog, mount/jok kendaraan, framing
│   └── render.mjs               # CLI render still/frame -> PNG -> ffmpeg MP4
└── src/
    ├── main.js                  # scene builder + window.__setTime(t) deterministik
    ├── character.js             # GENERATED: rig v3 (helpers, proportions, buildCharacterRig)
    ├── assets.js                # GENERATED: 57 factory studio + createMat/makeMesh toon bersama
    ├── cast.js                  # 6 config cast terkunci (salinan cast-bible.md)
    ├── cameras/                 # satu file per sudut kamera (10 sudut) + index.js registry; scene menyebut namanya di "shots"
    ├── locations/               # satu file per tempat latar (kelas, sabana, kuburan, ruang-tamu, ruang-kerja, warkop, rumah-senja) + registry; scene menyebutnya lewat "location"
    ├── assets-room.js           # GENERATED: set ruang tamu-kerja minimalis (builder diekstrak dari file sumbernya)
    ├── assets-gubuk.js          # GENERATED: set gubuk tua diorama (builder diekstrak dari file sumbernya)
    ├── assets-book.js           # GENERATED: buku tua antik berartikulasi (builder diekstrak dari file sumbernya)
    ├── assets-interior.js       # GENERATED: interior gubuk tua (builder diekstrak dari file sumbernya)
    ├── assets-surat.js          # GENERATED: surat kuno perkamen tiga lipatan (builder diekstrak dari file sumbernya)
    ├── assets-altar.js          # GENERATED: altar pemujaan & sesajen (builder diekstrak dari file sumbernya)
    ├── pose.js                  # mesin pose 14 mode (simulasi langkah tetap 1/60s)
    └── timeline.js              # evaluateTrack smoothStep + track langkah animasi/ekspresi
```

Jalankan (butuh Node ≥18, Chrome atau Edge terpasang, dan `ffmpeg` di PATH):

```powershell
cd renderer
npm install
npm run still                                   # still pada t=2s -> output/still-t2.png
node scripts/render.mjs --frames 0-89           # 90 frame pertama -> output/sample.mp4
node scripts/render.mjs                         # render penuh sesuai durasi scene
node scripts/render.mjs --scene scenes/sample-sit.json --still 1
```

Setelah file kanonis skill berubah (kode karakter / studio), perbarui modulnya dengan `npm run extract` lalu commit hasilnya.

### Adaptor Remotion (`remotion/`)

Jalur A: scene Three.js yang sama dirender manual lalu disalin ke tekstur komposisi 2D Remotion — jadi satu controller (`renderer/src/controller.js`) dipakai oleh pipeline PNG/ffmpeg maupun Remotion, lengkap dengan audio/caption/timeline Remotion bila diperlukan.

```powershell
cd remotion
npm install
npm run still     # still frame ke-90 scene sample -> out/still.png
npm run render    # render penuh BenyScene -> out/sample.mp4 (--gl=swangle untuk WebGL headless)
npm start         # Remotion Studio untuk preview interaktif
```

Komposisi terdaftar: `BenyScene` (sample kelas), `BenySit` (sample-sit), `BenyFauna` (sample-fauna) — semuanya membaca file scene JSON yang sama dengan folder `renderer/scenes/`. Render Remotion mengeksekusi frame secara paralel, jadi controller selalu di-warm-up deterministik dari `t=0` (tidak ada status antar-frame). WebGL headless memakai flag `--gl=swangle` yang sudah terpasang di script npm.

**Sebagai skill global (semua project):** salin folder `beny-animasi-style` ke folder skills global OpenCode:

- Windows: `%USERPROFILE%\.config\opencode\skills\beny-animasi-style\`
- macOS/Linux: `~/.config/opencode/skills/beny-animasi-style/`

## Keputusan produksi yang terkunci di skill

- Format utama: vertikal 9:16 (1080×1920, 30fps)
- Pipeline render: Three.js frame-by-frame (`t = frame/fps`) + ffmpeg — deterministik, bukan rekam browser
- Kamera: multi-shot dinamis (`shots[]`: cut/whip, orbit/crane/dolly-zoom/handheld) + preset shot `CUT_*` 9:16 (divalidasi lewat stills)
- Lighting: satu rig bernama per adegan (`studio_clean`, `day_soft`, `golden_hour`, `night_moody`, `horror`, `noir`, `neon`, `greenscreen_even`) + atmosfer sinematik opsional — lihat `sinematografi.md`
- Adegan disimpan sebagai project JSON (format studio v1.0, diperluas untuk karakter cast)

## Langkah berikutnya

1. ~~Project template renderer~~ — **selesai**: `renderer/` (Three.js frame-by-frame + ffmpeg; teruji render 1080×1920 @30fps)
2. Validasi lanjutan preset shot `CUT_*` untuk semua ukuran shot (close-up s.d. wide) lewat stills
3. Pipeline audio: voiceover per cast, lip-sync dari audio asli, caption
