// Sudut kamera "ep01-s05-wide" — dipakai scenes/ep01 (satu sudut = satu file).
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
        2.2,
        7.6
      ],
      "target": [
        -0.1,
        1.55,
        -2.9
      ]
    },
    {
      "time": 7,
      "pos": [
        0.05,
        2.1,
        6.9
      ],
      "target": [
        -0.1,
        1.55,
        -2.9
      ]
    }
  ]
};
export default shot;
