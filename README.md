# Kisah Satya

Visual novel sederhana yang dapat dijalankan sebagai situs statis di GitHub Pages.
Versi web tidak membutuhkan Python, server backend, atau instalasi paket.
Game hanya ditampilkan dalam orientasi landscape. Jika ponsel sedang portrait,
game meminta pemain memutar perangkat; tombol di layar mencoba mengunci
orientasi landscape jika browser mendukungnya.

## Menjalankan di komputer

Buka `index.html` di browser. Untuk hasil yang sama dengan GitHub Pages, Anda juga
bisa membuka folder proyek di VS Code dan menjalankan `index.html` dengan ekstensi
Live Server.

Versi desktop memerlukan Python dan Pillow:

```sh
python -m pip install -r requirements.txt
python main.py
```

Versi desktop membaca cerita terpisah dari `story.json`; versi web memakai
`index.html` dan file-file di `story/`.

## Save dan load scene (web)

Saat permainan berlangsung, tombol **Simpan** menyimpan titik awal scene dan
gambar latarnya ke slot browser. Ada empat slot; tombol **Load Scene** pada menu
menampilkan scene tersimpan untuk dimulai kembali. Gunakan tombol **×** pada slot
untuk menghapus save tersebut. Save bertahan setelah halaman ditutup selama dibuka
dengan browser dan alamat yang sama. Jika semua slot terisi, pemain dapat memilih
slot yang akan diganti. Mini-game yang disimpan akan dimulai kembali dari awal
scene, bukan dari progres mini-game.

Tombol **Auto** memajukan narasi dan dialog setelah waktu baca yang dihitung dari
jumlah kata dengan kecepatan 160 kata per menit. Klik **Auto** lagi untuk
mematikannya. Mode ini berhenti saat mencapai pilihan, mini-game, atau scene lain
yang memerlukan interaksi.

## Mengunggah ke GitHub Pages

1. Buat repository GitHub dan unggah seluruh isi folder proyek.
2. Pastikan `index.html` berada di folder utama repository.
3. Buka **Settings → Pages** pada repository.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu tekan **Save**.
6. Tunggu proses deployment selesai. Alamat situs akan ditampilkan di halaman
   pengaturan Pages.

Semua alamat aset web menggunakan path relatif, jadi game tetap berfungsi saat
repository dipublikasikan di alamat GitHub Pages dengan nama repository.

## Menambah scene dan percakapan

Cerita terdiri dari dua bagian:

1. **Scene pembuka** menampilkan background dan narasi di sisi kiri, tanpa
   karakter atau textbox. Daftarnya ada di `openingScenes` pada `index.html`
   dan `OPENING_SCENES` pada `main.py`.
2. **Scene percakapan** menampilkan background, karakter, ekspresi, dan dialog.
   Data web dipisah ke file-file dalam folder `story/`; data desktop ada di
   `story.json`.

### Menambah scene pembuka

Salin object/dictionary dalam daftar scene pembuka, tambahkan koma setelah
object sebelumnya, lalu ubah background dan narasinya.

```js
{
  bg: "scene3.webp",
  text: "Narasi pembuka scene ketiga."
}
```

```python
{
    "bg": "scene3.webp",
    "text": "Narasi pembuka scene ketiga.",
},
```

Simpan gambar di `backgrounds/`. Untuk scene pembuka berikutnya, tambahkan
object baru di akhir daftar; urutan object menentukan urutan tampil.

### Menambah percakapan karakter

Salin satu object percakapan berikut ke array jalur yang sesuai dalam folder
`story/` untuk web, atau array `start` di `story.json` untuk desktop. Di
JavaScript gunakan koma setelah nama field; di JSON contoh ini bisa langsung
ditempel.

```json
{
  "speaker": "Satya",
  "text": "Tulis ucapan karakter di sini.",
  "bg": "scene3.webp",
  "char": "s.webp",
  "expression": "bahagia",
  "typing_speed": 35
}
```

