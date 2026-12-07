# EP03 "Bisikan di Ladang Kering" — catatan produksi

## Patokan

- **Suara:** `public/ep03-narasi-final.wav` — narator tunggal (POV Yuda), **71,21 detik**, 24 kHz mono (lampiran "Generated Audio December 07, 2026 - 9_53AM.wav").
- **Teks:** EP03 di `script-narasi-pesugihan-babi-v2.md` (terverifikasi via transkripsi faster-whisper).
- **Gambar:** 6 scene, batas mengikuti permulaan kalimat narasi. Prinsip animasi (SKILL.md + sinematografi §9.2) diterapkan sejak awal: antisipasi sebelum aksi (pindai arah suara sebelum jalan, ekspresi sebelum `talk`), slow-in/out pada putaran hadap, timing per usia, aksi sekunder bawaan rig. `talk` hanya pada Yuda memanggil Bayu (S05) — flashback tetap `hold_hand` (kontak fisik prioritas).
- **Status:** **belum di-render video** — preview dulu di Studio, komposisi **`Ep03Narasi`**.

## Peta beat (frame @30 fps)

| Scene | Detik | Frame | Isi narasi | Latar |
|---|---|---|---|---|
| s01-bisikan | 0–12,14 | 0–364 | Bisikan tak berarah; Yuda memindai lalu masuk ladang (buku nenek di tas) | ladang-sumur |
| s02-tanda | 12,14–28,50 | 364–855 | Tanda di tanah mengarah ke Sumur Jago; tiang tua; ingatan menghantam | ladang-sumur |
| s03-flashback | 28,50–42,54 | 855–1276 | Masa kecil: Nenek memegang tangan Yuda, menunjuk ladang, memperingatkan | ladang-sumur (golden_hour) |
| s04-buku-nenek | 42,54–55,58 | 1276–1667 | Buku nenek dibuka Yuda (kneel); nama Yuda di sebelah "calon tumbal" (53,42) | ladang-sumur + buku_tua |
| s05-panggilan | 55,58–62,68 | 1667–1880 | Yuda menoleh ke ladang kosong, memanggil Bayu — tidak ada siapa-siapa | ladang-sumur |
| s06-jejak | 62,68–71,21 | 1880–2136 | Tanda bergeser pelan lalu menjelma menjadi jejak babi | ladang-sumur |

**Total: 2136 frame = 71,21 detik.** Kata “calon tumbal” di 53,42–54,62 s.

## Penerapan aturan skill

- **§9:** show-then-react (tanda → reaksi; halaman buku → wajah Yuda; jejak → profil membeku).
- **§12.1 flashback:** scene terpisah satu era (golden_hour), genggaman `hold_hand_l/r` searah jarak 0,75 m — pola yang sama dengan EP01 S05. Masuk kenangan via match-on-subject (reaksi Yuda dewasa di S02 → wajah Yuda anak melebar membuka Nenek); durasi 14 dtk adalah kenangan penuh (peringatan utuh), bukan sisipan sesaat.
- **§13 anti-reveal:** sumur hanya di wide; insert di S02/S06 adalah jejak/tanah, kamera tidak menatap lubang sumur.
- **§14 gerak:** jalan masuk Yuda 4,91 m dalam 2,2 s = 2,23 m/s (langkah dewasa persis); putaran pindai ±0,9–2,6 dtk (slow-in/out, prinsip 6).
- **12 prinsip (§9.2):** antisipasi (pindai sebelum jalan, ekspresi sebelum `talk` memanggil), follow-through bawaan lerp rig, aksi sekunder (napas/kedip/gemetar `scared`), timing per usia (anak di flashback hanya `hold_hand`, dewasa berjalan), exaggeration terukur (ekspresi `scared` di "calon tumbal" & penutup), appeal (Nenek tidak putih semua — dress merah tua, aturan warna EP01).
- **Bayu tidak muncul di EP03** — secara cerita ladangnya kosong dan ia dipanggil tanpa jawaban; aturan "selalu hadir" adalah staging khusus EP02, bukan hukum seri.
- Tiang tua & simbol tanda tidak punya factory: dibingkai sebagai jejak/tanda di tanah yang mengarah ke sumur (pola sadar EP01, tidak mengarang aset baru).

## File

- `renderer/scenes/generate-ep03-narasi.mjs` — generator 6 scene + 13 kamera (`ep03v1-*`).
- `renderer/scenes/ep03-narasi/s01…s06.json` — scene aktif. `node scripts/validate-scene.mjs` → **6 PASS**.
- `src/Ep03Narasi.tsx` — 6 `<Sequence>` + narasi + SFX (vol 0,35) + subtitle EP03. Composition id **`Ep03Narasi`**, 2136 frame.
- `public/ep03-sfx.wav` (`npm run sfx:ep03` — angin ladang, resonansi bisikan hook, langkah tanah kering, deritan tiang, kertas buku, degup di “calon tumbal” 53,2 & jejak 70,0, drone penutup 66–71,21).

## Jalankan nanti

```bash
cd D:\tes animasi\animasi_3D_toon\remotion
npm run render:ep03-narasi
```
