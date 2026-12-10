// Mesin pose karakter — porting deterministik dari animation loop viewport kode v3.
// Loop aslinya memakai lerp akumulatif per frame; di sini pose disimulasikan dalam
// langkah tetap 1/60 detik dari t=0 ke t target (warm-up ulang saat scrub mundur),
// sehingga frame yang sama selalu menghasilkan gambar yang sama.

const lerpFactor = (base, dt) => 1 - Math.pow(1 - base, dt * 60);

export class CharacterPose {
  constructor(rig) {
    this.rig = rig;
    this._talkingVisible = false;
    this._talkingScale = [0.08, 0.05, 0.045];
    this._tears = false;
    this._tearT = 0;
    this.reset();
  }

  reset() {
    const p = this.rig.proportions;
    this.t = 0;
    this.s = {
      rootY: 0,
      bodyPitch: p.hunchAngle,
      bodyRoll: 0,
      headPitch: -p.hunchAngle * 0.6,
      headYaw: 0,
      headRoll: 0,
      lArmX: 0, lArmZ: 0.14,
      rArmX: 0, rArmZ: -0.14,
      lLegX: 0, rLegX: 0,
    };
    this.eyeY = this.rig.leftEye ? this.rig.leftEye.scale.y : 1;
    this.mouthY = 1;
    this._talkingVisible = false;
    this._tears = false;
    this.applyState();
  }

  setTime(t, cfg, animation, vibe) {
    if (t < this.t - 1e-9) this.reset();
    while (this.t < t - 1e-9) {
      const step = Math.min(1 / 60, t - this.t);
      const nt = this.t + step;
      this.step(nt, step, cfg, animation, vibe);
      this.t = nt;
    }
    this.applyState();
  }

