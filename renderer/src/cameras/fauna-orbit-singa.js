// Sudut kamera "fauna-orbit-singa" — dipakai oleh scenes/sample-fauna.json (shot 1).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 2.5,
  "end": 5,
  "preset": "orbit_arc",
  "transition": "whip",
  "params": {
    "degrees": 40
  },
  "cameraKeyframes": [
    {
      "time": 2.5,
      "pos": [
        2.6,
        2.1,
        7.6
      ],
      "target": [
        -0.7,
        1.3,
        1.3
      ]
    },
    {
      "time": 5,
      "pos": [
        2.6,
        2.1,
        7.6
      ],
      "target": [
        -0.7,
        1.3,
        1.3
      ]
    }
  ]
};
export default shot;
