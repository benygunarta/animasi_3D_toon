// Sudut kamera "sample-wide" — dipakai oleh scenes/sample.json (shot 0).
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
        0.25,
        1.75,
        6.9
      ],
      "target": [
        0.1,
        1.2,
        -1.1
      ]
    },
    {
      "time": 2,
      "pos": [
        0.45,
        1.7,
        6.2
      ],
      "target": [
        0.15,
        1.2,
        -1.1
      ]
    }
  ]
};
export default shot;
