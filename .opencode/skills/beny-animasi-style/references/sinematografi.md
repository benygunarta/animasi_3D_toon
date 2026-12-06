# Sinematografi & Lighting — Beny Animasi Style

Panduan directing untuk video 3D toon vertikal 9:16 dengan renderer skill ini. Bagian yang sudah terimplementasi di template renderer ditandai **[renderer]**; sisanya aturan pengarahan yang harus dipatuhi saat menyusun project JSON.

## 1. Bahasa shot untuk 9:16

Ukuran shot diukur dari **tinggi frame pada bidang subjek** terhadap tinggi karakter `H` (bukan dari jarak absolut). Dengan FOV vertikal default 45°, tinggi frame ≈ `0.83 × jarak`; lebar frame 9:16 hanya ≈ `0.47 × jarak` — jadi untuk shot vertikal, **lebar frame adalah batasan utama** (kepala karakter anak yang lebarnya ~0.45H cepat memenuhi lebar). Aturan praktis: jarak dihitung dari kebutuhan lebar dulu, baru tinggi.

| Shot | Tinggi frame | Isi yang terlihat | Jarak kamera ≈ | Pakai untuk |
|---|---|---|---|---|
| ECU (extreme close-up) | 0.2H | mata/mulut saja | 0.3H (distorsi wajah — hindari kecuali komedi) | reaksi ekstrem sedetik |
| CU (close-up) | 0.45H | kepala + bahu | 0.65H **dari lebar**: jaga lebar frame ≥ 1.5× lebar kepala | bicara, lip-sync, emosi |
| MCU (medium close-up) | 0.7H | kepala s.d. dada | 0.85H | dialog default |
| MS (medium shot) | 1.1H | kepala s.d. pinggang | 1.35H | gestur tangan + wajah |
| MWS (medium wide) | 1.6H | seluruh badan + ruang | 1.9H | walk masuk frame, aksi |
| Wide | 2.5–4H | karakter dalam lingkungan | 3–5H | establishing, dua karakter berjauhan |
| Extreme wide | >5H | lingkungan mendominasi | >6H | pembuka lokasi (maks ~2 detik) |

Sudut kamera (tinggi relatif target):
- **Eye-level** (kamera setinggi mata subjek): netral, jujur — default dialog.
- **Slight low** (kamera di bawah mata, mendongak): subjek terasa lebih besar/berkuasa — dipakai untuk guru/pahlawan sesaat.
- **Slight high** (di atas mata): subjek kecil/rentan, atau untuk melihat panggung/meja dari atas — default wide classroom.
- **Dutch tilt** (roll 5–15°): ketidakseimbangan/ketegangan — hanya untuk momen horor/konflik, bukan dekorasi. Di renderer: via transisi `whip` sesaat atau kemiringan keyframe pos (roll hanya di transisi whip).
- **Top-down / bird's-eye**: hanya untuk gagasan peta/denah — karakter dari atas tidak terbaca ekspresinya, pakai seperlunya.

Lensa dinyatakan sebagai FOV vertikal di renderer (default 45° ≈ lensa normal 35mm vertikal-ish). Preset lensa kode v4 (`LENS_PRESETS`) tersedia sebagai field `lens` pada shot/keyframe di template renderer: `wide` 24mm (FOV 62°), `normal` 50mm (42°), `tele` 85mm (26°) — `fov` numerik eksplisit selalu menang atas `lens`. Preset sudut studio v4 (`CAMERA_SHOTS`: full/medium/closeup/low/high/dutch) adalah koordinat panggung podium; di scene dunia pakai tabel jarak di atas, bukan koordinat mentahnya. FOV sempit (28°) memampatkan kedalaman (wajah datar, latar terasa dekat) — bagus untuk close-up serius; FOV lebar (60–70°) melebih-lebihkan kedekatan (komedi/energi). **Dolly-zoom** = bergerak sambil mengubah FOV berlawanan sehingga ukuran subjek tetap tapi latar membesar/mengecil — preset `dolly_zoom` di renderer.

