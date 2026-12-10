// Render frame-by-frame: buka halaman renderer di Chrome/Edge headless (puppeteer-core),
// panggil window.__setTime(t) per frame, tangkap PNG, lalu gabung dengan ffmpeg.
// Contoh:
//   node scripts/render.mjs                          # render penuh scene default -> output/sample.mp4
//   node scripts/render.mjs --still 2                # satu PNG di output/still-t2.png
//   node scripts/render.mjs --frames 0-89            # 90 frame pertama saja
//   node scripts/render.mjs --scene scenes/sample.json --out output/test.mp4
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join, extname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import puppeteer from 'puppeteer-core';

const execFileAsync = promisify(execFile);
const rendererRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

// ---------- argumen ----------
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const hasFlag = (name) => args.includes(name);

const sceneArg = opt('--scene', 'scenes/sample.json');
const sceneAbs = resolve(rendererRoot, sceneArg);
if (!existsSync(sceneAbs)) throw new Error('Scene tidak ditemukan: ' + sceneAbs);
const sceneJson = JSON.parse(readFileSync(sceneAbs, 'utf8'));
const sceneBase = sceneAbs.replace(/\.[^.]+$/, '').split(sep).pop();
const width = sceneJson.width || 1080;
const height = sceneJson.height || 1920;
const fps = sceneJson.fps || 30;
const duration = sceneJson.duration || 8;
const totalFrames = Math.round(duration * fps);
const sceneUrlPath = '/' + relative(rendererRoot, sceneAbs).split(sep).join('/');
// Scene footage CCTV (S04b Kamar 13 EP02) -> sertakan overlay HUD CCTV final
// (REC + titik merah berkedip, label kamera, timestamp, scanlines/vignette/
// glitch/roll-bar) seperti di preview-ep02.html (syncCctv, scene index 4).
const isCctvScene = sceneBase.includes('cctv');

// server statis folder renderer/
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' };
const server = createServer((req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const filePath = join(rendererRoot, urlPath === '/' ? 'index.html' : urlPath);
    if (!filePath.startsWith(rendererRoot) || !existsSync(filePath) || !statSync(filePath).isFile()) {
      res.writeHead(404); res.end('not found'); return;
    }
    res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(readFileSync(filePath));
  } catch (e) {
    res.writeHead(500); res.end(String(e));
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

// ---------- browser ----------
const browserCandidates = [
  process.env.BROWSER_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);
const executablePath = browserCandidates.find((p) => existsSync(p));
if (!executablePath) throw new Error('Browser tidak ditemukan. Set env BROWSER_PATH ke chrome.exe/msedge.exe.');

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars'],
});
const page = await browser.newPage();
await page.setViewport({ width, height, deviceScaleFactor: 1 });
page.on('console', (msg) => { if (msg.type() === 'error') console.error('[page]', msg.text()); });
page.on('pageerror', (err) => console.error('[pageerror]', err.message));

const stillArg = opt('--still', null);
let frameRange = null;
const framesArg = opt('--frames', null);
if (framesArg) {
  const [a, b] = framesArg.split('-').map(Number);
  frameRange = [a, b];
}

