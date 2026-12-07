// Sudut kamera "ep01-s07-wide" — dipakai scenes/ep01 (satu sudut = satu file).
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
        2.05,
        7.2
      ],
      "target": [
        -0.2,
        1.5,
        -1.2
      ]
    },
    {
      "time": 7,
      "pos": [
        0.05,
        1.95,
        6.6
      ],
      "target": [
        -0.2,
        1.5,
        -1.2
      ]
    }
  ]
};
export default shot;
