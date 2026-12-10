// Sudut kamera "k13e3-s06-zoom" - Kamar 13 EP03 (satu sudut = satu file).
export const shot = {
  "time": 3.59,
  "end": 16,
  "preset": "dolly_zoom",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 3.59,
      "pos": [
        0.5,
        3.08,
        3.6
      ],
      "target": [
        0.55,
        2.9,
        -1.05
      ]
    },
    {
      "time": 16,
      "pos": [
        0,
        3.08,
        2.6
      ],
      "target": [
        0.55,
        2.9,
        -1.05
      ]
    }
  ],
  "fov": 45,
  "params": {
    "fovStart": 45,
    "fovEnd": 32
  }
};
export default shot;