try {
  const query = new URLSearchParams({ scene: sceneUrlPath });
  const lightingArg = opt('--lighting', null);
  if (lightingArg) query.set('lighting', lightingArg);
  const backdropArg = opt('--backdrop', null);
  if (backdropArg) query.set('backdrop', backdropArg);
  const fogArg = opt('--fog', null);
  if (fogArg !== null) query.set('fog', fogArg);
  if (hasFlag('--mist')) query.set('mist', '1');
  const gradeArg = opt('--grade', null);
  if (gradeArg) query.set('grade', gradeArg);
  const dofArg = opt('--dof', null);
  if (dofArg) query.set('dof', dofArg);
  const sceneQuery = query.toString();
  await page.goto(`http://127.0.0.1:${port}/index.html?${sceneQuery}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => window.__ready === true || window.__error, { timeout: 60000 });
  const pageError = await page.evaluate(() => window.__error || null);
  if (pageError) throw new Error('Halaman renderer gagal: ' + pageError);
  console.log(`Scene siap: ${width}x${height} @ ${fps}fps, durasi ${duration}s (${totalFrames} frame)`);

  // ---------- overlay HUD CCTV (hanya scene footage CCTV) ----------
  const setCctvHud = async (t) => {
    if (!isCctvScene) return;
    await page.evaluate((tt) => {
      const hud = document.getElementById('cctvHud');
      const ts = document.getElementById('cctvTs');
      const dot = document.getElementById('cctvDot');
      if (!hud) return;
      if (hud.style.display === 'none') hud.style.display = 'block';
      const base = 2 * 3600 + 13 * 60 + tt; // timestamp rekaman mulai 02:13:00:00
      const p2 = (n) => String(Math.floor(n)).padStart(2, '0');
      const HH = p2(Math.floor(base / 3600) % 24);
      const MM = p2(Math.floor(base / 60) % 60);
      const SS = p2(Math.floor(base) % 60);
      const FF = p2(Math.floor((base % 1) * 30));
      ts.textContent = `${HH}:${MM}:${SS}:${FF}`;
      if (dot) dot.style.animation = 'cctvBlink 1.2s steps(2, jump-none) infinite';
    }, t);
  };
  if (isCctvScene) {
    await page.evaluate(() => {
      const cctvStyleEl = document.createElement('style');
      cctvStyleEl.textContent = [
        '#cctvHud { position: fixed; inset: 0; z-index: 9999; pointer-events: none; display: none; overflow: hidden; }',
        '#cctvScan { position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(0,0,0,.20) 0 1px, transparent 1px 3px); opacity: .55; animation: cctvFlicker 3.7s steps(1) infinite; }',
        '#cctvVig { position: absolute; inset: 0; background: radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,.55) 100%); }',
        '#cctvGlitch { position: absolute; left: 0; right: 0; height: 4%; top: 32%; background: rgba(255,255,255,.07); border-top: 1px solid rgba(255,255,255,.15); opacity: 0; animation: cctvTear 5.3s steps(1) infinite; }',
        '#cctvRoll { position: absolute; left: 0; right: 0; height: 9%; top: -12%; background: linear-gradient(180deg, transparent, rgba(0,0,0,.28), transparent); animation: cctvRoll 7.1s linear infinite; }',
        '@keyframes cctvFlicker { 0% { opacity: 1; } 100% { opacity: .55; } }',
        '@keyframes cctvTear { 0% { opacity: 0; } 8% { opacity: .9; } 16% { opacity: 0; } }',
        '@keyframes cctvRoll { 0% { top: -12%; } 100% { top: 105%; } }',
        '@keyframes cctvBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: .15; } }',
        '#cctvRec { position: absolute; top: 4%; left: 5%; font-size: 24px; font-weight: 700; color: #fff; font-family: ui-monospace, Consolas, monospace; }',
        '#cctvRec .dot { color: #ef4444; animation: cctvBlink 1.2s steps(2, jump-none) infinite; }',
        '#cctvCam { position: absolute; top: 4%; right: 5%; font-size: 19px; opacity: .9; text-align: right; color: #fff; font-family: ui-monospace, Consolas, monospace; }',
        '#cctvTs { position: absolute; top: calc(4% + 1.9em); right: 5%; font-size: 19px; opacity: .85; text-align: right; color: #fff; font-family: ui-monospace, Consolas, monospace; font-variant-numeric: tabular-nums; }',
      ].join('\n');
      const st = cctvStyleEl;
      st.textContent = [
        '#cctvHud { position: fixed; inset: 0; z-index: 9999; pointer-events: none; display: none; overflow: hidden; }',
        '#cctvScan { position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(0,0,0,.20) 0 1px, transparent 1px 3px); opacity: .55; animation: cctvFlicker 3.7s steps(1) infinite; }',
        '#cctvVig { position: absolute; inset: 0; background: radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,.55) 100%); }',
        '#cctvGlitch { position: absolute; left: 0; right: 0; height: 4%; top: 32%; background: rgba(255,255,255,.07); border-top: 1px solid rgba(255,255,255,.15); opacity: 0; animation: cctvTear 5.3s steps(1) infinite; }',
        '#cctvRoll { position: absolute; left: 0; right: 0; height: 9%; top: -12%; background: linear-gradient(180deg, transparent, rgba(0,0,0,.28), transparent); animation: cctvRoll 7.1s linear infinite; }',
        '@keyframes cctvFlicker { 0% { opacity: 1; } 100% { opacity: .55; } }',
        '@keyframes cctvTear { 0% { opacity: 0; } 8% { opacity: .9; } 16% { opacity: 0; } }',
        '@keyframes cctvRoll { 0% { top: -12%; } 100% { top: 105%; } }',
        '#cctvRec { position: absolute; top: 4%; left: 5%; font-size: 24px; font-weight: 700; color: #fff; font-family: ui-monospace, Consolas, monospace; }',
        '#cctvRec .dot { color: #ef4444; animation: cctvBlink 1.2s steps(2, jump-none) infinite; }',
        '#cctvCam { position: absolute; top: 4%; right: 5%; font-size: 19px; opacity: .9; text-align: right; color: #fff; font-family: ui-monospace, Consolas, monospace; }',
        '#cctvTs { position: absolute; top: calc(4% + 1.9em); right: 5%; font-size: 19px; opacity: .85; text-align: right; color: #fff; font-family: ui-monospace, Consolas, monospace; font-variant-numeric: tabular-nums; }',
      ].join('\n');
      document.head.appendChild(st);
      const hud = document.createElement('div');
      hud.id = 'cctvHud';
      hud.innerHTML = '<div id="cctvScan"></div><div id="cctvVig"></div><div id="cctvRoll"></div><div id="cctvGlitch"></div><div class="cctvTag" id="cctvRec"><span id="cctvDot"></span>REC</div><div class="cctvTag" id="cctvCam">CAM 02 · KAMAR 13</div><div id="cctvTs">02:13:00:00</div>';
      document.body.appendChild(hud);
    });
  }
  if (isCctvScene) await setCctvHud(0);

  if (stillArg !== null) {
    const t = parseFloat(stillArg);
    const outPath = resolve(rendererRoot, opt('--out', `output/still-t${t}.png`));
    mkdirSync(dirname(outPath), { recursive: true });
    await page.evaluate((tt) => window.__setTime(tt), t);
    await page.screenshot({ path: outPath });
    console.log('Still tersimpan:', outPath);
  } else {
    const [f0, f1] = frameRange || [0, totalFrames - 1];
    const framesDir = resolve(rendererRoot, opt('--frames-dir', 'frames'));
    mkdirSync(framesDir, { recursive: true });
    for (let f = f0; f <= f1; f++) {
      const t = f / fps;
      await page.evaluate((tt) => window.__setTime(tt), t);
      if (isCctvScene) await setCctvHud(t);
      await page.screenshot({ path: join(framesDir, `frame_${String(f - f0).padStart(4, '0')}.png`) });
      if ((f - f0) % 30 === 0) console.log(`frame ${f}/${f1} (t=${t.toFixed(2)}s)`);
    }
    const sceneBase = sceneAbs.replace(/\.[^.]+$/, '').split(sep).pop();
    const outPath = resolve(rendererRoot, opt('--out', `output/${sceneBase}.mp4`));
    mkdirSync(dirname(outPath), { recursive: true });
    console.log('Menggabungkan dengan ffmpeg ->', outPath);
    try {
      await execFileAsync('ffmpeg', ['-y', '-framerate', String(fps), '-i', join(framesDir, 'frame_%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', String(fps), '-movflags', '+faststart', outPath]);
      console.log('Video tersimpan:', outPath);
    } catch (e) {
      console.error('ffmpeg gagal (frame PNG tetap tersimpan di ' + framesDir + '):', e.message);
      process.exitCode = 1;
    }
  }
} finally {
  await browser.close().catch(() => {});
  server.close();
}