## 2. Komposisi vertikal 9:16

- **Zona aman wajah:** wajah utama di sepertiga atas-tengah frame (y ≈ 25–45% dari atas). Jangan menaruh wajah di 15% paling atas (tertutup UI platform) atau di bawah 60% (tertutup caption/UI bawah).
- **Zona bahaya bawah:** 20–25% bawah frame adalah wilayah UI TikTok/Reels (caption, tombol). Aksi penting (tangan, kaki saat walk, prop) boleh lewat situ sesaat, tapi jangan jadikan titik fokus diam di sana; caption direncanakan hidup di ~72–82% tinggi frame.
- **Headroom:** sisakan ruang di atas kepala ≈ 10–20% tinggi kepala untuk wide, lebih kecil untuk close-up. Kepala menempel tepi atas selalu terasa sesak.
- **Look room:** bila karakter menghadap/berbicara ke satu sisi, beri ruang kosong lebih banyak di sisi itu (arah pandang). Karakter menghadap kamera penuh = look room seimbang.
- **Dua karakter di 9:16:** jangan berjajar horizontal penuh (lebar frame sempit). Susun **berjenjang kedalaman** (satu lebih dekat kamera dan lebih rendah di frame, satu lebih jauh dan lebih tinggi) — diagonal, bukan garis sejajar. Bila harus sejajar, jarakkan kamera sampai keduanya muat dengan margin.
- **Foreground framing:** objek dekat kamera (meja, daun, pundak karakter lain) boleh membingkai shot dari bawah/samping (seperti bahu Sari di sampel) — pakai untuk kedalaman, tapi jangan menutupi wajah yang sedang bicara.
- **Horizon:** untuk adegan luar, horizon di ~40% dari atas; interior, garis dinding/lantai di ~60%. Kamera di eye-level subjek membuat horizon jatuh di tinggi mata subjek.

## 3. Kesinambungan (continuity) & editing

- **180° axis:** dua karakter berhadapan menentukan satu garis aksi; kamera tetap di satu sisi garis itu dalam satu rangkaian shot berpotong. Melanggarnya hanya lewat shot peralihan (wide dari atas/samping atau tracking melewati garis).
- **Arah gerak konsisten:** karakter yang berjalan ke kanan di shot 1 harus tetap ke kanan di shot berikutnya (kecuali jeda establishing). Arah hadap karakter juga kunci antar-cut.
- **Eyeline:** orbit kamera tidak boleh melewati garis pandang dua pembicara secara tiba-tiba dalam satu shot berurutan tanpa cut yang jelas.
- **Cut on action:** potong saat aksi mencapai puncak (tangan menyuap, kaki mendarat, kepala menoleh selesai) — bukan di tengah gerakan lambat. Di JSON: batas `shots[]` diletakkan pada waktu aksi, track animasi karakter tidak berubah oleh cut kamera.
- **Variasi wajib:** adegan >3 detik minimal 2 shot dan minimal satu gerakan dinamis (§2.1 di `aturan-kamera-studio.md`). Urutan ritme yang aman: wide (konteks) → medium (dialog) → close-up (reaksi/kata kunci) → wide/medium (penutup). Jangan dua pertiga adegan di shot yang sama.
- **Transisi:** `cut` untuk kontinuitas normal; `whip` hanya untuk kejutan/perpindahan energi (reaksi, gag reveal). Dissolve/fade tidak tersedia di renderer — jangan merencanakannya.
- **Jangan** memotong tepat saat mata berkedip (siklus 3,6s) — periksa still di kedua sisi cut.

## 4. Blocking & staging

