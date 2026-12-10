window.storyRoutes = window.storyRoutes || {};
// Tambahkan semua scene jalur biasa di array ini.
window.storyRoutes.normal = [
  {
    type: "narration",
    bg: "museumdalam.webp",
    text: "Satya pun dikagektan oleh satpam yang tiba-tiba muncul di belakangnya."
  },
  { 
    speaker: "Satya",
    text: "eh, maaf pak, tadi saya hanya ingin melihat-lihat saja",
    bg: "museumdalam.webp",
    char: "s.webp",
    expression: "semangat",
    typing_speed: 48
  },
  {
      type: "puzzle",
  bg: "museumdalam.webp",
  speaker: "Satya",
  char: "s.webp",
  expression: "semangat",
  text: "Sepertinya aku harus menyusun potongan ini terlebih dahulu.",
  typing_speed: 48,
  puzzle: {
    title: "Susun Gambar",
    image: "village.webp",
    cols: 1,
    rows: 3
  }
  },
  {
  type: "puzzle",
  bg: "museumdalam.webp",
  speaker: "Satya",
  char: "s.webp",
  expression: "semangat",
  text: "Sepertinya aku harus menyusun potongan ini terlebih dahulu.",
  typing_speed: 48,
  puzzle: {
    title: "Susun Gambar",
    image: "menu.webp",
    cols: 2,
    rows: 2
  }
}
];
