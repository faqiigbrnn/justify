import mbak from '../assets/images/pusat-edukasi/mbak.png'
import hukum from '../assets/images/pusat-edukasi/hukum.png'
import dasar from '../assets/images/pusat-edukasi/dasarhukum.png'
import risiko from '../assets/images/pusat-edukasi/risiko.png'
import syarat from '../assets/images/pusat-edukasi/syaratsah.png'
import asas from '../assets/images/pusat-edukasi/asas-asas.png'
import janji from '../assets/images/pusat-edukasi/perjanjian.png'
import apaya from '../assets/images/pusat-edukasi/mengenalperjanjian.png'
import ngertiin from '../assets/images/pusat-edukasi/pengertian.png'
import sumber from '../assets/images/pusat-edukasi/image-1.png'
import subjek from '../assets/images/pusat-edukasi/image-2.png'
import prestasi from '../assets/images/pusat-edukasi/image-3.png'
import bentuk from '../assets/images/pusat-edukasi/image-4.png'
import jabat from '../assets/images/pusat-edukasi/image.png'
import kontrak from '../assets/images/pusat-edukasi/kontrak.png'
import perbedaan from '../assets/images/pusat-edukasi/perbedaan.png'
import hubungan from '../assets/images/pusat-edukasi/hubungan.png'
import tulisan from '../assets/images/pusat-edukasi/tertulis.png'
import sebab from '../assets/images/pusat-edukasi/sebab.png'
import cacat from '../assets/images/pusat-edukasi/cacat.png'
import akibat from '../assets/images/pusat-edukasi/akibat.png'
import timbangan from '../assets/images/pusat-edukasi/timbangan.png'
import palu from '../assets/images/pusat-edukasi/palu.png'
import kepribadian from '../assets/images/pusat-edukasi/kepribadian.png'
import itikad from '../assets/images/pusat-edukasi/itikad.png'
import kewajiban from '../assets/images/pusat-edukasi/kewajiban.png'
import pemenuhan from '../assets/images/pusat-edukasi/pemenuhan.png'
import pilihan from '../assets/images/pusat-edukasi/pilihan.png'
import perikatan from '../assets/images/pusat-edukasi/perikatan.png'
import tanggung from '../assets/images/pusat-edukasi/tanggung.png'
import timbalbalik from '../assets/images/pusat-edukasi/timbal balik.png'
import wanprestasi from '../assets/images/pusat-edukasi/wanprestasi.png'
import suap from '../assets/images/pusat-edukasi/suap.png'
import somasi from '../assets/images/pusat-edukasi/somasi.png'
import keadaan from '../assets/images/pusat-edukasi/keadaan.png'
import sengketa from '../assets/images/pusat-edukasi/sengketa.png'
import pembatalan from '../assets/images/pusat-edukasi/pembatalan.png'


export const heroEducationData = {
  badge: "Belajar Hukum Jadi",
  title: "Lebih Mudah",
  subtitle:
    "Pahami hukum dengan cara yang sederhana, interaktif, dan menyenangkan. Untuk kamu yang ingin lebih paham hukum perikatan, perjanjian dan kontrak.",
  leftImage: hukum,
  rightImage: mbak,
};

export const lawExplainedData = {
  title: "Law Explained",
  subtitle: "Pahami Hukum, Mulai dari Hal Sederhana",
  description:
    "Pelajari dasar-dasar hukum perikatan dan perjanjian melalui materi singkat, contoh sehari-hari, dan penjelasan yang mudah dipahami. Temukan hal-hal penting untuk memahami hak, kewajiban, serta konsekuensi hukum dalam setiap kesepakatan.",
};

