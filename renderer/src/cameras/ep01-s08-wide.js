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
        0.25,
        2.15,
        7.4
      ],
      "target": [
        0.1,
        1.55,
        -1.9
      ]
    },
    {
      "time": 7,
      "pos": [
        0.1,
        2.05,
        6.8
      ],
      "target": [
        0.1,
        1.55,
        -1.9
      ]
    }
  ]
};
export default shot;
