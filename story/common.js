window.storyRoutes = window.storyRoutes || {};

window.storyRoutes.common = [
  {
    type: "narration",
    bg: "bgschool.webp",
    text: "Satya pun tiba di sekolahnya dengan perasaan senang dan lega karena berhasil sampai tepat waktu.",
    bgm: "audio/music/common.ogg"
  },
  {
    speaker: "Satya",
    text: "huhhh akhirnya sampai juga",
    bg: "bgschool.webp",
    char: "s.webp",
    expression: "bahagia",
    typing_speed: 38
  },
  {
    speaker: "Satya",
    text: "Rekor ku minggu ini tidak terlambat sebanyak dua kali !!",
    bg: "bgschool.webp",
    char: "s.webp",
    expression: "bahagia",
    typing_speed: 38
  },
  {
    speaker: "Satya",
    text: "Sekarang tinggal menunggu Bus yang akan menjemput siswa siswi ke museum.",
    bg: "bgschool.webp",
    char: "s.webp",
    expression: "bicara",
    typing_speed: 38
  },
  {
    speaker: "Satya",
    text: "Kapan bus itu tiba ya?",
    bg: "bgschool.webp",
    char: "s.webp",
    expression: "nanya",
    typing_speed: 32
  },
  {
    type: "narration",
    bg: "bus_datang.webp",
    text: "Bus yang akan mengantar anak-anak sekolah pergi study tour pun tiba.",
    sfx: "audio/sfx/bus_tiba.ogg"
  },
  {
    speaker: "Satya",
    text: "YEAY BUSNYA SUDAH TIBA!! WAKTUNYA BERANGKAT!!",
    bg: "bgschool.webp",
    char: "s.webp",
    expression: "bahagia",
    typing_speed: 48
  },
  {
    type: "narration",
    bg: "busdijalan.webp",
    sfx: "audio/sfx/jalan raya.ogg",
    text: "Bus pun berangkat membawa rombongan anak-anak sekolah menuju museum sejarah."
  },
  {
    type: "narration",
    bg: "museumluar.webp",
    text: "Setelah menempuh perjalanan yang cukup panjang, bus pun tiba di museum sejarah dengan membawa rombongan dari sekolah satya.",
    sfx: "audio/sfx/bus_tiba.ogg",
    brightness: 1.25
  },
  {
    speaker: "Satya",
    text: "Wahh besar sekali museum ini, aku penasaran dengan isi di dalamnya.",
    bg: "museumluar.webp",
    char: "s.webp",
    expression: "wow",
    typing_speed: 48
  },
  {
    type: "narration",
    bg: "museumdalam.webp",
    text: "Setelah semua anak-anak turun dari bus, mereka pun antusias untuk memasuki museum sejarah yang besar itu. Satya pun ikut masuk ke dalam museum untuk melihat-lihat koleksi yang ada di dalamnya."
  },
  {
    speaker: "Satya",
    text: "Ternyata di dalamnya besar juga dan banyak barang-barang unik dari masa lampau.",
    bg: "museumdalam.webp",
    char: "s.webp",
    expression: "wow",
    typing_speed: 48
  },
  {
    speaker: "Satya",
    text: "ada apa saja nih.. gamelan, wayang, perahu, dan..",
    bg: "museumdalam.webp",
    char: "s.webp",
    expression: "nanya",
    typing_speed: 48
  },
  {
    speaker: "Satya",
    text: "HAH?! APA ITU?!",
    bg: "museumdalam.webp",
    char: "s.webp",
    expression: "kaget",
    typing_speed: 48
  },
  {
    type: "narration",
    bg: "ruangkeris.webp",
    text: "Satya pun melihat sebuah keris yang berada di dalam kotak kaca. Namun, keris itu tiba-tiba menyala dan bergerak sendiri di dalam kotak kaca tersebut.",
    bgm: "audio/music/keris.ogg",
  },
  {
    speaker: "Satya",
    text: "Ini kenapa kerisnya bisa menyala dan bergerak sendiri??",
    bg: "museumdalam.webp",
    char: "s.webp",
    expression: "takut",
    typing_speed: 48
  },
  {
    type: "narration",
    bg: "keriskotakmenyala.webp",
    text: "Keris itu menarik perhatian Satya hingga Satya mendekat dan terus mendekat."
  },
  {
    speaker: "Satya",
    text: "apa yang harus aku lakukan sekarang? apakah aku harus....",
    bg: "keriskotakmenyala.webp",
    char: "s.webp",
    expression: "nanya",
    typing_speed: 48
  },
  {
    type: "choice",
    bg: "keriskotakmenyala.webp",
    text: "Apa yang akan kamu pilih?",
    options: [
      { label: "Mendekat dan mengambil keris itu", route: "adventure" },
      { label: "Beri tahu penjaga bahwa kerisnya tidak normal", route: "normal" }
    ]
  }
];
