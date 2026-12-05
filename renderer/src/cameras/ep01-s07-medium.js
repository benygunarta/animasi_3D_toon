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
        1.6,
        2,
        5.2
      ],
      "target": [
        0.1,
        1.4,
        -0.8
      ]
    },
    {
      "time": 15,
      "pos": [
        1.2,
        1.9,
        4.4
      ],
      "target": [
        0.1,
        1.4,
        -0.8
      ]
    }
  ]
};
export default shot;