- `speaker`: nama yang ditampilkan sebagai pembicara.
- `text`: isi ucapan; satu object menghasilkan satu langkah dialog.
- `bg`: nama file background di folder `backgrounds/`.
- `char`: nama dasar karakter. Game mencari file
  `characters/{nama}_{expression}.webp`, lalu mencoba file dasar bila ada.
- `expression`: akhiran nama file ekspresi yang akan dicari.
- `typing_speed`: kecepatan ketik dalam karakter per detik.

Semua aset gambar proyek disimpan dalam format WebP. Versi karakter yang telah
diperbesar berada langsung di `characters/` dan menggantikan gambar sebelumnya.

### Menyesuaikan textbox per karakter

Web: buka `story/character-textbox-styles.js` dan tambahkan nilai pada profil
karakter. Kunci profil harus sama dengan nilai `char` pada dialog; misalnya
`char: "s.webp"` memakai profil `"s.webp"`. Contoh:

```js
"s.webp": {
  image: "textbox/satya.webp",
  speakerColor: "#7c3aed",
  speakerFont: "Montserrat, sans-serif",
  speakerSize: "clamp(0.7rem, 1.6vw, 1.2rem)",
  speakerWeight: "700",
  dialogColor: "#21152d",
  dialogFont: "Open Sans, sans-serif",
  dialogSize: "clamp(0.7rem, 1.5vw, 1.1rem)",
  dialogLineHeight: "1.42"
}
```

Letakkan gambar textbox WebP di path yang dipilih, misalnya
`textbox/satya.webp`. Gunakan rasio gambar yang sama dengan textbox
default agar posisi teks tetap pas. Properti yang tidak diisi mengikuti profil
`default`.

Desktop Python: tambahkan profil dengan kunci yang sama ke
`CHARACTER_TEXTBOX_STYLES` di `main.py`. Gunakan `image`, `speaker_color`,
`speaker_font`, `speaker_size`, `dialog_color`, `dialog_font`, dan `dialog_size`.
Font desktop harus terpasang di sistem operasi; versi web memakai font lokal
Open Sans dan Montserrat.

### Memanggil gambar textbox pada dialog tertentu

Tambahkan properti `textbox` langsung ke object dialog. Path dihitung dari folder
utama proyek dan menggantikan gambar pada profil karakter hanya untuk dialog itu.
Jika properti tidak ada atau bernilai `null`, gambar dari profil karakter/default
tetap dipakai.

```js
{
  speaker: "Satya",
  text: "Teks dialog dengan panel khusus.",
  bg: "bgschool.webp",
  char: "s.webp",
  expression: "bahagia",
  textbox: "textbox/satya.webp"
},
```

Pastikan file `textbox/satya.webp` tersedia. Properti `textbox` ini
digunakan pada alur web di `story/*.js`; `story.json` berisi alur versi desktop
Python dan tidak digunakan oleh situs web.

### Menyelipkan narasi di antara percakapan

Tambahkan satu object narasi di antara dua object dialog pada array alur yang
sesuai. Untuk web, gunakan `narration` untuk background diam atau
`narration_slide` agar gambar bergerak perlahan. Keduanya menampilkan teks di
kiri tanpa textbox atau karakter dan dapat dilanjutkan dengan klik. Gunakan
properti `scroll` untuk memilih arah gerak (`left`, `right`, `up`, atau `down`);
properti ini juga dapat dipakai pada scene `narration` untuk mengaktifkan gerakan.
Jika tidak ditentukan, `narration_slide` bergerak ke kiri-kanan seperti
sebelumnya. Versi desktop di `story.json` menggunakan `narration`.

```js
{
  type: "narration_slide",
  bg: "scene3.webp",
  text: "Narasi dengan latar yang bergerak ke bawah.",
  scroll: "down"
},
```

