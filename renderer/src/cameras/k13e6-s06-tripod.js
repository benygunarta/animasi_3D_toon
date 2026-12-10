// Sudut kamera "k13e6-s06-tripod" - Kamar 13 EP06 (satu sudut = satu file).
export const shot = {
  "time": 10,
  "end": 14,
  "preset": "handheld",
  "transition": "whip",
  "cameraKeyframes": [
    {
      "time": 10,
      "pos": [
        0.3,
        2.3,
        1.9
      ],
      "target": [
        -1.15,
        1.2,
        -0.35
      ]
    },
    {
      "time": 14,
      "pos": [
        0.38,
        2.26,
        1.82
      ],
      "target": [
        -1.15,
        1.2,
        -0.35
      ]
    }
  ],
  "fov": 50,
  "params": {
    "shake": 0.16
  }
};
export default shot;
