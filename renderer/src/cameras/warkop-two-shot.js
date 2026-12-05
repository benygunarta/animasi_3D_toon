// Sudut kamera "warkop-two-shot" — orbit pelan mengelilingi dua karakter yang saling berhadapan di warkop.
// Dipakai scenes/sample-warkop.json (shot 1, whip masuk).
export const shot = {
  time: 2.5,
  end: 6,
  preset: 'orbit_arc',
  transition: 'whip',
  params: { degrees: 24 },
  cameraKeyframes: [
    { time: 2.5, pos: [0.2, 1.9, 6.4], target: [0.1, 1.35, 0.2] },
    { time: 6, pos: [0.2, 1.9, 6.4], target: [0.1, 1.35, 0.2] },
  ],
};
export default shot;
