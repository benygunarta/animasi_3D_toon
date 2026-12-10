// Sudut kamera "k13e3-s03-wide" - Kamar 13 EP03 (satu sudut = satu file).
export const shot = {
  "time": 0,
  "end": 10.5,
  "preset": "orbit_arc",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 0,
      "pos": [
        2.9,
        3.25,
        9.9
      ],
      "target": [
        -0.35,
        2.05,
        4.35
      ]
    },
    {
      "time": 10.5,
      "pos": [
        2.75,
        3.18,
        9.65
      ],
      "target": [
        -0.35,
        2.05,
        4.35
      ]
    }
  ],
  "fov": 55,
  "params": {
    "degrees": 6
  }
};
export default shot;
