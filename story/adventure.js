window.storyRoutes = window.storyRoutes || {};
window.storyRoutes.adventure = [
  {
    type: "narration",
    bg: "masukdimensi.webp",
    text: "Satya memilih untuk mengambil keris itu dan tiba-tiba ia terhisap ke dalam dunia yang belum pernah ia kunjungi sebelumnya.",
    sfx: "audio/sfx/masuk dimensi.ogg",
    bgm: null
  },
  {
    type: "narration_video",
    video: "satya berubah.webm"
  },
  {
    type: "narration",
    bgm: "audio/music/adventure.ogg",
    bg: "pulau.webp",
    text: "Satya terdampar di sebuah hutan misterius"
  },
  {
    speaker: "Satya",
    text: "...",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "pusing",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "A-aku dimana?",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "hah",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "Kok aku sudah tidak di musem lagi??",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "hah",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "Ini dimana?",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "hah",
    typing_speed: 32
  },
  {
    type: "narration_slide",
    bg: "villagebroken.webp",
    text: "Satya berjalan-jalan disekitar hutan tersebut kemudian melihat banyak sekali alat musik, rumah adat dan barang unik lain yang telah rusak.\n Kemudian Satya dikejutkan oleh kemunculan seseorang."
  },
  {
    speaker: "Satya",
    bg: "hutan1.webp",
    text: "Apakah itu manusia? benda aneh apa di punggungnya?",
    char: "sb.webp",
    expression: "nanya",
    typing_speed: 32
  },
  {
    type: "narration",
    bg: "lempar batu.webp",
    text: "Dengan rasa penasaran, Satya melemparkan batu kerikil ke arahnya."
  },
  {
    speaker: "Nala",
    text: "*DUG*",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "kaget",
    typing_speed: 32
  },
  {
    speaker: "Nala",
    text: "Aduh! siapa itu?",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "marah",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "Ah! maaf, aku pikir kamu bukan manusia",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "kaget",
    typing_speed: 32
  },
  {
    speaker: "Nala",
    text: "Apa-apaan kau ini?!",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "marah",
    position: "right",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "Tolong aku dong, aku tersesat nih...",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "sedih",
    typing_speed: 32
  },
  {
    speaker: "Nala",
    text: "Minta maaf dulu! sakit tau",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "kesal",
    position: "right",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "Eh iya maafkan aku ya...",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "pusing",
    typing_speed: 32
  },
  {
    speaker: "Nala",
    text: "Yaudah, aku bantu kamu keluar dari hutan ini.",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "senyumb",
    position: "right",
    typing_speed: 32
  },
  {
    speaker: "Nala",
    text: "Omong-omong, siapa namamu?",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "nanya",
    position: "right",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "Namaku Satya, kalau kamu?.",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "bicara",
    typing_speed: 32
  },
  {
    speaker: "Nala",
    text: "Namaku Nala, aku sudah lama tinggal di pulau ini.",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "senyum",
    position: "right",
    typing_speed: 32
  },
  {
    speaker: "Nala",
    text: "Kenapa kamu bisa sampai ke sini?",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "nanya",
    position: "right",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "Itu karena....",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "sedih",
    typing_speed: 32
  },
  {
    type: "narration",
    bg: "hutan1.webp",
    text: "Tiba-tiba terdengar suara auman keras dari arah gunung",
    bgm: null,
    sfx: "audio/sfx/before rawr.ogg"
  },
  {
    type: "narration_video",
    video: "bhuta mengamuk.webm"
  },
  {
    speaker: "Nala",
    text: "HAh!?",
    bgm: "audio/music/panik.ogg",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "kaget",
    position: "right",
    typing_speed: 32
  },
  {
    speaker: "Satya",
    text: "Apa itu?",
    bg: "hutan1.webp",
    char: "sb.webp",
    expression: "kaget",
    typing_speed: 32
  },
  {
    speaker: "Nala",
    text: "Itu Bhuta! kita harus kabur!!",
    bg: "hutan1.webp",
    char: "n.webp",
    expression: "takut",
    position: "right",
    typing_speed: 32
  },

  {
    type: "choice",
    bg: "hutan1.webp",
    text: "Bhuta mengamuk! Apa yang harus Satya lakukan?",
    options: [
      { label: "Lawan", route: "lawan" },
      { label: "Kabur", route: "adventure_2" }
    ]
  },
];