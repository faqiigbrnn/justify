import mas from "../assets/images/mas-mas_biasa.png"

export const kebijakanHeroData = {
  title: "Dasar Hukum & Kebijakan",
  subtitle:
    "Informasi hukum dan kebijakan penggunaan JUSTIFY, semuanya di satu tempat.",
  rightImage: mas,
};

export const kebijakanItems = [
  {
    id: 1,
    slug: "referensi-hukum",
    route: "/legalitas/referensi-hukum",
    title: "Referensi Hukum",
    description:
      "KUHPerdata lengkap Buku I sampai IV, dengan fokus pembahasan Buku III tentang Perikatan.",
    buttonLabel: "Lihat Selengkapnya",
    iconType: "book",
    detailContent:
      "Materi dan simulasi di JUSTIFY merujuk pada Kitab Undang-Undang Hukum Perdata (KUHPerdata / Burgerlijk Wetboek), khususnya Buku III tentang Perikatan yang mengatur perjanjian, syarat sah perjanjian (Pasal 1320), wanprestasi, hingga akibat hukum dari suatu kesepakatan.",
  },
  {
    id: 2,
    slug: "kebijakan-privasi",
    route: "/legalitas/kebijakan-privasi",
    title: "Kebijakan Privasi",
    description:
      "Cara kami mengumpulkan, menggunakan, dan melindungi data pengguna.",
    buttonLabel: "Lihat Selengkapnya",
    iconType: "shield",
  },
  {
    id: 3,
    slug: "syarat-ketentuan",
    route: "/legalitas/syarat-ketentuan",
    title: "Syarat & Ketentuan",
    description:
      "Aturan yang berlaku dalam penggunaan layanan dan fitur di website JUSTIFY.",
    buttonLabel: "Lihat Selengkapnya",
    iconType: "clipboard",
  },
  {
    id: 4,
    slug: "disclaimer-hukum",
    route: "/legalitas/disclaimer-hukum",
    title: "Disclaimer Hukum",
    description:
      "Informasi di JUSTIFY bukan pengganti nasihat hukum dari profesional yang berwenang.",
    buttonLabel: "Lihat Selengkapnya",
    iconType: "scale",
  },
];

