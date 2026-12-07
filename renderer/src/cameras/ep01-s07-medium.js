// Sudut kamera "ep01-s07-medium" — dipakai scenes/ep01 (satu sudut = satu file).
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
        -2.6,
        2,
        6
      ],
      "target": [
        -1.4,
        1.6,
        -2.1
      ]
    },
    {
      "time": 15,
      "pos": [
        -2.45,
        1.95,
        5.6
      ],
      "target": [
        -1.4,
        1.6,
        -2.1
      ]
    }
  ]
};
export default shot;
