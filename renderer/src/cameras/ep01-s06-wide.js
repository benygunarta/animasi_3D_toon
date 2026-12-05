// Sudut kamera "ep01-s06-wide" — dipakai scenes/ep01 (satu sudut = satu file).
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
        0.35,
        1.95,
        6.8
      ],
      "target": [
        0.15,
        1.35,
        -1.65
      ]
    },
    {
      "time": 7,
      "pos": [
        0.1,
        1.9,
        6
      ],
      "target": [
        0.15,
        1.35,
        -1.65
      ]
    }
  ]
};
export default shot;
