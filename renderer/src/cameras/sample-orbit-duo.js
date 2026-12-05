// Sudut kamera "sample-orbit-duo" — dipakai oleh scenes/sample.json (shot 2).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 4.2,
  "end": 6,
  "preset": "orbit_arc",
  "transition": "whip",
  "params": {
    "degrees": 32
  },
  "cameraKeyframes": [
    {
      "time": 4.2,
      "pos": [
        0.1,
        1.85,
        5.6
      ],
      "target": [
        0,
        1.35,
        -1.1
      ]
    },
    {
      "time": 6,
      "pos": [
        0.1,
        1.85,
        5.6
      ],
      "target": [
        0,
        1.35,
        -1.1
      ]
    }
  ]
};
export default shot;
