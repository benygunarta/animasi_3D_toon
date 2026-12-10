// Sudut kamera "k13e10-s02-morning" - Kamar 13 EP10 (satu sudut = satu file).
export const shot = {
  "time": 0,
  "end": 17,
  "preset": "orbit_arc",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 0,
      "pos": [
        -2.3,
        3.3,
        -1.6
      ],
      "target": [
        0.3,
        2.1,
        1.4
      ]
    },
    {
      "time": 17,
      "pos": [
        -2.2,
        3.26,
        -1.5
      ],
      "target": [
        0.3,
        2.1,
        1.4
      ]
    }
  ],
  "fov": 58,
  "params": {
    "degrees": 24
  }
};
export default shot;
