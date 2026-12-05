// Sudut kamera "ep01-s05-medium" — dipakai scenes/ep01 (satu sudut = satu file).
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
        0.6,
        2.1,
        5.2
      ],
      "target": [
        -0.3,
        1.4,
        -3
      ]
    },
    {
      "time": 15,
      "pos": [
        0.3,
        2,
        4.6
      ],
      "target": [
        -0.3,
        1.4,
        -3
      ]
    }
  ]
};
export default shot;
