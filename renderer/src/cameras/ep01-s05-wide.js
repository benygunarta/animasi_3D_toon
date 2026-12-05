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
        0.4,
        2.5,
        9.4
      ],
      "target": [
        -0.3,
        1.3,
        -3
      ]
    },
    {
      "time": 7,
      "pos": [
        0,
        2.3,
        8
      ],
      "target": [
        -0.3,
        1.3,
        -3
      ]
    }
  ]
};
export default shot;
