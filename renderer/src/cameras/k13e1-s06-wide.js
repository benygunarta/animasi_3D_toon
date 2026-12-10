// Sudut kamera "k13e1-s06-wide" - Kamar 13 EP01 (satu sudut = satu file).
export const shot = {
  "time": 0,
  "end": 5,
  "preset": "crane",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 0,
      "pos": [
        -2.25,
        2.75,
        2.7
      ],
      "target": [
        0.6,
        2.45,
        -0.55
      ]
    },
    {
      "time": 5,
      "pos": [
        -2.1,
        2.6,
        2.5
      ],
      "target": [
        0.6,
        2.45,
        -0.55
      ]
    }
  ],
  "fov": 55,
  "params": {
    "rise": -0.2
  }
};
export default shot;
