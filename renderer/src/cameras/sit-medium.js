// Sudut kamera "sit-medium" — dipakai oleh scenes/sample-sit.json (shot 0).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 0,
  "end": 2,
  "preset": "push_in",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 0,
      "pos": [
        2.3,
        1.9,
        5.4
      ],
      "target": [
        0.65,
        1.05,
        -0.5
      ]
    },
    {
      "time": 2,
      "pos": [
        2.22,
        1.85,
        5.15
      ],
      "target": [
        0.65,
        1.05,
        -0.5
      ]
    }
  ]
};
export default shot;
