// Sudut kamera "gubuk-dalam-wide" — preset Wide file sumber interior gubuk
// (pos 3.45,2.75,4.15 -> target -0.15,1.05,-0.25, fov 48) diskalakan 1,5 mengikuti
// skala set di lokasi gubuk-dalam; push_in pelan. Dipakai scenes/sample-gubuk-dalam.json (shot 0).
export const shot = {
  time: 0,
  end: 3,
  preset: 'push_in',
  transition: 'cut',
  cameraKeyframes: [
    { time: 0, pos: [6.2, 4.6, 7.4], target: [0.25, 1.6, 1.0], fov: 48 },
    { time: 3, pos: [5.6, 4.2, 6.7], target: [0.25, 1.6, 1.0], fov: 48 },
  ],
};
export default shot;
