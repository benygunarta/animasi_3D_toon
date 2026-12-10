// Sudut kamera "k13e1-s02-zoom" - Kamar 13 EP01 (satu sudut = satu file).
export const shot = {
  "time": 12.8,
  "end": 17,
  "preset": "dolly_zoom",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 12.8,
      "pos": [
        0.7,
        3.08,
        8.2
      ],
      "target": [
        -1.6,
        2.9,
        4.5
      ]
    },
    {
      "time": 17,
      "pos": [
        0.65,
        3.08,
        9.7
      ],
      "target": [
        -1.6,
        2.9,
        4.5
      ]
    }
  ],
  "fov": 45,
  "params": {
    "fovStart": 45,
    "fovEnd": 34
  }
};
export default shot;
