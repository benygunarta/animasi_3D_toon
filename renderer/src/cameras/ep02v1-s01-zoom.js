// Sudut kamera "ep02v1-s01-zoom" — EP02 narasi final (satu sudut = satu file).
export const shot = {
  "time": 3.2,
  "end": 6.82,
  "preset": "dolly_zoom",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 3.2,
      "pos": [
        0.22,
        2.1,
        7.3
      ],
      "target": [
        -0.1,
        1.55,
        -2.8
      ]
    },
    {
      "time": 6.82,
      "pos": [
        0.1,
        2.82,
        5
      ],
      "target": [
        0,
        2.5,
        -3
      ]
    }
  ],
  "params": {
    "fovStart": 45,
    "fovEnd": 32
  }
};
export default shot;
