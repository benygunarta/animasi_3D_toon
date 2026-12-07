# EP01 versi narasi final — catatan produksi

## Patokan

- **Suara:** `public/ep01-narasi-final.wav` — narator tunggal (POV Yuda), **134,2 detik**, 24 kHz mono. File ini identik dengan lampiran audio.
- **Gambar:** 9 scene, batasnya mengikuti **jeda antar paragraf narasi**, bukan panel 8 × 15 detik.
- **Tidak ada lip-sync/animasi `talk`.** Tokoh hanya bereaksi; mulut tertutup. Tidak ada suara tokoh lain.
- **Sesuai skill terbaru (sinematografi §9–§15)** — lihat daftar penerapan di bawah.

## Peta beat (frame @30 fps)

| Scene | Detik | Frame | Isi narasi | Latar |
|---|---|---|---|---|
| s01-arrival | 0–15,6 | 0–468 | Motor berhenti, kabut, "seperti memanggil dari jauh" | dusun-jalan |
| s02-family | 15,6–35,9 | 468–1077 | Ibu menyapa, Yuda menjawab, Bayu menimpali | rumah-senja |
| s03-debt | 35,9–53,6 | 1077–1608 | Catatan hutang; ekspresi Ibu dulu, baru reaksi Yuda | rumah-senja |
| s04-present-corner | 53,6–60,0 | 1608–1800 | Rumah tua, sudut gelap/lampu (masa kini) | rumah-senja (horror) |
| s05-flashback | 60,0–66,0 | 1800–1980 | Yuda kecil + Nenek, genggam tangan, peringatan | rumah-senja (golden_hour) |
| s06-memory-after | 66,0–74,3 | 1980–2229 | Kutipan Nenek berlanjut; kamera di Yuda dewasa | rumah-senja (horror) |
| s07-doubt | 74,3–90,4 | 2229–2712 | Tawa kecil, gumaman Bayu menggantung, ditepis | rumah-senja |
| s08-village | 90,4–115,5 | 2712–3465 | Warga di gang; Sumur Jago; "ditumbal" | gang-malam |
| s09-footprint | 115,5–134,2 | 3465–4026 | Wide → insert jejak (122,5–126,2) → reaksi Yuda saat panggilan → "Yuda" | ladang-sumur |

**Total: 4026 frame = 134,2 detik.**

## Penerapan aturan skill terbaru

- **§9 shot dari fungsi beat:** wide → medium → reaksi. S03: ekspresi Ibu ditunjukkan dulu, baru reaksi Yuda (*show-then-react*). S09: wide (sumur dikenalkan sekali) → insert jejak → reaksi.
- **§10 staging terukur:** pasangan dialog dijaga 1,4–2,4 m origin-ke-origin dan kepala tidak saling menempel di proyeksi 9:16 (kepala dewasa lebarnya ~1,15 m — jarak origin saja tidak cukup); kaki di y=0 (eksterior) / y=0,2 (interior).
- **§10.2 kendaraan:** motor tetap properti statis menyamping; Yuda berdiri di sisinya lalu berjalan. Transisi *dismount* belum terdata di skill, jadi Yuda tidak dibuat sebagai rider manual; tidak ada mount/keyframe palsu.
- **§12 flashback:** scene **terpisah**, satu era, `golden_hour`, Yuda versi `anak` dengan warna baju sama, genggaman `hold_hand_l`/`hold_hand_r` jarak **0,68 m** (pose dikompensasi per proporsi di `pose.js`), masuk/keluar lewat *match on object* pada prop `sudut_goresan` yang sama antara S04–S05–S06.
- **§13 anti-reveal:** sumur hanya diperlihatkan sekali di wide S09. Insert jejak diakhiri tepat saat panggilan dimulai (126,2 s), lalu kamera beralih ke profil Yuda dari timur-laut (±6 m, sumur di belakang kamera): **4,3 detik statis** + push halus, look-room ke sumber off-screen. Kamera tidak pernah menatap lubang sumur.
- **Jejak terbaca:** 3 tapak belah dua (scale 0,95–1,05) berbibir lumpur terang membentuk satu garis dari bibir sumur ke arah Yuda; insert dari barat (±3 m, y≈2,1) menatap ke timur — jejak foreground, Yuda di latar, sumur di luar frame.
- **§14 gerak:** S01 jalan 1,98 m dalam 1,0 s = 1,98 m/s (langkah dewasa 2,23 m/s, rasio 0,89). Belok tajam dilakukan di batas *cut* 5,5 s, bukan diputar pelan.
- **§15 narasi vs visual:** Nenek disebut lagi di voiceover saat kamera sudah kembali ke Yuda dewasa — *established character* off-screen, tidak dipaksa muncul tiap nama disebut.
- **Tidak ada `narrationCues`:** seluruh tokoh memakai config generik tanpa `castId` (Yuda/Bayu/Ibu/Nenek bukan cast bible). Keputusan on-screen/off-screen didokumentasikan di tabel beat ini, bukan lewat field yang validator tidak bisa petakan.

## File yang dipakai

