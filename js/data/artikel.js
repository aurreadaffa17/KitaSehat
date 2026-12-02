const ARTIKEL = [
    {
        judul: 'Cegah Stroke Sejak Muda, Kemenkes Anjurkan Pola Hidup Sehat',
        kategori: 'Pencegahan',
        gambar: 'assets/artikel_1.png',
        ringkas: 'Stroke bisa dicegah sejak usia muda dengan menerapkan pola hidup sehat, membatasi konsumsi gula, garam, dan lemak, serta rutin memeriksa tekanan darah dan kondisi kesehatan secara berkala.',
        bagian: [
            ['Mengapa penting', 'Stroke tidak hanya menyerang lansia, tetapi juga semakin banyak dialami usia muda akibat gaya hidup tidak sehat. Menerapkan kebiasaan baik sejak dini menjaga pembuluh darah tetap sehat dan mencegah risiko penyumbatan atau pecahnya pembuluh darah otak.'],
            ['Langkah sederhana', 'Terapkan perilaku CERDIK dari Kemenkes (Cek kesehatan rutin, Enyahkan asap rokok, Rajin aktivitas fisik, Diet seimbang, Istirahat cukup, Kelola stres), serta batasi makanan cepat saji, minuman manis, dan begadang.']
        ],
        bahaya: 'muncul gejala mendadak seperti senyum tidak simetris, gerak separuh anggota tubuh melemah, bicara pelo atau sulit dimengerti, kebas/baal separuh tubuh, rabun pada satu mata, atau sakit kepala hebat yang muncul tiba-tiba (SeGeRa Ke RS).'
    },
    {
        judul: 'Pencegahan Demam Berdarah',
        kategori: 'Pencegahan',
        gambar: 'assets/artikel_2.png',
        ringkas: 'Demam berdarah dengue (DBD) dapat dicegah secara efektif dengan memutus siklus perkembangbiakan nyamuk Aedes aegypti melalui gerakan 3M Plus serta melindungi diri dari gigitan nyamuk.',
        bagian: [
            [
                'Mengapa pencegahan DBD penting',
                'Nyamuk pembawa virus dengue sangat mudah berkembang biak di genangan air bersih sekitar rumah, terutama saat musim hujan. Tanpa pemberantasan sarang nyamuk yang rutin, penularan dapat menyebar cepat ke seluruh anggota keluarga dan lingkungan sekitar'],
            [
                'Gerakan 3M Plus', 
                'Terapkan 3M Plus: Menguras tempat penampungan air secara rutin, Menutup rapat wadah penyimpanan air, dan Mendaur ulang barang bekas yang berpotensi menampung air hujan. Lengkapi dengan memakai losion antinyamuk, memasang kelambu atau kasa ventilasi, menanam tanaman pengusir nyamuk, serta mempertimbangkan vaksinasi dengue.']
        ],
        bahaya: 'mengalami demam tinggi mendadak selama 2-7 hari disertai sakit kepala berat, nyeri di belakang mata, nyeri otot/sendi, mual muntah, muncul bintik merah di kulit, mimisan, gusi berdarah, atau nyeri perut hebat.'
    },
    {
        judul: 'Pendekatan Lifestyle Medicine untuk Indonesia Sehat',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_3.png',
        ringkas: 'Lifestyle medicine adalah pendekatan medis berbasis bukti ilmiah yang berfokus pada perubahan gaya hidup sehari-hari untuk mencegah, mengelola, bahkan memulihkan berbagai penyakit kronis.',
        bagian: [
            [
                'Mengapa lifestyle medicine penting',
                'Sebagian besar penyakit kronis seperti diabetes tipe 2, hipertensi, obesitas, dan penyakit jantung dipicu oleh kebiasaan hidup yang kurang sehat. Mengatasi akar penyebab melalui perbaikan pola hidup membantu menurunkan ketergantungan obat jangka panjang dan meningkatkan kualitas hidup secara menyeluruh.'],
            [
                'Pilar utama lifestyle medicine', 
                'Terapkan enam pilar utama: mengonsumsi makanan utuh bergizi seimbang (dominan nabati), melakukan aktivitas fisik rutin, menjaga kualitas tidur yang cukup, mengelola stres dengan sehat, menghindari zat berbahaya seperti rokok dan alkohol, serta membangun hubungan sosial yang positif.']
        ],
        bahaya: 'Anda memiliki faktor risiko atau riwayat penyakit kronis (seperti tekanan darah tinggi, gula darah tinggi, atau kolesterol tinggi) dan ingin menyusun program perubahan pola makan maupun olahraga yang aman sesuai kondisi tubuh.'
    },
    {
        judul: 'Gaya Hidup Sehat Ala Gen Z',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_4.png',
        ringkas: 'Gaya hidup sehat bagi Gen Z perlu dijalankan secara realistis sesuai kebutuhan biologis tubuh, bukan sekadar mengikuti tren media sosial atau tekanan lingkungan pergaulan.',
        bagian: [
            [
                'Tantangan gaya hidup sehat pada generasi muda',
                'Paparan tren kebugaran di media sosial sering memicu standar yang tidak realistis, diet ekstrem, atau olahraga berlebihan demi validasi sosial. Di sisi lain, kebiasaan begadang, konsumsi minuman tinggi gula, dan stres akademik maupun pekerjaan tetap menjadi ancaman kesehatan utama anak muda urban'],
            [
                'Tips menjaga kesehatan secara seimbang bagi Gen Z', 
                'Fokus pada konsistensi kebiasaan dasar daripada tren sesaat: penuhi kebutuhan cairan dan gizi seimbang, atur jadwal tidur teratur, pilih aktivitas fisik yang disukai agar berkelanjutan, serta jaga kesehatan mental dengan membatasi paparan media sosial yang memicu perbandingan diri.']
        ],
        bahaya: 'mengalami kelelahan berkepanjangan, gangguan pola makan ekstrem, penurunan atau kenaikan berat badan drastis, gangguan tidur berat, atau kecemasan yang mengganggu aktivitas harian.'
    },
    {
        judul: 'Mengenali Gejala Diabetes Sejak Dini',
        kategori: 'Gejala',
        gambar: 'assets/artikel_5.png',
        ringkas: 'Diabetes sering berkembang secara perlahan tanpa disadari, sehingga mengenali tanda-tanda awalnya sangat penting agar kadar gula darah bisa segera dikendalikan sebelum memicu komplikasi.',
        bagian: [
            [
                'Mengapa mengenali gejala diabetes penting',
                'Kadar gula darah tinggi yang dibiarkan terus-menerus dapat merusak pembuluh darah dan saraf, sehingga berisiko menyebabkan komplikasi serius seperti gangguan penglihatan, kerusakan ginjal, penyakit jantung, hingga luka yang sulit sembuh.'],
            [
                'Gejala umum diabetes yang perlu diwaspadai', 
                'Kenali gejala klasik 3P: sering buang air kecil terutama di malam hari (poliuria), rasa haus berlebihan (polidipsia), dan mudah lapar terus-menerus (polifagia). Gejala penyerta lainnya meliputi penurunan berat badan tanpa sebab jelas, tubuh mudah lelah, pandangan kabur, kesemutan di tangan/kaki, serta luka yang lama sembuh.']
        ],
        bahaya: 'mengalami kombinasi gejala sering haus, sering buang air kecil, dan penurunan berat badan drastis, atau mengalami tanda darurat seperti napas berbau buah, mual muntah hebat, sesak napas, hingga penurunan kesadaran.'
    },
    {
        judul: 'Mengenal dan Menangani Flu Singapura',
        kategori: 'Gejala',
        gambar: 'assets/artikel_6.png',
        ringkas: 'Flu Singapura (Hand, Foot, and Mouth Disease / HFMD) adalah infeksi virus menular yang umumnya menyerang anak-anak dengan ciri khas ruam atau lenting di tangan, kaki, dan sariawan di mulut.',
        bagian: [
            [
                'Mengapa flu Singapura mudah menular',
                'Penyakit yang umumnya disebabkan oleh virus Coxsackie ini menyebar sangat cepat melalui percikan batuk/bersin, cairan dari lenting kulit, air liur, maupun permukaan benda yang terkontaminasi, terutama di lingkungan sekolah atau tempat bermain anak.'],
            [
                'Tips pencegahan dan perawatan di rumah', 
                'Biasakan mencuci tangan dengan sabun dan air mengalir, rutin membersihkan mainan serta permukaan benda yang sering disentuh, dan istirahatkan penderita di rumah hingga sembuh agar tidak menulari orang lain. Selama sakit, berikan cukup cairan dingin/sejuk dan makanan lunak agar anak tetap nyaman menelan.']
        ],
        bahaya: 'penderita tidak mau minum sama sekali sehingga muncul tanda dehidrasi (mulut kering, jarang buang air kecil, menangis tanpa air mata), demam tinggi tidak turun lebih dari 3 hari, tampak sangat lemas, atau mengalami kejang.'
    },
    {
        judul: 'Cara Mencegah Diabetes Melitus Sejak Dini',
        kategori: 'Pencegahan',
        gambar: 'assets/artikel_7.png',
        ringkas: 'Diabetes melitus bisa dicegah sejak dini dengan menjaga berat badan ideal, membatasi asupan gula harian, serta rutin memantau kadar gula darah.',
        bagian: [
            [
                'Mengapa mencegah diabetes penting',
                'Kadar gula darah yang terus tinggi secara perlahan merusak pembuluh darah dan saraf, yang berisiko memicu komplikasi serius pada jantung, ginjal, hingga penglihatan.'],
            [
                'Tips mencegah diabetes', 
                'Terapkan pola makan gizi seimbang dengan membatasi minuman manis dan karbohidrat sederhana, rutin berolahraga minimal 30 menit sehari, dan cek gula darah secara berkala.']
        ],
        bahaya: 'Anda memiliki riwayat keluarga dengan diabetes, mengalami kenaikan atau penurunan berat badan drastis tanpa sebab jelas, atau hasil tes gula darah puasa melebihi batas normal.'
    },
    {
        judul: 'Cara Mencegah Penyakit Jantung Koroner yang Efektif',
        kategori: 'Pencegahan',
        gambar: 'assets/artikel_8.png',
        ringkas: 'Penyakit jantung koroner dapat dicegah dengan mengendalikan kadar kolesterol dan tekanan darah, berhenti merokok, serta menjaga kelancaran aliran darah ke otot jantung.',
        bagian: [
            [
                'Mengapa menjaga kesehatan jantung penting',
                'Penumpukan plak lemak pada arteri koroner menyempitkan aliran darah ke jantung, yang jika tersumbat total dapat memicu serangan jantung mendadak yang mengancam nyawa.'],
            [
                'Tips mencegah penyakit jantung', 
                'Konsumsi makanan rendah lemak jenuh dan tinggi serat, hindari paparan asap rokok, kelola stres harian, serta lakukan aktivitas fisik aerobik secara teratur.']
        ],
        bahaya: 'muncul rasa tidak nyaman, tertekan, atau nyeri di dada saat beraktivitas, napas terasa pendek, atau jantung berdebar tidak beraturan.'
    },
    {
        judul: 'Strategi Mencegah Hipertensi (Tekanan Darah Tinggi)',
        kategori: 'Pencegahan',
        gambar: 'assets/artikel_9.png',
        ringkas: 'Hipertensi atau "silent killer" bisa dicegah dengan membatasi konsumsi garam (natrium) harian, menjaga berat badan sehat, dan mengelola stres.',
        bagian: [
            [
                'Mengapa mencegah hipertensi penting',
                'Tekanan darah tinggi sering kali tidak menimbulkan gejala awal, namun memaksa jantung bekerja lebih keras dan merusak dinding pembuluh darah hingga memicu stroke atau gagal ginjal.'],
            [
                'Tips mencegah hipertensi', 
                'Kurangi makanan olahan, cepat saji, dan camilan tinggi garam, perbanyak konsumsi sayur dan buah kaya kalium, serta ukur tekanan darah secara rutin di rumah atau fasilitas kesehatan.']
        ],
        bahaya: 'hasil pengukuran tekanan darah menunjukkan angka di atas 140/90 mmHg secara berulang, atau disertai sakit kepala berat, mimisan, dan pandangan kabur.'
    },
    {
        judul: 'Cara Mencegah Asam Lambung Naik yang Mudah Diterapkan',
        kategori: 'Pencegahan',
        gambar: 'assets/artikel_10.png',
        ringkas: 'Kenaikan asam lambung (GERD) dapat dicegah dengan menerapkan jadwal makan teratur dalam porsi kecil serta menghindari makanan pemicu iritasi lambung.',
        bagian: [
            [
                'Mengapa mencegah asam lambung naik penting',
                'Asam lambung yang berulang kali naik ke kerongkongan dapat melukai dinding saluran cerna, memicu rasa terbakar di dada (heartburn), dan mengganggu aktivitas maupun kualitas tidur.'],
            [
                'Tips mencegah asam lambung naik', 
                'Hindari langsung berbaring minimal 2-3 jam setelah makan, batasi konsumsi kopi, makanan pedas, asam, dan berlemak tinggi, serta hindari pakaian yang terlalu ketat di area perut.']
        ],
        bahaya: 'keluhan nyeri ulu hati atau rasa panas di dada terjadi lebih dari dua kali seminggu, disertai sulit menelan, muntah darah, atau feses berwarna hitam.'
    },
    {
        judul: 'Pentingnya Kualitas Tidur bagi Kesehatan Fisik dan Mental',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_11.png',
        ringkas: 'Tidur berkualitas sesuai kebutuhan usia sangat krusial untuk memulihkan energi tubuh, menjaga daya tahan imun, dan menstabilkan kesehatan mental.',
        bagian: [
            [
                'Mengapa kualitas tidur penting',
                'Saat tidur nyenyak, tubuh meregenerasi sel-sel yang rusak dan menyeimbangkan hormon. Kebiasaan begadang menurunkan sistem kekebalan tubuh serta meningkatkan risiko gangguan metabolisme dan kecemasan.'],
            [
                'Tips mendapatkan tidur berkualitas', 
                'Terapkan jam tidur dan bangun yang konsisten setiap hari, redupkan lampu kamar, hindari penggunaan gawai sebelum tidur, dan batasi kafein di sore hingga malam hari.']
        ],
        bahaya: 'Anda mengalami insomnia kronis, mendengkur keras disertai henti napas saat tidur (sleep apnea), atau rasa kantuk ekstrem di siang hari yang mengganggu pekerjaan.'
    },
    {
        judul: 'Cara Mengelola Stres Sehari-hari agar Tidak Berdampak ke Fisik',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_12.png',
        ringkas: 'Stres yang dikelola dengan teknik relaksasi dan pengaturan beban kerja yang baik dapat mencegah munculnya gangguan psikosomatis dan penyakit kronis.',
        bagian: [
            [
                'Mengapa mengelola stres penting',
                'Stres berkepanjangan memicu pelepasan hormon kortisol berlebih yang dapat menaikkan tekanan darah, menurunkan imunitas, memicu gangguan pencernaan, hingga kelelahan mental (burnout).'],
            [
                'Tips mengelola stres sehari-hari', 
                'Latih teknik pernapasan dalam atau mindfulness, atur prioritas pekerjaan agar tidak berlebihan, luangkan waktu untuk hobi, dan jaga komunikasi terbuka dengan orang terdekat.']
        ],
        bahaya: 'stres memicu serangan panik, gangguan tidur berat, perubahan nafsu makan drastis, atau perasaan sedih dan cemas berkepanjangan yang sulit dikendalikan.'
    },
    {
        judul: 'Manfaat Minum Air Putih yang Cukup untuk Fungsi Ginjal dan Tubuh',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_13.png',
        ringkas: 'Memenuhi kebutuhan cairan harian dengan minum air putih yang cukup membantu ginjal menyaring racun secara optimal dan menjaga kelancaran metabolisme tubuh.',
        bagian: [
            [
                'Mengapa hidrasi cukup penting',
                'Air berperan penting dalam mengatur suhu tubuh, melancarkan pencernaan, dan melarutkan mineral sisa metabolisme agar tidak mengendap menjadi batu ginjal.'],
            [
                'Tips memenuhi kebutuhan cairan', 
                'Biasakan minum sekitar 8 gelas (2 liter) air putih per hari secara bertahap, selalu bawa botol minum saat beraktivitas, dan kurangi minuman kemasan tinggi gula.']
        ],
        bahaya: 'mengalami tanda dehidrasi berat seperti jarang buang air kecil, urine berwarna kuning pekat kecokelatan, pusing hebat, atau nyeri di area pinggang belakang.'
    },
    {
        judul: 'Bahaya Terlalu Lama Duduk (Sedentary Lifestyle) dan Cara Mengatasinya',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_14.png',
        ringkas: 'Kebiasaan duduk terlalu lama meningkatkan risiko gangguan metabolisme dan nyeri otot, namun dapat diatasi dengan peregangan rutin di sela waktu kerja.',
        bagian: [
            [
                'Mengapa mengurangi waktu duduk penting',
                'Kurang bergerak memperlambat pembakaran lemak dan aliran darah tubuh, yang dalam jangka panjang meningkatkan risiko obesitas, diabetes tipe 2, serta nyeri punggung bawah.'],
            [
                'Tips mengatasi gaya hidup sedentari', 
                'Berdiri dan lakukan peregangan ringan selama 3–5 menit setiap 30–60 menit duduk, gunakan tangga dibanding lift bila memungkinkan, dan berjalan kaki saat menerima panggilan telepon.']
        ],
        bahaya: 'muncul nyeri punggung atau leher yang menjalar hingga ke kaki atau lengan, disertai rasa kebas, kesemutan menetap, atau kelemahan otot.'
    },
    {
        judul: 'Waspada Gejala Serangan Jantung dan Nyeri Dada Khasnya',
        kategori: 'Gejala',
        gambar: 'assets/artikel_15.png',
        ringkas: 'Nyeri dada khas serangan jantung terasa seperti ditekan benda berat di dada bagian tengah atau kiri yang dapat menjalar ke lengan kiri, punggung, hingga rahang.',
        bagian: [
            [
                'Mengapa mengenali nyeri dada jantung penting',
                'Serangan jantung sering disalahartikan sebagai "masuk angin" atau asam lambung naik, padahal keterlambatan penanganan dapat menyebabkan kerusakan otot jantung permanen.'],
            [
                'Tips membedakan gejala serangan jantung', 
                'Waspadai nyeri dada yang muncul mendadak saat beraktivitas atau stres, tidak membaik dengan istirahat, serta disertai keringat dingin, mual, dan sesak napas.']
        ],
        bahaya: 'mengalami nyeri dada terasa tertindih selama lebih dari beberapa menit disertai keringat dingin atau sesak napas—segera menuju IGD rumah sakit terdekat.'
    },
    {
        judul: 'Tanda-Tanda Kolesterol Tinggi yang Perlu Diwaspadai',
        kategori: 'Gejala',
        gambar: 'assets/artikel_16.png',
        ringkas: 'Kolesterol tinggi umumnya tidak bergejala, namun pada kondisi tertentu dapat memicu tanda fisik seperti mudah lelah, kram otot, hingga bercak lemak di kelopak mata (xanthelasma).',
        bagian: [
            [
                'Mengapa mewaspadai kolesterol tinggi penting',
                'Kadar kolesterol jahat (LDL) yang tinggi diam-diam membentuk plak penyumbat di pembuluh darah arteri tanpa rasa sakit hingga memicu penyakit jantung atau stroke.'],
            [
                'Tips mendeteksi kolesterol tinggi', 
                'Jangan mengandalkan rasa pegal di tengkuk sebagai patokan pasti; lakukan pemeriksaan profil lipid darah secara berkala terutama jika memiliki pola makan tinggi lemak jenuh.']
        ],
        bahaya: 'muncul gumpalan kekuningan di area kelopak mata, nyeri atau kram pada tungkai saat berjalan, atau hasil cek darah menunjukkan kadar kolesterol total di atas 200 mg/dL.'
    },
    {
        judul: 'Gejala Anemia (Kurang Darah) dan Kapan Harus ke Dokter',
        kategori: 'Gejala',
        gambar: 'assets/artikel_17.png',
        ringkas: 'Anemia ditandai dengan gejala 5L (Lemah, Letih, Lesu, Lelah, Lalai), kulit tampak pucat, serta pusing atau berkunang-kunang terutama saat berdiri.',
        bagian: [
            [
                'Mengapa mengenali gejala anemia penting',
                'Kekurangan sel darah merah yang sehat membuat suplai oksigen ke seluruh jaringan tubuh dan otak berkurang, sehingga menurunkan konsentrasi dan produktivitas harian.'],
            [
                'Tips menghadapi gejala anemia ringan', 
                'Perbanyak konsumsi makanan kaya zat besi (seperti daging merah, hati, bayam, dan kacang-kacangan) serta makanan tinggi vitamin C untuk membantu penyerapan zat besi.']
        ],
        bahaya: 'rasa lemas dan pucat disertai sesak napas saat beraktivitas ringan, detak jantung terasa sangat cepat, pusing hebat hingga hampir pingsan, atau menstruasi sangat banyak.'
    },
    {
        judul: 'Strategi Mencegah Osteoporosis (Pengeroposan Tulang)',
        kategori: 'Pencegahan',
        gambar: 'assets/artikel_18.png',
        ringkas: 'Osteoporosis bisa dicegah sejak usia produktif dengan mencukupi asupan kalsium dan vitamin D, serta rutin melakukan olahraga beban untuk menjaga kepadatan tulang.',
        bagian: [
            [
                'Mengapa mencegah osteoporosis penting',
                'Kepadatan tulang mulai menurun seiring bertambahnya usia. Tulang yang keropos menjadi rapuh dan sangat rentan mengalami patah tulang akibat benturan ringan atau terjatuh.'],
            [
                'Tips menjaga kepadatan tulang', 
                'Konsumsi makanan kaya kalsium (seperti susu, ikan teri, tahu, dan sayuran hijau), berjemur di bawah sinar matahari pagi 10-15 menit untuk vitamin D, serta rutin jalan kaki atau latihan angkat beban ringan.']
        ],
        bahaya: 'Anda mengalami nyeri punggung bawah yang muncul tiba-tiba, tinggi badan terasa menyusut, postur tubuh mulai membungkuk, atau memiliki riwayat patah tulang akibat cedera ringan.'
    },
    {
        judul: 'Cara Menjaga Kesehatan Mata di Era Digital',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_19.png',
        ringkas: 'Kelelahan mata akibat menatap layar gawai terlalu lama (Computer Vision Syndrome) dapat dicegah dengan menerapkan aturan 20-20-20 dan mengatur pencahayaan layar.',
        bagian: [
            [
                'Mengapa menjaga kesehatan mata penting',
                'Paparan layar digital terus-menerus membuat frekuensi berkedip menurun drastis, sehingga mata mudah kering, tegang, buram, dan memicu sakit kepala.'],
            [
                'Tips merawat kesehatan mata harian', 
                'Terapkan aturan 20-20-20 (setiap 20 menit menatap layar, alihkan pandangan ke objek sejauh 20 kaki/6 meter selama 20 detik), sesuaikan kecerahan layar dengan cahaya ruangan, dan jaga jarak baca minimal 40-50 cm.']
        ],
        bahaya: 'mata terasa nyeri hebat, memerah disertai kotoran mata berlebih, pandangan tiba-tiba kabur atau berbayang, atau melihat kilatan cahaya serta bintik hitam melayang (floaters).'
    },
    {
        judul: 'Pentingnya Kebersihan Gigi dan Mulut bagi Kesehatan Jantung',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_20.png',
        ringkas: 'Menyikat gigi secara teratur dan membersihkan karang gigi tidak hanya mencegah gigi berlubang, tetapi juga menurunkan risiko infeksi bakteri yang dapat menyebar ke pembuluh darah.',
        bagian: [
            [
                'Mengapa kesehatan gigi dan mulut penting',
                'Bakteri dari radang gusi kronis dapat masuk ke aliran darah dan memicu peradangan pada pembuluh darah, yang berkaitan erat dengan peningkatan risiko penyakit jantung dan komplikasi diabetes.'],
            [
                'Tips merawat kesehatan gigi dan mulut', 
                'Sikat gigi minimal dua kali sehari (pagi setelah sarapan dan malam sebelum tidur) dengan pasta gigi berfluoride, bersihkan sela gigi dengan benang gigi (dental floss), dan periksa ke dokter gigi setiap 6 bulan sekali.']
        ],
        bahaya: 'gusi sering berdarah saat menyikat gigi, gusi bengkak atau bernanah, muncul bau mulut kronis yang tidak hilang, atau sakit gigi berdenyut yang mengganggu aktivitas.'
    },
    {
        judul: 'Cara Meningkatkan Daya Tahan Tubuh secara Alami',
        kategori: 'Gaya hidup',
        gambar: 'assets/artikel_21.png',
        ringkas: 'Sistem imun tubuh yang kuat dibangun melalui kombinasi pola makan kaya antioksidan, tidur cukup, manajemen stres, dan olahraga rutin—bukan sekadar mengandalkan suplemen.',
        bagian: [
            [
                'Mengapa menjaga sistem imun penting',
                'Daya tahan tubuh merupakan benteng pertahanan utama melawan infeksi virus, bakteri, dan perubahan cuaca ekstrem agar tubuh tidak mudah jatuh sakit.'],
            [
                'Tips memperkuat imunitas harian', 
                'Perbanyak konsumsi buah dan sayur berwarna-warni yang kaya vitamin C dan zinc, penuhi kebutuhan protein harian, rutin berolahraga intensitas sedang, serta hindari rokok dan alkohol.']
        ],
        bahaya: 'Anda sering mengalami infeksi berulang (seperti flu atau sariawan yang tidak kunjung sembuh), demam berkepanjangan tanpa sebab jelas, atau tubuh terasa lemas terus-menerus.'
    },
    {
        judul: 'Kenali Gejala Asma dan Tanda Serangan Beratnya',
        kategori: 'Gejala',
        gambar: 'assets/artikel_22.png',
        ringkas: 'Asma ditandai dengan penyempitan saluran napas yang memicu gejala khas berupa sesak napas, batuk kronis (terutama malam/dini hari), dan suara napas berbunyi mengi (wheezing).',
        bagian: [
            [
                'Mengapa mengenali gejala asma penting',
                'Serangan asma dapat memburuk dengan cepat saat terpapar pemicu seperti debu, asap rokok, udara dingin, atau alergen, sehingga pengenalan gejala dini sangat krusial untuk mencegah gagal napas.'],
            [
                'Tips mengendalikan gejala asma', 
                'Kenali dan hindari faktor pemicu alergi di sekitar rumah, selalu bawa obat pereda (inhaler) ke mana pun pergi, serta lakukan latihan pernapasan secara teratur.']
        ],
        bahaya: 'sesak napas tidak membaik setelah menggunakan inhaler pereda, kesulitan berbicara dalam kalimat utuh karena kehabisan napas, atau bibir dan kuku tampak kebiruan—segera ke IGD terdekat.'
    },
    {
        judul: 'Waspada Gejala Gangguan Tiroid (Hipertiroid dan Hipotiroid)',
        kategori: 'Gejala',
        gambar: 'assets/artikel_23.png',
        ringkas: 'Gangguan kelenjar tiroid memengaruhi kecepatan metabolisme tubuh dan ditandai dengan perubahan berat badan drastis, jantung berdebar, serta perubahan suhu tubuh yang ekstrem.',
        bagian: [
            [
                'Mengapa mengenali gejala tiroid penting',
                'Kelenjar tiroid mengatur energi seluruh organ tubuh. Ketidakseimbangan hormon tiroid sering dikira kelelahan biasa atau stres, padahal memengaruhi irama jantung dan kesuburan.'],
            [
                'Tips mewaspadai tanda gangguan tiroid', 
                'Perhatikan perbedaan gejalanya: hipertiroid (kelebihan hormon) memicu berat badan turun drastis, tangan gemetar, dan mudah kepanasan; sedangkan hipotiroid (kekurangan hormon) memicu berat badan naik, mudah lelah, dan tidak tahan dingin.']
        ],
        bahaya: 'muncul benjolan atau pembengkakan di bagian depan leher, jantung berdebar sangat kencang saat beristirahat, atau terjadi perubahan berat badan dan suasana hati yang ekstrem tanpa penyebab jelas.'
    },
    {
        judul: 'Kenali Gejala Dehidrasi Ringan hingga Berat pada Tubuh',
        kategori: 'Gejala',
        gambar: 'assets/artikel_24.png',
        ringkas: 'Dehidrasi terjadi saat tubuh kehilangan lebih banyak cairan daripada yang masuk, ditandai dengan rasa haus berlebih, mulut kering, urine berwarna gelap, hingga pusing dan lemas.',
        bagian: [
            [
                'Mengapa mengenali gejala dehidrasi penting',
                'Air menyusun sebagian besar komposisi tubuh dan berperan vital dalam mengatur suhu, melumasi sendi, serta menjaga fungsi otak. Dehidrasi yang dibiarkan berlanjut dapat memicu gangguan elektrolit, pingsan, hingga kerusakan ginjal akut.'],
            [
                'Tips mencegah dan mengatasi dehidrasi ringan', 
                'Jangan menunggu sampai merasa sangat haus untuk minum; biasakan minum air putih secara berkala sepanjang hari, terutama saat cuaca panas, berolahraga, atau mengalami diare dan demam.']
        ],
        bahaya: 'muncul tanda dehidrasi berat seperti tidak buang air kecil lebih dari 8 jam, urine sangat gelap, mata tampak cekung, kebingungan atau linglung, detak jantung sangat cepat, atau pingsan.'
    }
];

const kartuArtikel = (a) => {
    const i = ARTIKEL.indexOf(a);
    return `
        <div class="col-sm-6 col-lg-3">
            <a class="card h-100 text-decoration-none text-reset" href="artikel.html?id=${i}">
                <div class="thumb" style="background-image: url('${a.gambar}'), linear-gradient(135deg, #78c9f2, #ddf3ff)"></div>
                <div class="card-body">
                    <span class="badge ks-tag">Terverifikasi dokter</span>
                    <h3 class="h6 text-primary mt-2">${a.judul}</h3>
                    <span class="text-secondary small">${a.kategori}</span>
                </div>
            </a>
        </div>`;
};
