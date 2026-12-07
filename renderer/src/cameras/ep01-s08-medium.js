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
        -1.7,
        2,
        7
      ],
      "target": [
        0.05,
        1.55,
        -2
      ]
    },
    {
      "time": 15,
      "pos": [
        -1.55,
        1.95,
        6.5
      ],
      "target": [
        0.05,
        1.55,
        -2
      ]
    }
  ]
};
export default shot;
