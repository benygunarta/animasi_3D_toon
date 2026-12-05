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
        0.35,
        2,
        7.2
      ],
      "target": [
        -0.1,
        1.25,
        -1.1
      ]
    },
    {
      "time": 7,
      "pos": [
        0.1,
        1.9,
        6.4
      ],
      "target": [
        -0.1,
        1.25,
        -1.1
      ]
    }
  ]
};
export default shot;
