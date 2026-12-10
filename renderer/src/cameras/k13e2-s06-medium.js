// Sudut kamera "k13e2-s06-medium" - Kamar 13 EP02 (satu sudut = satu file).
export const shot = {
  "time": 6.9,
  "end": 12.9,
  "preset": "orbit_arc",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 6.9,
      "pos": [
        1.35,
        2.85,
        2.5
      ],
      "target": [
        0.5,
        2.45,
        -0.55
      ]
    },
    {
      "time": 12.9,
      "pos": [
        1.25,
        2.8,
        2.35
      ],
      "target": [
        0.5,
        2.45,
        -0.55
      ]
    }
  ],
  "fov": 48,
  "params": {
    "degrees": 4
  }
};
export default shot;
