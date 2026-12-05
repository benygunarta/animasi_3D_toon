# Beny Animasi Style — Animasi 3D Toon

Skill OpenCode untuk membuat animasi/video dengan karakter 3D kartun cel-shaded Three.js yang konsisten di semua video: karakter + pustaka aset pendukung + studio kamera/timeline + cast bible yang sudah disahkan.

## Isi repo

```text
.opencode/skills/beny-animasi-style/
├── SKILL.md                        # aturan wajib skill (pemicu otomatis OpenCode)
└── references/
    ├── kode-asal.tsx               # kode karakter kanonis (v3: 15 preset, mode horor, 8 gaya baju, 14 animasi)
    ├── spesifikasi.md              # bedahan lengkap karakter v2
    ├── cast-bible.md               # DISAHKAN 5 Des 2026: Dito, Sari, Pak Rudi, Bu Maya, Kakek Darma, Nenek Wati
    ├── pustaka_aset_3d_three_js_r3f.html  # pustaka 34 aset (versi (1), toon)
    ├── pustaka-aset.md             # bedahan pustaka aset
    ├── studio_animasi_3d_video_renderer.html  # studio (1): 57 aset, timeline kamera/objek, project JSON
    └── aturan-kamera-studio.md     # bedahan kamera, timeline, panggung studio, preset shot 9:16
```

## Cara memakai

**Sebagai skill project (repo ini):** buka folder repo ini di OpenCode — skill langsung terdeteksi dari `.opencode/skills/beny-animasi-style/`. Sebutkan misalnya `@beny-animasi-style` atau langsung minta: *“Buatkan animasi Bu Maya menjelaskan di ruang kelas, Dito dan Sari mendengarkan.”*

**Sebagai skill global (semua project):** salin folder `beny-animasi-style` ke folder skills global OpenCode:

- Windows: `%USERPROFILE%\.config\opencode\skills\beny-animasi-style\`
- macOS/Linux: `~/.config/opencode/skills/beny-animasi-style/`

## Keputusan produksi yang terkunci di skill

- Format utama: vertikal 9:16 (1080×1920, 30fps)
- Pipeline render: Three.js frame-by-frame (`t = frame/fps`) + ffmpeg — deterministik, bukan rekam browser
- Kamera: keyframe track `{time, pos, target}` + preset shot `CUT_*` (divalidasi lewat stills)
- Adegan disimpan sebagai project JSON (format studio v1.0, diperluas untuk karakter cast)

## Langkah berikutnya

1. Project template renderer (ekstrak rig + aset + timeline JSON → render frame-by-frame)
2. Validasi preset shot `CUT_*` lewat stills casting
3. Pipeline audio: voiceover per cast, lip-sync dari audio asli, caption
