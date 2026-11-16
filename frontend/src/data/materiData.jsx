export const materiData = [
  {
    id: "pengertian-perikatan",
    title: "Pengertian Hukum Perikatan",
    category: "Dasar-Dasar Hukum Perikatan",
    icon: "🤝",

    question: "Apa yang dimaksud dengan hukum perikatan?",

    explanation:
      "Hukum perikatan mengatur hubungan hukum antara pihak-pihak yang menimbulkan hak dan kewajiban. Dalam hubungan tersebut, satu pihak dapat berhak menuntut suatu prestasi, sedangkan pihak lainnya berkewajiban memenuhi prestasi tersebut.",

    legalBasis:
      "Pasal 1233 KUH Perdata: Perikatan lahir karena persetujuan atau undang-undang.",

    summary:
      "Perikatan merupakan hubungan hukum yang melahirkan hak dan kewajiban antara pihak-pihak yang terlibat.",

    example:
      "Andi memesan meja kepada seorang pengrajin. Pengrajin berkewajiban membuat dan menyerahkan meja, sedangkan Andi berkewajiban membayar sesuai kesepakatan.",
  },

  {
    id: "sumber-perikatan",
    title: "Sumber Lahirnya Perikatan",
    category: "Dasar-Dasar Hukum Perikatan",
    icon: "💡",

    question: "Dari mana suatu perikatan dapat lahir?",

    explanation:
      "Perikatan dapat lahir dari dua sumber, yaitu persetujuan dan undang-undang. Perikatan yang timbul karena undang-undang dapat terjadi langsung berdasarkan ketentuan hukum atau sebagai akibat perbuatan seseorang.",

    legalBasis:
      "Pasal 1233 KUH Perdata dan Pasal 1352–1353 KUH Perdata.",

    summary:
      "Tidak semua perikatan berasal dari perjanjian. Ada pula perikatan yang timbul karena ketentuan undang-undang.",

    example:
      "Dina menyewa rumah Rani sehingga timbul kewajiban membayar uang sewa. Sementara itu, seseorang yang melakukan perbuatan melawan hukum dan merugikan orang lain dapat diwajibkan mengganti kerugian.",
  },

  {
    id: "subjek-perikatan",
    title: "Subjek dalam Perikatan",
    category: "Dasar-Dasar Hukum Perikatan",
    icon: "👥",

    question: "Siapa saja yang menjadi subjek dalam perikatan?",

    explanation:
      "Subjek perikatan adalah pihak-pihak yang terlibat dalam hubungan hukum. Dalam suatu perikatan, dikenal kreditur sebagai pihak yang berhak menuntut prestasi dan debitur sebagai pihak yang wajib memenuhi prestasi.",

    legalBasis:
      "Pasal 1235–1236 KUH Perdata.",

    summary:
      "Kreditur memiliki hak menuntut prestasi, sedangkan debitur berkewajiban memenuhinya.",

    example:
      "Dalam jual beli, penjual wajib menyerahkan barang dan berhak menerima pembayaran. Sebaliknya, pembeli berhak menerima barang dan wajib membayar.",
  },

  {
    id: "pengertian-prestasi",
    title: "Pengertian Prestasi",
    category: "Dasar-Dasar Hukum Perikatan",
    icon: "📝",

    question: "Apa yang dimaksud dengan prestasi dalam perikatan?",

    explanation:
      "Prestasi adalah sesuatu yang wajib dipenuhi oleh debitur kepada kreditur sesuai dengan isi perikatan. Prestasi dapat berupa memberikan sesuatu, melakukan sesuatu, atau tidak melakukan sesuatu.",

    legalBasis:
      "Pasal 1234 KUH Perdata.",

    summary:
      "Prestasi merupakan inti kewajiban dalam suatu perikatan yang harus dipenuhi sesuai ketentuan yang berlaku.",

    example:
      "Budi memesan seragam kepada penjahit. Penjahit berkewajiban membuat dan menyerahkan seragam sesuai ukuran, jumlah, dan waktu yang disepakati.",
  },
];

export const findMateri = (id) =>
  materiData.find((materi) => materi.id === id);