- Segitiga blocking: subjek utama, lawan bicara, dan titik kepentingan ketiga (papan/layar/prop) membentuk segitiga; kamera tidak pernah segaris penuh dengan ketiganya.
- **Berhadapan saat berdialog (wajib):** arah hadap karakter dihitung dari posisi pasangannya — `rotY = atan2(dx, dz)` menuju lawan bicara (karakter di rig ini menghadap +Z saat rotY=0) — bukan menghadap kamera. Cheat yang diizinkan: putar hadap itu maks ~35% ke arah kamera supaya wajah tetap terbaca (hidung/pupil tidak harus lurus ke wajah partner); lebih dari itu terasa seperti berbicara ke kamera, bukan ke pasangan. Alternatif staging yang kuat untuk vertikal: **two-shot profil** — keduanya saling berhadapan dalam profil dari samping, garis pandang bertemu di tengah frame. Verifikasi dari still: garis pandang kedua wajah bertemu di wajah pasangan, bukan ke lensa atau ke ruang kosong. Berlaku juga untuk konfrontasi non-dialog (mis. manusia berhadapan dengan hantu): di momen kunci (kneel, reveal) lawan harus menghadap sumbernya, kamera boleh di bahu salah satu dari mereka.
- Karakater yang bicara harus terlihat wajahnya oleh kamera (sudut hadap wajah ke kamera ≤ ~45°) kecuali memang adegan membelakangi (over-shoulder penonton dari belakang). Bila karakter menghadap lawan bicara yang membelakangi kamera, kamera ditaruh di sisi lawan bicara.
- Aksi tangan penting (makan,unjuk) terjadi di antara pinggang dan dagu dalam frame — di luar itu tangan keluar dari frame medium shot.
- Objek besar (meja, kendaraan) jangan menutupi kaki karakter saat walk unless memang menghalangi jalan cerita.

## 5. Lighting — rig terukur untuk renderer

Sumber cahaya di renderer: **ambient + hemisphere + key (directional+shadow) + rim (directional)**. Urutan penerapan: preset backdrop (warna background/fog) → **rig lighting** (lampu & exposure) → override per-lampu di scene. Field scene: `"lighting": "<nama rig>"` atau objek `{"preset": "...", "key": {...}, "rim": {...}, "hemi": {...}, "ambient": {...}, "exposure": ..., "shadows": bool}`. Tanpa field lighting, perilaku lama (backdrop saja) tetap berlaku.

| Rig | Ambient | Hemisphere (langit/tanah) | Key (arah, warna, intensitas) | Rim | Exposure | Karakter |
|---|---|---|---|---|---|---|
| `studio_clean` (default template) | putih 0.45 | `#e0f2fe/#1e293b` 0.55 | `#fffbeb` 1.25 dari (18,28,16) | `#38bdf8` 0.85 dari (−18,14,−20) | 1.08 | seimbang, bayangan lembut — default umum |
| `day_soft` | putih 0.7 | `#e0f2fe/#475569` 0.95 | putih 1.15 dari (10,26,14) | `#bae6fd` 0.5 | 1.05 | siang cerah merata, cocok interior terang |
| `golden_hour` | `#fdba74` 0.3 | `#fdba74/#451a03` 0.5 | `#fb923c` 1.5 dari (−22,9,10) rendah | `#f472b6` 1.0 dari (18,8,−18) | 1.12 | senja hangat, bayangan panjang |
| `night_moody` | `#93c5fd` 0.12 | `#1e3a8a/#050918` 0.3 | `#93c5fd` 0.6 dari (−10,20,−15) | `#38bdf8` 0.9 | 0.95 | malam biru tenang |
| `horror` | `#c084fc` 0.35 | `#4c1d95/#090412` 0.25 | `#fda4af` 1.05 dari (6,7,5) dekat | `#dc2626` 1.25 dari (−8,5,−10) | 0.95 | **flicker deterministik** pada key (field rig `flicker: 0.15`) |
| `noir` | putih 0.08 | `#cbd5e1/#0f172a` 0.12 | putih 1.7 dari (−16,10,8) samping keras | putih 0.7 dari (12,4,−14) | 1.0 | kontras tinggi, separuh wajah gelap |
| `neon` | `#1e1b4b` 0.5 | `#8b5cf6/#164e63` 0.4 | `#22d3ee` 1.1 dari (−14,8,10) | `#f472b6` 1.3 dari (16,6,−12) | 1.1 | malam kota/fantasi warna-warni |
| `greenscreen_even` | putih 1.0 | `#ffffff/#ffffff` 1.0 | putih 1.0 dari (0,20,10) | putih 0.3 | 1.0 | sangat rata, **bayangan mati** (`shadows:false`) untuk compositing |

