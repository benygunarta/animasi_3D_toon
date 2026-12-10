// Burn-in subtitle Kamar 13 ke video final (drawtext, dari audio/kamar13-<ep>.words.json).
// - Karaoke kata-per-kata: mengelompokkan kata per chunk maksimal 2 kata.
// - Safe zone: blok teks di atas 28% dari tepi bawah frame (y=1300 pada 1080x1920, font 40).
// - Sensor kata sensitif lapisan teks publik (skill aturan 11): babi/pesugihan/tumbal.
// Usage: node scripts/burn-kamar13-ep02-subtitles.mjs --ep ep03 [--in <video> --out <video>]
import { createRequire } from 'node:module';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const require = createRequire(import.meta.url);
const execFileAsync = promisify(execFile);

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] ? args[i + 1] : fallback; };
const ep = opt('--ep', 'ep02');
const inPath = opt('--in', `output/kamar13-${ep}-final.mp4`);
const outPath = opt('--out', `output/kamar13-${ep}-final-subtitled.mp4`);

const DIGIT_WORDS = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
const spell3 = (n) => {
  const a = ['', 'se', 'dua ', 'tiga ', 'empat ', 'lima ', 'enam ', 'tujuh ', 'delapan ', 'sembilan '];
  if (n === 0) return '';
  if (n < 10) return DIGIT_WORDS[n] + ' ';
  if (n === 10) return 'sepuluh ';
  if (n === 11) return 'sebelas ';
  if (n < 20) return DIGIT_WORDS[n - 10] + ' belas ';
  if (n < 100) return DIGIT_WORDS[Math.floor(n / 10)] + ' puluh ' + spell3(n % 10);
  if (n < 200) return 'seratus ' + spell3(n - 100);
  if (n < 1000) return DIGIT_WORDS[Math.floor(n / 100)] + ' ratus ' + spell3(n % 100);
  return spell3(Math.floor(n / 1000)) + 'ribu ' + spell3(n % 1000);
};
const spellAngka = (t) => t.replace(/\d+/g, (m) => spell3(parseInt(m, 10)).trim()).replace(/\s+/g, ' ');

const censorPublic = (t) => spellAngka(t
  .replace(/pesugihan/gi, 'P3SUG1H4N')
  .replace(/ditumbal/gi, 'D1TUMB4L')
  .replace(/tumbal/gi, 'TUMB4L')
  .replace(/babi/gi, 'B4B1'));

const wordsData = require(`../audio/kamar13-${ep}.words.json`);
const segs = Array.isArray(wordsData) ? wordsData : wordsData.segments;
const cues = [];
for (const seg of segs) {
  const ws = seg.words || [];
  let chunk = [];
  const flush = () => {
    if (chunk.length) {
      cues.push({ start: chunk[0].start, end: chunk[chunk.length - 1].end, text: censorPublic(chunk.map((w) => w.w).join(' ')) });
      chunk = [];
    }
  };
  for (const w of ws) {
    if (chunk.length >= 2) flush();
    const last = chunk[chunk.length - 1];
    if (chunk.length && (w.start - last.end) > 0.35) flush();
    chunk.push(w);
  }
  flush();
}
console.log(`Subtitle cues dibuat: ${cues.length}`);

// Build filtergraph: satu chain serial drawtext (dipisah koma), tiap cue punya enable between(t,start,end).
let fc = '[0:v]';
const chains = [];
for (let i = 0; i < cues.length; i++) {
  const start = cues[i].start.toFixed(2);
  const end = Math.max(cues[i].start, cues[i].end - 0.04).toFixed(2); // eksklusif: cegah dua cue tumpang-tindih 1 frame di batas
  chains.push("drawtext=fontfile=output/fonts/arialbd.ttf:text='" + cues[i].text.replace(/'/g, "") + "':fontsize=40:x=(w-text_w)/2:y=1300:fontcolor=white@0.95:enable='between(t\\," + start + "\\," + end + ")'");
}
fc += chains.join(',') + "[v" + (cues.length - 1) + "]";

const args2 = [
  '-y', '-i', inPath, '-filter_complex', fc, '-map', '[v' + (cues.length - 1) + ']', '-map', '0:a',
  '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-c:a', 'copy', outPath,
];
try {
  const { stdout, stderr } = await execFileAsync('ffmpeg', args2, { maxBuffer: 10 * 1024 * 1024 });
  console.log('BURN OK ->', outPath);
  if (stderr) console.error(stderr.toString().slice(0, 1500));
} catch (e) {
  console.error('BURN GAGAL:', e.message);
  throw e;
}
