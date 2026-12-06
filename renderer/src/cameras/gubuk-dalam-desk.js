// Sudut kamera "gubuk-dalam-desk" — preset Desk file sumber interior gubuk
// (pos -0.35,1.52,1.32 -> target -1.42,0.88,0.15, fov 38) diskalakan 1,5;
// push_in pelan ke meja kerja (buku, surat bersegel, lentera). Dipakai scenes/sample-gubuk-dalam.json (shot 1).
export const shot = {
  time: 3,
  end: 6,
  preset: 'push_in',
  transition: 'cut',
  cameraKeyframes: [
    { time: 3, pos: [-0.5, 2.4, 2.2], target: [-2.13, 1.35, 0.22], fov: 38 },
    { time: 6, pos: [-0.9, 2.2, 1.8], target: [-2.13, 1.32, 0.22], fov: 38 },
  ],
};
export default shot;
