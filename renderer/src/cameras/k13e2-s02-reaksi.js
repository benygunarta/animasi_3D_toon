// Sudut kamera "k13e2-s02-reaksi" - Kamar 13 EP02 (satu sudut = satu file).
export const shot = {
  "time": 3.4,
  "end": 7.88,
  "preset": "orbit_arc",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 3.4,
      "pos": [
        1.6,
        3.08,
        2.2
      ],
      "target": [
        -0.15,
        2.8,
        -0.54
      ]
    },
    {
      "time": 7.88,
      "pos": [
        1.5,
        3.08,
        2.05
      ],
      "target": [
        -0.15,
        2.8,
        -0.54
      ]
    }
  ],
  "fov": 55,
  "params": {
    "degrees": 6
  }
};
export default shot;
