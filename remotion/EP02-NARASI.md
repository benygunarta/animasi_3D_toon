# EP02 "Penawaran Mbah Gemblung" — catatan produksi

## Patokan

- **Suara:** `public/ep02-narasi-final.wav` — narator tunggal (POV Yuda), **106,30 detik**, 24 kHz mono (audio revisi “Mbah” 7 Des 2026 9_56AM; versi “Mbah→Kyai” lama 101,59 dtk diarsip di D:\temp\opencode).
- **Teks:** persis EP02 di `script-narasi-pesugihan-babi-v2.md` (terverifikasi via transkripsi faster-whisper + word timestamps).
- **Gambar:** 8 scene, batas mengikuti permulaan kalimat narasi. Animasi **`talk` hanya pada tuturan yang dilaporkan saat pembicaranya on-camera** (mulut/gestur bergerak; suara tetap narator tunggal) — saat kamera di pendengar/insert, mulut berhenti (voice bridging). Revisi 6 Des 2026 atas permintaan user: sebelumnya semua tokoh hanya bereaksi sehingga “karakter berbicara” tidak terlihat secara visual.
- **Status:** **belum di-render video** (permintaan user 6 Des 2026: buka Studio dulu). Stills awal menunjukkan 4 perbaikan yang sudah diterapkan (Mbah tanpa kacamata/kumis + jacket, kamera profil S07/S08, buku diperbesar + font nama diperbesar, hero S03 dimundurkan) tetapi **belum terverifikasi visual** — cek di Studio.

## Peta beat (frame @30 fps)

| Scene | Detik | Frame | Isi narasi | Latar |
|---|---|---|---|---|
| s01-rumah-kisah | 0–15,96 | 0–479 | Hook "janji paling sopan"; Bayu bercerita di sebelah Yuda | rumah-senja |
| s02-gubuk-ditemukan | 15,96–24,80 | 479–744 | Memori: gubuk tak berkunci, cahaya hijau | gubuk-pemujaan |
| s03-tawaran-mbah | 24,80–42,06 | 744–1262 | Mbah menyambut tanpa suara langkah; tawaran "satu hal kecil" | gubuk-pemujaan |
| s04-pengorbanan-kecil | 42,06–55,04 | 1262–1651 | Memori interior: Bayu bertanya, Mbah menjawab "terpilih… milik Bayu" | gubuk-dalam |
| s05-buku-dibuka | 55,04–65,70 | 1651–1971 | Buku tua dibuka; "tidak bisa ditarik kembali" | gubuk-dalam |
| s06-yuda-masuk | 65,70–76,46 | 1971–2294 | Masa kini: Yuda masuk bertanya; "bukan uang" | gubuk-dalam |
| s07-bayu-berharap | 76,46–88,80 | 2294–2664 | Bayu berharap pusing berakhir; Yuda memotong | gubuk-dalam |
| s08-lembar-tumbal | 88,80–106,30 | 2664–3189 | Lembar dibalik: Ibu Sari, Bayu, Yuda → **tumbal** (96,22) | gubuk-dalam |

**Total: 3189 frame = 106,30 detik.** Kata "tumbal" di 100,08–100,54 s (sunyi 100,54–101,94).

## Penerapan aturan skill

