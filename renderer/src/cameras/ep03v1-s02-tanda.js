// Sudut kamera "ep03v1-s02-tanda" — EP03 narasi final (satu sudut = satu file).
export const shot = {
  "time": 4,
  "end": 9.3,
  "preset": "dolly_zoom",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 4,
      "pos": [
        4.4,
        5.15,
        3.15
      ],
      "target": [
        0.5,
        1.15,
        -1.15
      ]
    },
    {
      "time": 9.3,
      "pos": [
        4.05,
        4.85,
        2.9
      ],
      "target": [
        0.68,
        0.95,
        -1.18
      ]
    }
  ],
  "params": {
    "fovStart": 45,
    "fovEnd": 38
  },
  "framing": "feet",
  "subject": 0
};
export default shot;