Prinsip pakai:
- **Satu sumber motivasi per adegan.** Key datang dari arah yang masuk akal dalam scene (jendela, matahari, lampu ruangan) dan konsisten antar-shot; jangan pindah arah key antar-cut dalam adegan yang sama.
- **Rasio key:fill kira-kira 2:1–4:1** untuk dialog normal (key 1.25 vs fill gabungan ~0.5–0.9 di rig default). Noir memperlebar rasio secara sengaja; `day_soft` mempersempitnya.
- **Rim untuk memisahkan subjek dari latar** — wajib ada saat latar terang/senada dengan subjek (mis. baju ungu di depan dinding terang). Rim tidak boleh lebih terang dari wajah sampai wajah terlihat siluet, kecuali memang adegan backlit yang disengaja.
- **Bayangan:** hanya key yang membuat bayangan; pastikan arah bayangan konsisten dengan posisi key di tiap shot. Matikan bayangan hanya untuk greenscreen.
- **Flicker horor** hanya untuk rig `horror` dan hanya pada key — diimplementasikan sebagai modulasi deterministik dari `t` (bukan random), jadi tetap frame-exact.
- **Jangan** menaikkan semua lampu sekaligus untuk "lebih terang" — naikkan exposure dulu, lalu key; kulit karakter toon mudah pecah (highlight putih hilang) bila key+ambient+hemi ditumpuk > ~2.5 total.

## 6. Warna, atmosfer & kedalaman

- **Palet adegan:** pilih 1 warna dominan lingkungan (backdrop/fog), 1 warna aksen (rim/prop), dan biarkan warna kostum cast menjadi aksen kedua. Hindari rim yang warnanya sama persis dengan kostum subjek.
- **Suhu warna:** siang netral (`#ffffff/#fffbeb`), senja hangat (`#fb923c/#fdba74`), malam dingin (`#93c5fd/#1e3a8a`) — suhu key dan hemisphere harus searah (hangat dengan hangat) kecuali kontras disengaja seperti `neon`.
- **Fog sebagai kedalaman:** renderer memakai `FogExp2` (faktor visibilitas `exp(−(density×jarak)²)` terhadap warna fog). Patokan kerapatan menurut skala shot: close-up **0–0,005** (jangan memudarkan wajah), medium **0,008–0,015**, wide luar ruang **0,02–0,03**, mist/horor **0,04–0,08** ditambah sprite kabut tanah (`atmosphere.groundMist`). Preset backdrop membawa kerapatannya sendiri (day 0,011; sunset ×1,25; night ×1,15; greenscreen 0; `mist` 0,026 dengan warna `#e2e8f0`). Di scene bisa ditimpa lewat `background.fogDensity`, atau saat render lewat `--backdrop mist --fog 0.06 --mist` (uji banding t=1 scene fauna: 0,026 hanya melembutkan latar jauh, 0,06 membasuh seluruh frame termasuk subjek — pakai yang padat hanya bila jarak subjek memang jauh). Fog interior hampir selalu 0.
- **Atmosfer sinematik** (field scene `atmosphere: {sun, godRays, motes, groundMist}`, posisi partikel di-seed deterministik): matahari/bulan + halo, berkas god-ray additive, partikel debu melayang, kabut tanah sprite. Pakai untuk wide luar ruang; matikan di interior/close-up (partikel besar akan mengganggu wajah).
- **Kedalaman tanpa DOF:** renderer tidak punya depth-of-field — tiru dengan (a) fog tipis untuk latar jauh, (b) kontras warna latar lebih rendah dari subjek, (c) outline: subjek utama selalu ber-outline hull penuh, objek latar jauh boleh tanpa outline tambahan di luar bawaan factory-nya.
- **Exposure/ACES:** template memakai ACES tone mapping exposure 1.08 default. Warna kulit dan putih mata harus tetap terbaca sebagai putih/krem, bukan abu — periksa still wajah sebelum render penuh; turunkan exposure sebelum menurunkan intensitas key.