- **§9:** show-then-react (tawaran Mbah → reaksi Bayu; harapan Bayu → potongan Yuda).
- **Tuturan terlihat:** jendela `talk` = jendela kalimat laporannya — Bayu bercerita (7,7–12,1), Mbah menawarkan (29,9–35,9 on-camera), Bayu bertanya (41,0–43,9), Mbah menjawab (44,6–53,2), Mbah menegaskan (58,6–63,2 setelah insert buku dipersingkat ke 56,6–58,6), Yuda bertanya (64,7–67,3), Mbah menjawab “bukan uang” (68,3–73,2), Bayu bergumam (76,5–79,7), Yuda memotong (80,5–84,6). S02 & S08 tanpa dialog — semua tetap `idle`/reaksi.
- **§10:** jarak dialog terukur (rumah 1,72 m; eksterior 1,9 m; interior 2,15 m).
- **§12.1/§12.1b nested frame tale + grading kenangan:** S01 framing masa kini (rumah) ↔ S02–S05 kenangan Bayu dengan grading kenangan `night_moody` dingin kehijauan + fog lebih tebal (override `MEMORI_LUAR`/`MEMORI_DALAM` di generator) ↔ S06–S08 masa kini `horror` rim merah di ruangan yang sama. Batas era = grading + cut (tanpa dissolve); dialog di dalam kenangan milik pembicara masa lalu.
- **§14:** jalan Bayu 3,0 m/1,35 s dan Yuda 1,48 m/0,62 s = ±2,2–2,4 m/s (langkah dewasa).
- **§15:** Ibu Sari disebut narasi hanya sebagai teks di halaman buku — wajahnya tidak dimunculkan (ia bukan karakter scene ini).
- **Bayu & Yuda selalu hadir (permintaan user):** keduanya ada di kedelapan scene dan dijaga tetap terlihat di frame shot-shot utamanya (kamera medium Mbah/Yuda serta insert buku ditarik mundur, target digeser ke titik tengah subjek–Bayu–Yuda) — walaupun narasi tidak sedang menyebutnya. Di scene memori Bayu (S02–S05) Yuda tampil sebagai pengamat di samping/di belakang Bayu (S02 berjalan di belakangnya, S03 di belakang-kiri, S04–S05 di sisi ruangan terbuka dekat pintu).
- **Sorot “tumbal” sampai akhir (permintaan user):** tepat saat kata *tumbal* diucapkan (100,08 dtk), S08 memotong dari insert buku ke close-up halaman kanan daftar nama (push-in + tele fov 30) dan **menahannya sampai detik terakhir (106,30 dtk)** — kata *tumbal*, jeda sunyi, dan kalimat penutup bermain di atas close-up nama-nama itu.
- **S01 menoleh ke kamera + zoom (permintaan user):** Bayu & Yuda mulai saling berhadapan penuh, lalu keduanya menoleh ke kamera pada kalimat hook “membuat**mu** tidak bisa tidur” (±3,9–6,7 dtk, interaksi ke penonton) **sambil kamera zoom masuk** (shot `ep02v1-s01-zoom` 3,4–7,7 dtk: dolly maju + FOV 45→32), lalu kembali berhadapan saat Bayu bercerita. Revisi tatapan: mata dewasa di y≈2,9 sedangkan kamera zoom semula di y≈2,0 sehingga tatapan meleset di atas lensa — sekarang kamera naik ke y=2,82 dan target diangkat ke y=2,5 (tinggi wajah) selama zoom, hadap dihitung ke posisi kamera akhir. Pola ini kini diabadikan sebagai aturan skill: SKILL.md aturan otomatis no. 10 + sinematografi §9.1 (menoleh ke kamera hanya pada momen bingung/kaget/hook, singkat, di celah beat — bukan di tengah dialog; didukung zoom masuk selama tatapan).
- Karakter generic tanpa `castId` (Yuda/Bayu/Mbah BUKAN cast bible); config Yuda & Bayu persis EP01. Mbah: tua berjubah jacket hijau gelap, `creepy`, tanpa kacamata/kumis (perbaikan dari still f780: kacamata+kumis menutupi wajah).
- **Rambut unik per karakter (aturan skill 6 Des 2026):** ensemble Pesugihan terkunci berbeda — Yuda `neat`, Bayu `messy`, Ibu Sari `long`, Nenek Rukiyah `bun`, Mbah Gemblung `bald` (semua eksplisit, tidak ada `auto`).

## Buku & halaman nama

- `buku_tua` (assets-book.js) di meja kerja interior, `bookTimeline` per scene: S04 tertutup, S05 `open` 0,3 s, S06/S07 terbuka, S08 `open` + `flip` 0,6 s.
- Spread 1 halaman kanan diisi daftar nama (Ibu Sari / Bayu / Yuda / **tumbal**) — perubahan hanya di salinan renderer `renderer/src/assets-book.js`; bila pustaka diekstrak ulang dari HTML referensi, blok itu perlu ditambahkan kembali.
- Insert buku S05 (58–60 s) dan S08 (87,5–96,7 s) memakai kamera meja lebih dekat dari still awal.

## File

- `renderer/scenes/generate-ep02-narasi.mjs` — generator 8 scene + 20 kamera (`ep02v1-*`), mendaftar otomatis.
- `renderer/scenes/ep02-narasi/s01…s08.json` — scene aktif. `node scripts/validate-scene.mjs` → **8 PASS, tanpa WARN**.
- `src/Ep02Narasi.tsx` — 8 `<Sequence>` + `<Audio>` narasi + SFX (vol 0,35) + subtitle EP02. Composition id **`Ep02Narasi`**, 3048 frame.
- `public/ep02-narasi-final.wav`, `public/ep02-sfx.wav` (`npm run sfx:ep02` — angin, jangkrik, pintu kayu, hum hijau 20,5–41 s, kertas buku, degup 64,2/99,8/100,6 s, drone penutup).
- `src/ep02-subtitles.ts` — 23 cue, teks script final, waktu transkripsi.

## Jalankan nanti

```bash
cd D:\tes animasi\animasi_3D_toon\remotion
npm run render:ep02-narasi            # --gl=angle, concurrency 8
npm run render:ep02-narasi:swangle    # fallback bila angle gagal
```
