// Sudut kamera "ep01-s04-ghost" — dipakai scenes/ep01 (satu sudut = satu file).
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
        -0.75,
        1.95,
        3.4
      ],
      "target": [
        -1.3,
        1.6,
        -2.6
      ]
    },
    {
      "time": 15,
      "pos": [
        -0.65,
        1.9,
        3
      ],
      "target": [
        -1.3,
        1.6,
        -2.6
      ]
    }
  ]
};
export default shot;
