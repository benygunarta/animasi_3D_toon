// Halaman renderer browser (pipeline PNG -> ffmpeg).
// Logika scene/kamera/pose/lighting ada di controller.js — dipakai bersama dengan adaptor Remotion.
import { createSceneController } from './controller.js';

const params = new URLSearchParams(location.search);
const scenePath = params.get('scene') || 'scenes/sample.json';

function fail(err) {
  console.error(err);
  window.__error = String(err && err.stack || err);
  document.getElementById('app').textContent = 'Error: ' + window.__error;
}

async function init() {
  const res = await fetch(scenePath, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Gagal memuat scene ${scenePath}: HTTP ${res.status}`);
  const sceneJson = await res.json();
  const lightingOverride = params.get('lighting');
  if (lightingOverride) sceneJson.lighting = lightingOverride;
  const backdropOverride = params.get('backdrop');
  if (backdropOverride) sceneJson.background = { ...(typeof sceneJson.background === 'object' ? sceneJson.background : {}), preset: backdropOverride };
  const fogOverride = params.get('fog');
  if (fogOverride !== null) {
    const d = parseFloat(fogOverride);
    if (!Number.isNaN(d)) {
      if (typeof sceneJson.background !== 'object' || !sceneJson.background) sceneJson.background = {};
      sceneJson.background.fogDensity = d;
    }
  }
  if (params.get('mist') === '1') sceneJson.atmosphere = { ...(sceneJson.atmosphere || {}), groundMist: true };
  // Uji banding DOF: ?dof=none mematikan, ?dof=portrait|soft|tele|wide|macro|dream
  // memakai preset. Berguna untuk still netral vs ber-DOF sebelum render penuh.
  const dofOverride = params.get('dof');
  if (dofOverride) {
    sceneJson.dof = dofOverride === 'none' ? false : { preset: dofOverride };
    // Shot-level dof menimpa scene: untuk uji banding, override URL harus
    // menimpa keduanya (kalau tidak, still "dof=none" diam-diam tetap ber-DOF).
    if (Array.isArray(sceneJson.shots)) {
      sceneJson.shots = sceneJson.shots.map((shot) => {
        if (!shot || typeof shot !== 'object' || !Object.prototype.hasOwnProperty.call(shot, 'dof')) return shot;
        const { dof: _ignored, ...rest } = shot;
        return rest;
      });
    }
  }
  const gradeOverride = params.get('grade');
  if (gradeOverride) {
    sceneJson.grade = gradeOverride === 'none' ? false : { preset: gradeOverride };
  }

  const controller = createSceneController(sceneJson);
  window.__sceneInfo = {
    width: controller.width,
    height: controller.height,
    fps: controller.fps,
    duration: controller.duration,
  };
  controller.canvas.style.width = controller.width + 'px';
  controller.canvas.style.height = controller.height + 'px';
  document.getElementById('app').appendChild(controller.canvas);
  window.__setTime = (t) => controller.setTime(t);
  window.__setTime(0);
  window.__ready = true;
}

init().catch(fail);