Animasi berulang secara default. Untuk menggeser gambar sekali saja ke arah
yang dipilih, tambahkan `slide_loop: false`:

```js
{
  type: "narration_slide",
  bg: "scene3.webp",
  text: "Narasi dengan gambar yang hanya bergeser ke kiri.",
  scroll: "left",
  slide_loop: false
},
```

Untuk cutscene web tanpa teks, gunakan `narration_video` dan nama file video di
properti `video`. Video diputar tanpa suara sebagai background; scene berlanjut
ketika video selesai atau pemain mengekliknya untuk melewati.

```js
{
  type: "narration_video",
  video: "cutscene.webm"
},
```

Simpan `cutscene.webm` yang benar-benar dikodekan sebagai WebM di folder
`backgrounds/`.

Scene video tidak menampilkan teks. Video dibisukan agar browser dapat memutarnya
otomatis; klik pada area video untuk melewati dan menuju scene berikutnya.

```json
{
  "type": "narration",
  "bg": "scene3.webp",
  "text": "Narasi singkat yang menghubungkan dua percakapan."
},
```

Letakkan object ini setelah dialog yang mendahului narasi dan sebelum dialog
yang mengikutinya. Simpan `scene3.webp` di folder `backgrounds/`.

### Menambahkan musik latar dan efek suara (web)

Simpan file musik di `audio/music/` dan efek suara di `audio/sfx/`. Contoh:

```text
audio/
├── music/
│   ├── menu.ogg
│   └── perjalanan.ogg
└── sfx/
    └── bus-tiba.ogg
```

Tambahkan properti suara ke object scene di salah satu file alur dalam `story/`:

```js
{
  speaker: "Satya",
  text: "Bisnya sudah tiba!",
  bg: "bgschool.webp",
  char: "s.webp",
  expression: "bahagia",
  bgm: "audio/music/common.ogg",
  sfx: "audio/sfx/bus_tiba.ogg"
}
```

- `bgm`: musik latar yang diulang. Scene berikutnya tanpa `bgm` meneruskan
  musik yang sedang diputar. Gunakan `"bgm": null` untuk menghentikannya.
- Audio web menggunakan Ogg Vorbis (`.ogg`), yang didukung Chrome dan umumnya
  lebih ringan daripada MP3. Simpan musik dan efek suara dengan codec Vorbis
  di container Ogg.
- Menu utama menggunakan `audio/music/menu.ogg` dan mengulang musik sampai
  pemain mulai cerita. Klik tombol ♫ di menu untuk memulai musik; browser
  membatasi autoplay sebelum ada interaksi pengguna. Saat cerita selesai dan
  kembali ke menu, musik menu diputar lagi jika audio tidak di-mute.
- `sfx`: efek suara yang diputar saat scene tampil dan dihentikan ketika berpindah
  scene. Scene tanpa `sfx` tidak memutar efek suara baru.
- Path ditulis relatif dari folder utama, tempat `index.html` berada.
- Tombol ♫ di kanan atas menu dan scene dapat menyalakan atau mematikan audio.

Folder `audio/music/` dan `audio/sfx/` berisi petunjuk awal. Tambahkan
`menu.ogg` untuk musik menu, lalu ganti atau lengkapi file audio dengan milik
Anda dan unggah file tersebut ke repository; membuat folder saja belum
menyediakan suara untuk dimainkan. Jika file tidak ditemukan
atau tidak dapat diputar, game menampilkan pesan dan mencatat kesalahan di
console browser. Fitur ini berlaku untuk versi web; versi desktop Python belum
memutar audio.

### Menambahkan achievement (web)

Simpan gambar achievement di folder `achievement/`, lalu tambahkan properti
`achievement` pada object scene. Saat scene ditampilkan, popup unlock muncul dan
gambar masuk ke koleksi yang dapat dibuka melalui tombol **Achievement** di
bawah scene. Setiap gambar hanya dicatat dan ditampilkan sebagai unlock baru
satu kali; koleksi tersimpan di browser.

