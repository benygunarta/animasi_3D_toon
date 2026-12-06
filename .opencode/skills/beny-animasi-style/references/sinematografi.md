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
- [ ] Jarak dialog masuk zona (§10.1: normal 1,4–2,4 m, <0,65 dilarang) dan hadap `atan2` ke pasangan
- [ ] Pengendara memakai `mount` + pose `ride`/`ride_talk`; tidak ada karakter di dalam kabin opaque (§10.2)
- [ ] Daftar bocor §10.3 diperiksa di stills awal–tengah–akhir tiap shot; masking kamera hanya untuk keterbatasan inheren set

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

## 10. Staging terukur: jarak dialog, posisi kendaraan, anti-bocor visual

Staging yang benar dihitung dari geometri rig dan factory, bukan dites dari still lalu digeser kira-kira. Validator (`scripts/validate-scene.mjs`) menjaga angka-angkanya; stills tetap jadi gerbang terakhir.

### 10.1 Jarak dialog antar-karakter

Jarak diukur **origin ke origin** (titik kaki di keyframe) dan berlaku untuk pasangan yang satu bicara (`talk`/`ride_talk`) dan pasangannya mendengarkan, bukan hanya saat dua-duanya bicara. Di dunia rig ini (pinggul dewasa ±1,04):

| Zona | Jarak | Pakai untuk | Catatan kamera |
|---|---|---|---|
| Terlalu dekat | **< 0,65 m** | — | Badan/bahu menembus; validator menandai. Kecuali pelukan/berantem yang memang kontak. |
| Akrab | 0,7–1,2 m | bisik, momen emosional dekat, anak ke orang tua | Shot profil berdua atau over-shoulder; wajah lawan mengisi frame |
| **Normal** | **1,4–2,4 m** | dialog biasa (default semua scene) | Two-shot berjenjang kedalaman (§2), medium bergantian |
| Formal/jauh | 2,6–3,4 m | interogasi, jarak kuasa, antre meja | Wajib shot wide/MWS agar keduanya tetap terbaca |
| Antar-ruang | > 3,4 m | teriak, panggilan dari jauh | Validator menandai bila dipakai dialog biasa; hanya masuk akal sebagai wide atau memang berteriak |

Aturan pakai:
- **Arah hadap tetap dari posisi pasangan** (`rotY = atan2(dx, dz)`, cheat maks ~35% ke kamera, §4) — jarak benar tapi hadap salah tetap terlihat bicara ke ruang kosong.
- **Meja/perabot di antara:** jarak origin dikurangi kedalaman perabot (meja 0,6–0,9 m) — orang yang duduk berhadapan across-meja biasanya ber-origin 1,6–2,2 m; yang berdiri di ujung meja yang sama 1,4–2,0 m.
- **Anak–dewasa:** pertahankan zona normal, tetapi kamera eye-level ke anak (dewasa sedikit di atas frame natural) — jangan rapatkan jarak hanya demi wajah anak.
- **Kesesuaian dengan ukuran shot:** di 9:16 lebar frame sempit — two-shot pada jarak 2,4 m sudah butuh minimal MWS; untuk close-up seorang pembicara, pasangan cukup jadi foreground over-shoulder di tepi frame, bukan dipaksa utuh berdua.
- **Bergerak saat dialog:** keyframe kedua karakter harus menjaga jarak zona yang sama sepanjang track (validator memeriksa di setiap titik track `talk`); mendekat/menjauh hanya sebagai beat yang disengaja (mendekat = akrab/mengancam, menjauh = menolak).

### 10.2 Posisi duduk di kendaraan (motor & mobil)

**Prinsip: pengendara tidak ditaruh dengan keyframe manual.** Scene memakai field `mount` pada karakter — controller menghitung posisi dari pose kendaraan pada frame yang sama, jadi pengendara ikut bergerak dan berputar bersama kendaraan dan tidak pernah tertinggal dari joknya:

```json
{ "castId": "dito",  "mount": { "assetId": "motor", "seat": "driver" },
  "tracks": [{ "time": 0, "animation": "ride", "expression": "happy" }] },
{ "castId": "maya",  "mount": { "assetId": "motor", "seat": "passenger" },
  "tracks": [{ "time": 0, "animation": "ride_talk", "expression": "happy" }] }
```

