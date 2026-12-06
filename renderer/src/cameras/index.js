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
import shot_ruang_kerja_overview from './ruang-kerja-overview.js';
import shot_ruang_kerja_hero from './ruang-kerja-hero.js';

import shot_ep01_s01_wide from './ep01-s01-wide.js';
import shot_ep01_s01_medium from './ep01-s01-medium.js';
import shot_ep01_s02_wide from './ep01-s02-wide.js';
import shot_ep01_s02_medium from './ep01-s02-medium.js';
import shot_ep01_s03_wide from './ep01-s03-wide.js';
import shot_ep01_s03_medium from './ep01-s03-medium.js';
import shot_ep01_s04_wide from './ep01-s04-wide.js';
import shot_ep01_s04_ghost from './ep01-s04-ghost.js';
import shot_ep01_s05_wide from './ep01-s05-wide.js';
import shot_ep01_s05_medium from './ep01-s05-medium.js';
import shot_ep01_s06_wide from './ep01-s06-wide.js';
import shot_ep01_s06_medium from './ep01-s06-medium.js';
import shot_ep01_s07_wide from './ep01-s07-wide.js';
import shot_ep01_s07_medium from './ep01-s07-medium.js';
import shot_ep01_s08_wide from './ep01-s08-wide.js';
import shot_ep01_s08_medium from './ep01-s08-medium.js';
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
  'ruang-kerja-overview': shot_ruang_kerja_overview,
  'ruang-kerja-hero': shot_ruang_kerja_hero,
  'ep01-s01-wide': shot_ep01_s01_wide,
  'ep01-s01-medium': shot_ep01_s01_medium,
  'ep01-s02-wide': shot_ep01_s02_wide,
  'ep01-s02-medium': shot_ep01_s02_medium,
  'ep01-s03-wide': shot_ep01_s03_wide,
  'ep01-s03-medium': shot_ep01_s03_medium,
  'ep01-s04-wide': shot_ep01_s04_wide,
  'ep01-s04-ghost': shot_ep01_s04_ghost,
  'ep01-s05-wide': shot_ep01_s05_wide,
  'ep01-s05-medium': shot_ep01_s05_medium,
  'ep01-s06-wide': shot_ep01_s06_wide,
  'ep01-s06-medium': shot_ep01_s06_medium,
  'ep01-s07-wide': shot_ep01_s07_wide,
  'ep01-s07-medium': shot_ep01_s07_medium,
  'ep01-s08-wide': shot_ep01_s08_wide,
  'ep01-s08-medium': shot_ep01_s08_medium,
};
