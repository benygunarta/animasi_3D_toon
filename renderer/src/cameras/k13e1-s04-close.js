// Sudut kamera "k13e1-s04-close" - Kamar 13 EP01 (satu sudut = satu file).
export const shot = {
  "time": 8,
  "end": 18,
  "preset": "orbit_arc",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 8,
      "pos": [
        2,
        2.7,
        2.85
      ],
      "target": [
        -1.45,
        2.15,
        0.95
      ]
    },
    {
      "time": 18,
      "pos": [
        1.85,
        2.62,
        2.6
      ],
      "target": [
        -1.45,
        2.15,
        0.95
      ]
    }
  ],
  "fov": 48,
  "params": {
    "degrees": 8
  }
};
export default shot;