- **Preset jok terdaftar hanya `motor`:** `driver` di z lokal 0,02 dan `passenger` di −0,70 (jok factory: alas `y = 1,24 ± 0,08` → permukaan 1,32, menjangkau z −0,725…0,225; stang di z = 0,65, y = 1,52). Jarak driver–penumpang sengaja selebar jok agar kepala tidak bertumpuk dari kamera samping.
- **Pose:** `ride` (tangan ke stang, badan condong) untuk pengendara diam/berimpresi, `ride_talk` untuk yang berbicara sambil berkendara, `sit` hanya untuk duduk di kursi/meja biasa. Animasi `talk` berdiri tidak boleh dipakai di kendaraan (kaki lurus menembus bodi).
- **Rumus manual (hanya bila terpaksa tanpa mount):** origin karakter = permukaan jok − offset duduk, dengan offset = `heightScale × (legLength×0,54 + 0,12)`: **dewasa 0,62, tua 0,52, anak 0,33** (semua × scale keyframe karakter), ditambah 0,04 agar pinggul tidak menembus jok. Posisi XZ = transformasi titik jok lokal oleh pos/rotY/scale kendaraan. Keyframe pengendara lalu **wajib meniru lintasan kendaraan** — satu frame meleset dan pengendara terlihat meluncur dari jok (bocor desync, §10.3). Karena itu mount adalah jalur baku.
- **Offset bebas:** `"mount": { "assetId": "motor", "offset": [x, y, z], "rotY": 0 }` bila preset tidak cocok (koordinat lokal kendaraan, sebelum scale penempatan); `"index"` memilih kendaraan ke-n bila ada motor yang sama lebih dari satu.
- **Mobil (sedan/SUV/bus/truk) dan kabin lain TIDAK bisa dinaiki karakter:** factory-nya memakai kotak kaca padat tanpa interior dan tanpa kursi — karakter di dalamnya menembus atap/kaca dan selalu terlihat sebagai bocor dari sudut mana pun. Validator menandai duduk/mount di kendaraan ini. Pilihan staging yang sah: (a) kendaraan udara/darat sebagai properti eksterior/lalu-lintas latar, karakter di luarnya; (b) dialog saat berkendara memakai **motor**; (c) dialog di dalam mobil hanya bila kelak ada factory kabin cutaway beneran — jangan dipaksa dengan kabin padat.
- **Verifikasi wajib:** still medium dari samping pada awal–tengah–akhir lintasan kendaraan: pinggul menapak jok (tidak melayang, tidak tenggelam), paha di sisi bodi, kaki di belakang fairing/pijakan, tangan pengendara di area stang. Scene bukti: `scenes/sample-ride.json` (motor bergerak, dua pengendara bermount).

### 10.3 Bocor visual & menutupnya dengan sinematografi

*Bocor visual* = cacat yang seharusnya tidak terlihat penonton: kontak hilang (melayang/menembus), tepi set terlihat (lantai putus, dinding hilang, void), geometri belum jadi terlihat (kabin padat, atap tembus), dan objek lepas dari pasangannya saat bergerak (desync mount). Urutan penanganannya wajib:

1. **Perbaiki penyebabnya dulu** — posisi, mount, kontak kaki/jok, menambah dinding/dasar. Kamera **tidak** boleh dipakai menyembunyikan kesalahan staging yang bisa diperbaiki (mis. pengendara manual yang meleset).
2. **Masking dengan kamera hanya untuk keterbatasan inheren set:** dinding depan interior cutaway, tepi lantai platform, kabin padat, dan rentang orbit yang terbatas. Tekniknya:

| Teknik | Menutup bocor apa | Caranya | Batasannya |
|---|---|---|---|
| Batasi sektor kamera | dinding hilang, sisi set terbuka | Kamera hanya dari sisi terbuka (interior cutaway); rentang `orbit_arc` dibatasi dan tidak pernah menyeberang ke sisi tertutup | Sudut dari luar sisi tertutup = dilarang total untuk set cutaway |
| Perketat frame | tepi lantai/dinding di pinggir frame | Naikkan ukuran shot (wide→medium) sesaat untuk beat yang berisiko, kembalikan ke wide sesudahnya hanya bila aman | Wajah tetap di zona aman; jangan rapatkan sampai kepala terpotong |
| Foreground occluder | sambungan lantai-dinding, kaki objek, jarak jok | Meja, pintu, tanaman, atau bahu karakter ditaruh di antara kamera dan zona bocor (foreground framing §2) | Tidak boleh menutupi wajah pembicara atau titik kontak kunci (tangan ke props) |
| Sudut rendah/eye-level | celah di bawah perabot & tepi lantai | Kamera setinggi mata atau sedikit rendah menyembunyikan garis lantai putus di belakang furnitur | Hindari bird/high-angle untuk set yang belum selesai — dari atas semua yang hilang terlihat |
| Gerakan & transisi | pop-in, perpindahan sisi set | Jangan pan/orbit melintasi tepi set; pindah sisi lewat `cut`/`whip` (blur transisi menutupi sambungan); potong pada puncak aksi | Whip hanya sesaat; drift pelan melintasi tepi set tetap memperlihatkan bocor |
| Kedalaman & cahaya | tepi jauh dan geometri kasar | Fog tipis/backdrop senada untuk tepi jauh (bukan wajah), rim/backlight sehingga objek kasar terbaca siluet (horror/noir) | Fog tidak boleh membasuh subjek; siluet tidak cocok untuk beat ceria |
| Bodi kendaraan menutupi sambungan | kontak pinggul–jok, kaki di pijakan | Shot samping/tiga-perempat dari sisi fairing yang menutupi pertemuan pinggul-jok dan kaki; hindari sudut sangat rendah dari bawah dan top-down ke kabin | Dari atas, kabin padat dan kepala yang menumpuk tetap terlihat — sudut itu dilarang untuk adegan berkendara dialog |

3. **Protokol verifikasi per shot:** stills di awal, tengah, dan akhir tiap shot (bukan hanya tengah), plus satu still dari sudut ekstrem rentang gerak kamera. Periksa daftar ini pada tiap still: kontak kaki/jok, tepi lantai & dinding, atap/kaca kendaraan, tangan ke props/stang, dan apakah ada objek yang hilang dari frame di tengah shot. Validator menjaga jarak dialog, mount, dan posisi jok secara angka; daftar periksa still menjaga sisanya.

## 11. Cakupan narasi EP01 — beat yang belum terdata / butuh teknik baru

