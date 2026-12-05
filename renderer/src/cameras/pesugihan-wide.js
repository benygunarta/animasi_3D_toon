// Sudut kamera "pesugihan-wide" — dipakai oleh scenes/pesugihan-3d.json (shot 0).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 0,
  "end": 5,
  "preset": "push_in",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 0,
      "pos": [
        1.5,
        2.6,
        9.2
      ],
      "target": [
        0.6,
        1.3,
        -2.2
      ]
    },
    {
      "time": 5,
      "pos": [
        1,
        2.2,
        7.4
      ],
      "target": [
        0.5,
        1.2,
        -2.5
      ]
    }
  ]
};
export default shot;
