const PANDUAN = {
  Demam: [
    'Istirahat cukup dan banyak minum air putih.',
    'Kenakan pakaian tipis dan ukur suhu secara berkala.',
    'Parasetamol dapat dipakai sesuai aturan pada kemasan.'
  ],
  Batuk: [
    'Minum air hangat dan hindari asap atau debu.',
    'Tidur dengan kepala sedikit lebih tinggi.',
    'Periksa ke dokter bila batuk lebih dari 2 minggu.'
  ],
  'Sakit tenggorokan': [
    'Minum air hangat dan kumur air garam.',
    'Kurangi makanan pedas, berminyak, dan minuman dingin.',
    'Istirahat cukup agar tubuh pulih.'
  ],
  'Sakit kepala': [
    'Istirahat di ruangan tenang dan tidak terlalu terang.',
    'Minum air putih; dehidrasi bisa memicu pusing.',
    'Segera ke dokter bila sakit kepala datang mendadak dan sangat hebat.'
  ],
  Diare: [
    'Minum cairan sedikit-sedikit tapi sering, misalnya oralit.',
    'Makan makanan lunak dan hindari yang pedas atau berminyak.',
    'Cari bantuan bila ada tanda dehidrasi atau BAB berdarah.'
  ],
  Mual: [
    'Makan porsi kecil tapi sering.',
    'Hindari bau menyengat dan makanan berlemak.',
    'Cari bantuan bila muntah terus-menerus.'
  ],
  Pilek: [
    'Minum air hangat dan istirahat cukup.',
    'Bersihkan hidung dengan lembut dan hindari debu.',
    'Cuci tangan sering agar tidak menularkan.'
  ],
  'Nyeri perut': [
    'Istirahat dan makan makanan lunak porsi kecil.',
    'Hindari makanan pedas, asam, berminyak, dan kopi.',
    'Cari bantuan bila nyeri hebat, terus-menerus, atau disertai muntah.'
  ],
  'Nyeri otot': [
    'Istirahatkan otot dan lakukan peregangan ringan.',
    'Kompres hangat pada area yang pegal.',
    'Minum air putih yang cukup.'
  ],
  'Sulit tidur': [
    'Tidur dan bangun di jam yang sama setiap hari.',
    'Jauhkan HP dan kafein beberapa jam sebelum tidur.',
    'Bicarakan dengan tenaga kesehatan bila berlangsung berminggu-minggu.'
  ]
};

const UMUM = [
  'Istirahat cukup, minum air putih, dan perhatikan perkembangan gejalamu.',
  'Catat kapan gejala mulai dan apa yang memicunya.',
  'Periksakan ke tenaga kesehatan bila gejala berlanjut atau memburuk.'
];

const KATA_KUNCI = {
  Demam: ['demam', 'panas', 'meriang'],
  Batuk: ['batuk'],
  'Sakit tenggorokan': ['tenggorokan', 'radang', 'menelan'],
  'Sakit kepala': ['kepala', 'pusing', 'migrain'],
  Diare: ['diare', 'mencret', 'bab cair'],
  Mual: ['mual', 'muntah', 'eneg'],
  Pilek: ['pilek', 'hidung', 'bersin', 'flu'],
  'Nyeri perut': ['perut', 'maag', 'lambung', 'kembung'],
  'Nyeri otot': ['otot', 'pegal', 'linu'],
  'Sulit tidur': ['tidur', 'insomnia', 'begadang']
};