Analisis naskah narasi EP01 (*Dusun Senja*) terhadap skill ini. Status: ✅ teknik + data sudah ada · 🟡 teknik ada, data belum (cast/asset) · ❌ teknik sinematografi **belum terdata** di skill — butuh aturan baru sebelum dipakai · 🚫 tidak bisa difilmkan literal (hanya bisa diterjemahkan).

| Beat narasi | Status | Keterangan |
|---|---|---|
| Motor berhenti di jalan tanah, kabut pagi, rumah kecil | ✅ / 🟡 | Establishing + `mist` (§6), lokasi `dusun-jalan` dan `mount` sudah ada. Belum terdata: **transisi turun dari motor** (ride → berdiri di samping motor; tidak ada animasi dismount, harus cut on action — aturannya belum tertulis) |
| "Kota terasa jauh" | 🚫 → 🟡 | Perasaan, bukan gambar. Terjemahan visualnya (subjek kecil, ruang kosong dominan, extreme wide §1) ada bahannya, tetapi aturan "rasa jauh/terisolasi" belum tertulis eksplisit |
| "Suara paling keras bukan mesin, bukan angin — seperti memanggil dari jauh" | ❌ + 🚫 | Teknik **suara tanpa sumber terlihat** (ancaman off-screen: kamera menahan wajah pendengar, sumber tidak pernah diperlihatkan) dan beat **hening** (hold tanpa cut) belum terdata. Panggilan itu sendiri murni audio — di luar sinematografi visual |
| Ibu Sari menunggu tanpa senyum; dialog "aku akhirnya datang / aku pulang karena kalian…" | ✅ / 🟡 | Medium bergantian + jarak §10.1 sudah cukup. Data belum: **Yuda & Bayu belum masuk cast bible** (EP01 kini memakai config generik tanpa castId) |
| Catatan hutang menumpuk; tidak langsung disentuh, melihat ekspresi Ibu dulu | ✅ / 🟡 | Urutan tatap-reaksi vs sentuh sudah diatur §9 (show-then-react). Belum ada factory khusus **tumpukan kertas catatan / surat** di katalog |
| "Sejak surat bapak datang" | 🟡 | Prop surat belum terdaftar (sama dengan catatan hutang) |
| Rumah tua di belakang terasa lebih gelap | 🟡 | Interior `rumah-senja` + plafon/lampu sudah ada sebagai aset project-local, belum dipromosikan ke katalog skill. Lapisan latar lebih gelap sebagian terdata (§6 kedalaman tanpa DOF) |
| Tanda goresan lama seperti tanda silang tidak jelas di sudut | ❌ / 🟡 | Belum ada factory **goresan dinding**; dan efek "tidak jelas" (fokus lunak) tidak bisa dibuat — renderer tanpa DOF (§6). Teknik penggantinya (insert dekat + tanda dibuat samar warnanya) belum terdata |
| **Flashback**: kecil dulu, Nenek Rukiyah menggenggam tangan, menatap lampu kamar, memperingatkan soal sumur | ✅ teknik (§12) / 🟡 cast | Grammar flashback kini terdata (§12.1: satu scene satu era, match-on-object, penanda era) dan kontak tangan (§12.2 `hold_hand_l/r`, berdampingan searah). Data yang masih terbuka: **Yuda versi anak + Nenek Rukiyah belum terdata** sebagai cast resmi |
| Tertawa kecil, lalu Bayu menatap keluar, bergumam "kalau ada cara—" dan ditepis | ✅ / ❌ | Reaksi + look room keluar frame sudah ada. Belum terdata: **dialog terpotong/interupsi** (kalimat tidak selesai lalu dipatahkan lawan bicara) — §9 saat ini justru melarang potong di tengah kata tanpa pengecualian interupsi |
| Warga di tepi gang menyebut Pesugihan Babi & Sumur Jago; "ada yang ditumbal"; yang lain menoleh cepat | 🟡 / ❌ | Lokasi `gang-malam` sudah ada. Belum terdata: **figur ekstra warga tanpa nama** (jumlah, variasi config, blocking dengar-mendengar non-dialog). Gerakan menoleh cepat sebagai beat penolakan belum punya aturan/rig yang dijamin (head yaw pose terbatas) |
| "Kalimatnya menggantung. Aku tidak membiarkannya selesai." | ❌ | Keputusan edit **hard cut pada kalimat yang belum selesai** (menahan di wajah pendengar, bukan pembicara) belum terdata — kebalikan aturan durasi §9 |
| Jejak babi di tanah — "bukan jejak saya, bukan jejak siang tadi" | 🟡 / ❌ | Aset `sumur_jago` + `jejak_babi` sudah dibuat project-local (`assets-extra.js`), tetapi **belum masuk katalog skill**. Teknik **insert jejak dan kamera menelusuri garis jejak** belum terdata; begitu juga aturan **kontinuitas properti antar-waktu** (jejak hanya ada di malam) |
| Suara pelan dari dalam sumur memanggil nama; SFX sumur; hening; "Yuda…" adalah edit suara narator | 🚫 audio / ✅ visual (§13) | Panggilan & hening tetap audio, bukan visual; catatan "Yuda… dari edit" adalah keputusan postproduction audio di luar cakupan skill ini. Sisi visualnya kini terdata (§13 anti-reveal + pengecualian satu-shot diam + validator kamera-vs-mulut-sumur) dan terbukti di `sample-sumur-diam.json` |
| Perasaan & niat tak terucapkan ("seolah tidak mau mendengar terlalu lama", ingatan, firasat) | 🚫 / ❌ | Niat batin tidak bisa difilmkan literal — hanya lewat reaksi tubuh. **POV subjektif penuh** (kamera = mata Yuda + eyeline match) belum terdata; skill baru punya over-shoulder (§2), bukan POV |