## 7. Checklist sinematografi (per adegan, sebelum render penuh)

- [ ] Setiap shot punya fungsi (konteks/dialog/reaksi/penutup) — tidak ada shot yang hanya "karena bagus"
- [ ] Wajah pembicara terlihat dari kamera; eyeline & 180° axis konsisten antar-cut
- [ ] Wajah utama di zona aman (tidak tertutup caption/UI bawah, tidak menempel tepi atas); kepala tidak terpotong kecuali ECU yang disengaja
- [ ] Minimal 2 shot + 1 gerakan dinamis untuk adegan >3 detik; cut jatuh pada puncak aksi
- [ ] Satu rig lighting bernama per adegan; arah key konsisten antar-shot; rim memisahkan subjek dari latar
- [ ] Tidak ada highlight pecah di kulit/putih mata pada still wajah terdekat
- [ ] Fog/atmosfer hanya untuk wide luar ruang; interior bersih dari partikel/kabut

## 8. Tempat latar (location) — menyusun set pertunjukan

Setiap tempat adalah **satu file lokasi** di template renderer (`renderer/src/locations/<nama>.js`, terdaftar di `locations/index.js`): berisi `background`, `ground`, `lighting`, `atmosphere`, daftar `objects` (assetId/source/pos/rot/scale/keyframes), dan `marks` (titik berdiri karakter yang dinamai). Scene menyebutnya lewat `"location": "<nama>"` (atau `{ "ref": "<nama>", ... }`); field scene selalu menang atas lokasi, dan objek scene **ditambahkan** di atas objek lokasi — jangan menduplikasi penempatan yang sudah ada di file lokasi.

Aturan menyusun set:
- **Tiga lapis kedalaman selalu ada:** foreground (bingkai/occluder dekat kamera), midground (area aksi karakter), background (dinding/pohon/langit). Set kosong satu lapis terlihat datar di stills.
- **Interior cutaway:** set ruangan hanya berdinding belakang + samping, sisi kamera terbuka — jangan menambah dinding depan; posisi kamera default harus dari sisi terbuka itu.
- **Kaki menapak lantai set, bukan tanah global:** lantai set ruangan di pustaka ini bagian atasnya di `y≈0.2` (kotak lantai), jadi `marks` interior memakai y itu; eksterior y=0. Selalu verifikasi kontak kaki dari still medium sebelum render penuh (karakter melayang/menembus adalah cacat paling terlihat).
- **Skala terhadap karakter:** furniture studio diskalakan terhadap rig kita — meja guru (±0,85 tinggi) setara pinggang dewasa, meja siswa (±0,82) setara dada anak duduk. Bila prop terasa salah skala di still, ubah `scale` penempatannya di file lokasi, jangan memperbesar karakter.
- **Zona fungsi:** tempatkan titik kepentingan (papan, meja guru, altar) dan jalur gerak karakter saling terlihat dari kamera default; hindari menaruh properti besar di antara kamera dan marks utama.
- **Validasi:** render still wide (dari kamera default lokasi) + medium (dari marks utama) per lokasi baru; periksa lapis kedalaman, kontak kaki, occlusion wajah, dan apakah suasana lighting sesuai maksud lokasi. Lokasi baru yang lolos validasi didaftarkan permanen.

