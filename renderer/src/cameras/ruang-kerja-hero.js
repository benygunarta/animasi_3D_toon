// Sudut kamera "ruang-kerja-hero" — hero low-angle (preset hero file sumber, target disesuaikan ke dua karakter). Dipakai scenes/sample-ruang-kerja.json (shot 1).
export const shot = {
  time: 3,
  end: 6,
  preset: 'push_in',
  transition: 'whip',
  cameraKeyframes: [
    { time: 3, pos: [3.4, 1.8, 7.4], target: [0, 1.35, 1.2], fov: 42 },
    { time: 6, pos: [3.0, 1.7, 6.6], target: [0, 1.35, 1.2], fov: 42 },
  ],
};
export default shot;