// Data Referensi Hukum 
export const kuhperdataBooks = [
  {
    id: "buku-1",
    shortTitle: "Buku I",
    heading: "BUKU KESATU",
    title: "Orang",
    headingUpper: "ORANG",
    pasalRange: "Pasal 1–498",
    isFocus: false,
    chapters: [
      {
        roman: "I",
        title: "Menikmati dan Kehilangan Hak-Hak Kewargaan",
        pasals: [
          {
            pasal: "Pasal 1",
            text: "Menikmati hak-hak kewargaan tidak bergantung pada hak-hak kenegaraan.",
          },
          {
            pasal: "Pasal 2",
            text: "Anak yang ada dalam kandungan seorang perempuan dianggap telah lahir, setiap kali kepentingan si anak menghendakinya.",
          },
        ],
      },
      {
        roman: "IV",
        title: "Perkawinan",
        pasals: [
          {
            pasal: "Pasal 26",
            text: "Undang-undang memandang soal perkawinan hanya dalam hubungan-hubungan perdata.",
          },
        ],
      },
    ],
  },
  {
    id: "buku-2",
    shortTitle: "Buku II",
    heading: "BUKU KEDUA",
    title: "Barang",
    headingUpper: "BARANG / KEBENDAAN",
    pasalRange: "Pasal 499–1232",
    isFocus: false,
    chapters: [
      {
        roman: "I",
        title: "Kebendaan dan Cara Membedakannya",
        pasals: [
          {
            pasal: "Pasal 499",
            text: "Menurut paham undang-undang yang dinamakan kebendaan ialah, tiap-tiap barang dan tiap-tiap hak, yang dapat dikuasai oleh hak milik.",
          },
          {
            pasal: "Pasal 504",
            text: "Tiap-tiap kebendaan adalah kebendaan bergerak atau kebendaan tak bergerak.",
          },
        ],
      },
      {
        roman: "III",
        title: "Hak Milik",
        pasals: [
          {
            pasal: "Pasal 570",
            text: "Hak milik adalah hak untuk menikmati kegunaan sesuatu kebendaan dengan leluasa, dan untuk berbuat bebas terhadap kebendaan itu dengan kedaulatan sepenuhnya.",
          },
        ],
      },
    ],
  },
  {
    id: "buku-3",
    shortTitle: "Buku III",
    heading: "BUKU KETIGA",
    title: "Perikatan",
    headingUpper: "PERIKATAN",
    pasalRange: "Pasal 1233–1864",
    isFocus: true,
    chapters: [
      {
        roman: "I",
        title: "Perikatan pada Umumnya",
        pasals: [
          {
            pasal: "Pasal 1233",
            text: "Perikatan, lahir karena suatu persetujuan atau karena undang-undang.",
          },
          {
            pasal: "Pasal 1234",
            text: "Perikatan ditujukan untuk memberikan sesuatu, untuk berbuat sesuatu, atau untuk tidak berbuat sesuatu.",
          },
          {
            pasal: "Pasal 1243",
            text: "Penggantian biaya, kerugian dan bunga karena tak dipenuhinya suatu perikatan mulai diwajibkan, bila debitur, walaupun telah dinyatakan lalai, tetap lalai untuk memenuhi perikatan itu.",
          },
        ],
      },
      {
        roman: "II",
        title: "Perikatan yang Lahir dari Kontrak atau Persetujuan",
        pasals: [
          {
            pasal: "Pasal 1313",
            text: "Suatu persetujuan adalah suatu perbuatan di mana satu orang atau lebih mengikatkan diri terhadap satu orang lain atau lebih.",
          },
          {
            pasal: "Pasal 1320",
            text: "Supaya terjadi persetujuan yang sah, perlu dipenuhi empat syarat: 1. kesepakatan mereka yang mengikatkan dirinya; 2. kecakapan untuk membuat suatu perikatan; 3. suatu pokok persoalan tertentu; 4. suatu sebab yang tidak terlarang.",
          },
          {
            pasal: "Pasal 1338",
            text: "Semua persetujuan yang dibuat sesuai dengan undang-undang berlaku sebagai undang-undang bagi mereka yang membuatnya. Persetujuan itu tidak dapat ditarik kembali selain dengan kesepakatan kedua belah pihak, atau karena alasan-alasan yang ditentukan oleh undang-undang.",
          },
        ],
      },
      {
        roman: "III",
        title: "Perikatan yang Lahir karena Undang-Undang",
        pasals: [
          {
            pasal: "Pasal 1365",
            text: "Tiap perbuatan yang melanggar hukum dan membawa kerugian kepada orang lain, mewajibkan orang yang menimbulkan kerugian itu karena kesalahannya untuk menggantikan kerugian tersebut.",
          },
        ],
      },
      {
        roman: "IV",
        title: "Hapusnya Perikatan",
        pasals: [
          {
            pasal: "Pasal 1381",
            text: "Perikatan hapus: karena pembayaran, karena penawaran pembayaran tunai diikuti dengan penyimpanan atau penitipan, karena pembaruan utang, karena perjumpaan utang, karena percampuran utang, karena pembebasan utang, karena musnahnya barang yang terutang, karena kebatalan atau pembatalan, karena berlakunya suatu syarat pembatalan, dan karena lewat waktu.",
          },
        ],
      },
      {
        roman: "V",
        title: "Jual Beli",
        pasals: [
          {
            pasal: "Pasal 1457",
            text: "Jual beli adalah suatu persetujuan dengan mana pihak yang satu mengikatkan dirinya untuk menyerahkan suatu barang, dan pihak yang lain untuk membayar harga yang telah dijanjikan.",
          },
          {
            pasal: "Pasal 1458",
            text: "Jual beli dianggap telah terjadi antara kedua belah pihak, segera setelah orang-orang itu mencapai kesepakatan tentang barang tersebut beserta harganya, meskipun barang itu belum diserahkan dan harganya belum dibayar.",
          },
        ],
      },
      {
        roman: "VI",
        title: "Tukar Menukar",
        pasals: [
          {
            pasal: "Pasal 1541",
            text: "Tukar menukar ialah suatu persetujuan dengan mana kedua belah pihak mengikatkan diri untuk saling memberikan suatu barang secara bertimbal balik sebagai ganti suatu barang lain.",
          },
        ],
      },
      {
        roman: "VII",
        title: "Sewa Menyewa",
        pasals: [
          {
            pasal: "Pasal 1548",
            text: "Sewa menyewa adalah suatu persetujuan, dengan mana pihak yang satu mengikatkan diri untuk memberikan kenikmatan suatu barang kepada pihak yang lain selama waktu tertentu, dengan pembayaran suatu harga yang disanggupi oleh pihak tersebut terakhir itu.",
          },
        ],
      },
      {
        roman: "VIII",
        title: "Perseroan Perdata (Persekutuan Perdata)",
        pasals: [
          {
            pasal: "Pasal 1618",
            text: "Persekutuan perdata adalah suatu persetujuan antara dua orang atau lebih, yang berjanji untuk memasukkan sesuatu ke dalam persekutuan itu dengan maksud supaya keuntungan yang diperoleh dari persekutuan itu dibagi di antara mereka.",
          },
        ],
      },
      {
        roman: "IX",
        title: "Badan Hukum",
        pasals: [
          {
            pasal: "Pasal 1653",
            text: "Selain perseroan yang sejati oleh undang-undang diakui pula perhimpunan-perhimpunan orang sebagai perkumpulan-perkumpulan yang dapat bertindak sebagai badan hukum.",
          },
        ],
      },
      {
        roman: "X",
        title: "Penghibahan",
        pasals: [
          {
            pasal: "Pasal 1666",
            text: "Penghibahan adalah suatu persetujuan dengan mana seorang penghibah menyerahkan suatu barang secara cuma-cuma, tanpa dapat menariknya kembali, untuk kepentingan seseorang yang menerima penyerahan barang itu.",
          },
        ],
      },
      {
        roman: "XI",
        title: "Penitipan Barang",
        pasals: [
          {
            pasal: "Pasal 1694",
            text: "Penitipan adalah terjadi, apabila seorang menerima suatu barang dari seorang lain, dengan syarat bahwa ia akan menyimpannya dan mengembalikannya dalam ujud asalnya.",
          },
        ],
      },
      {
        roman: "XII",
        title: "Pinjam Pakai",
        pasals: [
          {
            pasal: "Pasal 1740",
            text: "Pinjam pakai adalah suatu persetujuan dengan mana pihak yang satu memberikan suatu barang kepada pihak yang lainnya untuk dipakai dengan cuma-cuma, dengan syarat bahwa yang menerima barang ini, setelah memakainya atau setelah lewatnya suatu waktu tertentu, akan mengembalikannya.",
          },
        ],
      },
      {
        roman: "XIII",
        title: "Pinjam Pakai Habis",
        pasals: [
          {
            pasal: "Pasal 1754",
            text: "Pinjam pakai habis adalah suatu persetujuan, yang menentukan bahwa pihak pertama menyerahkan sejumlah barang yang dapat habis terpakai kepada pihak kedua dengan syarat bahwa pihak kedua itu akan mengembalikan barang sejenis kepada pihak pertama dalam jumlah dan keadaan yang sama.",
          },
        ],
      },
    ],
  },
  {
    id: "buku-4",
    shortTitle: "Buku IV",
    heading: "BUKU KEEMPAT",
    title: "Pembuktian dan Kedaluwarsa",
    headingUpper: "PEMBUKTIAN DAN KEDALUWARSA",
    pasalRange: "Pasal 1865–1993",
    isFocus: false,
    chapters: [
      {
        roman: "I",
        title: "Pembuktian pada Umumnya",
        pasals: [
          {
            pasal: "Pasal 1865",
            text: "Setiap orang yang mengaku mempunyai suatu hak, atau menunjuk suatu peristiwa untuk meneguhkan haknya itu atau untuk membantah suatu hak orang lain, wajib membuktikan adanya hak itu atau kejadian yang dikemukakan itu.",
          },
          {
            pasal: "Pasal 1866",
            text: "Alat pembuktian meliputi: bukti tertulis, bukti saksi, persangkaan, pengakuan, dan sumpah.",
          },
        ],
      },
    ],
  },
];