**Daftar teknik yang perlu ditulis sebagai aturan baru (prioritas):**
1. Flashback & transisi waktu (potong pada objek yang sama dengan rig cahaya berbeda — pengganti dissolve).
2. Suara tanpa sumber terlihat + beat hening (anti-reveal; kamera pada pendengar; sumur tidak pernah diintip kecuali POV yang disengaja).
3. Dialog terpotong/interupsi dan hard cut pada kalimat menggantung (pengecualian resmi aturan §9).
4. Kontak antar-karakter (genggam tangan, rangkul) — posisi tangan dipertemukan seperti mount kendaraan.
5. Figur ekstra warga (tanpa castId; variasi config; tidak bicara penuh — cukup gumam/reaksi).
6. Transisi dismount kendaraan (ride → berdiri) dan insert penelusuran jejak di tanah.
7. Data yang perlu dipromosikan/didaftarkan: cast Yuda, Bayu, Nenek Rukiyah, Yuda-anak; factory surat/catatan hutang dan goresan dinding; promosi `sumur_jago` + `jejak_babi` dari project-local ke katalog skill.

*Update: teknik butir 1, 2, dan 4 di atas kini terdata di §12–§13 (flashback, kontak tangan, suara tanpa sumber/anti-reveal) lengkap dengan pose `hold_hand*`, pemeriksaan validator, dan scene bukti `sample-flashback.json` + `sample-sumur-diam.json`. Butir 3 (dialog terpotong), 5 (extras), 6 (dismount/jejak) dan 7 (data cast/prop) masih terbuka.*

## 12. Flashback, transisi waktu & kontak tangan

### 12.1 Grammar flashback (renderer tidak punya dissolve)
- **Satu file scene = satu era.** Lighting/backdrop bersifat scene-level, jadi flashback diproduksi sebagai **scene terpisah** dengan rig-nya sendiri (mis. kenangan hangat `golden_hour`/lampu ruangan vs masa kini `horror`/`night_moody`), lalu disambung saat edit video. Jangan mencampur dua era dalam satu file dengan berharap lighting berubah per-shot.
- **Masuk kenangan:** `cut` pada objek yang sama (match on object) — posisi framing objek penanda (lampu, foto, goresan dinding, bibir sumur) dibuat sama antara adegan kini dan kenangan, dan cut dilakukan saat objek itu menjadi pusat perhatian. **Keluar kenangan:** cut balik ke framing/marks yang sama di masa kini.
- **Penanda era yang sah:** rig cahaya + suhu warna, config umur karakter (versi anak = `age: "anak"` dengan warna rambut/pakaian sama), dan staging yang sama yang diperankan berbeda (orang yang sama, marks yang sama, ekspresi lain). Whip tidak dipakai untuk memori (whip = kejutan, §3); kenangan masuknya pelan — cukup cut biasa saat musik/suara narasi menahan.
- Kenangan pendek dan satu ide (satu peringatan, satu momen) — 3–6 detik; bukan adegan lengkap.

### 12.2 Kontak tangan (`hold_hand`)
Rig ini tanpa IK: kontak tangan dicapai dari **pose + jarak origin yang dihitung**, lalu diverifikasi dari still. Dua pola:
- **Berdampingan searah (default, wajib untuk beda tinggi seperti nenek–cucu):** keduanya menghadap arah yang sama; lengan dalam pasangan turun-ke-dalam dengan pose `hold_hand_l` / `hold_hand_r` (varian berlawanan untuk dua orang). Tangan yang lebih tinggi turun alami sampai setinggi tangan yang lebih pendek — persis genggaman orang tua–anak. Jarak origin target **0,65–0,85 m** (demo nenek–anak terverifikasi di 0,68 m); validator menandai di luar 0,55–1,05 m.
- **Berhadapan (setara tinggi saja):** `hold_hand` pada keduanya, lengan ke depan-bawah bertemu di tengah; dewasa–dewasa ±0,85–1,0 m (validator 0,45–1,25 m). Jangan dipakai untuk beda tinggi — tangan yang tinggi selalu melayang di atas tangan anak.
- Lengan dalam wajib punya komponen **ke depan** (bukan hanya ke dalam) supaya tangan terlihat di antara kedua badan dari kamera depan/samping; tangan yang tersembunyi di belakang torso = kontak tidak terbaca dan terhitung bocor.
- Verifikasi: still medium dari depan-samping — bola tangan keduanya bertemu/tumpang-tindih di titik yang sama di frame; bila masih ada celah, rapatkan origin 0,05–0,1 m dan render ulang (jangan menggeser lengan lewat keyframe — rig tidak punya field lengan per-scene).
- `hug` yang sudah ada dipakai untuk rangkulan tanpa presisi jari; `hold_hand*` khusus genggaman yang terlihat.

## 13. Suara tanpa sumber, beat hening & anti-reveal

Untuk ancaman yang hanya terdengar (panggilan dari sumur, suara memanggil dari jauh): yang difilmkan adalah **pendengarnya**, bukan sumbernya.

