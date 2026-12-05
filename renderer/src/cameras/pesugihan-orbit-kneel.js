// Sudut kamera "pesugihan-orbit-kneel" — dipakai oleh scenes/pesugihan-3d.json (shot 2).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 10,
  "end": 15,
  "preset": "push_in",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 10,
      "pos": [
        2.4,
        2.2,
        7
      ],
      "target": [
        0.9,
        1.3,
        0.8
      ]
    },
    {
      "time": 15,
      "pos": [
        2.1,
        2.1,
        6.6
      ],
      "target": [
        0.9,
        1.25,
        0.8
      ]
    }
  ]
};
export default shot;