```js
{
  speaker: "Satya",
  text: "Aku berhasil menyelesaikannya!",
  bg: "bgschool.webp",
  achievement: "contoh.webp",
  sfxa: "audio/sfx/a.ogg"
}
```

`sfxa` bersifat opsional dan memakai path relatif yang sama seperti `sfx`;
letakkan file suaranya di `audio/sfx/`. Nama file gambar tanpa folder otomatis
dicari di `achievement/`; judul item koleksi diambil dari nama file tanpa
ekstensi.

### Mengembangkan dua jalur cerita web

Scene bersama sampai pilihan ada di `story/common.js`. Pilihan mengarahkan
pemain ke salah satu array yang terpisah:

- `story/adventure.js`: jalur **Ambil** (`adventure`), yang menawarkan pilihan
  untuk melawan atau kabur dari Bhuta.
- Jalur petualangan berlanjut dari `story/lawan.js` (jika melawan), atau langsung
  ke `story/adventure_2.js` (jika kabur). Kedua pilihan berlanjut ke
  `adventure_2` → `tantangan_2` → `adventure_3` → `tantangan_3` →
  `adventure_4` → `tantangan_4` → `adventure_5` → `tantangan_5` →
  `adventure_6` → `ending_adventure`.
- `story/normal.js`: jalur **Jangan hiraukan** (`normal`).

Tantangan saat ini adalah mini-game pilihan ganda. Tambahkan scene baru ke array
jalur yang ingin dikembangkan. Urutan object menentukan urutan tampil. Untuk
menambah atau mengubah pilihan, edit `options`; nilai `route` harus sama dengan
nama jalur pada `window.storyRoutes` di file tujuan. Jalur biasa menjalankan
`story/ending_normal.js`.
Kedua file berisi mini-game yang sama dan dapat diedit secara terpisah.
Setelah mini-game selesai, keduanya menuju dialog penutup di `story/akhir.js`.

### Mini-game mencocokkan bentuk

Pemain menyeret gambar dari kolom kiri ke kotak teks di kanan, atau memilih
gambar lalu memilih kotak teks. Jika cocok, kotak terisi oleh gambar; jika
salah, popup dalam game akan muncul. Tidak ada batas jumlah pasangan di kode;
setiap kolom dapat digulir jika item melebihi ruang yang tersedia. Isi
`speaker` dan `text` untuk menampilkan dialog. Simpan aset gambar puzzle di `mini_games/matching/`.
Contoh gambar lingkaran dan kotak sudah tersedia dalam format WebP. Di
`story/adventure.js`, gunakan helper `matchingScene`:

```js
matchingScene("Susun bentuk", [
  { id: "lingkaran", label: "Lingkaran", image: "mini_games/matching/circle.webp" },
  { id: "kotak", label: "Kotak", image: "mini_games/matching/square.webp" }
]),
```

Letakkan file gambar di `mini_games/matching/`, lalu sesuaikan setiap path
`image`. Path dihitung dari folder yang berisi `index.html`. Tambahkan satu
object untuk setiap pasangan; `id` harus unik. Pastikan gambar yang ingin
dicocokkan memakai `id` yang sama. Untuk bentuk bawaan tanpa gambar, gunakan
`shape: "circle"` atau `shape: "square"` sebagai pengganti `image`.

Untuk menampilkan dialog, tambahkan teks sebagai argumen ketiga. Hilangkan
argumen itu untuk scene tanpa dialog:

```js
matchingScene("Buka jalan", [
  { id: "lingkaran", label: "Lingkaran", image: "mini_games/matching/circle.webp" },
  { id: "kotak", label: "Kotak", image: "mini_games/matching/square.webp" }
], "Pasangkan bentuk yang sama."),
```

### Mini-game ending

