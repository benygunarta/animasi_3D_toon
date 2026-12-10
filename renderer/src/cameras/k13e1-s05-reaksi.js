// Sudut kamera "k13e1-s05-reaksi" - Kamar 13 EP01 (satu sudut = satu file).
export const shot = {
  "time": 6,
  "end": 16,
  "preset": "orbit_arc",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 6,
      "pos": [
        1.6,
        3.08,
        2.2
      ],
      "target": [
        -1.15,
        2.8,
        1.85
      ]
    },
    {
      "time": 16,
      "pos": [
        1.5,
        3.08,
        2.05
      ],
      "target": [
        -1.15,
        2.8,
        1.85
      ]
    }
  ],
  "fov": 55,
  "params": {
    "degrees": 6
  }
};
export default shot;
