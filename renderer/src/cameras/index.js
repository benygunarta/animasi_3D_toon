// Registry sudut kamera — satu file per sudut di folder ini.
// Tambah sudut baru: buat file <nama>.js (export const shot), impor di sini, daftarkan namanya.
// Scene menyebut nama ini di array "shots" (string) atau { "ref": "<nama>", ...override }.
import shot_sample_wide from './sample-wide.js';
import shot_sample_closeup_dito from './sample-closeup-dito.js';
import shot_sample_orbit_duo from './sample-orbit-duo.js';
import shot_sit_medium from './sit-medium.js';
import shot_sit_closeup_dito from './sit-closeup-dito.js';
import shot_fauna_wide from './fauna-wide.js';
import shot_fauna_orbit_singa from './fauna-orbit-singa.js';
import shot_pesugihan_wide from './pesugihan-wide.js';
import shot_pesugihan_kuntilanak from './pesugihan-kuntilanak.js';
import shot_pesugihan_orbit_kneel from './pesugihan-orbit-kneel.js';
import shot_warkop_wide from './warkop-wide.js';
import shot_warkop_two_shot from './warkop-two-shot.js';

export const CAMERA_LIBRARY = {
  'sample-wide': shot_sample_wide,
  'sample-closeup-dito': shot_sample_closeup_dito,
  'sample-orbit-duo': shot_sample_orbit_duo,
  'sit-medium': shot_sit_medium,
  'sit-closeup-dito': shot_sit_closeup_dito,
  'fauna-wide': shot_fauna_wide,
  'fauna-orbit-singa': shot_fauna_orbit_singa,
  'pesugihan-wide': shot_pesugihan_wide,
  'pesugihan-kuntilanak': shot_pesugihan_kuntilanak,
  'pesugihan-orbit-kneel': shot_pesugihan_orbit_kneel,
  'warkop-wide': shot_warkop_wide,
  'warkop-two-shot': shot_warkop_two_shot,
};