- **Anti-reveal:** sumber suara tidak pernah diperlihatkan. Kamera menahan wajah/profil pendengar dengan look room ke sisi sumber off-screen (§2); penonton tahu arah suaranya dari eyeline, bukan dari gambar sumber. Untuk sumur: kamera tidak boleh tinggi dan dekat menengok ke mulut lubang — validator menandai kamera dengan `y` di atas bibir sumur pada jarak horizontal < 1,8 m. Sumur boleh muncul di tepi frame/foreground sebagai siluet, tetapi lubang gelapnya tidak pernah jadi pusat frame yang diterangi.
- **Establish dulu, tahan sesudahnya:** sumber (sumur/tempat) diperlihatkan sekali dalam wide pendahulu (§9 establish-before-intimate berlaku juga untuk sumber suara); setelah itu kamera tidak kembali menunjukkannya saat suara berbunyi — hanya reaksi.
- **Pengecualian satu-shot diam:** beat hening boleh berbentuk **satu shot statis 3–6 detik** tanpa gerakan kamera (pengecualian resmi aturan multi-shot §3, maks satu kali per adegan). Gerakan di dalam frame hanya perubahan ekspresi/reaksi tubuh (track expression), bukan kamera. Dunia tetap hidup di sekitarnya (fog/motes/daun) supaya diamnya terasa sebagai keputusan karakter, bukan frame beku yang rusak.
- **J-cut untuk suara:** di tahap audio, bunyi mendahului gambar (suara mulai sebelum cut ke pendengar); secara visual pasangannya: cut masuk tepat saat pendengar sudah membeku/menoleh — reaksi tidak boleh mendahului bunyi yang seharusnya memicu (lihat larangan reaksi-mendahului-reveal §9, di sini dibalik dengan sadar karena pemicunya bunyi off-screen).
- **POV mengintip** ke dalam sumber (mis. menengok ke mulut sumur) hanya sebagai beat tunggal yang disengaja sesudah dread terbangun — bukan sudut bebas; dan tidak pernah untuk reveal makhluknya.
- Validator tidak bisa mendengar; ia hanya menjaga anti-reveal geometri (posisi kamera vs mulut sumur). Sisanya dijaga stills + daftar periksa §10.3. Scene bukti: `scenes/sample-sumur-diam.json` (satu shot statis 6 s, sumur di luar frame, ekspresi berubah di tengah hold).

## 14. Berlari & bergerak cepat (`walk` → `run`)

Pose `run` kini ada di rig: ayunan kaki besar, badan condong, lengan memompa berlawanan kaki. Masalah utamanya bukan pose, melainkan **sinkronisasi kecepatan langkah dengan lintasan keyframe** — tidak sinkron = kaki selip (skating) atau tampak berlari di tempat.

### 14.1 Kecepatan langkah terukur (jangan dikarang)
Kecepatan langkah pose mengikuti rumus stride: **jarak per siklus = 4 × L × sin(swing)**, dengan `L = (legLength + 0,12) × heightScale`, dikali frekuensi siklus (`rad/2π`):

| Usia | `walk` | `run` |
|---|---|---|
| Dewasa | **2,23 m/s** | **4,95 m/s** |
| Anak | 1,42 m/s | 2,90 m/s |
| Tua | 0,87 m/s | 2,07 m/s (tua berlari = tergesa) |

Validator menandai segmen `walk`/`run` yang rasio kecepatan lintasan rata-ratanya di luar **0,55–1,55×** kecepatan langkah ini, dan yang arah geraknya menyimpang > ~37° dari hadap badan (moonwalk/menyamping). Segmen sangat pendek (< 0,8 m, langkah merayap) dikecualikan.

### 14.2 Menulis lintasan yang benar
- **Satu segmen lurus = dua keyframe saja.** Timeline memakai smoothstep per segmen: kecepatan nol di ujung keyframe dan puncak 1,5× rata-rata di tengah — untuk lintasan lurus itu justru akselerasi/deselerasi alami. Keyframe rapat berurutan membuat pelari berhenti sesaat di tiap titik (terlihat tersendat).
- **Jarak segmen = kecepatan langkah × Δt.** Contoh dewasa berlari 4 detik: 19,8 m. Transisi jalan→lari: ganti track animasi dan kecepatan segmen **pada batas keyframe yang sama** (bukan di tengah segmen).
- **Arah = hadap.** `rotY = atan2(dx, dz)` dari arah lintasan, sama seperti dialog (§4). Belokan < 60°: keyframe di titik belok (pelari melambat sesaat di belokan, terlihat natural). Belokan tajam ≥ 60°: potong dengan cut di titik belok. Tulis `rotY` kontinu (3,0 → 3,6, bukan melompat ke −3,0) karena interpolasi rotasi bersifat linear mentah.
- **Jangan menambah bounce di keyframe.** Bounce naik-turun langkah sudah dari pose (`rootY`); menambahkannya di `pos.y` keyframe membuat dua pantulan yang bertumpuk = melayang. `pos.y` lintasan datar selalu sama dengan y lantai/marks.
- **Batas segmen kamera mengikuti = batas segmen karakter**, supaya easing smoothstep keduanya sinkron dan framing relatif stabil (lihat scene bukti). Kamera menyamping (`track_side`) dengan pelari di sepertiga frame sisi arah gerak (look room ke depan); objek parallax (pohon/semak/rumah) diletakkan di belakang jalur untuk rasa kecepatan — tetapi tidak tepat menempel di belakang badan pada momen kontak kaki, karena overlap itu membingungkan pembacaan kontak (§10.3).
- **Bicara saat bergerak:** pose `talk` berkaki diam — bergerak > 1 m/s sambil `talk` = selip (validator menandai). Pilihan yang sah: berhenti dulu (cut on action saat berhenti) baru bicara, atau dialog sebagai narasi voiceover menimpa gambar berlari. Aturan yang sama untuk `eat`/`fight` berpindah tempat.

