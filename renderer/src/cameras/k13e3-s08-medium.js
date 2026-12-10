// Sudut kamera "k13e3-s08-medium" - Kamar 13 EP03 (satu sudut = satu file).
export const shot = {
  "time": 7.4,
  "end": 14.7,
  "preset": "orbit_arc",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 7.4,
      "pos": [
        1.35,
        2.85,
        2.5
      ],
      "target": [
        0.1,
        2.35,
        -0.55
      ]
    },
    {
      "time": 14.7,
      "pos": [
        1.25,
        2.8,
        2.35
      ],
      "target": [
        0.1,
        2.35,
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
