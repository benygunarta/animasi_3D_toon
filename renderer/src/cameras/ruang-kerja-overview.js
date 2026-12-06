// Sudut kamera "ruang-kerja-overview" — establishing seluruh ruang (preset overview file sumber, disesuaikan skala set 1.35), push-in pelan. Dipakai scenes/sample-ruang-kerja.json (shot 0).
export const shot = {
  time: 0,
  end: 3,
  preset: 'push_in',
  transition: 'cut',
  cameraKeyframes: [
    { time: 0, pos: [8.6, 5.9, 11.2], target: [0, 1.2, 0.3], fov: 46 },
    { time: 3, pos: [8.0, 5.5, 10.4], target: [0, 1.2, 0.3], fov: 46 },
  ],
};
export default shot;
