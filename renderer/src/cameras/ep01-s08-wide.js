// Sudut kamera "ep01-s08-wide" — dipakai scenes/ep01 (satu sudut = satu file).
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
        1.4,
        2.4,
        9.2
      ],
      "target": [
        0,
        1.3,
        -2
      ]
    },
    {
      "time": 7,
      "pos": [
        0.9,
        2.2,
        7.8
      ],
      "target": [
        0,
        1.3,
        -2
      ]
    }
  ]
};
export default shot;
