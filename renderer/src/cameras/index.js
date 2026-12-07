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
import shot_gubuk_establishing from './gubuk-establishing.js';
import shot_gubuk_hero from './gubuk-hero.js';
import shot_gubuk_dalam_wide from './gubuk-dalam-wide.js';
import shot_gubuk_dalam_desk from './gubuk-dalam-desk.js';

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
import shot_ep01v2_s01_wide from './ep01v2-s01-wide.js';
import shot_ep01v2_s01_medium from './ep01v2-s01-medium.js';
import shot_ep01v2_s01_crane from './ep01v2-s01-crane.js';
import shot_ep01v2_s02_wide from './ep01v2-s02-wide.js';
import shot_ep01v2_s02_orbit from './ep01v2-s02-orbit.js';
import shot_ep01v2_s02_medium from './ep01v2-s02-medium.js';
import shot_ep01v2_s03_wide from './ep01v2-s03-wide.js';
import shot_ep01v2_s03_table from './ep01v2-s03-table.js';
import shot_ep01v2_s03_handheld from './ep01v2-s03-handheld.js';
import shot_ep01v2_s04_corner from './ep01v2-s04-corner.js';
import shot_ep01v2_s04_memory from './ep01v2-s04-memory.js';
import shot_ep01v2_s04_crane from './ep01v2-s04-crane.js';
import shot_ep01v2_s05_medium from './ep01v2-s05-medium.js';
import shot_ep01v2_s05_bayu from './ep01v2-s05-bayu.js';
import shot_ep01v2_s05_yuda from './ep01v2-s05-yuda.js';
import shot_ep01v2_s06_wide from './ep01v2-s06-wide.js';
import shot_ep01v2_s06_orbit from './ep01v2-s06-orbit.js';
import shot_ep01v2_s06_listen from './ep01v2-s06-listen.js';
import shot_ep01v2_s07_wide from './ep01v2-s07-wide.js';
import shot_ep01v2_s07_jejak from './ep01v2-s07-jejak.js';
import shot_ep01v2_s07_sumur from './ep01v2-s07-sumur.js';
import shot_ep01v3_s01_wide from './ep01v3-s01-wide.js';
import shot_ep01v3_s01_medium from './ep01v3-s01-medium.js';
import shot_ep01v3_s01_crane from './ep01v3-s01-crane.js';
import shot_ep01v3_s02_wide from './ep01v3-s02-wide.js';
import shot_ep01v3_s02_orbit from './ep01v3-s02-orbit.js';
import shot_ep01v3_s02_medium from './ep01v3-s02-medium.js';
import shot_ep01v3_s03_wide from './ep01v3-s03-wide.js';
import shot_ep01v3_s03_ibu from './ep01v3-s03-ibu.js';
import shot_ep01v3_s03_reaksi from './ep01v3-s03-reaksi.js';
import shot_ep01v3_s04_wide from './ep01v3-s04-wide.js';
import shot_ep01v3_s04_sudut from './ep01v3-s04-sudut.js';
import shot_ep01v3_s05_match from './ep01v3-s05-match.js';
import shot_ep01v3_s05_hand from './ep01v3-s05-hand.js';
import shot_ep01v3_s06_back from './ep01v3-s06-back.js';
import shot_ep01v3_s06_crane from './ep01v3-s06-crane.js';
import shot_ep01v3_s07_medium from './ep01v3-s07-medium.js';
import shot_ep01v3_s07_bayu from './ep01v3-s07-bayu.js';
import shot_ep01v3_s07_yuda from './ep01v3-s07-yuda.js';
import shot_ep01v3_s08_wide from './ep01v3-s08-wide.js';
import shot_ep01v3_s08_orbit from './ep01v3-s08-orbit.js';
import shot_ep01v3_s08_listen from './ep01v3-s08-listen.js';
import shot_ep01v3_s09_wide from './ep01v3-s09-wide.js';
import shot_ep01v3_s09_jejak from './ep01v3-s09-jejak.js';
import shot_ep01v3_s09_hold from './ep01v3-s09-hold.js';
import shot_ep01v3_s09_hold2 from './ep01v3-s09-hold2.js';
import shot_ep02v1_s01_wide from './ep02v1-s01-wide.js';
import shot_ep02v1_s01_bayu from './ep02v1-s01-bayu.js';
import shot_ep02v1_s01_yuda from './ep02v1-s01-yuda.js';
import shot_ep02v1_s02_establishing from './ep02v1-s02-establishing.js';
import shot_ep02v1_s02_hero from './ep02v1-s02-hero.js';
import shot_ep02v1_s03_hero from './ep02v1-s03-hero.js';
import shot_ep02v1_s03_bayu from './ep02v1-s03-bayu.js';
import shot_ep02v1_s04_wide from './ep02v1-s04-wide.js';
import shot_ep02v1_s05_wide from './ep02v1-s05-wide.js';
import shot_ep02v1_s05_book from './ep02v1-s05-book.js';
import shot_ep02v1_s06_wide from './ep02v1-s06-wide.js';
import shot_ep02v1_s07_bayu from './ep02v1-s07-bayu.js';
import shot_ep02v1_s07_yuda from './ep02v1-s07-yuda.js';
import shot_ep02v1_s08_wide from './ep02v1-s08-wide.js';
import shot_ep02v1_s08_book from './ep02v1-s08-book.js';
import shot_ep02v1_s08_yuda from './ep02v1-s08-yuda.js';
import shot_ep02v1_s08_tumbal from './ep02v1-s08-tumbal.js';
import shot_ep02v1_s01_zoom from './ep02v1-s01-zoom.js';
import shot_ep03v1_s01_wide from './ep03v1-s01-wide.js';
import shot_ep03v1_s01_zoom from './ep03v1-s01-zoom.js';
import shot_ep03v1_s01_medium from './ep03v1-s01-medium.js';
import shot_ep03v1_s02_medium from './ep03v1-s02-medium.js';
import shot_ep03v1_s02_tanda from './ep03v1-s02-tanda.js';
import shot_ep03v1_s02_tiang from './ep03v1-s02-tiang.js';
import shot_ep03v1_s02_reaksi from './ep03v1-s02-reaksi.js';
import shot_ep03v1_s03_wide from './ep03v1-s03-wide.js';
import shot_ep03v1_s03_genggaman from './ep03v1-s03-genggaman.js';
import shot_ep03v1_s04_wide from './ep03v1-s04-wide.js';
import shot_ep03v1_s04_medium from './ep03v1-s04-medium.js';
import shot_ep03v1_s04_buku from './ep03v1-s04-buku.js';
import shot_ep03v1_s04_calon from './ep03v1-s04-calon.js';
import shot_ep03v1_s05_medium from './ep03v1-s05-medium.js';
import shot_ep03v1_s05_wide from './ep03v1-s05-wide.js';
import shot_ep03v1_s06_tanda from './ep03v1-s06-tanda.js';
import shot_ep03v1_s06_reaksi from './ep03v1-s06-reaksi.js';
import shot_ep03v1_s06_wide from './ep03v1-s06-wide.js';
import shot_ep02v1_s03_mbah from './ep02v1-s03-mbah.js';
import shot_ep02v1_s04_mbah from './ep02v1-s04-mbah.js';
import shot_ep02v1_s05_mbah from './ep02v1-s05-mbah.js';
import shot_ep02v1_s06_mbah from './ep02v1-s06-mbah.js';
import shot_ep01v3_s02_ibu from './ep01v3-s02-ibu.js';
import shot_ep01v3_s02_bayu from './ep01v3-s02-bayu.js';
import shot_ep03v1_s01_masuk from './ep03v1-s01-masuk.js';
import shot_ep03v1_s02_wide from './ep03v1-s02-wide.js';
import shot_ep03v1_s02_jejak from './ep03v1-s02-jejak.js';
import shot_ep03v1_s03_hand from './ep03v1-s03-hand.js';
import shot_ep03v1_s04_book from './ep03v1-s04-book.js';
import shot_ep03v1_s04_reaksi from './ep03v1-s04-reaksi.js';
import shot_ep03v1_s05_panggil from './ep03v1-s05-panggil.js';
import shot_ep03v1_s06_medium from './ep03v1-s06-medium.js';
import shot_ep03v1_s06_jejak from './ep03v1-s06-jejak.js';
import shot_ep04v1_s01_wide from './ep04v1-s01-wide.js';
import shot_ep04v1_s01_jalan from './ep04v1-s01-jalan.js';
import shot_ep04v1_s01_intip from './ep04v1-s01-intip.js';
import shot_ep04v1_s02_wide from './ep04v1-s02-wide.js';
import shot_ep04v1_s02_bayu from './ep04v1-s02-bayu.js';
import shot_ep04v1_s03_mbah from './ep04v1-s03-mbah.js';
import shot_ep04v1_s03_berdua from './ep04v1-s03-berdua.js';
import shot_ep04v1_s04_bayu from './ep04v1-s04-bayu.js';
import shot_ep04v1_s04_yuda from './ep04v1-s04-yuda.js';
import shot_ep04v1_s04_dorong from './ep04v1-s04-dorong.js';
import shot_ep04v1_s05_wide from './ep04v1-s05-wide.js';
import shot_ep04v1_s05_mbah from './ep04v1-s05-mbah.js';
import shot_ep04v1_s06_bayu from './ep04v1-s06-bayu.js';
import shot_ep04v1_s06_tableau from './ep04v1-s06-tableau.js';
import shot_ep04v1_s07_mbah from './ep04v1-s07-mbah.js';
import shot_ep04v1_s07_zoom from './ep04v1-s07-zoom.js';
import shot_ep04v1_s07_yuda from './ep04v1-s07-yuda.js';
import shot_ep04v1_s08_wide from './ep04v1-s08-wide.js';
import shot_ep04v1_s08_tambang from './ep04v1-s08-tambang.js';
import shot_ep04v1_s08_panggil from './ep04v1-s08-panggil.js';
import shot_ep04v1_s08_hold from './ep04v1-s08-hold.js';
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
  'gubuk-establishing': shot_gubuk_establishing,
  'gubuk-hero': shot_gubuk_hero,
  'gubuk-dalam-wide': shot_gubuk_dalam_wide,
  'gubuk-dalam-desk': shot_gubuk_dalam_desk,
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
  'ep01v2-s01-wide': shot_ep01v2_s01_wide,
  'ep01v2-s01-medium': shot_ep01v2_s01_medium,
  'ep01v2-s01-crane': shot_ep01v2_s01_crane,
  'ep01v2-s02-wide': shot_ep01v2_s02_wide,
  'ep01v2-s02-orbit': shot_ep01v2_s02_orbit,
  'ep01v2-s02-medium': shot_ep01v2_s02_medium,
  'ep01v2-s03-wide': shot_ep01v2_s03_wide,
  'ep01v2-s03-table': shot_ep01v2_s03_table,
  'ep01v2-s03-handheld': shot_ep01v2_s03_handheld,
  'ep01v2-s04-corner': shot_ep01v2_s04_corner,
  'ep01v2-s04-memory': shot_ep01v2_s04_memory,
  'ep01v2-s04-crane': shot_ep01v2_s04_crane,
  'ep01v2-s05-medium': shot_ep01v2_s05_medium,
  'ep01v2-s05-bayu': shot_ep01v2_s05_bayu,
  'ep01v2-s05-yuda': shot_ep01v2_s05_yuda,
  'ep01v2-s06-wide': shot_ep01v2_s06_wide,
  'ep01v2-s06-orbit': shot_ep01v2_s06_orbit,
  'ep01v2-s06-listen': shot_ep01v2_s06_listen,
  'ep01v2-s07-wide': shot_ep01v2_s07_wide,
  'ep01v2-s07-jejak': shot_ep01v2_s07_jejak,
  'ep01v2-s07-sumur': shot_ep01v2_s07_sumur,
  'ep01v3-s01-wide': shot_ep01v3_s01_wide,
  'ep01v3-s01-medium': shot_ep01v3_s01_medium,
  'ep01v3-s01-crane': shot_ep01v3_s01_crane,
  'ep01v3-s02-wide': shot_ep01v3_s02_wide,
  'ep01v3-s02-orbit': shot_ep01v3_s02_orbit,
  'ep01v3-s02-medium': shot_ep01v3_s02_medium,
  'ep01v3-s03-wide': shot_ep01v3_s03_wide,
  'ep01v3-s03-ibu': shot_ep01v3_s03_ibu,
  'ep01v3-s03-reaksi': shot_ep01v3_s03_reaksi,
  'ep01v3-s04-wide': shot_ep01v3_s04_wide,
  'ep01v3-s04-sudut': shot_ep01v3_s04_sudut,
  'ep01v3-s05-match': shot_ep01v3_s05_match,
  'ep01v3-s05-hand': shot_ep01v3_s05_hand,
  'ep01v3-s06-back': shot_ep01v3_s06_back,
  'ep01v3-s06-crane': shot_ep01v3_s06_crane,
  'ep01v3-s07-medium': shot_ep01v3_s07_medium,
  'ep01v3-s07-bayu': shot_ep01v3_s07_bayu,
  'ep01v3-s07-yuda': shot_ep01v3_s07_yuda,
  'ep01v3-s08-wide': shot_ep01v3_s08_wide,
  'ep01v3-s08-orbit': shot_ep01v3_s08_orbit,
  'ep01v3-s08-listen': shot_ep01v3_s08_listen,
  'ep01v3-s09-wide': shot_ep01v3_s09_wide,
  'ep01v3-s09-jejak': shot_ep01v3_s09_jejak,
  'ep01v3-s09-hold': shot_ep01v3_s09_hold,
  'ep01v3-s09-hold2': shot_ep01v3_s09_hold2,
  'ep02v1-s01-wide': shot_ep02v1_s01_wide,
  'ep02v1-s01-bayu': shot_ep02v1_s01_bayu,
  'ep02v1-s01-yuda': shot_ep02v1_s01_yuda,
  'ep02v1-s02-establishing': shot_ep02v1_s02_establishing,
  'ep02v1-s02-hero': shot_ep02v1_s02_hero,
  'ep02v1-s03-hero': shot_ep02v1_s03_hero,
  'ep02v1-s03-bayu': shot_ep02v1_s03_bayu,
  'ep02v1-s04-wide': shot_ep02v1_s04_wide,
  'ep02v1-s05-wide': shot_ep02v1_s05_wide,
  'ep02v1-s05-book': shot_ep02v1_s05_book,
  'ep02v1-s06-wide': shot_ep02v1_s06_wide,
  'ep02v1-s07-bayu': shot_ep02v1_s07_bayu,
  'ep02v1-s07-yuda': shot_ep02v1_s07_yuda,
  'ep02v1-s08-wide': shot_ep02v1_s08_wide,
  'ep02v1-s08-book': shot_ep02v1_s08_book,
  'ep02v1-s08-yuda': shot_ep02v1_s08_yuda,
  'ep02v1-s08-tumbal': shot_ep02v1_s08_tumbal,
  'ep02v1-s01-zoom': shot_ep02v1_s01_zoom,
  'ep03v1-s01-wide': shot_ep03v1_s01_wide,
  'ep03v1-s01-zoom': shot_ep03v1_s01_zoom,
  'ep03v1-s01-medium': shot_ep03v1_s01_medium,
  'ep03v1-s02-medium': shot_ep03v1_s02_medium,
  'ep03v1-s02-tanda': shot_ep03v1_s02_tanda,
  'ep03v1-s02-tiang': shot_ep03v1_s02_tiang,
  'ep03v1-s02-reaksi': shot_ep03v1_s02_reaksi,
  'ep03v1-s03-wide': shot_ep03v1_s03_wide,
  'ep03v1-s03-genggaman': shot_ep03v1_s03_genggaman,
  'ep03v1-s04-wide': shot_ep03v1_s04_wide,
  'ep03v1-s04-medium': shot_ep03v1_s04_medium,
  'ep03v1-s04-buku': shot_ep03v1_s04_buku,
  'ep03v1-s04-calon': shot_ep03v1_s04_calon,
  'ep03v1-s05-medium': shot_ep03v1_s05_medium,
  'ep03v1-s05-wide': shot_ep03v1_s05_wide,
  'ep03v1-s06-tanda': shot_ep03v1_s06_tanda,
  'ep03v1-s06-reaksi': shot_ep03v1_s06_reaksi,
  'ep03v1-s06-wide': shot_ep03v1_s06_wide,
  'ep02v1-s03-mbah': shot_ep02v1_s03_mbah,
  'ep02v1-s04-mbah': shot_ep02v1_s04_mbah,
  'ep02v1-s05-mbah': shot_ep02v1_s05_mbah,
  'ep02v1-s06-mbah': shot_ep02v1_s06_mbah,
  'ep01v3-s02-ibu': shot_ep01v3_s02_ibu,
  'ep01v3-s02-bayu': shot_ep01v3_s02_bayu,
  'ep03v1-s01-masuk': shot_ep03v1_s01_masuk,
  'ep03v1-s02-wide': shot_ep03v1_s02_wide,
  'ep03v1-s02-jejak': shot_ep03v1_s02_jejak,
  'ep03v1-s03-hand': shot_ep03v1_s03_hand,
  'ep03v1-s04-book': shot_ep03v1_s04_book,
  'ep03v1-s04-reaksi': shot_ep03v1_s04_reaksi,
  'ep03v1-s05-panggil': shot_ep03v1_s05_panggil,
  'ep03v1-s06-medium': shot_ep03v1_s06_medium,
  'ep03v1-s06-jejak': shot_ep03v1_s06_jejak,
  'ep04v1-s01-wide': shot_ep04v1_s01_wide,
  'ep04v1-s01-jalan': shot_ep04v1_s01_jalan,
  'ep04v1-s01-intip': shot_ep04v1_s01_intip,
  'ep04v1-s02-wide': shot_ep04v1_s02_wide,
  'ep04v1-s02-bayu': shot_ep04v1_s02_bayu,
  'ep04v1-s03-mbah': shot_ep04v1_s03_mbah,
  'ep04v1-s03-berdua': shot_ep04v1_s03_berdua,
  'ep04v1-s04-bayu': shot_ep04v1_s04_bayu,
  'ep04v1-s04-yuda': shot_ep04v1_s04_yuda,
  'ep04v1-s04-dorong': shot_ep04v1_s04_dorong,
  'ep04v1-s05-wide': shot_ep04v1_s05_wide,
  'ep04v1-s05-mbah': shot_ep04v1_s05_mbah,
  'ep04v1-s06-bayu': shot_ep04v1_s06_bayu,
  'ep04v1-s06-tableau': shot_ep04v1_s06_tableau,
  'ep04v1-s07-mbah': shot_ep04v1_s07_mbah,
  'ep04v1-s07-zoom': shot_ep04v1_s07_zoom,
  'ep04v1-s07-yuda': shot_ep04v1_s07_yuda,
  'ep04v1-s08-wide': shot_ep04v1_s08_wide,
  'ep04v1-s08-tambang': shot_ep04v1_s08_tambang,
  'ep04v1-s08-panggil': shot_ep04v1_s08_panggil,
  'ep04v1-s08-hold': shot_ep04v1_s08_hold,
};
