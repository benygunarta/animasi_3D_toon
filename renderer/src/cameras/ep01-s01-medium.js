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
        0.85,
        1.9,
        5.9
      ],
      "target": [
        1.1,
        1.55,
        -0.5
      ]
    },
    {
      "time": 15,
      "pos": [
        1,
        1.85,
        5.4
      ],
      "target": [
        1.1,
        1.55,
        -0.5
      ]
    }
  ]
};
export default shot;
