// Sudut kamera "ep01-s01-wide" — dipakai scenes/ep01 (satu sudut = satu file).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 0,
  "end": 7,
  "preset": "push_in",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 0,
      "pos": [
        -0.35,
        2.05,
        8
      ],
      "target": [
        0,
        1.5,
        0.1
      ]
    },
    {
      "time": 7,
      "pos": [
        -0.1,
        1.95,
        7.4
      ],
      "target": [
        0,
        1.5,
        0.1
      ]
    }
  ]
};
export default shot;