export const educationMaterials = [
  {
    id: 1,
    slug: "dasar-dasar-hukum-perikatan",
    title: "Dasar-Dasar Hukum Perikatan",
    description:
      "Pelajari bagaimana hubungan hukum terbentuk, siapa saja pihak yang terlibat, serta apa yang menjadi kewajiban dalam suatu perikatan.",
    materialsCount: "5 Materials Included",
    image: dasar,
    iconType: "scale",
    imageLabel: "Timbangan & Buku Hukum (3D)",
    subMaterials: [
      {
        id: "01",
        number: "01",
        title: "Pengertian Hukum Perikatan",
        description: "Kenali hubungan hukum yang menimbulkan hak dan kewajiban antara para pihak.",
        image: ngertiin,
      },
      {
        id: "02",
        number: "02",
        title: "Sumber Lahirnya Perikatan",
        description: "Pelajari bagaimana perikatan dapat timbul dari perjanjian maupun undang-undang.",
        image: sumber,
      },
      {
        id: "03",
        number: "03",
        title: "Subjek dalam Perikatan",
        description: "Pahami kedudukan para pihak berdasarkan hak dan kewajiban yang timbul dalam suatu perikatan.",
        image: subjek,
      },
      {
        id: "04",
        number: "04",
        title: "Pengertian Prestasi",
        description: "Kenali kewajiban yang harus dipenuhi oleh pihak dalam suatu perikatan.",
        image: prestasi,
      },
      {
        id: "05",
        number: "05",
        title: "Bentuk-Bentuk Prestasi",
        description: "Pelajari tiga bentuk prestasi: memberi, berbuat, dan tidak berbuat sesuatu.",
        image: bentuk,
      },
    ],
  },
  {
    id: 2,
    slug: "mengenal-perjanjian-dan-kontrak",
    title: "Mengenal Perjanjian dan Kontrak",
    description:
      "Pahami pengertian, bentuk, dan bagaimana perjanjian terbentuk serta mengikat pihak-pihak yang terlibat.",
    materialsCount: "5 Materials Included",
    image: apaya,
    iconType: "contract",
    imageLabel: "Dokumen & Pena Perjanjian (3D)",
    subMaterials: [
      {
        id: "01",
        number: "01",
        title: "Pengertian Perjanjian",
        description: "Kenali arti kesepakatan yang menimbulkan hubungan hukum antara para pihak.",
        image: jabat,
      },
      {
        id: "02",
        number: "02",
        title: "Pengertian Kontrak",
        description: "Pahami kontrak sebagai kesepakatan yang mengikat para pihak secara hukum.",
        image: kontrak,
      },
      {
        id: "03",
        number: "03",
        title: "Perbedaan Perikatan dan Perjanjian",
        description: "Ketahui perbedaan antara hubungan hukum dan kesepakatan yang melahirkannya.",
        image: perbedaan,
      },
      {
        id: "04",
        number: "04",
        title: "Hubungan Perjanjian dan Kontrak",
        description: "Pahami keterkaitan perjanjian dan kontrak dalam hubungan hukum.",
        image: hubungan,
      },
      {
        id: "05",
        number: "05",
        title: "Bentuk Perjanjian: Lisan dan Tertulis",
        description: "Kenali perbedaan perjanjian lisan dan tertulis serta penggunaannya.",
        image: tulisan,
      },
    ],
  },
  {
    id: 3,
    slug: "syarat-sahnya-perjanjian",
    title: "Syarat Sahnya Perjanjian",
    description:
      "Kenali empat syarat penting yang harus dipenuhi agar suatu perjanjian sah dan memiliki kekuatan hukum.",
    materialsCount: "4 Materials Included",
    image: syarat,
    iconType: "shieldCheck",
    imageLabel: "Syarat Sah & Perisai Centang (3D)",
    subMaterials: [
      {
        id: "01",
        number: "01",
        title: "Kesepakatan Para Pihak",
        description: "Pahami pentingnya persetujuan bebas dari paksaan, kekhilafan, dan penipuan.",
        image: hubungan,
      },
      {
        id: "02",
        number: "02",
        title: "Kecakapan Para Pihak",
        description: "Kenali persyaratan kemampuan hukum untuk membuat perjanjian",
        image: subjek,
      },
      {
        id: "03",
        number: "03",
        title: "Suatu Hal Tertentu",
        description: "Pahami pentinganya objek perjanjian yang jelas atau dapat ditentukan.",
        image: bentuk,
      },
      {
        id: "04",
        number: "04",
        title: "Sebab yang Halal",
        description: "Kenali tujuan perjanjian yang tidak bertentangan dengan hukum.",
        image: sebab,
        iconType: "shieldCheck",
        imageLabel: "Kausa Halal",
      },
      {
        id: "05",
        number: "05",
        title: "Cacat Kehendak",
        description: "Pelajari bentuk kesepakatan yang terjadi karena kekhilafan, paksaan atau penipuan.",
        image: cacat,
        iconType: "search",
        imageLabel: "Jenis Perjanjian",
      },
      {
        id: "06",
        number: "06",
        title: "Akibat Hukum Jika Syarat Tidak Terpenuhi",
        description: "Ketahui konsekuensi hukum jika salah satu syarat sah perjanjian tidak terpenuhi.",
        image: akibat,
        iconType: "search",
        imageLabel: "Akibat Hukum Perjanjian",
      },
    ],
  },
  {
    id: 4,
    slug: "asas-asas-dalam-perjanjian",
    title: "Asas-Asas dalam Perjanjian",
    description:
      "Pelajari prinsip-prinsip dasar yang menjadi pedoman dalam membuat dan melaksanakan suatu perjanjian.",
    materialsCount: "5 Materials Included",
    image: asas,
    iconType: "book",
    imageLabel: "Buku Asas-Asas Hukum (3D)",
    subMaterials: [
      {
        id: "01",
        number: "01",
        title: "Asas Kebebasan Berkontrak",
        description: "Pahami kebebasan para pihak dalam membuat dan menentukan perjanjian",
        image: timbangan,
        iconType: "book",
        imageLabel: "Kebebasan Kontrak",
      },
      {
        id: "02",
        number: "02",
        title: "Asas Konsensualisme",
        description: "Kenali prinsip bahwa kesepakatan menjadi dasar lahirnya perjanjian",
        image: jabat,
        iconType: "shieldCheck",
        imageLabel: "Pacta Sunt Servanda",
      },
      {
        id: "03",
        number: "03",
        title: "Asas Pacta Sunt Servanda",
        description: "Pahami mengapa perjanjian yang sah wajib dipatuhi para pihak",
        image: palu,
        iconType: "handshake",
      },
      {
        id: "04",
        number: "04",
        title: "Asas Itikad Baik",
        description: "Pelajari pentingnya bersikap jujur dan patut dalam menjalankan perjanjian.",
        image: itikad,
      },
      {
        id: "05",
        number: "05",
        title: "Asas Kepribadian",
        description: "Ketahui bahwa perjanjian pada dasarnya mengikat pihak yang membuatnya.",
        image: kepribadian,
      },
    ],
  },
  {
    id: 5,
    slug: "hak-kewajiban-pelaksanaan",
    title: "Hak, Kewajiban, dan Pelaksanaan Perjanjian",
    description:
      "Pahami hak yang dapat diterima dan kewajiban yang harus dipenuhi oleh setiap pihak dalam perjanjian.",
    materialsCount: "5 Materials Included",
    image: janji,
    iconType: "handshake",
    imageLabel: "Jabat Tangan Kesepakatan (3D)",
    subMaterials: [
      {
        id: "01",
        number: "01",
        title: "Pengertian Hak dan Kewajiban",
        description: "Pahami perbedaan antara sesuatu yang berhak diterima dan yang wajib dipenuhi.",
        image: kewajiban,
        iconType: "contract",
        imageLabel: "Hak & Kewajiban",
      },
      {
        id: "02",
        number: "02",
        title: "Pemenuhan Prestasi",
        description: "Pelajari cara memenuhi kewajiban sesuai isi perjanjian.",
        image: pemenuhan,
        iconType: "fileCheck",
        imageLabel: "Pelaksanaan Kontrak",
      },
      {
        id: "03",
        number: "03",
        title: "Perikatan Timbal Balik",
        description: "kenali hubungan ketika kedua pihak memiliki hak dan kewajiban satu sama lain",
        image: timbalbalik,
      },
      {
        id: "04",
        number: "04",
        title: "Perikatan Bersyarat dan Ketetapan Waktu",
        description: "Pahami perikatan yang bergantung pada syarat atau waktu tertentu ",
        image: perikatan,
      },
      {
        id: "05",
        number: "05",
        title: "Perikatan Dengan Pilihan",
        description: "Kenali perikatan yang memberikan pilihan diantara beberapa prestasi. ",
        image: pilihan,
      },
      {
        id: "06",
        number: "06",
        title: "Tanggung Jawab Para Pihak",
        description: "Pahami tanggung jawab setiap pihak dalam memenuhi kesepakatan.",
        image: tanggung,
      },
    ],
  },
  {
    id: 6,
    slug: "risiko-dan-akibat-hukum",
    title: "Risiko dan Akibat Hukum Perjanjian",
    description:
      "Kenali berbagai risiko dan konsekuensi hukum yang dapat timbul ketika suatu perjanjian tidak dipenuhi.",
    materialsCount: "7 Materials Included",
    image: risiko,
    iconType: "alert",
    imageLabel: "Palu Hakim & Peringatan Risiko (3D)",
    subMaterials: [
      {
        id: "01",
        number: "01",
        title: "Pengertian Wanprestasi",
        description: "Kenali kondisi ketika pihak tidak memenuhi kewajiban sesuai perjanjian.",
        image: wanprestasi,
      },
      {
        id: "02",
        number: "02",
        title: "Bentuk-Bentuk Wanprestasi",
        description: "Pelajari berbagai bentuk kelalaian dalam memenuhi kewajiban.",
        image: palu,
      },
      {
        id: "03",
        number: "03",
        title: "Somasi Dan Kelalaian",
        description: "Pahami fungsi teguran hukum ketika pihak tidak memenuhi kewajibannya.",
        image: somasi,
      },
      {
        id: "04",
        number: "04",
        title: "Ganti Rugi",
        description: "Kenali tuntutan penggantian kerugian akibat tidak terpenuhinya perikatan. ",
        image: suap,
      },
      {
        id: "05",
        number: "05",
        title: "Keadaan Memaksa (Overmacht)",
        description: "Pahami keadaan di luar kendali yang dapat menghambat pemenuhan kewajiban.",
        image: keadaan,
      },
      {
        id: "06",
        number: "06",
        title: "Pembatalan dan Pengakhiran Perjanjian",
        description: "Pelajari kondisi yang dapat menyebabkan perjanjian dibatalkan atau berakhir.",
        image: pembatalan,
      },
      {
        id: "07",
        number: "07",
        title: "Klausul Denda dan Penyelesaian Sengketa ",
        description: "Kenali ketentuan denda dan cara menyelesaikan perselisihan dalam perjanjian.",
        image: sengketa,
      },
    ],
  },
];
