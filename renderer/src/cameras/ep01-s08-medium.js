// Sudut kamera "ep01-s08-medium" — dipakai scenes/ep01 (satu sudut = satu file).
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
        1.5,
        2,
        5.4
      ],
      "target": [
        0.9,
        1.4,
        0.8
      ]
    },
    {
      "time": 15,
      "pos": [
        1.1,
        1.9,
        4.6
      ],
      "target": [
        0.9,
        1.4,
        0.8
      ]
    }
  ]
};
export default shot;
