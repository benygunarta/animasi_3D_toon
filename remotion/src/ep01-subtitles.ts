// Subtitle EP01 — teks diambil dari script narasi final (rancangan-dubbing, Bagian 8),
// bukan dari ASR. Waktu (detik) mengikuti transkripsi WAV ep01-narasi-final.wav.
// Potongan maksimal ~1–2 kalimat pendek agar muat di zona aman 9:16 (§2 sinematografi).
export type SubtitleCue = { start: number; end: number; text: string };

export const EP01_SUBTITLES: SubtitleCue[] = [
  { start: 0.0, end: 4.3, text: 'Kota terasa jauh begitu motor saya berhenti di jalan tanah Dusun Senja.' },
  { start: 5.2, end: 11.1, text: 'Kabut pagi menyelimuti rumah-rumah kecil, dan suara yang paling keras bukan mesin, bukan angin.' },
  { start: 12.0, end: 15.1, text: 'Seperti seseorang memanggil nama saya dari jauh.' },

  { start: 16.3, end: 17.1, text: 'Saya masuk.' },
  { start: 17.7, end: 20.7, text: 'Ibu Sari sudah menunggu, tidak tersenyum.' },
  { start: 21.5, end: 23.9, text: 'Dia hanya berkata pelan bahwa aku akhirnya datang.' },
  { start: 25.1, end: 29.1, text: 'Aku bilang padanya, aku pulang karena kalian tidak mau bilang semuanya.' },
  { start: 30.0, end: 35.4, text: 'Bayu menimpali dari samping, biar Yuda yang bantu, kita tidak sanggup lagi.' },

  { start: 36.2, end: 38.9, text: 'Di meja, catatan hutang menumpuk.' },
  { start: 39.8, end: 43.1, text: 'Saya tidak langsung menyentuhnya; saya melihat ekspresi Ibu Sari dulu.' },
  { start: 44.0, end: 47.1, text: 'Aku bertanya sudah berapa lama ini jalan.' },
  { start: 48.0, end: 52.5, text: 'Ibu menjawab, sejak surat bapak datang. Bayu mau memperbaiki.' },

  { start: 53.9, end: 59.8, text: 'Rumah tua di belakang terasa lebih gelap. Di sudut, tanda goresan lama seperti tanda silang tidak jelas.' },
  { start: 60.7, end: 67.3, text: 'Saya ingat waktu kecil, Nenek Rukiyah memegang tangan saya di sini…' },
  { start: 68.0, end: 71.7, text: '…menatap lampu kamar sambil memperingatkan: kalau ada yang memanggil dari sumur, jangan menjawab.' },
  { start: 72.2, end: 74.0, text: 'Lebih baik tidak mendengar sama sekali.' },

  { start: 75.8, end: 78.9, text: 'Kami tertawa kecil. Tapi Bayu menatap keluar.' },
  { start: 79.6, end: 84.8, text: 'Dia bergumam, kalau ada cara, kayaknya ada cara.' },
  { start: 85.7, end: 89.3, text: 'Aku menepis, cara yang seperti itu tidak perlu ditelusuri.' },

  { start: 91.0, end: 95.9, text: 'Malamnya, dari tepi gang saya mendengar warga mengutip nama P3SUG1H4N B4B1…' },
  { start: 96.6, end: 98.9, text: '…menyebut Sumur Jago di ujung ladang kering.' },
  { start: 100.1, end: 102.7, text: 'Seseorang mengatakan ada yang D1TUMB4L.' },
  { start: 103.4, end: 106.3, text: 'Yang lain menoleh cepat, seolah tidak mau mendengar terlalu lama.' },
  { start: 107.1, end: 111.3, text: 'Bayu bergumam lagi, kalau benar kaya bisa datang cepat.' },
  { start: 112.1, end: 115.1, text: 'Kalimatnya menggantung. Aku tidak membiarkannya selesai.' },

  { start: 116.6, end: 120.9, text: 'Dekat sumur, saya melihatnya. Jejak B4B1 di tanah.' },
  { start: 121.9, end: 125.3, text: 'Bukan jejak saya. Bukan jejak siang tadi.' },
  { start: 126.2, end: 129.8, text: 'Dan dari dalam sumur, suara pelan memanggil nama saya.' },
  { start: 131.0, end: 133.6, text: 'Yuda.' },
];