Scene bukti: `scenes/sample-run.json` — segmen walk 2,23 m/s lalu run 4,95 m/s dengan kamera mengikuti pada batas segmen yang sama; validator PASS dan stills fase langkah ekstrem menunjukkan kaki depan menjejak, ayunan penuh, dan badan condong.

## 15. Penyebutan narasi vs kehadiran visual karakter

**Narasi menyebut nama karakter tidak otomatis berarti karakter itu harus muncul di kamera.** Penyebutan (audio) dan kehadiran (visual) adalah dua keputusan terpisah yang diambil dari fungsi beat-nya (§9):

- **Penyebutan pertama karakter penting/baru wajib sambil tampil.** Apabila penonton belum pernah melihat orangnya, penyebutan pertama harus disertai kemunculan visualnya dalam beat yang sama (atau tepat sesudahnya, lihat show/name di bawah) — nama yang diulang-ulang tanpa wajah hanya membingungkan.
- **Karakter yang sudah established boleh disebut saat kamera di tempat lain.** Voiceover menjembatani perpindahan shot/waktu; wajahnya tidak perlu muncul tiap namanya disebut. Inilah yang membuat narasi mengalir: kamera boleh menahan pendengar, meja, atau jejak babi sementara nama disebut.
- **Karakter yang sedang ditahan (misteri/ancaman/legenda) sengaja tidak ditampilkan** — penyebutan tanpa wajah adalah bahan anti-reveal (§13). Syaratnya: beri jangkar visual lain (reaksi pendengar, objek miliknya, eyeline ke arah yang disebut), supaya penyebutan tidak menggantung kosong.
- **Orang yang tidak sedang ada di tempat** (masa lalu, orang yang pergi, nama di surat): filmkan pendengar/reaksinya atau objeknya — jangan memaksa orangnya datang hanya karena disebut. Masa lalu mengikuti jalur flashback (§12), dan tidak semua ingatan perlu difilmkan penuh.
- **Potong ke wajah tiap nama disebut adalah kesalahan ritme**: satu ide per shot (§9) tetap berlaku; kehadiran visual butuh fungsi shot (konteks/dialog/reaksi/reveal), bukan sekadar cocok-nama.
- **Urutan tampil vs sebut:** perkenalan biasa — tampilkan dulu, narasi mengonfirmasi nama. Reveal — sebut dulu lewat suara (J-cut, §9/§13), baru tampilkan; reaksinya setelahnya.

**Data cue (opsional, dianjurkan untuk adegan bernarasi padat):** scene boleh memuat `narrationCues: [{ "t": 12.5, "character": "bayu", "onScreen": true, "text": "…" }]`. Validator memeriksa: `onScreen: true` → karakter itu wajib terproyeksi di dalam frame pada `t` tersebut; `onScreen: false` → off-screen yang disengaja, tidak ditandai; cue menyebut karakter tanpa field `onScreen`, atau menyebut karakter yang tidak ada di `scene.characters` → ditandai. Scene lama tanpa field ini tidak berubah perilakunya. Scene bukti: `scenes/sample-sebut.json` — Dito disebut sambil tampil di two-shot, lalu Maya (sudah established) disebut off-screen saat kamera menahan close-up Dito.

## 16. Kamera mengikuti karakter bergerak (follow)

Teknik mengikuti gerakan karakter sudah tersedia dalam tiga bentuk, dari yang paling eksplisit sampai paling bebas:

| Teknik | Cara kerja | Pakai untuk |
|---|---|---|
| **Follow (field `follow`)** | `shot.follow` atau `scene.follow` = `{ "character": <castId atau indeks>, "lag": <detik, opsional> }`. Posisi/target di `cameraKeyframes` lalu ditafsirkan sebagai **offset dari posisi karakter itu pada frame berjalan** — kamera menempel mengikuti lari/berkendara/berjalan tanpa keyframe kamera per titik lintasan. | Default untuk semua gerakan berpindah yang subjeknya harus tetap di frame (lari, kejar, di kendaraan bermount) |
| **Keyframe kamera manual mengikuti** | Keyframe kamera absolut yang dihitung menyamai lintasan karakter (batas segmen disamakan, §14.2) | Bila gerakan kamera perlu koreografi bebas yang tidak bisa dinyatakan sebagai offset tetap |
| **Kamera statis, karakter melintas** | Kamera diam; karakter masuk–melintasi–keluar frame | Establishing perlintasan pendek, rasa dunia yang dilewati karakter; batasi jarak lintasan agar tetap masuk akal dengan ukuran shot (§1) |