  step(t, dt, cfg, anim, vibe) {
    const p = this.rig.proportions;
    const L = (cur, target, base) => cur + (target - cur) * lerpFactor(base, dt);
    const s = this.s;

    // Target pose dasar (sama dengan loop aslinya)
    let rootY = 0;
    let bodyPitch = p.hunchAngle + (vibe === 'horror' ? 0.12 : 0);
    let bodyRoll = 0;
    let headPitch = -p.hunchAngle * 0.6;
    let headYaw = 0, headRoll = 0;
    let lArmX = 0, lArmZ = 0.14, rArmX = 0, rArmZ = -0.14;
    let lLegX = 0, rLegX = 0;
    let talkingVisible = false;
    let talkingScale = [0.08, 0.05, 0.045];
    let mouthMode = 'hold'; // 'hold' | 'direct' | 'lerp1'
    let mouthY = this.mouthY;
    let tears = false;

    if (anim === 'pocong_hop') {
      const hop = Math.abs(Math.sin(t * 4.8));
      rootY = hop * 0.42;
      bodyPitch = 0.14 - hop * 0.18;
      bodyRoll = Math.sin(t * 4.8) * 0.06;
      headPitch = -0.08 + hop * 0.12;
    } else if (anim === 'haunt') {
      rootY = 0.22 + Math.sin(t * 2.6) * 0.09;
      bodyPitch += 0.26 + Math.sin(t * 2.6) * 0.04;
      bodyRoll = Math.sin(t * 1.8) * 0.07;
      headPitch = -0.15;
      headRoll = 0.28 + Math.sin(t * 3.1) * 0.06;
      headYaw = Math.sin(t * 1.9) * 0.18;
      lArmX = -1.35 + Math.sin(t * 3.2) * 0.12;
      rArmX = -1.35 + Math.cos(t * 3.2) * 0.12;
      lArmZ = 0.12; rArmZ = -0.12;
      lLegX = 0.22 + Math.sin(t * 2.6) * 0.08;
      rLegX = 0.32 + Math.cos(t * 2.6) * 0.08;
      const snarl = Math.abs(Math.sin(t * 5.5));
      talkingVisible = true;
      talkingScale = [0.095, 0.035 + snarl * 0.045, 0.045];
      mouthMode = 'direct'; mouthY = 1.15 + snarl * 0.2;
    } else if (anim === 'sit') {
      rootY = -p.legLength * 0.46 * p.heightScale;
      bodyPitch += 0.06;
      lLegX = -1.48; rLegX = -1.48;
      lArmX = -0.45; rArmX = -0.45;
      lArmZ = 0.22; rArmZ = -0.22;
      headYaw = Math.sin(t * 1.4) * 0.12;
    } else if (anim === 'brew_noodles') {
      // BARU (EP02 S04b): duduk menyeduh mi — tangan kiri memegang ketel miring
      // (tuang), tangan kanan mengaduk melingkar, kepala menunduk ke mangkuk.
      rootY = -p.legLength * 0.46 * p.heightScale;
      bodyPitch += 0.18;
      lLegX = -1.48; rLegX = -1.48;
      headPitch = 0.34 + Math.sin(t * 4.4) * 0.03;
      headYaw = Math.sin(t * 1.8) * 0.05;
      lArmX = -1.52 + Math.sin(t * 1.8) * 0.08;
      lArmZ = -0.28 + Math.sin(t * 1.8) * 0.10;
      rArmX = -1.22 + Math.sin(t * 4.4) * 0.20;
      rArmZ = -0.52 + Math.cos(t * 4.4) * 0.18;
    } else if (anim === 'eat_scroll') {
      // BARU (EP02 S04b): duduk makan mi sambil scroll HP — suapan tangan kanan
      // seperti 'eat', tangan kiri memegang HP setinggi dada dengan jempol
      // menggeser halus; kepala bergantian menunduk ke HP dan ke mangkuk/mulut.
      const chew = Math.abs(Math.sin(t * 7.5));
      const feed = (Math.sin(t * 3.2) + 1) * 0.5;
      rootY = -p.legLength * 0.46 * p.heightScale + Math.sin(t * 2.4) * 0.01;
      bodyPitch += 0.12;
      lLegX = -1.48; rLegX = -1.48;
      headPitch = 0.22 + Math.sin(t * 0.85) * 0.12;
      headYaw = Math.sin(t * 0.85 + 0.6) * 0.08;
      lArmX = -1.42 + Math.sin(t * 6.5) * 0.04;
      lArmZ = 0.52;
      rArmX = -0.85 - feed * 1.05;
      rArmZ = -0.52 - feed * 0.25;
      talkingVisible = true;
      talkingScale = [0.075, 0.015 + chew * 0.055, 0.045];
      mouthMode = 'direct'; mouthY = 1 + chew * 0.18;
    } else if (anim === 'writing') {
      // BARU (EP02 S07): duduk menulis di buku catatan — tangan kiri menahan
      // buku, tangan kanan mencoret dengan goresan cepat+lambat, kepala
      // menunduk ke tulisan dan sesekali melirik naik (glance lambat).
      rootY = -p.legLength * 0.46 * p.heightScale;
      bodyPitch += 0.24;
      lLegX = -1.48; rLegX = -1.48;
      const glance = Math.max(0, Math.sin(t * 0.5));
      headPitch = 0.40 - glance * 0.20;
      headYaw = Math.sin(t * 0.5) * 0.16;
      lArmX = -0.72;
      lArmZ = -0.16 + Math.sin(t * 2.4) * 0.02;
      rArmX = -0.95 + Math.sin(t * 9) * 0.06 + Math.sin(t * 2.3) * 0.04;
      rArmZ = -0.26 + Math.cos(t * 12.7) * 0.05;
    } else if (anim === 'ride' || anim === 'ride_talk') {
      // Mengendarai motor: kaki seperti duduk (paha ke depan), badan condong ke stang,
      // lengan ke depan-bawah mendekati grip. ride_talk = sama + mulut bicara (penumpang/driver dialog).
      rootY = -p.legLength * 0.46 * p.heightScale;
      bodyPitch += 0.32;
      headPitch -= 0.22;
      lLegX = -1.35; rLegX = -1.35;
      lArmX = -0.88; rArmX = -0.88;
      lArmZ = 0.16; rArmZ = -0.16;
      if (anim === 'ride_talk') {
        const syllable = Math.abs(Math.sin(t * 13.5) * Math.cos(t * 5.2));
        talkingVisible = true;
        talkingScale = [0.075 + syllable * 0.03, 0.015 + syllable * 0.075, 0.045];
        mouthMode = 'direct'; mouthY = 1 + syllable * 0.25;
        headYaw = Math.sin(t * 2.2) * 0.1;
      }
    } else if (anim === 'hold_hand') {
      // Berhadapan sambil bergandengan tangan di depan pinggang — untuk pasangan
      // setara tinggi (dewasa–dewasa ±1,0 m). Kedua lengan ke depan-bawah ke dalam.
      bodyPitch += 0.12;
      headPitch += 0.1;
      lArmX = -0.9; rArmX = -0.9;
      lArmZ = -0.12; rArmZ = 0.12;
    } else if (anim === 'hold_hand_l' || anim === 'hold_hand_r') {
      // Berdampingan searah, lengan DALAM turun ke dalam dan bertemu tangan pasangan —
      // cara yang benar untuk tinggi berbeda (nenek–cucu). _l = lengan kiri yang ke
      // dalam, _r = lengan kanan yang ke dalam; pasangan memakai varian berlawanan.
      // Jarak origin ±0,65–0,85 m (lihat sinematografi.md §12.2).
      // Tinggi bahu TIDAK bertemu dengan sudut lengan yang sama: bahu orang tua
      // ~0,65 m di atas bahu anak, jadi lengan dalam dikompensasi per proporsi —
      // yang pendek mengangkat lengan jauh ke depan-atas (mendekati horizontal),
      // yang tinggi membiarkannya turun lebih vertikal dan membungkuk sedikit
      // lebih dalam, supaya bola tangan bertemu di titik yang sama.
      const hs = p.heightScale; // anak 0.72, tua 0.91, dewasa 1.0
      const lift = Math.max(0, 0.95 - hs); // anak 0.23, tua 0.04, dewasa 0
      const innerX = -(0.38 + lift * 4.3);
      const innerZ = 0.30 + lift * 0.8;
      bodyPitch += 0.10 + Math.max(0, Math.min(hs, 0.91) - 0.72) * 0.8;
      headPitch += 0.06;
      if (anim === 'hold_hand_l') {
        lArmX = innerX; lArmZ = -innerZ; // kiri ke dalam & ke depan (tangan terlihat di antara kedua badan)
        rArmX = 0.04; rArmZ = -0.14;
      } else {
        rArmX = innerX; rArmZ = innerZ; // kanan ke dalam & ke depan
        lArmX = 0.04; lArmZ = 0.14;
      }
    } else if (anim === 'eat') {
      const chew = Math.abs(Math.sin(t * 7.5));
      const feed = (Math.sin(t * 3.2) + 1) * 0.5;
      rootY = Math.sin(t * 3.2) * 0.02;
      bodyPitch += 0.1;
      headPitch += 0.08 - feed * 0.12;
      lArmX = -0.95; lArmZ = 0.42;
      rArmX = -0.85 - feed * 1.05;
      rArmZ = -0.35 - feed * 0.25;
      talkingVisible = true;
      talkingScale = [0.075, 0.015 + chew * 0.055, 0.045];
      mouthMode = 'direct'; mouthY = 1 + chew * 0.18;
    } else if (anim === 'fight') {
      const punch = Math.sin(t * 9.5);
      rootY = Math.abs(Math.sin(t * 9.5)) * 0.06;
      bodyPitch += 0.22;
      bodyRoll = punch * 0.18;
      headPitch = -0.14;
      headYaw = -punch * 0.15;
      lArmX = -1.45 - Math.max(0, punch) * 0.55;
      rArmX = -1.45 - Math.max(0, -punch) * 0.55;
      lArmZ = 0.25; rArmZ = -0.25;
      lLegX = -0.35; rLegX = 0.42;
      talkingVisible = true;
      talkingScale = [0.09, 0.05, 0.045];
    } else if (anim === 'hug') {
      const breathe = Math.sin(t * 2.8) * 0.05;
      rootY = breathe * 0.3;
      bodyPitch += 0.12;
      headRoll = 0.14;
      headPitch = 0.06;
      lArmX = -1.28; rArmX = -1.28;
      lArmZ = -0.38 + breathe;
      rArmZ = 0.38 - breathe;
    } else if (anim === 'cry') {
      const sob = Math.abs(Math.sin(t * 8.0));
      rootY = -sob * 0.03;
      bodyPitch += 0.24 + sob * 0.06;
      headPitch = 0.22 + sob * 0.08;
      headRoll = Math.sin(t * 4.0) * 0.08;
      lArmX = -1.65 + sob * 0.12;
      rArmX = -1.65 - sob * 0.12;
      lArmZ = -0.18; rArmZ = 0.18;
      talkingVisible = true;
      talkingScale = [0.085, 0.04 + sob * 0.04, 0.045];
      tears = true;
    } else if (anim === 'kneel') {
      rootY = -p.legLength * 0.36 * p.heightScale;
      bodyPitch += 0.18;
      headPitch = -0.16;
      lLegX = 1.35; rLegX = 1.35;
      lArmX = -1.05; rArmX = -1.05;
      lArmZ = -0.25; rArmZ = 0.25;
    } else if (anim === 'sprinkle_salt') {
      // BARU (EP02 S01): berlutut menabur garam — basis 'kneel', badan condong
      // ke lingkaran, tangan kanan rendah mengibas cepat sambil menyapu lambat
      // mengikuti busur lingkaran, tangan kiri menahan kantong garam.
      rootY = -p.legLength * 0.36 * p.heightScale + Math.sin(t * 13) * 0.008;
      bodyPitch += 0.40;
      headPitch = 0.30;
      headYaw = Math.sin(t * 0.9) * 0.10;
      lLegX = 1.35; rLegX = 1.35;
      lArmX = -0.78; lArmZ = 0.28;
      rArmX = -1.02 + Math.sin(t * 13) * 0.07;
      rArmZ = -0.48 + Math.sin(t * 0.9) * 0.26 + Math.cos(t * 11) * 0.06;
    } else if (anim === 'scratch_head') {
      // BARU (EP02 S02): menggaruk kepala bingung — tangan kanan terangkat ke
      // sisi atas kepala dan menggosok cepat, kepala miring ke tangan,
      // tangan kiri di pinggul. Untuk beat "bingung/tidak percaya".
      rootY = Math.sin(t * 2.4) * 0.02;
      bodyPitch += 0.08;
      bodyRoll = Math.sin(t * 1.3) * 0.03;
      headPitch = 0.12 + Math.sin(t * 9) * 0.02;
      headRoll = 0.14 + Math.sin(t * 9) * 0.035;
      headYaw = Math.sin(t * 0.8) * 0.06;
      rArmZ = -2.82 + Math.sin(t * 9) * 0.13;
      rArmX = -0.38 + Math.cos(t * 7.3) * 0.09;
      lArmX = 0.10; lArmZ = 0.38;
    } else if (anim === 'knock') {
      // BARU (EP02 S06): mengetuk permukaan di depan badan (lemari/pintu) —
      // tinju kanan maju sesaat dua kali per siklus 0,9 dtk (pulsa exp decay,
      // deterministik dari t), badan agak condong ke permukaan.
      // Jarak origin ke permukaan ±0,6–0,75 m agar tangan sungguh menyentuh.
      const cyc = t % 0.9;
      const tap2 = cyc >= 0.28 ? Math.exp(-9 * (cyc - 0.28)) : 0;
      const tap = Math.exp(-9 * cyc) + 0.85 * tap2;
      rootY = Math.sin(t * 2.4) * 0.015;
      bodyPitch += 0.16;
      headPitch = 0.06;
      headYaw = Math.sin(t * 2.2) * 0.05;
      rArmX = -1.22 - tap * 0.20;
      rArmZ = -0.10 + tap * 0.04;
      lArmX = -0.18; lArmZ = 0.16;
    } else if (anim === 'listen') {
      // BARU (EP02 S06): menyimak bunyi dari permukaan di depan — badan
      // condong, kepala miring diam dengan napas pelan, tangan kanan
      // terangkat di samping kepala (gestur menajamkan pendengaran).
      rootY = Math.sin(t * 1.6) * 0.012;
      bodyPitch += 0.24 + Math.sin(t * 1.6) * 0.015;
      headPitch = 0.02;
      headRoll = 0.14;
      headYaw = Math.sin(t * 0.7) * 0.04;
      rArmZ = -1.95;
      rArmX = -0.55 + Math.sin(t * 1.6) * 0.03;
      lArmX = -0.12; lArmZ = 0.20;
    } else if (anim === 'write_card') {
      // BARU (EP02 S05): berdiri menulis di kartu/kertas kecil yang dipegang
      // tangan kiri setinggi dada — tangan kanan mencoret halus, kepala
      // menunduk mengikuti tangan. Pasangan berurutan dengan 'stick_paper'.
      rootY = Math.sin(t * 2.4) * 0.015;
      bodyPitch += 0.14;
      bodyRoll = Math.sin(t * 2.3) * 0.03;
      headPitch = 0.34 + Math.sin(t * 2.3) * 0.03;
      headYaw = Math.sin(t * 1.1) * 0.04;
      lArmX = -1.0; lArmZ = -0.30 + Math.sin(t * 2.4) * 0.02;
      rArmX = -1.12 + Math.sin(t * 9) * 0.10 + Math.sin(t * 2.3) * 0.06;
      rArmZ = 0.30 + Math.cos(t * 12.7) * 0.09; // ke tengah dada (kanan: +Z = ke dalam)
    } else if (anim === 'stick_paper') {
      // BARU (EP02 S05): menempel kertas/kartu ke dinding — tangan kanan
      // terangkat ke depan-atas menekan dengan tepukan pelan berulang,
      // tangan kiri menahan tepi bawah, kepala mendongak ke titik tempel.
      // Jarak origin ke dinding ±0,7 m agar telapak sungguh menyentuh.
      const pat = Math.pow(0.5 + 0.5 * Math.sin(t * 2.6), 2);
      rootY = Math.sin(t * 2.4) * 0.015;
      bodyPitch += 0.10;
      headPitch = -0.28;
      headYaw = Math.sin(t * 1.1) * 0.05;
      rArmX = -1.62 - pat * 0.10;
      rArmZ = -0.12 + Math.sin(t * 2.6) * 0.03;
      lArmX = -0.55; lArmZ = -0.10;
    } else if (anim === 'sip_coffee') {
      // BARU (EP03 S02): menyeruput kopi berdiri — tangan kiri memegang mug;
      // siklus 4,4 dtk: angkat ke bibir (0,8–1,8), tahan (1,8–2,8), turun (2,8–3,8),
      // lalu mug di dada. Kepala sedikit mendongak saat menyeruput.
      // Kunci objek mug_kopi mengikuti fase ini (lihat generator EP03 S02).
      const cyc = t % 4.4;
      const upRaw = cyc < 0.8 ? 0 : cyc < 1.8 ? cyc - 0.8 : cyc < 2.8 ? 1 : cyc < 3.8 ? 1 - (cyc - 2.8) : 0;
      const lift = upRaw * upRaw * (3 - 2 * upRaw);
      rootY = Math.sin(t * 2.4) * 0.015;
      bodyPitch += 0.05;
      headPitch = -lift * 0.16 + Math.sin(t * 2.4) * 0.015;
      headYaw = Math.sin(t * 0.9) * 0.05;
      lArmX = -0.72 - lift * 0.78;
      lArmZ = -0.14 - lift * 0.38;
      rArmX = -0.06 + Math.sin(t * 2.4) * 0.02;
      rArmZ = -0.16;
    } else if (anim === 'touch_board') {
      // BARU (EP03 S03): berdiri menyentuh papan nama di dinding — telapak kanan
      // di papan setinggi mata, menggosok pelan (goresan cat), kepala mendongak
      // ke papan. Jarak origin ke dinding ±0,65–0,85 m agar telapak menyentuh.
      rootY = Math.sin(t * 2.2) * 0.012;
      bodyPitch += 0.10;
      headPitch = -0.22;
      headYaw = Math.sin(t * 0.7) * 0.04;
      rArmX = -1.62 + Math.sin(t * 3.1) * 0.06;
      rArmZ = -0.06 + Math.cos(t * 2.3) * 0.05;
      lArmX = -0.08; lArmZ = 0.18;
    } else if (anim === 'show_paper') {
      // BARU (EP03 S04): berdiri menunjukkan kertas/kuitansi ke lawan bicara —
      // kedua tangan memegang tepi kertas setinggi dada, goyang kecil penekanan,
      // kepala bergantian ke kertas dan ke pasangan; mulut bicara pelan (dipakai
      // sambil menjelaskan). Kunci posisi objek kertas mengikuti tangan
      // (generator EP03 S04).
      const bob = Math.sin(t * 2.2) * 0.035;
      const syllable = Math.abs(Math.sin(t * 13.5) * Math.cos(t * 5.2));
      talkingVisible = true;
      talkingScale = [0.075 + syllable * 0.03, 0.015 + syllable * 0.075, 0.045];
      mouthMode = 'direct'; mouthY = 1 + syllable * 0.25;
      rootY = Math.sin(t * 2.4) * 0.015;
      bodyPitch += 0.07;
      headPitch = 0.12 + Math.sin(t * 2.2) * 0.03;
      headYaw = Math.sin(t * 1.1) * 0.06;
      lArmX = -0.98 + bob; lArmZ = -0.20;
      rArmX = -0.98 - bob; rArmZ = 0.20;
    } else if (anim === 'search_drawer') {
      // BARU (EP03 S05): berdiri mencari di laci/meja — badan condong dalam,
      // tangan kanan mengacak ke dalam laci (ulur–tarik pelan), tangan kiri
      // menahan tepi meja, kepala menunduk mengikuti tangan.
      const pull = (Math.sin(t * 2.6) + 1) * 0.5;
      rootY = -0.03 - pull * 0.03;
      bodyPitch += 0.36 + pull * 0.06;
      headPitch = 0.42;
      headYaw = Math.sin(t * 0.9) * 0.08;
      rArmX = -0.62 - pull * 0.30;
      rArmZ = -0.22 + Math.sin(t * 7) * 0.03;
      lArmX = -0.42; lArmZ = -0.06;
    } else if (anim === 'read_album') {
      // BARU (EP03 S01/S05/S06): berdiri menunduk membaca album/buku di meja —
      // badan condong ke meja, kedua tangan di tepi album, kepala menunduk ke
      // halaman; tangan kanan sesekali bergerak seperti hendak membalik halaman.
      const turn = (Math.sin(t * 0.9) + 1) * 0.5;
      rootY = Math.sin(t * 1.8) * 0.012;
      bodyPitch += 0.30;
      headPitch = 0.46 + Math.sin(t * 1.8) * 0.02;
      headYaw = Math.sin(t * 0.8) * 0.05;
      lArmX = -0.88; lArmZ = -0.12;
      rArmX = -0.92 - turn * 0.14; rArmZ = 0.14;
    } else if (anim === 'check_shirt') {
      // BARU (EP03 S06): menunduk melihat kaus sendiri — badan condong, kedua
      // tangan memegang depan kaus dan menarik keluar pelan (memeriksa motif),
      // kepala menunduk ke dada. Antisipasi sebelum menoleh ke kamera.
      const grip = (Math.sin(t * 3.4) + 1) * 0.5;
      rootY = -0.02 + Math.sin(t * 2.0) * 0.012;
      bodyPitch += 0.22 + grip * 0.03;
      headPitch = 0.58 + Math.sin(t * 2.0) * 0.02;
      headYaw = Math.sin(t * 0.9) * 0.03;
      lArmX = -0.58 - grip * 0.10; lArmZ = -0.28;
      rArmX = -0.58 - grip * 0.10; rArmZ = 0.28;
    } else if (anim === 'kneel_pull') {
      // BARU (EP03 S07): berlutut menarik benda berat dari kolong (tempat tidur) —
      // basis 'kneel', badan bergoyang: condong ke kolong saat mengulur kedua tangan,
      // lalu menarik badan ke belakang; kepala menunduk ke benda. Kunci posisi objek
      // yang ditarik mengikuti fase ini (generator EP03 S07).
      const pull = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4), 2);
      rootY = -p.legLength * 0.36 * p.heightScale - pull * 0.035;
      bodyPitch += 0.38 - pull * 0.18;
      headPitch = 0.40 - pull * 0.12;
      headYaw = Math.sin(t * 1.2) * 0.04;
      lLegX = 1.35; rLegX = 1.35;
      lArmX = -0.60 + pull * 0.18; lArmZ = -0.20;
      rArmX = -0.60 + pull * 0.18; rArmZ = 0.20;
    } else if (anim === 'listen_startle') {
      // BARU (EP03 S08): menyimak bunyi dari permukaan di depan lalu tersentak —
      // basis 'listen' (badan condong, kepala miring, tangan kanan di samping kepala)
      // + pulsa tersentak (exp decay, periode 6,6 dtk): badan mundur sesaat, lengan
      // kiri tegang terangkat, wajah terangkat ke sumber. Ekspresi 'scared' menambah
      // gemetar halus lewat lapisan ekspresi.
      const cyc = t % 6.6;
      const flinch = Math.exp(-6 * cyc);
      rootY = Math.sin(t * 1.7) * 0.01;
      bodyPitch += 0.24 - flinch * 0.12 + Math.sin(t * 1.7) * 0.015;
      headPitch = 0.04 - flinch * 0.16;
      headRoll = 0.22;
      headYaw = Math.sin(t * 0.8) * 0.04;
      rArmZ = -2.45;
      rArmX = -0.32 + Math.sin(t * 1.7) * 0.03;
      lArmX = -0.52 - flinch * 0.65;
      lArmZ = 0.28 + flinch * 0.30;
      lLegX = -0.06; rLegX = 0.08;
    } else if (anim === 'greet_offer') {
      // BARU (Pesugihan EP02 S03): Mbah menyambut tamu — tunduk hormat pelan
      // berulang, tangan kanan terbuka setinggi dada mengarah ke tamu
      // (menawarkan), tangan kiri bertumpu di perut. Diam, tanpa suara —
      // kontras dengan beat "bergerak tanpa suara langkah kaki" sesudahnya.
      const bow = Math.sin(t * 1.4);
      rootY = Math.sin(t * 2.4) * 0.012;
      bodyPitch += 0.10 + bow * 0.10;
      headPitch = 0.20 + bow * 0.12;
      headRoll = 0.07;
      rArmX = -1.15 + bow * 0.12;
      rArmZ = 0.16;
      lArmX = -0.55; lArmZ = -0.28;
    } else if (anim === 'open_book') {
      // BARU (Pesugihan EP02 S05): berdiri di meja membuka buku tua — badan
      // condong ke meja, tangan kiri menahan sampul, tangan kanan menyapu
      // membuka. bookTimeline 'open' dimulai 0,3 dtk dan sampul mencapai
      // ~86% setelah 0,38 dtk (rate eksponensial 5,2) → puncak sapuan ±0,68
      // dtk. Pulsa mulai dari nol (ada antisipasi), turun lagi di 1,0 dtk,
      // menyisakan goyangan kecil saat membaca. Berdiri ±0,7 m dari tepi
      // meja agar telapak sungguh mencapai buku.
      const uOpen = Math.max(0, Math.min(1, (t - 0.3) / 0.7));
      const sweep = Math.sin(uOpen * Math.PI) + 0.08 * Math.sin(t * 1.6);
      rootY = Math.sin(t * 2.4) * 0.012;
      bodyPitch += 0.28;
      headPitch = 0.42;
      headYaw = Math.sin(t * 0.9) * 0.06;
      lArmX = -0.95; lArmZ = -0.05;
      rArmX = -0.80 - sweep * 0.45;
      rArmZ = 0.10 - sweep * 0.35;
    } else if (anim === 'flip_page') {
      // BARU (Pesugihan EP02 S08): berdiri membalik lembar buku — tangan kiri
      // menahan buku, tangan kanan mengangkat tepi halaman lalu menyapu
      // menyilang ke sisi lain. bookTimeline 'flip' dimulai 0,6 dtk dengan
      // FLIP_DUR 1/1,45 = 0,69 dtk → puncak easeInOut di ±0,95 dtk; angkatan
      // tangan turun lagi saat halaman mendarat 1,29 dtk. Kepala mengikuti
      // tangan. Pulsa mulai dari nol supaya ada antisipasi sebelum flip.
      const uFlip = Math.max(0, Math.min(1, (t - 0.6) / 0.69));
      const lift = Math.sin(uFlip * Math.PI) + 0.06 * Math.sin(t * 1.5);
      rootY = Math.sin(t * 2.4) * 0.012;
      bodyPitch += 0.28;
      headPitch = 0.42;
      headYaw = Math.sin(t * 2.6) * 0.08;
      lArmX = -0.95; lArmZ = -0.10;
      rArmX = -0.85 - lift * 0.55;
      rArmZ = 0.35 - lift * 0.75;
    } else if (anim === 'hope_clasp') {
      // BARU (Pesugihan EP02 S07): menatap halaman sambil bergumam berharap —
      // kedua tangan tergenggam di depan dada (pulse menggenggam pelan),
      // kepala menunduk ke buku lalu terangkat berharap bergantian,
      // mulut bergumam pelan (skala lebih kecil dari 'talk').
      const syllable = Math.abs(Math.sin(t * 9.0) * Math.cos(t * 3.4));
      const squeeze = Math.sin(t * 2.2);
      rootY = Math.sin(t * 2.2) * 0.015;
      bodyPitch += 0.14;
      headPitch = 0.32 - Math.max(0, Math.sin(t * 0.7)) * 0.22;
      headRoll = Math.sin(t * 1.1) * 0.05;
      lArmX = -0.85; lArmZ = -0.32 + squeeze * 0.03;
      rArmX = -0.85; rArmZ = 0.32 - squeeze * 0.03;
      talkingVisible = true;
      talkingScale = [0.07, 0.015 + syllable * 0.04, 0.045];
      mouthMode = 'direct'; mouthY = 1 + syllable * 0.15;
    } else if (anim === 'stop_talk') {
      // BARU (Pesugihan EP02 S07): memotong lawan bicara — telapak kanan
      // terangkat ke depan setinggi wajah (gestur "tunggu/stop") berdenyut
      // menekankan, lengan kiri menjaga, badan condong; mulut bicara penuh
      // (keluarga 'ride_talk').
      const syllable = Math.abs(Math.sin(t * 13.5) * Math.cos(t * 5.2));
      rootY = Math.sin(t * 3.2) * 0.02;
      bodyPitch += 0.18;
      headPitch = -0.05;
      headYaw = Math.sin(t * 6.5) * 0.03;
      rArmX = -1.42 + Math.sin(t * 6.5) * 0.05;
      rArmZ = 0.25;
      lArmX = -0.45; lArmZ = -0.35;
      talkingVisible = true;
      talkingScale = [0.075 + syllable * 0.03, 0.015 + syllable * 0.075, 0.045];
      mouthMode = 'direct'; mouthY = 1 + syllable * 0.25;
    } else if (anim === 'listen_scan') {
      // BARU (Pesugihan EP03 S01): memindai arah suara yang tidak jelas
      // sumbernya — tegak, kepala berputar lambat lebar (±0,55 rad) ke kiri-
      // kanan, tangan kanan menadah di samping telinga, kepala miring
      // menyimak. Pasangan untuk rotY badan yang ikut berputar ke sumber.
      rootY = Math.sin(t * 1.6) * 0.012;
      bodyPitch += 0.05;
      headPitch = -0.05;
      headYaw = Math.sin(t * 0.9) * 0.55;
      headRoll = 0.12;
      rArmZ = -2.45 + Math.sin(t * 1.6) * 0.03;
      rArmX = -0.30;
      lArmX = 0.05; lArmZ = 0.30;
    } else if (anim === 'inspect_trace') {
      // BARU (Pesugihan EP03 S02/S06): merendah memeriksa tanda di tanah —
      // badan tertekuk dalam, satu kaki dominan tertekuk, tangan kanan turun
      // menyentuh tanah dan menelusuri pola melingkar pelan (lingkaran ->
      // panah -> garis), tangan kiri bertumpu di lutut, kepala menunduk
      // mengikuti telusuran. Hadapkan rotY ke titik tanda.
      rootY = -p.legLength * 0.34 * p.heightScale + Math.sin(t * 2.4) * 0.008;
      bodyPitch += 0.52;
      headPitch = 0.38;
      headYaw = Math.sin(t * 0.8) * 0.08;
      lLegX = -0.95; rLegX = -0.35;
      lArmX = -0.75; lArmZ = -0.05;
      rArmX = -0.55 + Math.sin(t * 2.0) * 0.05;
      rArmZ = 0.12 + Math.cos(t * 2.0) * 0.06;
    } else if (anim === 'hold_hand_point') {
      // BARU (Pesugihan EP03 S03): nenek menggenggam tangan anak (logika
      // 'hold_hand_l' persis, kompensasi proporsi yang sama) SEKALIGUS
      // menunjuk ladang dengan tangan luar — lengan kanan lurus ke depan
      // dengan gemetar halus tangan lansia. Nama berawalan hold_hand_
      // agar pemeriksaan kontak tangan validator ikut berlaku.
      const hs = p.heightScale;
      const lift = Math.max(0, 0.95 - hs);
      const innerX = -(0.38 + lift * 4.3);
      const innerZ = 0.30 + lift * 0.8;
      bodyPitch += 0.10 + Math.max(0, Math.min(hs, 0.91) - 0.72) * 0.8;
      headPitch -= 0.05;
      lArmX = innerX; lArmZ = -innerZ;
      // Lengan luar (kanan) diluruskan ke samping-depan, bukan lurus ke
      // kamera — kalau tidak, gestur menunjuk menyusut jadi kepalan di
      // samping pinggang saat dilihat dari depan (stills EP03 S03).
      rArmX = -1.62 + Math.sin(t * 9) * 0.012;
      rArmZ = -0.50;
    } else if (anim === 'kneel_read') {
      // BARU (Pesugihan EP03 S04): berlutut membaca buku di tanah — basis
      // 'kneel' tetapi badan condong ke buku, kepala MENUNDUK membaca
      // (kebalikan 'kneel' yang mendongak memohon), tangan kiri menahan
      // buku, tangan kanan membalik halaman berulang pelan. Posisikan
      // ±0,7 m dari buku agar tangan sungguh mencapai halaman.
      const sweep = Math.pow(0.5 + 0.5 * Math.sin(t * 1.8), 2);
      rootY = -p.legLength * 0.36 * p.heightScale + Math.sin(t * 2.4) * 0.008;
      bodyPitch += 0.30;
      headPitch = 0.44;
      headYaw = Math.sin(t * 1.1) * 0.07;
      lLegX = 1.35; rLegX = 1.35;
      lArmX = -0.85; lArmZ = -0.10;
      rArmX = -0.95 - sweep * 0.30;
      rArmZ = 0.25 - sweep * 0.45;
    } else if (anim === 'call_out') {
      // BARU (Pesugihan EP03 S05): memanggil ke ladang kosong — KEDUA tangan
      // menadah di samping mulut (corong suara) berdenyut menekankan. Dua
      // tangan dipakai karena selama scan 180° hadap berubah: lengan yang
      // menghadap kamera berganti, jadi satu tangan saja bisa hilang di
      // belakang badan (lengan satu ruas tanpa siku tidak bisa mencapai
      // mulut dari sisi belakang). Kepala memindai kiri-kanan; mulut bicara
      // PENUH dan lebih besar dari 'talk' (panggilan keras).
      const syllable = Math.abs(Math.sin(t * 13.5) * Math.cos(t * 5.2));
      const cup = Math.sin(t * 6.5) * 0.06;
      rootY = Math.sin(t * 2.4) * 0.015;
      bodyPitch += 0.08;
      headPitch = -0.10;
      headYaw = Math.sin(t * 1.1) * 0.45;
      // -2,05 rad mengangkat telapak ke atas bahu; Z ±0,55 menyerahkan
      // telapak ke depan mulut (bukan lurus ke depan ala zombie).
      lArmX = -2.05 - cup; lArmZ = -0.55;
      rArmX = -2.05 + cup; rArmZ = 0.55;
      talkingVisible = true;
      talkingScale = [0.085 + syllable * 0.035, 0.02 + syllable * 0.09, 0.045];
      mouthMode = 'direct'; mouthY = 1 + syllable * 0.3;
    } else if (anim === 'jamet_dance') {
      const beat = t * 8.5;
      rootY = Math.abs(Math.sin(beat)) * 0.11;
      bodyRoll = Math.sin(beat * 0.5) * 0.22;
      bodyPitch += 0.14 + Math.sin(beat) * 0.08;
      headPitch = Math.sin(beat) * 0.24;
      headYaw = Math.cos(beat * 0.5) * 0.25;
      headRoll = -Math.sin(beat * 0.5) * 0.18;
      lArmX = -1.15 + Math.sin(beat) * 0.45;
      rArmX = -1.15 - Math.sin(beat) * 0.45;
      lArmZ = 0.45 + Math.cos(beat * 0.5) * 0.25;
      rArmZ = -0.45 + Math.cos(beat * 0.5) * 0.25;
      lLegX = Math.sin(beat * 0.5) * 0.38;
      rLegX = -Math.sin(beat * 0.5) * 0.38;
      mouthMode = 'direct'; mouthY = 1.05;
    } else if (anim === 'talk') {
      const syllable = Math.abs(Math.sin(t * 13.5) * Math.cos(t * 5.2));
      talkingVisible = true;
      talkingScale = [0.075 + syllable * 0.03, 0.015 + syllable * 0.075, 0.045];
      mouthMode = 'direct'; mouthY = 1 + syllable * 0.25;
      rootY = Math.sin(t * 3.2) * 0.02;
      headPitch += Math.sin(t * 6.5) * 0.07;
      headYaw = Math.sin(t * 2.4) * 0.14;
      bodyRoll = Math.sin(t * 2.2) * 0.04;
      lArmX = -0.35 + Math.sin(t * 5.0) * 0.22;
      lArmZ = 0.32 + Math.cos(t * 4.2) * 0.12;
      rArmX = -0.35 + Math.cos(t * 4.8) * 0.22;
      rArmZ = -0.32 - Math.sin(t * 4.0) * 0.12;
    } else {
      mouthMode = 'lerp1';
      if (anim === 'idle') {
        rootY = Math.sin(t * 2.4) * 0.025;
        bodyPitch += Math.sin(t * 2.4) * 0.02;
        headYaw = Math.sin(t * 1.1) * 0.08;
        lArmZ = 0.14 + Math.sin(t * 2.4) * 0.03;
        rArmZ = -0.14 - Math.sin(t * 2.4) * 0.03;
      } else if (anim === 'walk') {
        const speed = cfg.age === 'tua' ? 4.2 : cfg.age === 'anak' ? 7.2 : 5.8;
        const swing = cfg.age === 'tua' ? 0.38 : 0.62;
        rootY = Math.abs(Math.sin(t * speed)) * 0.09;
        bodyRoll = Math.cos(t * speed) * 0.06;
        bodyPitch += 0.06;
        lLegX = Math.sin(t * speed) * swing;
        rLegX = -Math.sin(t * speed) * swing;
        lArmX = -Math.sin(t * speed) * (swing * 0.85);
        rArmX = Math.sin(t * speed) * (swing * 0.85);
        headYaw = Math.cos(t * speed) * 0.05;
      } else if (anim === 'run') {
        // Lari: ayunan kaki besar, badan condong, lengan memompa berlawanan kaki.
        // Kecepatan langkah terukur (validator sinematografi §14):
        // dewasa ±4,9 m/s, anak ±2,9 m/s, tua ±2,1 m/s (lari tergesa).
        // Pasangan hidup dari jarak tempuh per siklus = 4 × L × sin(swing),
        // L = (legLength + 0,12) × heightScale.
        const speed = cfg.age === 'tua' ? 6.4 : cfg.age === 'anak' ? 10.5 : 9.2;
        const swing = cfg.age === 'tua' ? 0.62 : 0.95;
        rootY = Math.abs(Math.sin(t * speed)) * 0.16 + 0.03;
        bodyRoll = Math.cos(t * speed) * 0.09;
        bodyPitch += 0.3;
        headPitch -= 0.14;
        lLegX = Math.sin(t * speed) * swing;
        rLegX = -Math.sin(t * speed) * swing;
        lArmX = -0.35 - Math.sin(t * speed) * (swing * 0.7);
        rArmX = -0.35 + Math.sin(t * speed) * (swing * 0.7);
        lArmZ = 0.1; rArmZ = -0.1;
        headYaw = Math.cos(t * speed) * 0.05;
      } else if (anim === 'wave') {
        rootY = Math.sin(t * 3) * 0.03;
        bodyRoll = -0.05;
        headYaw = 0.12;
        headPitch += Math.sin(t * 6) * 0.04;
        rArmZ = -2.55 + Math.sin(t * 7.5) * 0.35;
        rArmX = -0.2;
        lArmZ = 0.18;
      } else if (anim === 'jump') {
        const phase = (t * 4.2) % (Math.PI * 2);
        const h = Math.max(0, Math.sin(phase));
        rootY = h * 0.55;
        const inAir = h > 0.05;
        lArmZ = inAir ? 2.4 : 0.2;
        rArmZ = inAir ? -2.4 : -0.2;
        lLegX = inAir ? -0.35 : 0;
        rLegX = inAir ? 0.35 : 0;
        bodyPitch += inAir ? -0.08 : 0.12;
      }
      // mode tak dikenal: diam di pose dasar
    }

    // Lapisan ekspresi v4 (ditentukan SETELAH cabang animasi, seperti loop asalnya):
    if (cfg.expression === 'sad') tears = true;
    this._scared = cfg.expression === 'scared';
    if (this._scared) {
      headYaw += Math.sin(t * 28) * 0.03;
      bodyRoll += Math.cos(t * 24) * 0.015;
    }

    s.rootY = L(s.rootY, rootY, 0.18);
    s.bodyPitch = L(s.bodyPitch, bodyPitch, 0.15);
    s.bodyRoll = L(s.bodyRoll, bodyRoll, 0.15);
    s.headPitch = L(s.headPitch, headPitch, 0.15);
    s.headYaw = L(s.headYaw, headYaw, 0.15);
    s.headRoll = L(s.headRoll, headRoll, 0.15);
    s.lArmX = L(s.lArmX, lArmX, 0.18);
    s.lArmZ = L(s.lArmZ, lArmZ, 0.18);
    s.rArmX = L(s.rArmX, rArmX, 0.18);
    s.rArmZ = L(s.rArmZ, rArmZ, 0.18);
    s.lLegX = L(s.lLegX, lLegX, 0.18);
    s.rLegX = L(s.rLegX, rLegX, 0.18);

    const lidBase = cfg.expression === 'calm' ? 0.62 : cfg.expression === 'dry' ? 0.72 : 1.0; // 'calm'/'dry': kelopak setengah terpejam persisten, kedip menimpanya sesaat
    const blinkTarget = (t % 3.6) > 3.45 ? lidBase * 0.12 : lidBase;
    this.eyeY = L(this.eyeY, blinkTarget, 0.35);

    if (mouthMode === 'direct') this.mouthY = mouthY;
    else if (mouthMode === 'lerp1') this.mouthY = L(this.mouthY, 1, 0.25);

    this._talkingVisible = talkingVisible;
    this._talkingScale = talkingScale;
    this._tears = tears;
    this._tearT = t;
    this.applyState();
  }

  applyState() {
    const r = this.rig, s = this.s;
    if (!r || !s) return;
    r.root.position.y = s.rootY;
    r.bodyPivot.rotation.x = s.bodyPitch;
    r.bodyPivot.rotation.z = s.bodyRoll;
    r.headPivot.rotation.x = s.headPitch;
    r.headPivot.rotation.y = s.headYaw;
    r.headPivot.rotation.z = s.headRoll;
    r.leftArmPivot.rotation.x = s.lArmX;
    r.leftArmPivot.rotation.z = s.lArmZ;
    r.rightArmPivot.rotation.x = s.rArmX;
    r.rightArmPivot.rotation.z = s.rArmZ;
    r.leftLegPivot.rotation.x = s.lLegX;
    r.rightLegPivot.rotation.x = s.rLegX;
    if (r.leftEye) r.leftEye.scale.y = this.eyeY;
    if (r.rightEye) r.rightEye.scale.y = this.eyeY;
    r.mouthPivot.scale.y = this.mouthY;
    if (r.talkingMouth) {
      r.talkingMouth.visible = this._talkingVisible;
      if (this._talkingVisible) r.talkingMouth.scale.set(...this._talkingScale);
    }
    if (r.sweatDrop1 && r.sweatDrop2) {
      const showSweat = !!this._scared;
      r.sweatDrop1.visible = showSweat;
      r.sweatDrop2.visible = showSweat;
      if (showSweat) {
        r.sweatDrop1.position.y = 0.8 - ((this._tearT * 1.35) % 1) * 0.22;
        r.sweatDrop2.position.y = 0.74 - (((this._tearT * 1.35) + 0.5) % 1) * 0.2;
      }
    }
    if (r.leftTear && r.rightTear) {
      r.leftTear.visible = this._tears;
      r.rightTear.visible = this._tears;
      if (this._tears) {
        const drop = (this._tearT * 1.7) % 1;
        r.leftTear.position.y = 0.52 - drop * 0.25;
        r.rightTear.position.y = 0.52 - ((drop + 0.45) % 1) * 0.25;
      }
    }
  }
}