Data jalur petualangan ada langsung di `story/ending_adventure.js`, sedangkan
data jalur biasa ada di `story/ending_normal.js`. Kedua file berdiri sendiri;
edit atau tambahkan object mini-game pada file jalur yang ingin diubah. Tidak
ada file helper gabungan.

Pilihan ganda disimpan sebagai object dengan `type: "multiple-choice"` dan
data di dalam `quiz`. `answerId` harus sama dengan `id` jawaban yang benar:

```js
{
  type: "multiple-choice",
  bg: "bgschool.webp",
  quiz: {
    title: "Kuis",
    question: "Pertanyaannya ditulis di sini?",
    options: [
      { id: "a", label: "Jawaban A" },
      { id: "b", label: "Jawaban B" }
    ],
    answerId: "b"
  }
}
```

Puzzle gambar menggunakan `type: "matching"` dan daftar `pairs`. Gambar yang
bisa dipindah berada di kiri, kotak teks di kanan; pasangan benar mengisi kotak
dengan gambar dan pasangan salah memunculkan popup game:

```js
{
  type: "matching",
  bg: "bgschool.webp",
  matching: {
    title: "Cocokkan gambar",
    pairs: [
      { id: "apel", label: "Apel", image: "mini_games/matching/apel.webp" },
      { id: "buku", label: "Buku", image: "mini_games/matching/buku.webp" }
    ]
  }
}
```

Setiap `id` pasangan harus unik. Simpan gambar di folder `mini_games/` dan
gunakan path relatif dari folder utama.

Game penghubung menggunakan `type: "connect"`. `left` berisi tepat empat nama,
`right` berisi tepat empat gambar, dan `answers` memetakan setiap `id` kiri ke
`id` gambar kanan yang benar. Jika semua garis sudah dibuat tetapi ada pasangan
yang salah, popup dalam game akan muncul.

Scene mini-game tanpa properti `speaker`, `text`, dan `char` memakai panel penuh.
Tambahkan properti tersebut di object scene untuk menampilkan karakter dan
kotak dialog. Contoh scene kuis dan penghubung pada kedua file ending memakai
Satya; puzzle mencocokkan memakai panel penuh.

Gambar contoh game menghubungkan berada di `mini_games/connect/`. Ganti file di
folder itu dengan gambar sendiri, lalu sesuaikan properti `image` dan pemetaan
`answers` di file ending yang diinginkan.

Setelah mini-game dari kedua jalur selesai, percakapan penutup dan credit roll
bersama dijalankan dari `story/akhir.js`. Edit scene dialog seperti di
`story/common.js`. Untuk mengganti tulisan credit, edit `credits.text`.

Gambar WebP di folder `gambar_slide/` didaftarkan pada `credits.images` di
`story/akhir.js`. Gambar ditampilkan dalam panel persegi dengan sudut membulat,
berganti setiap 12 detik dengan fade 5 detik, dan berulang sampai credit selesai.
Tombol **Lewati** langsung mengembalikan pemain ke menu utama. Jika daftar
gambar kosong, panel akan menampilkan petunjuk pengisian.
Kecepatan gulir diatur oleh `credits.speed` dalam piksel per detik; angka yang
lebih kecil membuat teks bergerak lebih lambat (nilai awal `18`). Tombol
**Lewati** dapat digunakan untuk langsung kembali ke menu.

Pilihan bercabang, mini-game ending, dan credit roll ini berlaku pada versi web.
Versi desktop menggunakan `story.json` dengan alur terpisahnya sendiri.

Scene dialog saat ini, sesuai urutan tampil:

- Satya tiba dan bersiap untuk study tour — `senyum`.
- Satya menunggu bus — `nanya`.
- Bus tiba — `bahagia`.
- Satya merasa khawatir — `sedih`.
- Satya bertekad mencari pelaku — `marah`.
- Satya menyemangati diri — `semangat`.
- Pemain memilih jalur petualangan atau jalur biasa.
- Jalur biasa berlanjut ke scene 7 — `bahagia`.

