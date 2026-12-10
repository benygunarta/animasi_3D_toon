// Sudut kamera "k13e2-s07-close" - Kamar 13 EP02 (satu sudut = satu file).
export const shot = {
  "time": 7,
  "end": 14,
  "preset": "orbit_arc",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 7,
      "pos": [
        1.9,
        2.75,
        1.9
      ],
      "target": [
        -1.2,
        2.2,
        0.9
      ]
    },
    {
      "time": 14,
      "pos": [
        1.75,
        2.7,
        1.7
      ],
      "target": [
        -1.2,
        2.2,
        0.9
      ]
    }
  ],
  "fov": 50,
  "params": {
    "degrees": 6
  }
};
export default shot;
