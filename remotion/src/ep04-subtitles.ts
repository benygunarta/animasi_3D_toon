// Subtitle EP04 — teks dari script narasi final (script-narasi-pesugihan-babi-v2.md, EP04),
// waktu (detik) mengikuti transkripsi WAV ep04-narasi-final.wav (75,30 dtk;
// ep04-voice/transcribe.py). Nama yang salah dengar Whisper (Mbok Rondo/Mbah Gemblung)
// dikembalikan ke ejaan naskah.
export type SubtitleCue = { start: number; end: number; text: string };

export const EP04_SUBTITLES: SubtitleCue[] = [
  { start: 0.0, end: 4.6, text: 'Begitu pilihan dibuat, yang tersisa hanyalah menghitung waktu sampai tagihannya datang.' },
  { start: 5.18, end: 8.85, text: 'Malam itu saya membuntuti Bayu sampai Gubuk Pemujaan' },
  { start: 8.92, end: 12.9, text: 'dan mengintip dari celah pintu yang terasa lebih sempit dari siang hari.' },

  { start: 13.06, end: 15.0, text: 'Mbok Rondo menutup pintu.' },
  { start: 15.0, end: 21.8, text: 'Bayu duduk di kursi kayu—tanpa luka, tanpa kekerasan yang kasatmata, namun suasananya jelas tidak aman.' },

  { start: 22.18, end: 26.6, text: 'Mbah Gemblung berkata tenang bahwa pilihan sudah diambil dan tinggal dijalani.' },
  { start: 26.68, end: 28.9, text: 'Bayu berbisik pelan bahwa ia takut.' },
  { start: 29.12, end: 33.6, text: 'Saya menjawab bahwa saya juga takut, lalu mendorong pintu untuk masuk.' },

  { start: 34.18, end: 34.95, text: 'Terlambat.' },
  { start: 34.95, end: 39.5, text: 'Mbah Gemblung tidak marah; ia mempersilakan Mbok Rondo melangkah' },
  { start: 39.56, end: 44.2, text: 'lalu berpesan sopan agar kami tidak mengganggu urusan yang bukan pertengkaran keluarga.' },

  { start: 44.78, end: 47.9, text: 'Yang paling mencekam justru sikap Bayu yang pasrah.' },
  { start: 47.9, end: 51.5, text: 'Seolah sebagian dirinya sudah menyerah sebelum melawan.' },

  { start: 52.1, end: 57.2, text: 'Mbah itu menjelaskan pelan bahwa TUMB4Lnya bukan B4B1, melainkan yang terpilih,' },
  { start: 57.26, end: 58.9, text: 'sementara sisanya menuai hasil.' },

  { start: 59.28, end: 62.3, text: 'Saya mengikuti mereka dari jauh menuju Sumur Jago.' },
  { start: 62.38, end: 66.45, text: 'Tambang batu dipasang, dan Bayu diikat di tepi sumur.' },
  { start: 66.52, end: 68.4, text: 'Saya memanggil namanya berkali-kali,' },
  { start: 68.52, end: 75.2, text: 'tapi mulut sumur menelan suara saya tanpa balasan—hanya dengungan rendah seperti tarikan napas dari bawah.' },
];
