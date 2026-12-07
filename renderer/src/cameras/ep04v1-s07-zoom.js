// Sudut kamera "ep04v1-s07-zoom" — EP04 narasi final (satu sudut = satu file).
export const shot = {
  "time": 1.58,
  "end": 3.9,
  "preset": "dolly_zoom",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 1.58,
      "pos": [
        -3.3,
        3.47,
        5.05
      ],
      "target": [
        -0.95,
        2.05,
        -0.45
      ]
    },
    {
      "time": 3.9,
      "pos": [
        -2.85,
        3.35,
        4.55
      ],
      "target": [
        -1,
        2.15,
        -0.5
      ]
    }
  ],
  "params": {
    "fovStart": 45,
    "fovEnd": 33
  }
};
export default shot;