### Ekspresi karakter

Nilai `expression` harus cocok dengan akhiran nama file gambar ekspresi.
Contohnya, `char: "s.webp"` dan `expression: "bahagia"` akan mencari
`characters/s_bahagia.webp`. Ekspresi Satya yang tersedia:

| Nilai `expression` | Arti / kapan digunakan | Nama file contoh |
|---|---|---|
| `senyum` | Senang atau ramah | `s_senyum.webp` |
| `bicara` | Ekspresi netral saat berbicara | `s_bicara.webp` |
| `kaget` | Terkejut mendadak | `s_kaget.webp` |
| `sedih` | Sedih atau khawatir | `s_sedih.webp` |
| `marah` | Kesal atau marah | `s_marah.webp` |
| `semangat` | Bertekad atau menyemangati | `s_semangat.webp` |
| `bahagia` | Sangat senang atau lega | `s_bahagia.webp` |
| `nanya` | Bertanya atau penasaran | `s_nanya.webp` |
| `pusing` | Bingung atau kewalahan | `s_pusing.webp` |
| `takut` | Takut atau cemas | `s_takut.webp` |
| `wow` | Kagum atau takjub | `s_wow.webp` |

Scene dengan `expression: "marah"` akan membuat layar bergetar singkat saat
dimulai.

Gunakan nama dasar karakter lain jika menggunakan karakter berbeda; misalnya
`char: "sb.webp"` dengan `expression: "bahagia"` mencari
`characters/sb_bahagia.webp`. Jika ekspresi khusus tidak ditemukan, game
mencoba gambar dasar karakter lalu menampilkan placeholder bila keduanya tidak
tersedia.

### Memasukkan gambar sendiri

- Latar: simpan gambar WebP di `backgrounds/`, lalu sesuaikan nama `bg` pada
  dialog cerita. Latar scene web memakai `cover` dengan posisi tengah. Gambar
  menu disesuaikan ke lebar layar dan ditambatkan ke atas agar sisi kiri-kanan
  serta bagian atasnya tetap terlihat. Gerakan zoom scene pembuka dinonaktifkan
  pada ponsel agar sisi gambar tidak ikut terpotong.
- Karakter: simpan gambar WebP di `characters/`. Contoh aset Satya yang sudah
  tersedia adalah `characters/s_bahagia.webp`; gunakan `char: "s.webp"` dan
  `expression: "bahagia"` untuk menampilkannya. Jika ekspresi khusus tidak ada,
  game mencoba gambar dasar lalu menampilkan placeholder bila keduanya tidak
  tersedia.
- Tombol menu: simpan gambar sebagai `gui/start_button.webp`. Bila belum ada,
  tombol play berbentuk simbol akan digunakan.
- Tombol keluar: simpan gambar sebagai `gui/exit.webp`.
- Panel dialog web: gambar default ada di `textbox/textbox.webp`. Versi desktop
  Python menggunakan `gui/textbox.webp`.
- Font dialog: Open Sans disimpan di `gui/OpenSans-Regular.ttf`; nama karakter
  menggunakan Montserrat Bold di `gui/Montserrat-Bold.ttf`. Sertakan file
  lisensi OFL masing-masing saat mengunggah font ini.

Scene pembuka web berada di `openingScenes` pada `index.html`; dialog web berada
di folder `story/`. `OPENING_SCENES` dan `story.json` dipakai oleh versi desktop
Python. Perbarui data yang relevan di kedua versi jika ingin isinya tetap sama.

## Versi desktop Python (opsional)

`main.py` adalah versi desktop terpisah. Untuk menjalankannya, pasang Python dan
dependensi dengan `pip install -r requirements.txt`, kemudian jalankan
`python main.py`. Situs GitHub Pages tidak memakai versi desktop ini.
