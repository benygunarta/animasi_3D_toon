// Sudut kamera "ep01-s02-wide" — dipakai scenes/ep01 (satu sudut = satu file).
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
        0.6,
        2.4,
        9.6
      ],
      "target": [
        -0.4,
        1.3,
        -1.9
      ]
    },
    {
      "time": 7,
      "pos": [
        0.3,
        2.25,
        8.6
      ],
      "target": [
        -0.4,
        1.3,
        -1.9
      ]
    }
  ]
};
export default shot;
