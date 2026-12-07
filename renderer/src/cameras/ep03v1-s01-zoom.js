// Sudut kamera "ep03v1-s01-zoom" — EP03 narasi final (satu sudut = satu file).
export const shot = {
  "time": 2.2,
  "end": 5.6,
  "preset": "dolly_zoom",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 2.2,
      "pos": [
        1.25,
        2.1,
        7.1
      ],
      "target": [
        0.45,
        1.7,
        1.9
      ]
    },
    {
      "time": 5.6,
      "pos": [
        0.3,
        2.62,
        6.6
      ],
      "target": [
        0.45,
        2.45,
        1.9
      ]
    }
  ],
  "params": {
    "fovStart": 45,
    "fovEnd": 34
  }
};
export default shot;
