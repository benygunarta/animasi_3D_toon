// Sudut kamera "ep01-s06-medium" — dipakai scenes/ep01 (satu sudut = satu file).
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
        -0.35,
        1.95,
        5.8
      ],
      "target": [
        0.1,
        1.6,
        -3.8
      ]
    },
    {
      "time": 15,
      "pos": [
        -0.2,
        1.9,
        5.4
      ],
      "target": [
        0.1,
        1.6,
        -3.8
      ]
    }
  ]
};
export default shot;
