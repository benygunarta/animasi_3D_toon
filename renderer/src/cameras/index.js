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
import shot_k13e1_s01_door from './k13e1-s01-door.js';
import shot_k13e1_s02_wide from './k13e1-s02-wide.js';
import shot_k13e1_s02_medium from './k13e1-s02-medium.js';
import shot_k13e1_s02_zoom from './k13e1-s02-zoom.js';
import shot_k13e1_s03_twoshot from './k13e1-s03-twoshot.js';
import shot_k13e1_s03_dika from './k13e1-s03-dika.js';
import shot_k13e1_s04_wide from './k13e1-s04-wide.js';
import shot_k13e1_s04_close from './k13e1-s04-close.js';
import shot_k13e1_s05_insert from './k13e1-s05-insert.js';
import shot_k13e1_s05_reaksi from './k13e1-s05-reaksi.js';
import shot_k13e1_s06_wide from './k13e1-s06-wide.js';
import shot_k13e1_s06_medium from './k13e1-s06-medium.js';
import shot_k13e1_s07_close from './k13e1-s07-close.js';
import shot_k13e1_s07_reaksi from './k13e1-s07-reaksi.js';
import shot_k13e1_s08_lemari from './k13e1-s08-lemari.js';
import shot_k13e1_s08_handle_cu from './k13e1-s08-handle-cu.js';
import shot_k13e2_s01_salt from './k13e2-s01-salt.js';
import shot_k13e2_s02_wide from './k13e2-s02-wide.js';
import shot_k13e2_s02_reaksi from './k13e2-s02-reaksi.js';
import shot_k13e2_s03_insert from './k13e2-s03-insert.js';
import shot_k13e2_s03_reaksi from './k13e2-s03-reaksi.js';
import shot_k13e2_s04a_wide from './k13e2-s04a-wide.js';
import shot_k13e2_s04a_reaksi from './k13e2-s04a-reaksi.js';
import shot_k13e2_s04b_wide from './k13e2-s04b-wide.js';
import shot_k13e2_s04b_lemari from './k13e2-s04b-lemari.js';
import shot_k13e2_s05_wide from './k13e2-s05-wide.js';
import shot_k13e2_s06_wide from './k13e2-s06-wide.js';
import shot_k13e2_s06_medium from './k13e2-s06-medium.js';
import shot_k13e2_s07_wide from './k13e2-s07-wide.js';
import shot_k13e2_s07_close from './k13e2-s07-close.js';
import shot_k13e2_s08_mirror from './k13e2-s08-mirror.js';
import shot_k13e2_s08_ecu from './k13e2-s08-ecu.js';
import shot_k13e2_s05_insert from './k13e2-s05-insert.js';
import shot_k13e2_s05_reaksi from './k13e2-s05-reaksi.js';
import shot_k13e3_s02_twoshot from './k13e3-s02-twoshot.js';
import shot_k13e3_s02_dika from './k13e3-s02-dika.js';
import shot_k13e3_s03_wide from './k13e3-s03-wide.js';
import shot_k13e3_s03_papan from './k13e3-s03-papan.js';
import shot_k13e3_s04_wide from './k13e3-s04-wide.js';
import shot_k13e3_s04_kuitansi from './k13e3-s04-kuitansi.js';
import shot_k13e3_s05_insert from './k13e3-s05-insert.js';
import shot_k13e3_s05_reaksi from './k13e3-s05-reaksi.js';
import shot_k13e3_s06_wide from './k13e3-s06-wide.js';
import shot_k13e3_s06_zoom from './k13e3-s06-zoom.js';
import shot_k13e3_s07_kotak from './k13e3-s07-kotak.js';
import shot_k13e3_s07_reaksi from './k13e3-s07-reaksi.js';
import shot_k13e3_s08_wide from './k13e3-s08-wide.js';
import shot_k13e3_s08_medium from './k13e3-s08-medium.js';
import shot_ep05v1_s01_wide from './ep05v1-s01-wide.js';
import shot_ep05v1_s01_yuda from './ep05v1-s01-yuda.js';
import shot_ep05v1_s01_intip from './ep05v1-s01-intip.js';
import shot_ep05v1_s02_orbit from './ep05v1-s02-orbit.js';
import shot_ep05v1_s02_bayu from './ep05v1-s02-bayu.js';
import shot_ep05v1_s03_bayu from './ep05v1-s03-bayu.js';
import shot_ep05v1_s03_yuda from './ep05v1-s03-yuda.js';
import shot_ep05v1_s03_wide from './ep05v1-s03-wide.js';
import shot_ep05v1_s04_jejak from './ep05v1-s04-jejak.js';
import shot_ep05v1_s04_sumur from './ep05v1-s04-sumur.js';
import shot_ep05v1_s04_wide from './ep05v1-s04-wide.js';
import shot_ep05v1_s05_hold from './ep05v1-s05-hold.js';
import shot_ep05v1_s05_wide from './ep05v1-s05-wide.js';
import shot_ep05v1_s06_wide from './ep05v1-s06-wide.js';
import shot_ep05v1_s06_rim from './ep05v1-s06-rim.js';
import shot_ep05v1_s06_yuda from './ep05v1-s06-yuda.js';
import shot_ep05v1_s06_tambang from './ep05v1-s06-tambang.js';
import shot_ep05v1_s07_wide from './ep05v1-s07-wide.js';
import shot_ep05v1_s07_panci from './ep05v1-s07-panci.js';
import shot_ep05v1_s07_reaksi from './ep05v1-s07-reaksi.js';
import shot_ep05v1_s08_wide from './ep05v1-s08-wide.js';
import shot_ep05v1_s08_jejak from './ep05v1-s08-jejak.js';
import shot_ep05v1_s08_reaksi from './ep05v1-s08-reaksi.js';
import shot_ep06v1_s01_wide from './ep06v1-s01-wide.js';
import shot_ep06v1_s01_ibu from './ep06v1-s01-ibu.js';
import shot_ep06v1_s01_yuda from './ep06v1-s01-yuda.js';
import shot_ep06v1_s02_wide from './ep06v1-s02-wide.js';
import shot_ep06v1_s02_rim from './ep06v1-s02-rim.js';
import shot_ep06v1_s03_wide from './ep06v1-s03-wide.js';
import shot_ep06v1_s03_tarik from './ep06v1-s03-tarik.js';
import shot_ep06v1_s03_reaksi from './ep06v1-s03-reaksi.js';
import shot_ep06v1_s04_kertas from './ep06v1-s04-kertas.js';
import shot_ep06v1_s04_reaksi from './ep06v1-s04-reaksi.js';
import shot_ep06v1_s05_hold from './ep06v1-s05-hold.js';
import shot_ep06v1_s05_wide from './ep06v1-s05-wide.js';
import shot_ep06v1_s06_yuda from './ep06v1-s06-yuda.js';
import shot_ep06v1_s06_bayangan from './ep06v1-s06-bayangan.js';
import shot_ep06v1_s07_tarik from './ep06v1-s07-tarik.js';
import shot_ep06v1_s07_wide from './ep06v1-s07-wide.js';
import shot_ep07v1_s01_wide from './ep07v1-s01-wide.js';
import shot_ep07v1_s01_bayangan from './ep07v1-s01-bayangan.js';
import shot_ep07v1_s02_bayu from './ep07v1-s02-bayu.js';
import shot_ep07v1_s02_lari from './ep07v1-s02-lari.js';
import shot_ep07v1_s03_bayu from './ep07v1-s03-bayu.js';
import shot_ep07v1_s03_raih from './ep07v1-s03-raih.js';
import shot_ep07v1_s03_lepas from './ep07v1-s03-lepas.js';
import shot_ep07v1_s04_tarik from './ep07v1-s04-tarik.js';
import shot_ep07v1_s04_peluk from './ep07v1-s04-peluk.js';
import shot_ep07v1_s04_sumur from './ep07v1-s04-sumur.js';
import shot_ep07v1_s05_wide from './ep07v1-s05-wide.js';
import shot_ep07v1_s05_yuda from './ep07v1-s05-yuda.js';
import shot_ep07v1_s06_wide from './ep07v1-s06-wide.js';
import shot_ep07v1_s06_lukisan from './ep07v1-s06-lukisan.js';
import shot_ep07v1_s06_reaksi from './ep07v1-s06-reaksi.js';
import shot_ep08v1_s01_bayu from './ep08v1-s01-bayu.js';
import shot_ep08v1_s01_wide from './ep08v1-s01-wide.js';
import shot_ep08v1_s01_lukisan from './ep08v1-s01-lukisan.js';
import shot_ep08v1_s02_wide from './ep08v1-s02-wide.js';
import shot_ep08v1_s02_bayangan from './ep08v1-s02-bayangan.js';
import shot_ep08v1_s03_wide from './ep08v1-s03-wide.js';
import shot_ep08v1_s03_bayu from './ep08v1-s03-bayu.js';
import shot_ep08v1_s04_yuda from './ep08v1-s04-yuda.js';
import shot_ep08v1_s04_wide from './ep08v1-s04-wide.js';
import shot_ep08v1_s05_wide from './ep08v1-s05-wide.js';
import shot_ep08v1_s05_kunci from './ep08v1-s05-kunci.js';
import shot_ep08v1_s05_reaksi from './ep08v1-s05-reaksi.js';
import shot_ep08v1_s06_bayu from './ep08v1-s06-bayu.js';
import shot_ep08v1_s06_genggam from './ep08v1-s06-genggam.js';
import shot_ep08v1_s06_tableau from './ep08v1-s06-tableau.js';
import shot_ep09v1_s01_wide from './ep09v1-s01-wide.js';
import shot_ep09v1_s01_yuda from './ep09v1-s01-yuda.js';
import shot_ep09v1_s02_wide from './ep09v1-s02-wide.js';
import shot_ep09v1_s02_simbol from './ep09v1-s02-simbol.js';
import shot_ep09v1_s02_reaksi from './ep09v1-s02-reaksi.js';
import shot_ep09v1_s03_wide from './ep09v1-s03-wide.js';
import shot_ep09v1_s03_tarik from './ep09v1-s03-tarik.js';
import shot_ep09v1_s04_mbah from './ep09v1-s04-mbah.js';
import shot_ep09v1_s04_wide from './ep09v1-s04-wide.js';
import shot_ep09v1_s05_trio from './ep09v1-s05-trio.js';
import shot_ep09v1_s05_wide from './ep09v1-s05-wide.js';
import shot_ep09v1_s06_wide from './ep09v1-s06-wide.js';
import shot_ep09v1_s06_sumur from './ep09v1-s06-sumur.js';
import shot_ep09v1_s07_jejak from './ep09v1-s07-jejak.js';
import shot_ep09v1_s07_wide from './ep09v1-s07-wide.js';
import shot_ep10v1_s01_wide from './ep10v1-s01-wide.js';
import shot_ep10v1_s01_jejak from './ep10v1-s01-jejak.js';
import shot_ep10v1_s02_wide from './ep10v1-s02-wide.js';
import shot_ep10v1_s02_bayu from './ep10v1-s02-bayu.js';
import shot_ep10v1_s02_ibu from './ep10v1-s02-ibu.js';
import shot_ep10v1_s03_meja from './ep10v1-s03-meja.js';
import shot_ep10v1_s03_yuda from './ep10v1-s03-yuda.js';
import shot_ep10v1_s04_wide from './ep10v1-s04-wide.js';
import shot_ep10v1_s04_sumur from './ep10v1-s04-sumur.js';
import shot_ep10v1_s05_buku from './ep10v1-s05-buku.js';
import shot_ep10v1_s05_wide from './ep10v1-s05-wide.js';
import shot_ep10v1_s06_wide from './ep10v1-s06-wide.js';
import shot_ep10v1_s06_motor from './ep10v1-s06-motor.js';
import shot_ep10v1_s07_wide from './ep10v1-s07-wide.js';
import shot_ep10v1_s07_tanda from './ep10v1-s07-tanda.js';
import shot_k13e4_s01_poster from './k13e4-s01-poster.js';
import shot_k13e4_s02_wide from './k13e4-s02-wide.js';
import shot_k13e4_s03_panel from './k13e4-s03-panel.js';
import shot_k13e4_s04_fotokopi from './k13e4-s04-fotokopi.js';
import shot_k13e4_s05_wide from './k13e4-s05-wide.js';
import shot_k13e4_s05_lastri from './k13e4-s05-lastri.js';
import shot_k13e4_s06_cu from './k13e4-s06-cu.js';
import shot_k13e4_s07_wide from './k13e4-s07-wide.js';
import shot_k13e4_s08_mirror from './k13e4-s08-mirror.js';
import shot_k13e4_s08_ecu from './k13e4-s08-ecu.js';
import shot_k13e5_s01_kartu from './k13e5-s01-kartu.js';
import shot_k13e5_s02_wide from './k13e5-s02-wide.js';
import shot_k13e5_s02_medium from './k13e5-s02-medium.js';
import shot_k13e5_s03_toolbox from './k13e5-s03-toolbox.js';
import shot_k13e5_s03_foto from './k13e5-s03-foto.js';
import shot_k13e5_s04_flashback from './k13e5-s04-flashback.js';
import shot_k13e5_s05_wide from './k13e5-s05-wide.js';
import shot_k13e5_s05_medium from './k13e5-s05-medium.js';
import shot_k13e5_s06_face from './k13e5-s06-face.js';
import shot_k13e5_s06_tiltdown from './k13e5-s06-tiltdown.js';
import shot_k13e5_s07_door from './k13e5-s07-door.js';
import shot_k13e5_s08_whisper from './k13e5-s08-whisper.js';
import shot_k13e6_s01_rack from './k13e6-s01-rack.js';
import shot_k13e6_s02_wide from './k13e6-s02-wide.js';
import shot_k13e6_s02_medium from './k13e6-s02-medium.js';
import shot_k13e6_s03_wide from './k13e6-s03-wide.js';
import shot_k13e6_s03_rack from './k13e6-s03-rack.js';
import shot_k13e6_s04_twoshot from './k13e6-s04-twoshot.js';
import shot_k13e6_s04_close from './k13e6-s04-close.js';
import shot_k13e6_s05_monitor from './k13e6-s05-monitor.js';
import shot_k13e6_s06_wide from './k13e6-s06-wide.js';
import shot_k13e6_s06_tripod from './k13e6-s06-tripod.js';
import shot_k13e6_s07_corridor from './k13e6-s07-corridor.js';
import shot_k13e6_s08_actioncam from './k13e6-s08-actioncam.js';
import shot_k13e7_s01_mirror from './k13e7-s01-mirror.js';
import shot_k13e7_s02_wide from './k13e7-s02-wide.js';
import shot_k13e7_s02_medium from './k13e7-s02-medium.js';
import shot_k13e7_s03_grab from './k13e7-s03-grab.js';
import shot_k13e7_s04_office from './k13e7-s04-office.js';
import shot_k13e7_s04_ledger from './k13e7-s04-ledger.js';
import shot_k13e7_s05_tablet from './k13e7-s05-tablet.js';
import shot_k13e7_s06_mirror from './k13e7-s06-mirror.js';
import shot_k13e7_s07_tour from './k13e7-s07-tour.js';
import shot_k13e7_s08_tablet from './k13e7-s08-tablet.js';
import shot_k13e8_s01_liveproof from './k13e8-s01-liveproof.js';
import shot_k13e8_s02_ledger from './k13e8-s02-ledger.js';
import shot_k13e8_s03_denial from './k13e8-s03-denial.js';
import shot_k13e8_s04_blackout from './k13e8-s04-blackout.js';
import shot_k13e8_s05_transfer from './k13e8-s05-transfer.js';
import shot_k13e8_s06_forward from './k13e8-s06-forward.js';
import shot_k13e8_s07_posterfall from './k13e8-s07-posterfall.js';
import shot_k13e8_s08_namaku from './k13e8-s08-namaku.js';
import shot_k13e9_s01_phone from './k13e9-s01-phone.js';
import shot_k13e9_s02_call from './k13e9-s02-call.js';
import shot_k13e9_s03_board from './k13e9-s03-board.js';
import shot_k13e9_s03_boardcu from './k13e9-s03-boardcu.js';
import shot_k13e9_s04_foldshirt from './k13e9-s04-foldshirt.js';
import shot_k13e9_s05_hunters from './k13e9-s05-hunters.js';
import shot_k13e9_s06_flee from './k13e9-s06-flee.js';
import shot_k13e9_s07_corridor from './k13e9-s07-corridor.js';
import shot_k13e9_s08_wardrobe from './k13e9-s08-wardrobe.js';
import shot_k13e10_s01_doorlike from './k13e10-s01-doorlike.js';
import shot_k13e10_s02_morning from './k13e10-s02-morning.js';
import shot_k13e10_s03_groupchat from './k13e10-s03-groupchat.js';
import shot_k13e10_s04_refund from './k13e10-s04-refund.js';
import shot_k13e10_s05_pack from './k13e10-s05-pack.js';
import shot_k13e10_s06_password from './k13e10-s06-password.js';
import shot_k13e10_s07_review from './k13e10-s07-review.js';
import shot_k13e10_s08_leave from './k13e10-s08-leave.js';
import shot_k13e10_s08_doorclose from './k13e10-s08-doorclose.js';
import shot_ep02v1_s04_bayu from './ep02v1-s04-bayu.js';
import shot_ep03v1_s02_bingung from './ep03v1-s02-bingung.js';
import shot_k13e3_s01_whisper from './k13e3-s01-whisper.js';
import shot_k13e8_s02_dikashow from './k13e8-s02-dikashow.js';
import shot_k13e8_s02_sintashow from './k13e8-s02-sintashow.js';
import shot_k13e9_s01_listen from './k13e9-s01-listen.js';
import shot_k13e5_s07_feet from './k13e5-s07-feet.js';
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
  'k13e1-s01-door': shot_k13e1_s01_door,
  'k13e1-s02-wide': shot_k13e1_s02_wide,
  'k13e1-s02-medium': shot_k13e1_s02_medium,
  'k13e1-s02-zoom': shot_k13e1_s02_zoom,
  'k13e1-s03-twoshot': shot_k13e1_s03_twoshot,
  'k13e1-s03-dika': shot_k13e1_s03_dika,
  'k13e1-s04-wide': shot_k13e1_s04_wide,
  'k13e1-s04-close': shot_k13e1_s04_close,
  'k13e1-s05-insert': shot_k13e1_s05_insert,
  'k13e1-s05-reaksi': shot_k13e1_s05_reaksi,
  'k13e1-s06-wide': shot_k13e1_s06_wide,
  'k13e1-s06-medium': shot_k13e1_s06_medium,
  'k13e1-s07-close': shot_k13e1_s07_close,
  'k13e1-s07-reaksi': shot_k13e1_s07_reaksi,
  'k13e1-s08-lemari': shot_k13e1_s08_lemari,
  'k13e1-s08-handle-cu': shot_k13e1_s08_handle_cu,
  'k13e2-s01-salt': shot_k13e2_s01_salt,
  'k13e2-s02-wide': shot_k13e2_s02_wide,
  'k13e2-s02-reaksi': shot_k13e2_s02_reaksi,
  'k13e2-s03-insert': shot_k13e2_s03_insert,
  'k13e2-s03-reaksi': shot_k13e2_s03_reaksi,
  'k13e2-s04a-wide': shot_k13e2_s04a_wide,
  'k13e2-s04a-reaksi': shot_k13e2_s04a_reaksi,
  'k13e2-s04b-wide': shot_k13e2_s04b_wide,
  'k13e2-s04b-lemari': shot_k13e2_s04b_lemari,
  'k13e2-s05-wide': shot_k13e2_s05_wide,
  'k13e2-s06-wide': shot_k13e2_s06_wide,
  'k13e2-s06-medium': shot_k13e2_s06_medium,
  'k13e2-s07-wide': shot_k13e2_s07_wide,
  'k13e2-s07-close': shot_k13e2_s07_close,
  'k13e2-s08-mirror': shot_k13e2_s08_mirror,
  'k13e2-s08-ecu': shot_k13e2_s08_ecu,
  'k13e2-s05-insert': shot_k13e2_s05_insert,
  'k13e2-s05-reaksi': shot_k13e2_s05_reaksi,
  'k13e3-s02-twoshot': shot_k13e3_s02_twoshot,
  'k13e3-s02-dika': shot_k13e3_s02_dika,
  'k13e3-s03-wide': shot_k13e3_s03_wide,
  'k13e3-s03-papan': shot_k13e3_s03_papan,
  'k13e3-s04-wide': shot_k13e3_s04_wide,
  'k13e3-s04-kuitansi': shot_k13e3_s04_kuitansi,
  'k13e3-s05-insert': shot_k13e3_s05_insert,
  'k13e3-s05-reaksi': shot_k13e3_s05_reaksi,
  'k13e3-s06-wide': shot_k13e3_s06_wide,
  'k13e3-s06-zoom': shot_k13e3_s06_zoom,
  'k13e3-s07-kotak': shot_k13e3_s07_kotak,
  'k13e3-s07-reaksi': shot_k13e3_s07_reaksi,
  'k13e3-s08-wide': shot_k13e3_s08_wide,
  'k13e3-s08-medium': shot_k13e3_s08_medium,
  'ep05v1-s01-wide': shot_ep05v1_s01_wide,
  'ep05v1-s01-yuda': shot_ep05v1_s01_yuda,
  'ep05v1-s01-intip': shot_ep05v1_s01_intip,
  'ep05v1-s02-orbit': shot_ep05v1_s02_orbit,
  'ep05v1-s02-bayu': shot_ep05v1_s02_bayu,
  'ep05v1-s03-bayu': shot_ep05v1_s03_bayu,
  'ep05v1-s03-yuda': shot_ep05v1_s03_yuda,
  'ep05v1-s03-wide': shot_ep05v1_s03_wide,
  'ep05v1-s04-jejak': shot_ep05v1_s04_jejak,
  'ep05v1-s04-sumur': shot_ep05v1_s04_sumur,
  'ep05v1-s04-wide': shot_ep05v1_s04_wide,
  'ep05v1-s05-hold': shot_ep05v1_s05_hold,
  'ep05v1-s05-wide': shot_ep05v1_s05_wide,
  'ep05v1-s06-wide': shot_ep05v1_s06_wide,
  'ep05v1-s06-rim': shot_ep05v1_s06_rim,
  'ep05v1-s06-yuda': shot_ep05v1_s06_yuda,
  'ep05v1-s06-tambang': shot_ep05v1_s06_tambang,
  'ep05v1-s07-wide': shot_ep05v1_s07_wide,
  'ep05v1-s07-panci': shot_ep05v1_s07_panci,
  'ep05v1-s07-reaksi': shot_ep05v1_s07_reaksi,
  'ep05v1-s08-wide': shot_ep05v1_s08_wide,
  'ep05v1-s08-jejak': shot_ep05v1_s08_jejak,
  'ep05v1-s08-reaksi': shot_ep05v1_s08_reaksi,
  'ep06v1-s01-wide': shot_ep06v1_s01_wide,
  'ep06v1-s01-ibu': shot_ep06v1_s01_ibu,
  'ep06v1-s01-yuda': shot_ep06v1_s01_yuda,
  'ep06v1-s02-wide': shot_ep06v1_s02_wide,
  'ep06v1-s02-rim': shot_ep06v1_s02_rim,
  'ep06v1-s03-wide': shot_ep06v1_s03_wide,
  'ep06v1-s03-tarik': shot_ep06v1_s03_tarik,
  'ep06v1-s03-reaksi': shot_ep06v1_s03_reaksi,
  'ep06v1-s04-kertas': shot_ep06v1_s04_kertas,
  'ep06v1-s04-reaksi': shot_ep06v1_s04_reaksi,
  'ep06v1-s05-hold': shot_ep06v1_s05_hold,
  'ep06v1-s05-wide': shot_ep06v1_s05_wide,
  'ep06v1-s06-yuda': shot_ep06v1_s06_yuda,
  'ep06v1-s06-bayangan': shot_ep06v1_s06_bayangan,
  'ep06v1-s07-tarik': shot_ep06v1_s07_tarik,
  'ep06v1-s07-wide': shot_ep06v1_s07_wide,
  'ep07v1-s01-wide': shot_ep07v1_s01_wide,
  'ep07v1-s01-bayangan': shot_ep07v1_s01_bayangan,
  'ep07v1-s02-bayu': shot_ep07v1_s02_bayu,
  'ep07v1-s02-lari': shot_ep07v1_s02_lari,
  'ep07v1-s03-bayu': shot_ep07v1_s03_bayu,
  'ep07v1-s03-raih': shot_ep07v1_s03_raih,
  'ep07v1-s03-lepas': shot_ep07v1_s03_lepas,
  'ep07v1-s04-tarik': shot_ep07v1_s04_tarik,
  'ep07v1-s04-peluk': shot_ep07v1_s04_peluk,
  'ep07v1-s04-sumur': shot_ep07v1_s04_sumur,
  'ep07v1-s05-wide': shot_ep07v1_s05_wide,
  'ep07v1-s05-yuda': shot_ep07v1_s05_yuda,
  'ep07v1-s06-wide': shot_ep07v1_s06_wide,
  'ep07v1-s06-lukisan': shot_ep07v1_s06_lukisan,
  'ep07v1-s06-reaksi': shot_ep07v1_s06_reaksi,
  'ep08v1-s01-bayu': shot_ep08v1_s01_bayu,
  'ep08v1-s01-wide': shot_ep08v1_s01_wide,
  'ep08v1-s01-lukisan': shot_ep08v1_s01_lukisan,
  'ep08v1-s02-wide': shot_ep08v1_s02_wide,
  'ep08v1-s02-bayangan': shot_ep08v1_s02_bayangan,
  'ep08v1-s03-wide': shot_ep08v1_s03_wide,
  'ep08v1-s03-bayu': shot_ep08v1_s03_bayu,
  'ep08v1-s04-yuda': shot_ep08v1_s04_yuda,
  'ep08v1-s04-wide': shot_ep08v1_s04_wide,
  'ep08v1-s05-wide': shot_ep08v1_s05_wide,
  'ep08v1-s05-kunci': shot_ep08v1_s05_kunci,
  'ep08v1-s05-reaksi': shot_ep08v1_s05_reaksi,
  'ep08v1-s06-bayu': shot_ep08v1_s06_bayu,
  'ep08v1-s06-genggam': shot_ep08v1_s06_genggam,
  'ep08v1-s06-tableau': shot_ep08v1_s06_tableau,
  'ep09v1-s01-wide': shot_ep09v1_s01_wide,
  'ep09v1-s01-yuda': shot_ep09v1_s01_yuda,
  'ep09v1-s02-wide': shot_ep09v1_s02_wide,
  'ep09v1-s02-simbol': shot_ep09v1_s02_simbol,
  'ep09v1-s02-reaksi': shot_ep09v1_s02_reaksi,
  'ep09v1-s03-wide': shot_ep09v1_s03_wide,
  'ep09v1-s03-tarik': shot_ep09v1_s03_tarik,
  'ep09v1-s04-mbah': shot_ep09v1_s04_mbah,
  'ep09v1-s04-wide': shot_ep09v1_s04_wide,
  'ep09v1-s05-trio': shot_ep09v1_s05_trio,
  'ep09v1-s05-wide': shot_ep09v1_s05_wide,
  'ep09v1-s06-wide': shot_ep09v1_s06_wide,
  'ep09v1-s06-sumur': shot_ep09v1_s06_sumur,
  'ep09v1-s07-jejak': shot_ep09v1_s07_jejak,
  'ep09v1-s07-wide': shot_ep09v1_s07_wide,
  'ep10v1-s01-wide': shot_ep10v1_s01_wide,
  'ep10v1-s01-jejak': shot_ep10v1_s01_jejak,
  'ep10v1-s02-wide': shot_ep10v1_s02_wide,
  'ep10v1-s02-bayu': shot_ep10v1_s02_bayu,
  'ep10v1-s02-ibu': shot_ep10v1_s02_ibu,
  'ep10v1-s03-meja': shot_ep10v1_s03_meja,
  'ep10v1-s03-yuda': shot_ep10v1_s03_yuda,
  'ep10v1-s04-wide': shot_ep10v1_s04_wide,
  'ep10v1-s04-sumur': shot_ep10v1_s04_sumur,
  'ep10v1-s05-buku': shot_ep10v1_s05_buku,
  'ep10v1-s05-wide': shot_ep10v1_s05_wide,
  'ep10v1-s06-wide': shot_ep10v1_s06_wide,
  'ep10v1-s06-motor': shot_ep10v1_s06_motor,
  'ep10v1-s07-wide': shot_ep10v1_s07_wide,
  'ep10v1-s07-tanda': shot_ep10v1_s07_tanda,
  'k13e4-s01-poster': shot_k13e4_s01_poster,
  'k13e4-s02-wide': shot_k13e4_s02_wide,
  'k13e4-s03-panel': shot_k13e4_s03_panel,
  'k13e4-s04-fotokopi': shot_k13e4_s04_fotokopi,
  'k13e4-s05-wide': shot_k13e4_s05_wide,
  'k13e4-s05-lastri': shot_k13e4_s05_lastri,
  'k13e4-s06-cu': shot_k13e4_s06_cu,
  'k13e4-s07-wide': shot_k13e4_s07_wide,
  'k13e4-s08-mirror': shot_k13e4_s08_mirror,
  'k13e4-s08-ecu': shot_k13e4_s08_ecu,
  'k13e5-s01-kartu': shot_k13e5_s01_kartu,
  'k13e5-s02-wide': shot_k13e5_s02_wide,
  'k13e5-s02-medium': shot_k13e5_s02_medium,
  'k13e5-s03-toolbox': shot_k13e5_s03_toolbox,
  'k13e5-s03-foto': shot_k13e5_s03_foto,
  'k13e5-s04-flashback': shot_k13e5_s04_flashback,
  'k13e5-s05-wide': shot_k13e5_s05_wide,
  'k13e5-s05-medium': shot_k13e5_s05_medium,
  'k13e5-s06-face': shot_k13e5_s06_face,
  'k13e5-s06-tiltdown': shot_k13e5_s06_tiltdown,
  'k13e5-s07-door': shot_k13e5_s07_door,
  'k13e5-s08-whisper': shot_k13e5_s08_whisper,
  'k13e6-s01-rack': shot_k13e6_s01_rack,
  'k13e6-s02-wide': shot_k13e6_s02_wide,
  'k13e6-s02-medium': shot_k13e6_s02_medium,
  'k13e6-s03-wide': shot_k13e6_s03_wide,
  'k13e6-s03-rack': shot_k13e6_s03_rack,
  'k13e6-s04-twoshot': shot_k13e6_s04_twoshot,
  'k13e6-s04-close': shot_k13e6_s04_close,
  'k13e6-s05-monitor': shot_k13e6_s05_monitor,
  'k13e6-s06-wide': shot_k13e6_s06_wide,
  'k13e6-s06-tripod': shot_k13e6_s06_tripod,
  'k13e6-s07-corridor': shot_k13e6_s07_corridor,
  'k13e6-s08-actioncam': shot_k13e6_s08_actioncam,
  'k13e7-s01-mirror': shot_k13e7_s01_mirror,
  'k13e7-s02-wide': shot_k13e7_s02_wide,
  'k13e7-s02-medium': shot_k13e7_s02_medium,
  'k13e7-s03-grab': shot_k13e7_s03_grab,
  'k13e7-s04-office': shot_k13e7_s04_office,
  'k13e7-s04-ledger': shot_k13e7_s04_ledger,
  'k13e7-s05-tablet': shot_k13e7_s05_tablet,
  'k13e7-s06-mirror': shot_k13e7_s06_mirror,
  'k13e7-s07-tour': shot_k13e7_s07_tour,
  'k13e7-s08-tablet': shot_k13e7_s08_tablet,
  'k13e8-s01-liveproof': shot_k13e8_s01_liveproof,
  'k13e8-s02-ledger': shot_k13e8_s02_ledger,
  'k13e8-s03-denial': shot_k13e8_s03_denial,
  'k13e8-s04-blackout': shot_k13e8_s04_blackout,
  'k13e8-s05-transfer': shot_k13e8_s05_transfer,
  'k13e8-s06-forward': shot_k13e8_s06_forward,
  'k13e8-s07-posterfall': shot_k13e8_s07_posterfall,
  'k13e8-s08-namaku': shot_k13e8_s08_namaku,
  'k13e9-s01-phone': shot_k13e9_s01_phone,
  'k13e9-s02-call': shot_k13e9_s02_call,
  'k13e9-s03-board': shot_k13e9_s03_board,
  'k13e9-s03-boardcu': shot_k13e9_s03_boardcu,
  'k13e9-s04-foldshirt': shot_k13e9_s04_foldshirt,
  'k13e9-s05-hunters': shot_k13e9_s05_hunters,
  'k13e9-s06-flee': shot_k13e9_s06_flee,
  'k13e9-s07-corridor': shot_k13e9_s07_corridor,
  'k13e9-s08-wardrobe': shot_k13e9_s08_wardrobe,
  'k13e10-s01-doorlike': shot_k13e10_s01_doorlike,
  'k13e10-s02-morning': shot_k13e10_s02_morning,
  'k13e10-s03-groupchat': shot_k13e10_s03_groupchat,
  'k13e10-s04-refund': shot_k13e10_s04_refund,
  'k13e10-s05-pack': shot_k13e10_s05_pack,
  'k13e10-s06-password': shot_k13e10_s06_password,
  'k13e10-s07-review': shot_k13e10_s07_review,
  'k13e10-s08-leave': shot_k13e10_s08_leave,
  'k13e10-s08-doorclose': shot_k13e10_s08_doorclose,
  'ep02v1-s04-bayu': shot_ep02v1_s04_bayu,
  'ep03v1-s02-bingung': shot_ep03v1_s02_bingung,
  'k13e3-s01-whisper': shot_k13e3_s01_whisper,
  'k13e8-s02-dikashow': shot_k13e8_s02_dikashow,
  'k13e8-s02-sintashow': shot_k13e8_s02_sintashow,
  'k13e9-s01-listen': shot_k13e9_s01_listen,
  'k13e5-s07-feet': shot_k13e5_s07_feet,
};