**Yang perlu disiapkan untuk lokasi baru** (sebilamana diminta dibuatkan):
1. Nama lokasi dan suasana/waktu (siang, senja, malam, horor) — menentukan backdrop, fog, dan rig lighting default.
2. Referensi gambar/foto lokasi contoh bila ada (satu gambar cukup) — menjadi patokan komposisi dan warna.
3. Elemen wajib yang harus ada di frame (mis. "papan tulis besar + 6 meja siswa") dan yang harus dihindari.
4. Titik-titik karakter penting: siapa berdiri/duduk di mana, menghadap ke mana (marks), dan jalur geraknya bila ada.
5. Ukuran/kesan ruang: interior sempit seperti kamar, atau lapangan terbuka; set cutaway boleh.
6. Prop khusus di luar pustaka yang diinginkan (di luar 34 aset + 57 studio + 41 fauna) — sebutkan daftarnya, akan dibuatkan factory-nya mengikuti pola yang sama.
7. (Opsional) ambience suara khas lokasi untuk tahap audio.

### 8.1 AI menyusun latar sendiri dari cerita (alur standar)

User tidak perlu menyiapkan file apa pun — cukup ceritanya (plus referensi/elemen wajib bila ada). AI menyusun latar dengan alur ini:

1. **Baca cerita menjadi kebutuhan set:** jenis tempat, waktu & suasana, elemen yang harus terlihat, karakter yang tampil dan titik berdirinya (dari dialog/aksi di naskah), serta beat kamera per adegan.
2. **Pilih basis:** cari lokasi terdaftar yang paling dekat (`locations/index.js`). Bila tidak ada yang cocok, susun lokasi baru dari `_template.js` memakai **hanya factory terdaftar** (pustaka 34 + studio 57 + fauna 41) — jangan mengarang `assetId` baru di luar katalog; prop yang belum ada dicatat sebagai kebutuhan factory baru, bukan ditempel sebagai placeholder.
3. **Tata tiga lapis + zona:** foreground sebagai bingkai, midground sebagai area aksi (marks karakter di sini), background sebagai identitas tempat. Hitung arah hadap dialog dari posisi pasangan (`atan2`, cheat maks ~35% ke kamera). Periksa y lantai set (interior 0,2; eksterior 0) agar kaki menapak.
4. **Cahaya dari suasana cerita:** pilih rig lighting dari mood (tabel §5), backdrop/fog dari waktu dan skala shot, atmosfer hanya untuk wide luar ruang. Satu rig per adegan, konsisten antar-cut.
5. **Kamera dari library sudut** (`src/cameras/`) atau buat file sudut baru bila cerita butuh sudut yang belum ada; adegan >3 detik minimal 2 shot.
6. **Validasi sebelum render penuh:** jalankan `node scripts/validate-scene.mjs <scene.json>` (aset/cast dikenal, shots tanpa celah, tidak melayang, dialog berhadapan), lalu render stills wide + shot terpenting dan periksa kontak kaki, occlusion wajah, skala furnitur, dan suasana. Iterasi penempatan dari stills — bukan dari tebakan angka.
7. **Promosikan yang reusable:** lokasi yang akan dipakai lagi disimpan permanen sebagai file di `locations/` dan didaftarkan; lokasi sekali pakai cukup ditulis di scene-nya sebagai objek tambahan di atas lokasi basis terdekat.

## 9. Pengambilan gambar mengikuti narasi (aturan penentuan shot)

Kamera dipilih **dari fungsi cerita per beat**, baru presetnya. Urutan kerja wajib tiap adegan:

1. **Pecah naskah per beat:** siapa bicara/bertindak, informasi apa yang baru, emosi apa yang berubah, dan apakah penonton harus melihat sesuatu yang baru (reveal).
2. **Petakan beat → fungsi shot** dengan tabel di bawah.
3. **Susun urutan:** konteks dulu, baru kedekatan — penonton tidak boleh disodor close-up wajah yang belum dikenalkan oleh wide pendahulunya.
4. **Validasi mesin sebelum render:** `node scripts/validate-scene.mjs <scene.json>` harus PASS (atau WARN yang disengaja dan dicatat), lalu periksa stills di titik potong.