- `renderer/scenes/generate-ep01-narasi.mjs` — generator 9 scene + 24 file kamera (`src/cameras/ep01v3-*`), mendaftar otomatis.
- `renderer/scenes/ep01-narasi/s01…s09.json` — scene aktif.
- `renderer/src/locations/dusun-jalan.js`, `gang-malam.js`, `ladang-sumur.js` — latar baru.
- `renderer/src/assets-extra.js` — prop lokal `sumur_jago`, `jejak_babi`, `meja_hutang`, `sudut_goresan` (belum dipromosikan ke katalog skill).
- `src/Ep01Narasi.tsx` — 9 `<Sequence>` + `<Audio>` + `<Subtitles>`, composition id **`Ep01Narasi`**.
- `src/ep01-subtitles.ts` — 28 cue subtitle, teks dari naskah narasi final, waktu dari transkripsi WAV.
- `src/Subtitles.tsx` — overlay di **76% tinggi frame** (zona aman caption 9:16 §2), fade 4 frame di ujung cue.
- `public/ep01-sfx.wav` — SFX **134,2 detik**, 48 kHz mono, dibuat oleh `scripts/make-ep01-sfx.py`.
  Isi: angin, motor berhenti (0–4,3 s), deritan kayu, kertas hutang, hum lampu (53,6–60 s), degup, resonansi jauh, drone sumur (126,2–134,2 s), whoosh halus di batas scene. **Non-vokal** — tidak ada suara manusia/chanting.
  Dipasang sebagai `<Audio volume={0.35}>` terpisah dari narasi, jadi narator tetap paling jelas.
  Regenerasi: `npm run sfx:ep01`.

> File scene lama `s04-grandma`, `s05-doubt`, `s06-village`, `s07-footprint` (dari versi 7 scene) sudah tidak dipakai komposisi; dibiarkan sebagai arsip.

## Revisi v6 — audit stills (validator PASS ≠ visual benar)

Audit stills v3 menemukan validator lolos padahal visual salah di hampir semua scene. Perbaikan (generator ditulis ulang staging/kameranya, lalu diverifikasi still per shot):

- **S01:** motor diputar menyamping (terbaca sebagai motor), Yuda berdiri di sisinya t=0–1 lalu jalan (lintasan 1,98 m/1 dtk ≈ stride dewasa); rumah dusun digeser agar utuh di frame, bukan tersayat tepi.
- **S02/S07:** trio ditata berjenjang kedalaman dengan jarak kepala terpisah ≥1,4 m antar-origin — versi lama (±0,96 m) membuat kepala Bayu–Yuda menempel hidung-ke-hidung. Kamera tunggal 4 shot mengikuti beat bicara (Ibu → Yuda → Bayu), jarak ~5–7 m setinggi mata.
- **S03:** prop baru **`meja_hutang`** (`assets-extra.js`) — meja + tumpukan catatan di antara Ibu–Yuda; narasi "tidak langsung menyentuhnya" kini punya objeknya (sebelumnya tidak ada meja/kertas sama sekali di frame).
- **S04–S06:** prop baru **`sudut_goresan`** — panel sudut rumah dengan goresan silang tak rapi sebagai objek *match* beneran antara masa kini dan flashback (sebelumnya hanya "sudut gelap" tanpa objek; Yuda juga terpotong tepi frame).
- **S05:** pose `hold_hand_l/r` di `pose.js` kini dikompensasi per proporsi (yang pendek mengangkat lengan, yang tinggi membungkuk lebih dalam) — tangan Nenek–Yuda kecil sekarang benar-benar bertemu (juga memperbaiki `sample-flashback` & EP03 S03). Gaun Nenek diganti cokelat karat agar tidak menyatu dengan kulit.
- **S08:** dua kelompok saling berhadapan lintas gang (warga bercerita ke Yuda–Bayu, bukan warga↔warga); Warga2 menoleh pergi saat "ditumbal", Yuda berbalik ke Bayu saat gumaman. Fog gang dikurangi & *groundMist* dimatikan (kaki sebelumnya tercuci kabut), exposure dinaikkan. Rumah kiri digeser mundur — tiang sudut 0,18 m di factory `rumah_modern` sebelumnya jatuh persis di depan wajah Warga1.
- **S09:** kamera reaksi dipindah ke timur-laut Yuda (±6 m) — wajah profilnya kini terlihat dengan sumur di belakang kamera (sebelumnya punggung kepala mengisi frame selama panggilan); insert jejak dari barat menatap ke timur (jejak foreground besar terbaca, sumur di luar frame — sebelumnya kamera menatap ke dalam lubang sumur). Jejak ditata sebagai satu garis dari bibir sumur ke arah Yuda, skala 0,95–1,05.

## Status

- `node scripts/validate-scene.mjs` → **9 scene aktif PASS tanpa WARN**; seluruh 57 file scene di `renderer/scenes/` juga tanpa FAIL (WARN lama di `ep01/` lama dan timing shot EP03 tidak terkait revisi ini).
- **Stills v6 terverifikasi visual** satu per shot di `renderer/output/ep01v6-*.png`; still komposisi Remotion (`Ep01Narasi` frame 600) juga terverifikasi.
- Video penuh **sudah di-render**: `out/ep01-narasi/tumbal-pesugihan-babi-ep01-narasi.mp4` (4026 frame, 1080×1920@30fps, H.264+AAC, 134,2 dtk, ±66 MB). Spot-check frame dari MP4 (t=40 meja hutang, t=63 flashback genggam tangan, t=128 panggilan sumur) sesuai revisi v6.
- **Versi upload TikTok** (`...-upload-aman.mp4`, ±72 MB): isi identik, plus kartu konteks “ANIMASI HOROR FIKSI” di 5 detik pembuka pada `Ep01Narasi.tsx`; metadata siap salin (judul/caption/hashtag/komentar pin/checklist) ada di `UPLOAD-EP01.md`. Isi cerita **tidak disensor**.

## Jalankan nanti

```bash
cd D:\tes animasi\animasi_3D_toon\remotion
npm run render:ep01-narasi
```