Aturan pakai follow:
- **Offset ditulis sekali, karakter yang bergerak.** Contoh profil menyamping saat berlari ke +X: offset kamera `[1,2, 1,75, 6,0]`, target offset `[0, 1,5, 0]` — orientasi offset bebas dipilih per shot (profil, tiga-perempat depan mengikuti mundur, dari belakang mengejar) langsung dari nilai offsetnya, bukan dari nama preset.
- **`lag` (detik) membuat kamera tertinggal sesaat** di belakang titik ikutnya (trailing): berguna saat karakter berbelok/berhenti mendadak agar kamera tidak tersentak menempel. Default 0 = menempel persis. Lag dievaluasi dari track keyframe karakter, jadi perubahan arah yang mendadak tetap terbaca sebagai gerak kamera yang membuntuti.
- **Preset lain tetap bekerja di atas follow:** `orbit_arc`/`crane`/`handheld`/`whip` diterapkan pada offset dulu, baru diterjemahkan oleh posisi karakter — jadi orbit menyamping sambil mengikuti adalah kombinasi yang sah, bukan dua sistem yang bertabrakan.
- **Mengikuti pengendara kendaraan:** `follow.character` menunjuk karakter bermount (§10.2) — kamera ikut posenya per frame, sama persis dengan mengikuti pejalan kaki. Untuk dua pengendara, ikuti satu (biasanya pengemudi) dan biarkan penumpang di posisi relatif alaminya.
- **Batasnya jujur:** follow menempel pada origin karakter (titik kaki); tidak ada smoothing inersial selain `lag`, dan tidak ada colission avoidance — offset yang menabrak properti adalah kesalahan staging yang harus dicegah dari stills (§10.3), bukan disembunyikan renderer.
- **Validator mencerminkan follow yang sama** saat memproyeksikan framing dan cue narasi (§15): follow yang menunjuk karakter tidak ada ditandai. Scene bukti: `scenes/sample-run.json` kini memakai `follow` (sebelumnya keyframe kamera manual yang hasilnya identik).

## 17. Memilih shoot kaki vs shoot seluruh badan

Pilihannya bukan soal selera, melainkan **informasi apa yang harus dibaca penonton pada beat itu** — kaki hanya membawa langkah/kontak tanah, seluruh badan membawa emosi + aksi sekaligus:

| Kebutuhan beat | Pilihan | Alasan |
|---|---|---|
| Jejak di tanah, langkah ragu di ambang pintu, menginjak lumpur/air, sepatu kotor/baru, kaki berhenti mendadak | **Shoot kaki** (CU kaki sejajar lutut ke bawah; `framing: "feet"`) | Detailnya hanya terbaca dari dekat; seluruh badan akan membuatnya hilang |
| Lari/kejar, jatuh, masuk–keluar ruangan, reveal kostum/postur, bahasa tubuh utuh | **Shoot seluruh badan** (`framing: "full-body"`, MWS/wide) | Emosi dan gerakan harus terbaca bersama wajah; kaki saja kehilangan konteksnya |
| Dialog, ekspresi, reaksi | Medium/close-up atas (§9) — kaki tidak perlu | Wajah adalah informasinya; potong di pinggang ke atas adalah pilihan sah, bukan kesalahan |
| Reveal bertahap (datangnya seseorang, ancaman mendekat) | Kaki dulu → **cut/tilt naik** ke seluruh badan/wajah | Urutan show-then-react (§9): penonton membaca langkahnya dulu, baru orangnya |
| Kontak kaki menjejak saat berlari/berjalan | Kaki boleh dominan sesaat di fase langkah ekstrem, dari still profil (§14) | Di sini shoot kaki adalah alat verifikasi kontak, bukan shot utama |

Kesalahan yang dicegah:
- Shoot kaki untuk dialog — wajah hilang, penonton kehilangan pembicara.
- Seluruh badan untuk detail kecil (jejak babi, sobekan sepatu) — detailnya tidak terbaca di 9:16.
- Kaki terpotong tak disengaja di tengah medium shot yang seharusnya utuh — terlihat seperti kesalahan framing, bukan keputusan.

**Tag framing eksplisit (opsional, dianjurkan untuk shot kunci):** shot boleh memuat `"framing": "full-body" | "feet"` dan `"subject": <castId|indeks>` (default karakter pertama). Validator kemudian memeriksa pada tengah shot: `full-body` → kepala dan kaki subjek harus sama-sama di dalam frame; `feet` → kaki subjek harus di dalam frame. Tanpa tag, perilaku lama tetap berlaku (hanya kepala terpotong dan pembicara di luar frame yang diperiksa). Scene bukti: `scenes/sample-kaki.json` — shot 1 `full-body` mengikuti karakter berjalan, cut ke shot 2 `feet` mengikuti langkahnya dari dekat.

## 18. Cakupan narasi Gubuk Pemujaan (flashback Bayu) — yang skill belum punya

Analisis naskah lanjutan EP01 (Bayu menceritakan temuannya di gubuk, jauh kemudian) terhadap skill. Format status sama dengan §11.

