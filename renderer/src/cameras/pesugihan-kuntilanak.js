// Sudut kamera "pesugihan-kuntilanak" — dipakai oleh scenes/pesugihan-3d.json (shot 1).
// Ubah sudut ini di file ini saja; scene cukup menyebut namanya di array "shots".
export const shot = {
  "time": 5,
  "end": 10,
  "preset": "push_in",
  "transition": "cut",
  "cameraKeyframes": [
    {
      "time": 5,
      "pos": [
        -0.7,
        2.1,
        4.6
      ],
      "target": [
        -1.4,
        1.5,
        -2.5
      ]
    },
    {
      "time": 10,
      "pos": [
        -0.5,
        2,
        4.1
      ],
      "target": [
        -1.2,
        1.45,
        -2.3
      ]
    }
  ]
};
export default shot;
