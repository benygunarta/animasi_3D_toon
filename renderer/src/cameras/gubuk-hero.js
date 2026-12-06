// Sudut kamera "gubuk-hero" — preset Hero Low-Angle file sumber gubuk
// (pos -5.2,1.25,6.4 -> target 0.1,2.55,-0.2, fov 50) disesuaikan agar kedua
// karakter di depan tangga tetap di frame; push_in pelan. Dipakai scenes/sample-gubuk.json (shot 1).
export const shot = {
  time: 3,
  end: 6,
  preset: 'push_in',
  transition: 'whip',
  cameraKeyframes: [
    { time: 3, pos: [-4.4, 1.15, 9.2], target: [0.38, 1.7, 4.0], fov: 50 },
    { time: 6, pos: [-3.9, 1.1, 8.2], target: [0.38, 1.65, 4.0], fov: 50 },
  ],
};
export default shot;