const KONDISI = [
  {
    nama: 'Flu atau pilek (infeksi saluran napas atas)',
    gejala: ['Pilek', 'Batuk', 'Sakit tenggorokan', 'Demam', 'Nyeri otot', 'Sakit kepala'],
    deskripsi: 'Infeksi virus ringan yang biasanya membaik sendiri dalam sekitar 5–7 hari.',
    ciri: 'Diawali hidung tersumbat atau bersin, lalu batuk dan tenggorokan tidak nyaman.',
    periksa: 'sesak napas, demam tinggi lebih dari 3 hari, atau batuk lebih dari 2 minggu.'
  },
  {
    nama: 'Radang tenggorokan',
    gejala: ['Sakit tenggorokan', 'Demam', 'Batuk'],
    deskripsi: 'Peradangan di tenggorokan, bisa karena virus maupun bakteri.',
    ciri: 'Nyeri terutama saat menelan.',
    periksa: 'sulit menelan atau bernapas, atau demam tinggi yang tidak turun.'
  },
  {
    nama: 'Tipes (demam tifoid)',
    gejala: ['Demam', 'Sakit kepala', 'Nyeri perut', 'Mual', 'Diare', 'Batuk'],
    wajib: ['Nyeri perut', 'Mual', 'Diare', 'Sakit kepala'],
    minDurasi: 1,
    deskripsi:
      'Infeksi bakteri Salmonella lewat makanan atau minuman tercemar. ' +
      'Demam cenderung naik bertahap selama beberapa hari.',
    ciri: 'Demam lebih dari 3 hari disertai keluhan perut seperti mual, nyeri perut, atau diare.',
    periksa:
      'demam berlanjut lebih dari 3 hari. ' +
      'Tipes hanya bisa dipastikan lewat pemeriksaan dokter dan tes laboratorium.'
  },
  {
    nama: 'Demam berdarah (DBD)',
    gejala: ['Demam', 'Sakit kepala', 'Nyeri otot', 'Mual', 'Nyeri perut'],
    wajib: ['Nyeri otot', 'Sakit kepala', 'Mual', 'Nyeri perut'],
    minDurasi: 1,
    deskripsi:
      'Infeksi virus dengue yang ditularkan nyamuk. ' +
      'Fase berbahaya sering muncul sekitar hari ke-3 sampai ke-7.',
    ciri: 'Demam tinggi mendadak disertai nyeri otot atau sendi dan sakit kepala.',
    periksa:
      'ada bintik merah, mimisan atau gusi berdarah, nyeri perut hebat, muntah terus, ' +
      'atau tubuh sangat lemas. Segera ke fasilitas kesehatan.'
  },
  {
    nama: 'Gangguan pencernaan akut (gastroenteritis)',
    gejala: ['Diare', 'Mual', 'Nyeri perut', 'Demam'],
    deskripsi:
      'Infeksi atau iritasi saluran cerna, sering karena makanan atau minuman kurang bersih.',
    ciri: 'BAB cair berulang, mual, dan perut melilit.',
    periksa: 'ada tanda dehidrasi, BAB berdarah, atau diare lebih dari 2 hari.'
  },
  {
    nama: 'Maag (gastritis)',
    gejala: ['Nyeri perut', 'Mual'],
    deskripsi:
      'Peradangan lambung, sering dipicu telat makan, makanan pedas atau asam, kopi, dan stres.',
    ciri: 'Perih di ulu hati, kembung, dan mual saat perut kosong.',
    periksa: 'nyeri hebat, muntah berulang, atau BAB berwarna hitam.'
  },
  {
    nama: 'Sakit kepala tegang atau migrain',
    gejala: ['Sakit kepala', 'Mual', 'Sulit tidur'],
    deskripsi: 'Sering dipicu stres, kurang tidur, atau lupa makan dan minum.',
    ciri: 'Nyeri seperti terikat di kepala, atau berdenyut di satu sisi pada migrain.',
    periksa: 'sakit kepala mendadak sangat hebat, atau disertai lemah satu sisi tubuh.'
  },
  {
    nama: 'Kelelahan atau kurang tidur',
    gejala: ['Sulit tidur', 'Sakit kepala', 'Nyeri otot'],
    deskripsi: 'Tubuh butuh istirahat, sering terjadi saat jadwal padat atau banyak begadang.',
    ciri: 'Badan pegal dan sulit fokus tanpa demam.',
    periksa: 'keluhan berlangsung berminggu-minggu meski sudah istirahat cukup.'
  }
];

