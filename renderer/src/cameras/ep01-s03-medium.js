// Sudut kamera "ep01-s03-medium" — dipakai scenes/ep01 (satu sudut = satu file).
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
        0.5,
        1.8,
        6.6
      ],
      "target": [
        -0.1,
        1.3,
        -1.1
      ]
    },
    {
      "time": 15,
      "pos": [
        0.3,
        1.75,
        5.9
      ],
      "target": [
        -0.1,
        1.3,
        -1.1
      ]
    }
  ]
};
export default shot;
