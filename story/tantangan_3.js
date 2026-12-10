window.storyRoutes = window.storyRoutes || {};

window.storyRoutes.tantangan_3 = [
  {
    speaker: "Bhuta",
    text: "Ini, Kuberikan kamu tiga alat dan bahan yang akan kamu perlukan untuk tantangan ini.",
    bg: "desanala.webp",
    char: "b.webp",
    expression: "marah bicara",
    bgm: null,
    position: "right",
    typing_speed: 32
  },
  {
    speaker: "Bhuta",
    text: "Kain, Lilin, dan Canting yaitu pena untuk mu membuat batik.",
    bg: "tigabendabatik.webp",
    char: "b.webp",
    expression: "marah bicara",
    bgm: null,
    position: "right",
    typing_speed: 32
  },
  {
    type: "narration",
    bg: "tigabendabatik.webp",
    bgm: "audio/music/fun1.ogg",
    text: "Satya diberi Kain, Lilin, dan Canting untuk membuat batik namun satya mendapatkan sebuah masalah..."
  },
  {
    speaker: "Satya",
    text: "Aduh... bagaimana membuat batik dengan benda padat ini?",
    char: "sb.webp",
    expression: "pusing",
    bg: "desanala.webp",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "OH iya, aku pernah belajar tentang sifat zat di sekolah.",
    char: "sb.webp",
    expression: "kaget",
    bg: "desanala.webp",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "bantu aku mengubah wujud benda padat ini menjadi benda cair.",
    char: "sb.webp",
    expression: "semangat",
    bg: "desanala.webp",
    typing_speed: 32
  },
  {
    type: "combine",
    bgm: "audio/music/fun1.ogg",
    bg: "desanala.webp",
    combine: {
      question: "Buatlah kombinasi yang cocok!",
      sourceImage: "mini_games/combine/balok lilin.webp",
      answerId: "api",
      options: [
        {
          id: "angin",
          label: "Angin",
          image: "mini_games/combine/angin.webp",
          resultImage: "mini_games/combine/balok lilin.webp",
          resultText: "balok lilin tidak berubah"
        },
        {
          id: "air",
          label: "Air",
          image: "mini_games/combine/air.webp",
          resultImage: "mini_games/combine/balok lilin.webp",
          resultText: "lilin terbuat dari minyak, tidak bisa dicampur dengan air"
        },
        {
          id: "api",
          label: "Api",
          image: "mini_games/combine/api.webp",
          resultImage: "mini_games/combine/lilin leleh.webp",
          resultText: "lilin berhasil meleleh"
        }
      ]
    }
  },
  {
    type: "narration",
    bg: "sifatzat.webp",
    bgm: null,
    achievement: "Change of State.webp",
    sfxa: "audio/sfx/a.ogg"
  }
];
