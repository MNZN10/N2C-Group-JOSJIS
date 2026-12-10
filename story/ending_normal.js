window.storyRoutes = window.storyRoutes || {};

window.storyRoutes.ending_normal = [
  {
    type: "multiple-choice",
    bg: "museumdalam.webp",
    speaker: "Satya",
    text: "Ayo jawab kuis perjalanan ini!",
    char: "s.webp",
    expression: "semangat",
    quiz: {
      title: "Kuis perjalanan",
      question: "Wayang golek berasal dari negara mana?",
      options: [
        { id: "Indonesia", label: "Indonesia" },
        { id: "Malaysia", label: "Malaysia" },
        { id: "Bekasi", label: "Bekasi" }
      ],
      answerId: "Indonesia"
    }
  },
  {
    type: "matching",
    bg: "museumdalam.webp",
    matching: {
      title: "Cocokkan gambar",
      pairs: [
        { id: "circle", label: "Lingkaran", image: "mini_games/matching/circle.webp" },
        { id: "square", label: "Kotak", image: "mini_games/matching/square.webp" },
        { id: "sun", label: "Matahari", image: "mini_games/matching/sun.webp" },
        { id: "moon", label: "Bulan", image: "mini_games/matching/moon.webp" }
      ]
    }
  },
  {
    type: "connect",
    bg: "museumdalam.webp",
    speaker: "Satya",
    text: "Sekarang hubungkan setiap gambar dengan nama yang tepat!",
    char: "s.webp",
    expression: "semangat",
    connect: {
      title: "Hubungkan gambar dan nama",
      left: [
        { id: "sun", label: "Matahari" },
        { id: "moon", label: "Bulan" },
        { id: "tree", label: "Pohon" },
        { id: "boat", label: "Perahu" }
      ],
      right: [
        { id: "boat-image", label: "Perahu", image: "mini_games/connect/boat.webp" },
        { id: "tree-image", label: "Pohon", image: "mini_games/connect/tree.webp" },
        { id: "sun-image", label: "Matahari", image: "mini_games/connect/sun.webp" },
        { id: "moon-image", label: "Bulan", image: "mini_games/connect/moon.webp" }
      ],
      answers: {
        sun: "sun-image",
        moon: "moon-image",
        tree: "tree-image",
        boat: "boat-image"
      }
    }
  }
];
