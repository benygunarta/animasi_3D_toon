// Sudut kamera "gubuk-establishing" — preset Establishing file sumber gubuk
// (pos 8.2,4.3,9.6 -> target -0.35,1.95,0.15, fov 46) disesuaikan agar kedua
// karakter di tanah depan tangga ikut masuk frame; push_in pelan. Dipakai scenes/sample-gubuk.json (shot 0).
export const shot = {
  time: 0,
  end: 3,
  preset: 'push_in',
  transition: 'cut',
  cameraKeyframes: [
    { time: 0, pos: [7.6, 4.0, 12.2], target: [0.3, 1.7, 2.0], fov: 46 },
    { time: 3, pos: [7.0, 3.7, 11.0], target: [0.3, 1.7, 2.0], fov: 46 },
  ],
};
export default shot;
