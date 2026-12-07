// Registry tempat latar — satu file per lokasi di folder ini.
// Scene menyebutnya lewat field "location": "<nama>" (atau { "ref": "<nama>", ...override }).
// Isi lokasi: background, ground, lighting, atmosphere, objects[] (penempatan aset),
// dan marks (dokumentasi titik berdiri karakter; koordinat keyframe karakter tetap ditulis di scene).
import kelas from './kelas.js';
import sabana from './sabana.js';
import kuburan from './kuburan.js';
import ruangTamu from './ruang-tamu.js';
import warkop from './warkop.js';
import ruangKerja from './ruang-kerja.js';
import rumahSenja from './rumah-senja.js';
import dusunJalan from './dusun-jalan.js';
import gangMalam from './gang-malam.js';
import ladangSumur from './ladang-sumur.js';
import ladangKering from './ladang-kering.js';
import gubukPemujaan from './gubuk-pemujaan.js';
import gubukDalam from './gubuk-dalam.js';
import kosMelati from './kos-melati.js';

export const LOCATION_LIBRARY = {
  'kelas': kelas,
  'sabana': sabana,
  'kuburan': kuburan,
  'ruang-tamu': ruangTamu,
  'warkop': warkop,
  'ruang-kerja': ruangKerja,
  'rumah-senja': rumahSenja,
  'dusun-jalan': dusunJalan,
  'gang-malam': gangMalam,
  'ladang-sumur': ladangSumur,
  'ladang-kering': ladangKering,
  'gubuk-pemujaan': gubukPemujaan,
  'gubuk-dalam': gubukDalam,
  'kos-melati': kosMelati,
};