| Beat narasi | Status | Keterangan |
|---|---|---|
| "Baru Bayu ceritakan kepadaku jauh kemudian" — cerita di dalam cerita | ❌ | **Nested frame tale belum terdata**: §12 baru mengatur satu lapis flashback. Di sini ada penutur masa kini (Bayu bercerita kepada Yuda) yang gambarnya bergantian dengan masa lalu yang diceritakan; atribusi dialog di dalamnya juga berlapis (pertanyaan Yuda ditujukan ke Kyai di masa lalu, atau ke Bayu di masa kini?) — keputusan penempatannya belum punya aturan |
| Gubuk Pemujaan di tepi ladang kering | ✅ set | Factory `gubuk_tua` + lokasi `gubuk-pemujaan` kini ada (porting `gubuk_tua_3d_toon_shader.html`, pustaka §8) — skala diorama 1:1 membatasi staging di tanah depan tangga; interior hanya dibaca dari luar |
| Pintu tidak terkunci | 🟡 | Pintu ajar statis kini ada di set gubuk (rotY 0,42 bawaan sumber) — terjemahan visual "tidak terkunci" yang benar. Yang masih belum: **pintu articulated yang membuka-menutup beranimasi + shot melintasi ambang** sebagai teknik |
| Cahaya hijau samar menyala tanpa lampu | ❌ teknik | 🟡 rig kustom bisa diwarnai hijau lewat override lighting §5, tetapi **teknik cahaya tanpa sumber** (glow hijau dari dalam gubuk, spill lewat celah pintu, tanpa properti lampu yang bisa ditunjuk) belum tertulis; belum ada rig hijau di tabel §5 |
| Kyai Gemblung menyapa sambil berdiri; langkahnya tidak berbunyi | 🟡 / ❌ | **Cast Kyai Gemblung belum terdata** (belum ada di cast bible — persetujuan cast baru diperlukan, sama seperti Yuda/Bayu/Rukiyah di §11). "Sudah berdiri di sana" saat kamera tiba tertutup logika reveal §9, tetapi **entrance tanpa langkah** sebagai teknik tersendiri belum tertulis; pose `haunt` yang melayang tidak cocok untuk kesan ini |
| Dialog bujukan ("satu pengorbanan kecil… harus dipilih sendiri") | ✅ / ❌ | Blocking, jarak, dan medium bergantian sudah tertutup (§9–§10). Belum terdata: **pengulangan staccato** ("Bukan paksaan. Bukan ancaman. Keputusan sendiri.") — tiga beat pendek satu pembicara dengan jeda penekanan |
| Membuka buku tua; membalik halaman pelan | ✅ mekanik / 🟡 isi | Prop `buku_tua` kini ada: sampul berengsel membuka dan halaman membalik prosedural dikendalikan `bookTimeline` (pustaka §9, bukti `sample-buku.json`). Yang masih belum: altar/sesajen/dupa sebagai factory ritual tersendiri (lilin sebagai properti sudah ada di set buku) dan asap dupa wisp tipis yang berbeda dari `groundMist` |
| Halaman samar, kalimat terasa nyata; nama Sari–Bayu–Yuda muncul, lalu "Tumbal" | ❌ | **Teks terbaca di dalam insert belum terdata**: tidak ada teknik tekstur teks prosedural untuk halaman (nama keluarga + kata terakhir), tidak ada aturan jarak terbaca tanpa DOF (§6), dan **reveal teks bertahap** (nama satu-satu, kata terakhir paling bawah sebagai klimaks insert) belum punya aturan kamera (push-in menyusuri baris) |
| "Membuat saya menoleh, berhenti bernapas sejenak" | 🟡 | Beku/hening tertutup §13. **Menoleh tajam** belum terjamin rig-nya: `headYaw` pose hanya osilasi kecil; workaround-nya (putar rotY seluruh badan via keyframe) belum tertulis sebagai teknik resmi |
| Suasana gubuk remang hijau keseluruhan | 🟡 | Interior `rumah-senja` dan rig `horror` bisa jadi basis warna, tetapi set ritualnya sendiri (interior gubuk + cahaya hijau tanpa sumber) belum ada sebagai lokasi |

**Daftar yang perlu dibuat berikutnya (prioritas):**
1. Grammar nested frame tale: adegan penutur (masa kini) ↔ flashback yang diceritakan, termasuk aturan atribusi dialog lapis ganda.
2. Factory + lokasi baru: `gubuk_pemujaan` (eksterior ladang kering + interior cutaway, pintu articulated yang bisa dibuka sebagian), prop `buku_tua` mandiri yang bisa dibuka/dibalik halamannya, dan properti ritual (altar kecil, sesajen, dupa).
3. Teknik cahaya tanpa sumber: rig hijau samar + spill cahaya dari celah pintu sebagai penanda lokasi, tanpa properti lampu.
4. Teknik teks dalam insert: tekstur halaman prosedural (nama + kata kunci), jarak terbaca tanpa DOF, dan reveal baris bertahap dengan push-in.
5. Cast baru (perlu persetujuan cast bible): Kyai Gemblung — menyusul Yuda, Bayu, Nenek Rukiyah dari §11.
6. Teknik kecil yang belum tertulis: entrance tanpa langkah, menoleh tajam via rotY badan, dan jeda pengulangan staccato pada dialog.

Yang **sudah** tertutup untuk narasi ini: flashback satu lapis (§12), dialog berhadapan + jarak (§10.1), reaksi beku (§13), horror/dingin sebagai basis suasana (§5–§6), dan ladang kering sebagai basis lokasi (`ladang-sumur`).

*Update pasca-porting §8–§12 pustaka: factory gubuk, interior gubuk (dengan tungku/meja/lentera), altar+sesajen+dupa+lilin, dan surat tiga-lipatan bertekstur teks kini terdata di renderer. Yang masih terbuka dari §18: nested frame tale, cahaya hijau tanpa sumber, teks nama "Tumbal" yang terbaca di halaman, pintu articulated beranimasi, cast Kyai Gemblung, entrance tanpa langkah, menoleh tajam, dan dialog staccato.*
