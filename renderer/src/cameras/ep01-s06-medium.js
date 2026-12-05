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
        0.4,
        1.85,
        6.7
      ],
      "target": [
        -0.05,
        1.35,
        -1.65
      ]
    },
    {
      "time": 15,
      "pos": [
        0.2,
        1.8,
        6.1
      ],
      "target": [
        -0.05,
        1.35,
        -1.65
      ]
    }
  ]
};
export default shot;
