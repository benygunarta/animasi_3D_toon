// Sudut kamera "sit-closeup-dito" — dipakai oleh scenes/sample-sit.json (shot 1).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 2,
  "end": 4,
  "preset": "handheld",
  "transition": "whip",
  "params": {
    "shake": 0.012
  },
  "cameraKeyframes": [
    {
      "time": 2,
      "pos": [
        2.3,
        2,
        2.7
      ],
      "target": [
        1.45,
        1.7,
        0.3
      ]
    },
    {
      "time": 4,
      "pos": [
        2.05,
        1.95,
        2.35
      ],
      "target": [
        1.45,
        1.7,
        0.3
      ]
    }
  ]
};
export default shot;
