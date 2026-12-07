// Sudut kamera "ep01-s02-medium" — dipakai scenes/ep01 (satu sudut = satu file).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 7,
  "end": 15,
  "preset": "push_in",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 7,
      "pos": [
        -0.55,
        1.95,
        6
      ],
      "target": [
        0.1,
        1.6,
        -3.7
      ]
    },
    {
      "time": 15,
      "pos": [
        -0.4,
        1.9,
        5.6
      ],
      "target": [
        0.1,
        1.6,
        -3.7
      ]
    }
  ]
};
export default shot;