| Beat narasi | Shot yang cocok | Gerakan/preset renderer | Catatan |
|---|---|---|---|
| Lokasi/waktu baru, info memasuki dunia | Wide establishing | `push_in` pelan dari jauh atau `crane` turun | Maks ~2–3 detik; jangan terlalu lama |
| Dialog biasa dua orang | Two-shot berjenjang kedalaman, lalu medium bergantian | `push_in`/`orbit_arc` pelan | Wajah pembicara terlihat; lawan bicara tetap di frame bila memungkinkan |
| Kata kunci / emosi berubah | Close-up wajah pembicara atau pendengar bereaksi | `handheld` tipis atau push-in sangat pelan | Potong **pada** perubahan emosi/akhir frasa, bukan di tengah kata |
| Reveal objek/tempat baru | Insert close-up objeknya dulu, **baru** close-up reaksi | cut ke insert, cut balik | Urutan show-then-react tidak boleh dibalik |
| Aksi berpindah (jalan, kejar, masuk ruangan) | Medium-wide mengikuti | `track_side` lateral / `crane` | Arah gerak konsisten; kamera tidak menyalip subjek dari depan tanpa alasan |
| Ketegangan naik / ancaman mendekat | Low angle menaikkan subjek, atau dolly-zoom sesaat | `dolly_zoom` (vertigo) untuk momen puncak saja | Dutch tilt hanya untuk beat kacau/konflik, bukan gaya permanen |
| Kerentanan / kekalahan / berlutut | High angle melihat turun | `crane` turun pelan | Subjek kecil di frame = tertekan; pastikan wajah tetap terbaca |
| Penutup adegan / kesimpulan | Kembali ke wide medium awal (bookend) | `orbit_arc` pelan | Menutup lingkaran visual dengan shot pembuka |

Aturan durasi & ritme (mencegah kesalahan yang paling sering):
- **Durasi shot ≥ durasi kalimatnya.** Estimasi kasar: dialog dibaca ~2,5 kata/detik; shot bicara yang lebih pendek dari kalimatnya terasa terpotong. Bila kalimat panjang, pecah dengan cut ke pendengar bereaksi (suara pembicara menjadi off-screen/J-cut) — bukan mempercepat kamera.
- **Cut pada puncak aksi** (tangan menyuap selesai, kaki mendarat, kepala selesai menoleh, emosi berubah), tidak di tengah gerakan lambat dan tidak tepat saat kedip.
- **Satu ide per shot.** Bila dalam satu shot terjadi dua beat besar (aksi + reveal), pisahkan dengan cut — penonton vertikal tidak punya lebar frame untuk dua fokus.
- **Establish sebelum intimate:** close-up pertama dalam adegan harus didahului shot yang mengenalkan orang/tempatnya (bisa shot medium singkat).
- **Jangan memotong ke wajah yang belum bereaksi terhadap hal yang belum diperlihatkan** (reaksi mendahului reveal terasa seperti akting kosong).
- **Variasi berurutan:** jangan dua shot berurutan dengan ukuran dan sudut yang nyaris sama — ubah skala (wide↔medium↔close) atau sudut (depan↔samping) di setiap cut.

Mencegah kesalahan visual (dijaga validator + stills):
- Pembicara/pelaku aktif (`talk/eat/fight/cry`) harus di dalam frame — validator menghitung proyeksi kepala mereka dari kamera tiap shot; temuan "di luar frame" harus diperbaiki lewat penempatan kamera atau track, bukan diabaikan.
- Kepala tidak terpotong di tengah shot (validator menandai kepala yang setengah masuk frame); keluar-masuk frame yang disengaja hanya di tepi shot (transisi jalan masuk/keluar), tidak di tengah.
- Terakhir, periksa stills pada **titik potong** (frame pertama & terakhir tiap shot), bukan hanya tengah shot — kesalahan kontinuitas (hadapan, arah gerak, lompatan posisi) paling terlihat di sambungan antar-shot.
