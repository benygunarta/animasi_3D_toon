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
        1.6,
        2.5,
        10
      ],
      "target": [
        0.6,
        1.3,
        -2
      ]
    },
    {
      "time": 7,
      "pos": [
        1,
        2.3,
        8.4
      ],
      "target": [
        0.6,
        1.3,
        -2
      ]
    }
  ]
};
export default shot;
