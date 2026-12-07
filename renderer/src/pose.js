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

    const blinkTarget = (t % 3.6) > 3.45 ? 0.12 : 1.0;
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
