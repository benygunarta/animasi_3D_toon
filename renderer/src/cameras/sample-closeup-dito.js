// Sudut kamera "sample-closeup-dito" — close-up handheld saat Dito bicara ke Maya.
// Dito kini berhadapan ke Maya (rotY ±-1.4), jadi kamera ditaruh di depan-kiri wajahnya
// (arah hadap Dito), bukan lagi dari depan selatan. Dipakai oleh scenes/sample.json (shot 1).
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
        -1.55,
        1.95,
        0.55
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
        -1.2,
        1.9,
        0.15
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
