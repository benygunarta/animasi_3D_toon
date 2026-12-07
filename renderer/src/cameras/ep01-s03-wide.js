// Sudut kamera "ep01-s03-wide" — dipakai scenes/ep01 (satu sudut = satu file).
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
        0.5,
        2.1,
        7.1
      ],
      "target": [
        -0.05,
        1.55,
        -3.7
      ]
    },
    {
      "time": 7,
      "pos": [
        0.3,
        2,
        6.5
      ],
      "target": [
        -0.05,
        1.55,
        -3.7
      ]
    }
  ]
};
export default shot;
