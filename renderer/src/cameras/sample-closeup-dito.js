// Sudut kamera "sample-closeup-dito" — dipakai oleh scenes/sample.json (shot 1).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 2,
  "end": 4.2,
  "preset": "handheld",
  "transition": "whip",
  "params": {
    "shake": 0.012
  },
  "cameraKeyframes": [
    {
      "time": 2,
      "pos": [
        1.85,
        2,
        2.6
      ],
      "target": [
        0.92,
        1.72,
        -0.68
      ]
    },
    {
      "time": 4.2,
      "pos": [
        1.6,
        1.95,
        2.2
      ],
      "target": [
        0.92,
        1.7,
        -0.7
      ]
    }
  ]
};
export default shot;
