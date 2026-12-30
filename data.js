// Data lengkap Media Pembelajaran Interaktif: Petualangan Mengenal Pandawa Lima
// Bersumber dari Isi_Lengkap_Media_Interaktif_Pandawa_Lima.docx

const PANDAWA_DATA = {
  characters: [
    {
      id: "yudistira",
      order: 1,
      name: "Yudistira",
      otherName: "Puntadewa",
      title: "Saudara Tertua yang Bijaksana",
      image: "images/01_Yudistira.png",
      mother: "Dewi Kunti",
      orderLabel: "Saudara pertama atau tertua",
      keywords: ["JUJUR", "SABAR", "BIJAKSANA", "ADIL"],
      shortTrait: "Jujur dan bijaksana",
      traitsText: "jujur, sabar, bijaksana, dan berusaha bersikap adil.",
      role: "sering menjadi pemimpin dan mempertimbangkan keputusan bagi saudara-saudaranya.",
      attributeLabel: "Simbol: Kitab Kebijaksanaan",
      teladan: [
        "Berkata jujur meskipun melakukan kesalahan.",
        "Berpikir sebelum mengambil keputusan.",
        "Mendengarkan pendapat orang lain.",
        "Bersikap adil kepada teman."
      ],
      narration:
        "Yudistira adalah saudara tertua Pandawa. Ia juga dikenal dengan nama Puntadewa. Yudistira digambarkan sebagai tokoh yang jujur, sabar, dan bijaksana. Ia berusaha mengambil keputusan dengan mempertimbangkan keadaan. Dari Yudistira, kita belajar untuk berkata jujur, bersikap adil, dan tidak terburu-buru ketika mengambil keputusan.",
      question: {
        prompt: "Jika kamu tidak sengaja merusakkan pensil teman, sikap jujur apa yang harus kamu lakukan?",
        options: [
          { text: "Mengaku dan meminta maaf", isCorrect: true, feedback: "Hebat! Mengaku dan meminta maaf adalah wujud sikap jujur dan bertanggung jawab seperti Yudistira." },
          { text: "Menyembunyikannya diam-diam", isCorrect: false, feedback: "Belum tepat. Menyembunyikan kesalahan bukan sikap jujur. Ayo berani berkata jujur dan meminta maaf!" }
        ]
      }
    },
    {
      id: "bima",
      order: 2,
      name: "Bima",
      otherName: "Werkudara",
      title: "Kuat dan Pemberani",
      image: "images/02_Bima.png",
      mother: "Dewi Kunti",
      orderLabel: "Saudara kedua",
      keywords: ["KUAT", "BERANI", "TEGAS", "PANTANG MENYERAH"],
      shortTrait: "Kuat dan pemberani",
      traitsText: "kuat, berani, tegas, dan pantang menyerah.",
      role: "dikenal memiliki kekuatan besar dan menggunakan senjata gada.",
      attributeLabel: "Senjata: Gada Rujakpala",
      teladan: [
        "Berani membela hal yang benar.",
        "Membantu orang yang membutuhkan.",
        "Tidak mudah menyerah saat belajar.",
        "Menggunakan kemampuan untuk kebaikan, bukan menyakiti orang lain."
      ],
      narration:
        "Bima adalah saudara kedua Pandawa. Ia juga dikenal dengan nama Werkudara. Bima memiliki tubuh yang kuat dan dikenal pemberani serta tegas. Dalam cerita wayang, Bima sering digambarkan membawa senjata gada. Kekuatan Bima mengajarkan kita bahwa kemampuan harus digunakan untuk melindungi dan membantu, bukan untuk menyakiti.",
      question: {
        prompt: "Temanmu diejek oleh siswa lain. Apa tindakan berani yang tepat?",
        options: [
          { text: "Membantu teman dan meminta bantuan guru jika diperlukan", isCorrect: true, feedback: "Benar sekali! Keberanian digunakan untuk membela dan menolong teman dengan cara yang baik." },
          { text: "Ikut mengejek atau membalas dengan memukul", isCorrect: false, feedback: "Belum tepat. Kekuatan dan keberanian tidak boleh dipakai untuk menyakiti orang lain." }
        ]
      }
    },
    {
      id: "arjuna",
      order: 3,
      name: "Arjuna",
      otherName: "Janaka",
      title: "Tekun dan Terampil",
      image: "images/03_Arjuna.png",
      mother: "Dewi Kunti",
      orderLabel: "Saudara ketiga",
      keywords: ["TEKUN", "CERDAS", "TERAMPIL", "KONSENTRASI"],
      shortTrait: "Tekun dan terampil memanah",
      traitsText: "tekun, cerdas, terampil, dan mampu berkonsentrasi.",
      role: "dikenal sangat terampil dalam memanah. Senjata yang dikenal dalam kisah pewayangan: Pasopati.",
      attributeLabel: "Keahlian: Memanah (Panah Pasopati)",
      teladan: [
        "Rajin berlatih untuk meningkatkan kemampuan.",
        "Fokus ketika belajar.",
        "Tidak mudah putus asa.",
        "Menggunakan keterampilan untuk hal yang bermanfaat."
      ],
      narration:
        "Arjuna adalah saudara ketiga Pandawa. Ia dikenal sebagai pemanah yang sangat terampil. Kemampuan Arjuna tidak diperoleh begitu saja, tetapi melalui latihan dan ketekunan. Dari Arjuna, kita belajar bahwa kemampuan akan berkembang jika kita mau berusaha, berlatih, dan berkonsentrasi.",
      question: {
        prompt: "Apa yang perlu dilakukan agar semakin mahir membaca?",
        options: [
          { text: "Rajin berlatih setiap hari", isCorrect: true, feedback: "Tepat sekali! Seperti Arjuna yang tekun berlatih memanah, kemampuan membaca juga meningkat jika rajin berlatih." },
          { text: "Menunggu sampai bisa sendiri tanpa berlatih", isCorrect: false, feedback: "Belum tepat. Kemampuan tidak datang begitu saja tanpa ketekunan dan latihan." }
        ]
      }
    },
    {
      id: "nakula",
      order: 4,
      name: "Nakula",
      otherName: "Saudara Kembar Sadewa",
      title: "Rajin dan Setia",
      image: "images/04_Nakula.png",
      mother: "Dewi Madrim",
      orderLabel: "Saudara keempat (kembaran Sadewa)",
      keywords: ["SETIA", "RAJIN", "BERTANGGUNG JAWAB"],
      shortTrait: "Rajin dan setia",
      traitsText: "setia, rajin, dan bertanggung jawab.",
      role: "memiliki keahlian dalam merawat dan memahami kuda.",
      attributeLabel: "Keahlian: Merawat dan memahami kuda",
      teladan: [
        "Menyelesaikan tugas yang diberikan.",
        "Menjaga barang milik sendiri dan bersama.",
        "Menepati janji.",
        "Membantu keluarga dan teman."
      ],
      narration:
        "Nakula adalah saudara keempat Pandawa dan saudara kembar Sadewa. Ia merupakan putra Dewi Madrim. Dalam sejumlah kisah pewayangan, Nakula dikenal memiliki keterampilan merawat kuda. Nakula mengajarkan kita untuk rajin, setia, dan bertanggung jawab terhadap tugas yang diberikan.",
      horseInfo:
        "Dalam sejumlah kisah pewayangan, Nakula dikenal sangat telaten, rajin, dan terampil merawat serta memahami kuda dengan penuh tanggung jawab."
    },
    {
      id: "sadewa",
      order: 5,
      name: "Sadewa",
      otherName: "Saudara Kembar Nakula",
      title: "Cerdas dan Cermat",
      image: "images/05_Sadewa.png",
      mother: "Dewi Madrim",
      orderLabel: "Saudara kelima atau bungsu (kembaran Nakula)",
      keywords: ["CERDAS", "TENANG", "CERMAT", "BIJAKSANA"],
      shortTrait: "Cerdas dan cermat",
      traitsText: "cerdas, tenang, cermat, dan bijaksana.",
      role: "dikenal memiliki pengetahuan yang luas dalam sejumlah kisah.",
      attributeLabel: "Simbol: Gulungan Pengetahuan",
      teladan: [
        "Memeriksa kembali pekerjaan sebelum dikumpulkan.",
        "Berpikir sebelum bertindak.",
        "Mendengarkan penjelasan dengan saksama.",
        "Mencari informasi sebelum menyimpulkan sesuatu."
      ],
      narration:
        "Sadewa adalah saudara bungsu Pandawa dan saudara kembar Nakula. Ia dikenal sebagai tokoh yang cerdas, tenang, dan cermat. Sadewa mengajarkan kita untuk berpikir sebelum bertindak dan memeriksa kembali pekerjaan agar tidak melakukan kesalahan.",
      question: {
        prompt: "Apa yang sebaiknya dilakukan sebelum mengumpulkan tugas?",
        options: [
          { text: "Memeriksa kembali jawaban dengan cermat", isCorrect: true, feedback: "Benar! Sikap cermat seperti Sadewa membantu kita menghindari kesalahan sebelum mengumpulkan tugas." },
          { text: "Langsung mengumpulkan tanpa dibaca lagi", isCorrect: false, feedback: "Belum tepat. Sebaiknya periksa kembali jawabanmu terlebih dahulu agar lebih teliti." }
        ]
      }
    }
  ],

  menuButtons: [
    { id: "petunjuk", slideId: 3, image: "images/tombol/01_Petunjuk_Penggunaan.png", alt: "Petunjuk Penggunaan" },
    { id: "capaian", slideId: 5, image: "images/tombol/02_Capaian_Tujuan_Pembelajaran.png", alt: "Capaian dan Tujuan Pembelajaran" },
    { id: "mengenal", slideId: 4, image: "images/tombol/03_Mengenal_Pandawa_Lima.png", alt: "Mengenal Pandawa Lima" },
    { id: "kisah", slideId: 15, image: "images/tombol/04_Kisah_Perjalanan_Pandawa_Lima.png", alt: "Kisah Perjalanan Pandawa Lima" },
    { id: "nilai", slideId: 16, image: "images/tombol/05_Nilai_Nilai_Keteladanan.png", alt: "Nilai-Nilai Keteladanan" },
    { id: "bermain", slideId: 17, image: "images/tombol/06_Ayo_Bermain.png", alt: "Ayo Bermain!" },
    { id: "evaluasi", slideId: 18, image: "images/tombol/07_Evaluasi.png", alt: "Evaluasi" },
    { id: "profil", slideId: 20, image: "images/tombol/08_Profil_Penyusun.png", alt: "Profil Penyusun" }
  ],

  slidesMeta: [
    { id: 1, title: "Sampul", narration: "Selamat datang di Petualangan Mengenal Pandawa Lima! Pada pembelajaran kali ini, kita akan mengenal seni wayang, mengetahui lima tokoh Pandawa, menyimak kisah perjalanan mereka, dan menemukan sikap baik yang dapat kita terapkan dalam kehidupan sehari-hari. Ayo, mulai petualangan kita!" },
    { id: 2, title: "Menu Utama", narration: "Inilah menu utama media pembelajaran kita. Kalian dapat memilih materi yang ingin dipelajari dengan menekan tombol yang tersedia. Pelajari materi secara berurutan agar lebih mudah memahami kisah Pandawa Lima. Jangan lupa, kalian juga dapat mengulang materi dan mengerjakan permainan serta evaluasi." },
    { id: 3, title: "Petunjuk Penggunaan Media", narration: "Anak-anak, gunakan media ini dengan mengikuti petunjuk yang tersedia. Kalian dapat membaca materi atau mendengarkan penjelasan melalui tombol suara. Tekan gambar tokoh untuk mengetahui informasi tentang tokoh tersebut. Setelah selesai belajar, jangan lupa mencoba permainan dan mengerjakan evaluasi." },
    { id: 4, title: "Apersepsi – Ayo Mengamati!", narration: "Sebelum belajar lebih jauh, perhatikan gambar pertunjukan wayang. Apakah kalian pernah melihat pertunjukan seperti ini? Dalam pertunjukan wayang, ada tokoh-tokoh yang dimainkan oleh seorang dalang. Setiap tokoh memiliki nama, watak, dan perannya masing-masing. Hari ini kita akan mengenal lima tokoh yang disebut Pandawa Lima." },
    { id: 5, title: "Capaian & Tujuan Pembelajaran", narration: "Pada akhir pembelajaran, kalian diharapkan dapat mengenal wayang dan lima tokoh Pandawa. Kalian juga akan belajar memahami kisah mereka, menceritakan kembali peristiwa penting, serta menemukan sikap baik yang dapat dicontoh dalam kehidupan sehari-hari." },
    { id: 6, title: "Mengenal Wayang", narration: "Wayang merupakan salah satu kekayaan seni budaya Indonesia. Dalam pertunjukan wayang kulit, tokoh-tokoh wayang dimainkan oleh seorang dalang. Dalang menggerakkan tokoh dan menyampaikan dialog sehingga cerita dapat dipahami penonton. Melalui cerita wayang, kita dapat belajar berbagai nilai kehidupan." },
    { id: 7, title: "Mengenal Pandawa Lima", narration: "Pandawa Lima adalah sebutan untuk lima saudara dalam kisah Mahabharata dan pewayangan. Nama mereka adalah Yudistira, Bima, Arjuna, Nakula, dan Sadewa. Masing-masing memiliki sifat dan kemampuan yang berbeda. Perbedaan tersebut membuat mereka dapat saling melengkapi." },
    { id: 8, title: "Asal-Usul & Hubungan Keluarga", narration: "Kelima Pandawa merupakan putra Prabu Pandu. Yudistira, Bima, dan Arjuna adalah putra Dewi Kunti. Sementara itu, Nakula dan Sadewa adalah putra Dewi Madrim. Nakula dan Sadewa merupakan saudara kembar. Walaupun memiliki ibu yang berbeda, mereka hidup sebagai saudara dan saling membantu." },
    { id: 9, title: "Yudistira – Saudara Tertua", narration: "Yudistira adalah saudara tertua Pandawa. Ia juga dikenal dengan nama Puntadewa. Yudistira digambarkan sebagai tokoh yang jujur, sabar, dan bijaksana. Ia berusaha mengambil keputusan dengan mempertimbangkan keadaan. Dari Yudistira, kita belajar untuk berkata jujur, bersikap adil, dan tidak terburu-buru ketika mengambil keputusan." },
    { id: 10, title: "Bima – Kuat & Pemberani", narration: "Bima adalah saudara kedua Pandawa. Ia juga dikenal dengan nama Werkudara. Bima memiliki tubuh yang kuat dan dikenal pemberani serta tegas. Dalam cerita wayang, Bima sering digambarkan membawa senjata gada. Kekuatan Bima mengajarkan kita bahwa kemampuan harus digunakan untuk melindungi dan membantu, bukan untuk menyakiti." },
    { id: 11, title: "Arjuna – Tekun & Terampil", narration: "Arjuna adalah saudara ketiga Pandawa. Ia dikenal sebagai pemanah yang sangat terampil. Kemampuan Arjuna tidak diperoleh begitu saja, tetapi melalui latihan dan ketekunan. Dari Arjuna, kita belajar bahwa kemampuan akan berkembang jika kita mau berusaha, berlatih, dan berkonsentrasi." },
    { id: 12, title: "Nakula – Rajin & Setia", narration: "Nakula adalah saudara keempat Pandawa dan saudara kembar Sadewa. Ia merupakan putra Dewi Madrim. Dalam sejumlah kisah pewayangan, Nakula dikenal memiliki keterampilan merawat kuda. Nakula mengajarkan kita untuk rajin, setia, dan bertanggung jawab terhadap tugas yang diberikan." },
    { id: 13, title: "Sadewa – Cerdas & Cermat", narration: "Sadewa adalah saudara bungsu Pandawa dan saudara kembar Nakula. Ia dikenal sebagai tokoh yang cerdas, tenang, dan cermat. Sadewa mengajarkan kita untuk berpikir sebelum bertindak dan memeriksa kembali pekerjaan agar tidak melakukan kesalahan." },
    { id: 14, title: "Berbeda & Saling Melengkapi", narration: "Anak-anak, sekarang kita sudah mengenal kelima Pandawa. Yudistira dikenal jujur dan bijaksana. Bima kuat dan pemberani. Arjuna tekun dan terampil. Nakula rajin dan setia. Sadewa cerdas dan cermat. Mereka memiliki kelebihan masing-masing. Kita juga harus menghargai perbedaan dan bekerja sama dengan teman." },
    { id: 15, title: "Kisah Perjalanan Pandawa Lima", narration: "Pandawa Lima hidup dalam keluarga besar bersama kelompok Kurawa. Pada awalnya, mereka masih memiliki hubungan sebagai saudara. Namun, muncul perselisihan karena persoalan kekuasaan dan keinginan untuk menguasai kerajaan. Dalam salah satu bagian cerita, Pandawa kalah dalam permainan dadu sehingga harus menjalani masa pengasingan. Selama masa itu, mereka menghadapi banyak tantangan dan berusaha tetap bersatu. Setelah masa pengasingan selesai, perselisihan masih berlanjut dan akhirnya berkembang menjadi perang besar yang disebut Bharatayudha. Cerita ini memiliki beberapa versi, sehingga kita mempelajari garis besarnya saja." },
    { id: 16, title: "Nilai-Nilai Keteladanan", narration: "Kisah Pandawa memberikan beberapa pelajaran. Kita dapat belajar jujur, berani, bertanggung jawab, bekerja sama, pantang menyerah, dan saling menghargai. Contohnya, kita berkata jujur kepada guru, melaksanakan piket bersama, membantu teman yang kesulitan, dan tidak mengejek teman yang memiliki kemampuan berbeda." },
    { id: 17, title: "Ayo Bermain!", narration: "Sekarang waktunya bermain! Cocokkan setiap tokoh Pandawa dengan sifat atau ciri yang sesuai. Bacalah pilihan dengan teliti, lalu pasangkan nama tokoh dengan jawabannya. Jika jawaban kalian benar, akan muncul tanda hebat. Jika belum tepat, jangan khawatir, kalian dapat mencoba kembali." },
    { id: 18, title: "Evaluasi – Kuis Pemahaman", narration: "Ayo uji pemahamanmu! Pilih satu jawaban yang paling tepat. Kerjakan 10 soal dengan teliti. Setiap jawaban benar mendapat 10 poin. Skor tertinggi adalah 100." },
    { id: 19, title: "Hasil Evaluasi & Refleksi", narration: "Selamat, kalian telah menyelesaikan kuis! Perhatikan nilai yang kalian peroleh. Nilai bukan satu-satunya hal yang penting. Hal yang lebih penting adalah kalian memahami materi dan dapat menerapkan sikap baik dalam kehidupan sehari-hari. Sekarang, pikirkan tokoh yang paling kalian sukai dan sikap baik apa yang ingin kalian contoh." },
    { id: 20, title: "Profil Penyusun & Penutup", narration: "Demikian petualangan kita mengenal Pandawa Lima. Semoga kalian semakin mengenal wayang sebagai budaya Indonesia dan dapat meneladani sikap baik dari para tokohnya. Ingatlah, setiap orang memiliki kelebihan. Mari saling menghargai, membantu, dan bekerja sama. Terima kasih telah belajar bersama. Sampai jumpa!" }
  ],

  tujuanPembelajaran: [
    { icon: "📖", text: "Menjelaskan pengertian wayang secara sederhana." },
    { icon: "🎭", text: "Menyebutkan lima tokoh Pandawa Lima dengan benar." },
    { icon: "👨‍👩‍👦‍👦", text: "Menjelaskan hubungan keluarga dan sifat utama setiap tokoh." },
    { icon: "📜", text: "Menceritakan kembali peristiwa penting dalam kisah Pandawa secara runtut." },
    { icon: "💛", text: "Menemukan nilai keteladanan dan memberikan contoh penerapannya dalam kehidupan sehari-hari." }
  ],

  wayangParts: [
    {
      id: "wayang",
      title: "Wayang Kulit",
      desc: "Tokoh wayang dibuat dari kulit yang dibentuk dan dihias dengan ukiran serta warna yang indah."
    },
    {
      id: "dalang",
      title: "Dalang",
      desc: "Dalang adalah orang yang memainkan wayang dan menyampaikan cerita melalui gerakan serta dialog tokoh."
    },
    {
      id: "kelir",
      title: "Kelir",
      desc: "Kelir adalah layar putih yang digunakan dalam pertunjukan wayang kulit sebagai tempat bayangan wayang."
    }
  ],

  storyEvents: [
    {
      order: 1,
      icon: "🏰",
      shortTitle: "Perselisihan keluarga",
      headline: "Awal Mula di Kerajaan",
      detail: "Pandawa dan Kurawa merupakan dua kelompok saudara dalam keluarga besar kerajaan.",
      tip: "Petunjuk: Cerita dimulai dari hubungan keluarga Pandawa dan Kurawa di kerajaan."
    },
    {
      order: 2,
      icon: "🎲",
      shortTitle: "Permainan dadu",
      headline: "Kalah Bermain Dadu",
      detail: "Muncul perselisihan karena keinginan menguasai kerajaan. Dalam permainan dadu, Pandawa mengalami kekalahan.",
      tip: "Petunjuk: Setelah berselisih soal kekuasaan, mereka mengikuti permainan dadu."
    },
    {
      order: 3,
      icon: "🌲",
      shortTitle: "Masa pengasingan",
      headline: "Pergi ke Pengasingan",
      detail: "Karena kalah dalam permainan dadu, Pandawa harus meninggalkan kerajaan dan menjalani masa pengasingan dengan tetap bersatu.",
      tip: "Petunjuk: Akibat kalah bermain dadu, Pandawa harus meninggalkan kerajaan."
    },
    {
      order: 4,
      icon: "⚖️",
      shortTitle: "Konflik berlanjut",
      headline: "Perselisihan Belum Selesai",
      detail: "Setelah masa pengasingan berakhir, perselisihan antara Pandawa dan Kurawa belum terselesaikan.",
      tip: "Petunjuk: Setelah masa pengasingan selesai, masalah ternyata belum berakhir."
    },
    {
      order: 5,
      icon: "🛡️",
      shortTitle: "Bharatayudha",
      headline: "Perang Besar Bharatayudha",
      detail: "Konflik kemudian berkembang menjadi perang besar yang dikenal sebagai Bharatayudha.",
      tip: "Petunjuk: Peristiwa terakhir adalah perang besar Bharatayudha."
    }
  ],

  nilaiKeteladanan: [
    {
      id: "kejujuran",
      title: "KEJUJURAN",
      icon: "💎",
      desc: "Berkata sesuai kenyataan dan tidak menyontek.",
      example: "Contoh di sekolah: mengerjakan tugas sendiri dan mengaku jika berbuat salah."
    },
    {
      id: "keberanian",
      title: "KEBERANIAN",
      icon: "🦁",
      desc: "Berani membela kebenaran dan meminta bantuan saat diperlukan.",
      example: "Contoh di sekolah: berani melapor kepada guru jika ada teman yang diganggu."
    },
    {
      id: "tanggung_jawab",
      title: "TANGGUNG JAWAB",
      icon: "🎒",
      desc: "Menyelesaikan tugas dan menjaga barang bersama.",
      example: "Contoh di sekolah: melaksanakan tugas piket dan merapikan buku setelah dibaca."
    },
    {
      id: "kerja_sama",
      title: "KERJA SAMA",
      icon: "🤝",
      desc: "Berbagi tugas dan menghargai pendapat teman.",
      example: "Contoh di sekolah: mengerjakan tugas kelompok bersama-sama dan piket kelas."
    },
    {
      id: "pantang_menyerah",
      title: "PANTANG MENYERAH",
      icon: "🔥",
      desc: "Tetap berusaha ketika menghadapi kesulitan.",
      example: "Contoh di rumah & sekolah: terus berlatih membaca atau berhitung meski awalnya sulit."
    },
    {
      id: "saling_menghargai",
      title: "SALING MENGHARGAI",
      icon: "🌈",
      desc: "Menerima perbedaan dan tidak mengejek teman.",
      example: "Contoh di sekolah: berteman dengan siapa saja dan menghargai kelebihan teman."
    }
  ],

  quizQuestions: [
    {
      q: "Siapakah saudara tertua Pandawa Lima?",
      options: ["Bima", "Yudistira", "Arjuna", "Sadewa"],
      correct: 1,
      explanation: "Yudistira (Puntadewa) adalah saudara pertama atau tertua dari Pandawa Lima."
    },
    {
      q: "Siapakah saudara kembar Nakula?",
      options: ["Bima", "Arjuna", "Sadewa", "Yudistira"],
      correct: 2,
      explanation: "Nakula dan Sadewa adalah saudara kembar, putra dari Prabu Pandu dan Dewi Madrim."
    },
    {
      q: "Tokoh Pandawa yang dikenal terampil memanah adalah ....",
      options: ["Arjuna", "Nakula", "Bima", "Yudistira"],
      correct: 0,
      explanation: "Arjuna dikenal sebagai pemanah yang sangat terampil dengan panah Pasopati."
    },
    {
      q: "Bima juga dikenal dengan nama ....",
      options: ["Puntadewa", "Werkudara", "Janaka", "Sadewa"],
      correct: 1,
      explanation: "Bima memiliki nama lain Werkudara. Puntadewa adalah Yudistira, dan Janaka adalah Arjuna."
    },
    {
      q: "Sifat yang paling sesuai dengan Yudistira adalah ....",
      options: ["Sombong", "Ceroboh", "Jujur dan bijaksana", "Pemarah"],
      correct: 2,
      explanation: "Yudistira dikenal jujur, sabar, bijaksana, dan selalu berusaha bersikap adil."
    },
    {
      q: "Siapakah ibu dari Nakula dan Sadewa?",
      options: ["Dewi Kunti", "Dewi Madrim", "Dewi Sinta", "Dewi Drupadi"],
      correct: 1,
      explanation: "Dewi Madrim adalah ibu dari Nakula dan Sadewa, sedangkan Dewi Kunti adalah ibu Yudistira, Bima, dan Arjuna."
    },
    {
      q: "Dalam kisah Pandawa, masa pengasingan terjadi setelah mereka ....",
      options: ["Menang perlombaan", "Kalah dalam permainan dadu", "Menjadi dalang", "Membangun sekolah"],
      correct: 1,
      explanation: "Karena kalah dalam permainan dadu melawan Kurawa, Pandawa harus menjalani masa pengasingan."
    },
    {
      q: "Sikap yang dapat diteladani dari Arjuna adalah ....",
      options: ["Mudah menyerah", "Tidak mau belajar", "Tekun berlatih", "Meremehkan teman"],
      correct: 2,
      explanation: "Arjuna memperoleh keterampilannya karena rajin, tekun berlatih, dan berkonsentrasi."
    },
    {
      q: "Contoh sikap tanggung jawab di sekolah adalah ....",
      options: ["Meninggalkan piket", "Menyalahkan teman", "Menyelesaikan tugas piket", "Merusak barang kelas"],
      correct: 2,
      explanation: "Menyelesaikan tugas piket merupakan wujud tanggung jawab terhadap kebersihan kelas bersama."
    },
    {
      q: "Jika teman memiliki kemampuan berbeda, sikap kita sebaiknya ....",
      options: ["Mengejeknya", "Menghindarinya", "Menghargai dan bekerja sama", "Tidak mengajaknya bermain"],
      correct: 2,
      explanation: "Seperti Pandawa Lima yang berbeda tetapi saling melengkapi, kita harus menghargai perbedaan dan bekerja sama."
    }
  ],

  bgmBySlide: {
    1: "musik/fiikuri-epic-nusantara-free-gamelan-music-from-indonesian-328513.mp3",
    2: "musik/vishiv-asian-flute-finale-lo-fi-458289.mp3",
    3: "musik/vishiv-asian-flute-finale-lo-fi-458289.mp3",
    4: "musik/vishiv-asian-flute-finale-lo-fi-458289.mp3",
    5: "musik/vishiv-asian-flute-finale-lo-fi-458289.mp3",
    6: "musik/vishiv-asian-flute-finale-lo-fi-458289.mp3",
    7: "musik/freemusicforvideo-ethnic-tribal-jungle-music-504901.mp3",
    8: "musik/freemusicforvideo-ethnic-tribal-jungle-music-504901.mp3",
    9: "musik/freemusicforvideo-ethnic-tribal-jungle-music-504901.mp3",
    10: "musik/freemusicforvideo-ethnic-tribal-jungle-music-504901.mp3",
    11: "musik/freemusicforvideo-ethnic-tribal-jungle-music-504901.mp3",
    12: "musik/freemusicforvideo-ethnic-tribal-jungle-music-504901.mp3",
    13: "musik/freemusicforvideo-ethnic-tribal-jungle-music-504901.mp3",
    14: "musik/freemusicforvideo-ethnic-tribal-jungle-music-504901.mp3",
    15: "musik/fiikuri-epic-nusantara-free-gamelan-music-from-indonesian-328513.mp3",
    16: "musik/atlasaudio-warm-acoustic-621617.mp3",
    17: "musik/cyberwave-orchestra-puzzle-game-loop-bright-casual-video-game-music-249201.mp3",
    18: "musik/alex-morgan-corporate-marimba-advertising-music-563572.mp3",
    19: "musik/kulishov-happy-happy-music-652143.mp3",
    20: "musik/atlasaudio-warm-acoustic-621617.mp3"
  },

  kelompok7Members: [
    "Diah Nur Familati (23120433)",
    "Kaisa Kamila Najwa (23120474)",
    "Muskhoriyah azahra (23120464)",
    "Nafa Wulan Sabrina (23120434)",
    "Naya Sani Fahira (23120438)"
  ]
};
