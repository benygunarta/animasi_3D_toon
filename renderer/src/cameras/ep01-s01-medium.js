// Sudut kamera "ep01-s01-medium" — dipakai scenes/ep01 (satu sudut = satu file).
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
        1.4,
        2,
        4.8
      ],
      "target": [
        1.4,
        1.35,
        1.1
      ]
    },
    {
      "time": 15,
      "pos": [
        1.2,
        1.9,
        4.1
      ],
      "target": [
        1.4,
        1.35,
        1.1
      ]
    }
  ]
};
export default shot;
