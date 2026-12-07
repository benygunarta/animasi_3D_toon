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
        0.25,
        2.1,
        6.9
      ],
      "target": [
        0,
        1.55,
        -3.8
      ]
    },
    {
      "time": 7,
      "pos": [
        0.05,
        2,
        6.3
      ],
      "target": [
        0,
        1.55,
        -3.8
      ]
    }
  ]
};
export default shot;