// Data Konten Halaman Detail 
export const legalitasDetailPages = {
  "kebijakan-privasi": {
    title: "Kebijakan Privasi",
    subtitle: "Bagaimana JUSTIFY menjaga dan menggunakan informasi pengguna",
    heading: "Privasi Anda penting bagi kami",
    intro:
      "JUSTIFY berkomitmen untuk menjaga keamanan dan privasi informasi yang diberikan oleh pengguna saat menggunakan layanan kami.",
    layout: "cards",
    cards: [
      {
        title: "Informasi yang kami kumpulkan",
        icon: "user",
        bullets: [
          "Informasi akun dan identitas pengguna",
          "Informasi yang diberikan saat menggunakan layanan",
          "Data penggunaan website",
        ],
      },
      {
        title: "Keamanan Data",
        icon: "shield",
        description:
          "Informasi digunakan untuk menyediakan, meningkatkan, dan mengamankan layanan JUSTIFY.",
      },
      {
        title: "Hak Pengguna",
        icon: "check",
        description:
          "Pengguna dapat meminta informasi mengenai data yang tersimpan dan mengajukan permintaan terkait data pribadi.",
      },
    ],
  },
  "syarat-ketentuan": {
    title: "Syarat & Ketentuan",
    subtitle: "Ketentuan penggunaan layanan JUSTIFY",
    heading: "Tentang syarat dan ketentuan",
    intro:
      "Dengan menggunakan JUSTIFY, pengguna dianggap telah membaca, memahami, dan menyetujui ketentuan yang berlaku.",
    layout: "cards",
    cards: [
      {
        title: "Penggunaan Layanan",
        icon: "monitor",
        description:
          "JUSTIFY menyediakan informasi hukum untuk membantu pengguna memahami dasar-dasar hukum.",
      },
      {
        title: "Akun Pengguna",
        icon: "user",
        description:
          "Pengguna bertanggung jawab atas penggunaan informasi dan layanan JUSTIFY.",
      },
      {
        title: "Penggunaan Informasi Hukum",
        icon: "scale",
        description:
          "Informasi di JUSTIFY bersifat edukatif dan bukan pengganti konsultasi hukum profesional.",
      },
    ],
  },
  "disclaimer-hukum": {
    title: "Disclaimer Hukum",
    subtitle:
      "Informasi hukum di JUSTIFY disediakan untuk tujuan edukasi dan informasi umum.",
    layout: "disclaimer",
    card: {
      title: "Bukan nasihat hukum",
      description:
        "Informasi yang tersedia bukan merupakan nasihat atau konsultasi hukum profesional. Untuk permasalahan hukum tertentu, pengguna disarankan berkonsultasi dengan tenaga profesional yang berkompeten.",
    },
  },
};