// rekomendasi obat. ID harus sama dengan DAFTAR_OBAT di util.js.
// Informasi ini merupakan contoh untuk proyek dan bukan resep pengobatan.
const REKOMENDASI = {
  parasetamol: {
    fungsi: 'Meredakan demam dan nyeri',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan atau arahan apoteker.',
    catatan: 'Jangan digabung dengan obat lain yang juga mengandung parasetamol.'
  },

  'sirup-batuk': {
    fungsi: 'Membantu meredakan batuk',
    dewasa: 'Ikuti aturan pakai pada label kemasan karena kandungan tiap produk dapat berbeda.',
    catatan: 'Periksa ke dokter bila batuk lebih dari 2 minggu atau disertai darah.'
  },

  oralit: {
    fungsi: 'Mengganti cairan dan elektrolit saat diare',
    dewasa: 'Larutkan sesuai petunjuk pada kemasan dan minum sedikit demi sedikit.',
    catatan: 'Oralit menjadi prioritas untuk mengganti cairan. Periksa bila ada tanda dehidrasi atau BAB berdarah.'
  },

  antasida: {
    fungsi: 'Membantu meredakan perih lambung',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Jangan digunakan terus-menerus tanpa konsultasi tenaga kesehatan.'
  },

  'vit-c': {
    fungsi: 'Suplemen vitamin C untuk membantu memenuhi kebutuhan vitamin harian',
    dewasa: 'Gunakan sesuai aturan pakai dan takaran pada kemasan.',
    catatan: 'Suplemen bukan pengganti makanan bergizi dan tidak secara langsung menyembuhkan flu.'
  },

  zinc: {
    fungsi: 'Membantu memenuhi kebutuhan zinc dan mendukung fungsi tubuh',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Zinc dapat digunakan pada kondisi tertentu, termasuk diare, berdasarkan anjuran tenaga kesehatan.'
  },

  Ibuprofen: {
    fungsi: 'Membantu meredakan nyeri dan peradangan',
    dewasa: 'Gunakan hanya sesuai aturan pada kemasan dan arahan apoteker.',
    catatan: 'Hindari bila dicurigai DBD. Perhatikan risiko gangguan lambung, ginjal, alergi, dan kondisi tertentu lainnya.'
  },

  Bromhexine: {
    fungsi: 'Membantu mengencerkan dahak',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Lebih sesuai untuk batuk berdahak. Tanyakan kepada apoteker bila ragu.'
  },

  Guaifenesin: {
    fungsi: 'Membantu mengeluarkan dahak',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Perbanyak minum air putih. Tanyakan kepada apoteker sebelum digunakan bersama obat batuk lain.'
  },

  Attapulgite: {
    fungsi: 'Membantu mengurangi frekuensi BAB pada kondisi diare tertentu',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Tidak menggantikan oralit. Periksa ke tenaga kesehatan bila diare disertai darah, demam tinggi, atau dehidrasi.'
  },

  'Vermoran Mebendazole': {
    fungsi: 'Obat untuk menangani infeksi cacing tertentu',
    dewasa: 'Gunakan hanya sesuai petunjuk kemasan atau arahan tenaga kesehatan.',
    catatan: 'Bukan obat untuk nyeri perut biasa. Penggunaannya perlu disesuaikan dengan jenis infeksi cacing.'
  },

  'Antasida DOEN Suspensi': {
    fungsi: 'Membantu meredakan keluhan asam lambung',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Perhatikan aturan penggunaan dan jarak dengan obat lain sesuai arahan apoteker.'
  },

  'IPI B': {
    fungsi: 'Suplemen vitamin B kompleks untuk membantu memenuhi kebutuhan vitamin B',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Suplemen bukan pengganti pola makan bergizi.'
  },

  'IPI B12': {
    fungsi: 'Suplemen vitamin B12 untuk membantu memenuhi kebutuhan vitamin B12',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Konsultasikan dengan tenaga kesehatan bila keluhan lemas atau kesemutan berlanjut.'
  },

  'IPI B1': {
    fungsi: 'Suplemen vitamin B1 untuk membantu memenuhi kebutuhan vitamin B1',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Gunakan sesuai kebutuhan dan jangan melebihi aturan pada kemasan.'
  },

  'IPI D': {
    fungsi: 'Suplemen vitamin D3 untuk membantu memenuhi kebutuhan vitamin D',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Hindari penggunaan berlebihan tanpa arahan tenaga kesehatan.'
  },

  'IPI E': {
    fungsi: 'Suplemen vitamin E untuk membantu memenuhi kebutuhan vitamin E',
    dewasa: 'Gunakan sesuai aturan pakai pada kemasan.',
    catatan: 'Gunakan sesuai takaran pada kemasan dan konsultasikan bila sedang mengonsumsi obat lain.'
  }
};
