// Data lengkap Media Pembelajaran Interaktif: Petualangan Ngerteni Pandawa Lima
// Naskah narasi lan materi dipadukan saking Materi_Pandawa_Lima_Basa_Jawa.docx

const PANDAWA_DATA = {
  characters: [
    {
      id: "yudistira",
      order: 1,
      name: "Yudistira",
      otherName: "Puntadewa",
      title: "Sedulur Mbarep sing Wicaksana",
      image: "images/01_Yudistira.png",
      mother: "Dewi Kunti",
      orderLabel: "Sedulur kapisan utawa paling tuwa (mbarep)",
      keywords: ["JUJUR", "SABAR", "WICAKSANA", "ADIL"],
      shortTrait: "Jujur lan wicaksana",
      traitsText: "jujur, sabar, wicaksana, lan ngupaya tumindak adil.",
      role: "kerep dadi pemimpin lan nimbang-nimbang keputusan kanggo para sedulure.",
      attributeLabel: "Simbol: Kitab Kawicaksanan",
      teladan: [
        "Ngomong jujur sanajan wis nindakake kaluputan.",
        "Mikir dhisik sadurunge njupuk keputusan.",
        "Ngrungokake panemune wong liya.",
        "Tumindak adil marang kanca."
      ],
      narration:
        "Yudistira yaiku sedulur paling tuwa ing Pandawa. Dheweke uga dikenal kanthi jeneng Puntadewa. Yudistira digambarake minangka tokoh sing jujur, sabar, lan wicaksana. Dheweke ngupaya njupuk keputusan kanthi nimbang kahanan. Saka Yudistira, awake dhewe sinau supaya tansah jujur, tumindak adil, lan ora kesusu nalika njupuk keputusan.",
      question: {
        prompt: "Yen kowe ora sengaja ngrusak potlot duweke kanca, tumindak jujur apa sing kudu koklakoni?",
        options: [
          { text: "Ngakoni lan njaluk ngapura", isCorrect: true, feedback: "Apik! Ngakoni lan njaluk ngapura iku wujud sikap jujur lan tanggung jawab kaya Yudistira." },
          { text: "Ndhelikake meneng-menengan", isCorrect: false, feedback: "Durung trep. Ndhelikake kaluputan dudu sikap jujur. Ayo wani ngakoni lan njaluk ngapura!" }
        ]
      }
    },
    {
      id: "bima",
      order: 2,
      name: "Bima",
      otherName: "Werkudara",
      title: "Kuwat lan Wani",
      image: "images/02_Bima.png",
      mother: "Dewi Kunti",
      orderLabel: "Sedulur nomer loro",
      keywords: ["KUWAT", "WANI", "TEGAS", "ORA GAMPANG NYERAH"],
      shortTrait: "Kuwat lan wani",
      traitsText: "kuwat, wani, tegas, lan ora gampang nyerah.",
      role: "dikenal nduweni kekuwatan gedhe lan nggunakake gaman gada.",
      attributeLabel: "Gaman: Gada Rujakpala",
      teladan: [
        "Wani mbela tumindak sing bener.",
        "Nulung wong sing mbutuhake pitulungan.",
        "Ora gampang nyerah nalika sinau.",
        "Nggunakake kabisan kanggo tumindak becik, dudu kanggo nglarani wong liya."
      ],
      narration:
        "Bima yaiku sedulur nomer loro ing Pandawa. Dheweke uga dikenal kanthi jeneng Werkudara. Bima nduweni awak sing kuwat lan dikenal wani uga tegas. Ing crita wayang, Bima kerep digambarake nggawa gaman gada. Kekuwatane Bima mulangake marang awake dhewe yen kabisan kudu digunakake kanggo njaga lan nulungi, dudu kanggo nglarani wong liya.",
      question: {
        prompt: "Kancamu diece dening siswa liyane. Tumindak wani apa sing trep?",
        options: [
          { text: "Nulungi kanca lan njaluk pitulungan marang guru yen dibutuhake", isCorrect: true, feedback: "Bener banget! Sikap wani digunakake kanggo mbela lan nulungi kanca kanthi cara sing becik." },
          { text: "Melu ngece utawa mbales nggebug", isCorrect: false, feedback: "Durung trep. Kekuwatan lan keberanian ora kena dienggo nglarani wong liya." }
        ]
      }
    },
    {
      id: "arjuna",
      order: 3,
      name: "Arjuna",
      otherName: "Janaka",
      title: "Tekun lan Trampil",
      image: "images/03_Arjuna.png",
      mother: "Dewi Kunti",
      orderLabel: "Sedulur nomer telu",
      keywords: ["TEKUN", "PINTER", "TRAMPIL", "KONSENTRASI"],
      shortTrait: "Tekun lan trampil manah",
      traitsText: "tekun, pinter, trampil, lan bisa konsentrasi.",
      role: "dikenal trampil banget ing babagan manah. Gaman sing dikenal ing pewayangan: Pasopati.",
      attributeLabel: "Kabisan: Manah (Panah Pasopati)",
      teladan: [
        "Rajin latihan supaya kabisan saya apik.",
        "Fokus nalika sinau.",
        "Ora gampang putus asa.",
        "Nggunakake katrampilan kanggo perkara sing migunani."
      ],
      narration:
        "Arjuna yaiku sedulur nomer telu ing Pandawa. Dheweke dikenal minangka pemanah sing trampil banget. Kabisan Arjuna ora dumadakan diduweni, nanging amarga latihan lan sregep. Saka Arjuna, awake dhewe sinau yen kabisan bakal saya maju yen gelem usaha, latihan, lan konsentrasi.",
      question: {
        prompt: "Apa sing kudu ditindakake supaya saya lancar maca?",
        options: [
          { text: "Sregep latihan saben dina", isCorrect: true, feedback: "Trep banget! Kaya Arjuna sing tekun latihan manah, kabisan maca uga mundhak yen sregep latihan." },
          { text: "Ngenteni bisa dhewe tanpa latihan", isCorrect: false, feedback: "Durung trep. Kabisan ora teka dhewe tanpa ketekunan lan latihan." }
        ]
      }
    },
    {
      id: "nakula",
      order: 4,
      name: "Nakula",
      otherName: "Sedulur Kembar Sadewa",
      title: "Rajin lan Setya",
      image: "images/04_Nakula.png",
      mother: "Dewi Madrim",
      orderLabel: "Sedulur nomer papat (kembare Sadewa)",
      keywords: ["SETYA", "RAJIN", "TANGGUNG JAWAB"],
      shortTrait: "Rajin lan setya",
      traitsText: "setya, rajin, lan tanggung jawab.",
      role: "nduweni kabisan ing babagan ngrumat lan mangerteni jaran.",
      attributeLabel: "Kabisan: Ngrumat lan mangerteni jaran",
      teladan: [
        "Ngrampungake tugas sing diwenehake.",
        "Njaga barang duweke dhewe lan barang bebarengan.",
        "Netepi janji.",
        "Nulung kulawarga lan kanca."
      ],
      narration:
        "Nakula yaiku sedulur nomer papat ing Pandawa lan sedulur kembare Sadewa. Dheweke putrane Dewi Madrim. Ing sawetara crita pewayangan, Nakula dikenal nduweni kabisan ngrumat jaran. Nakula mulangake marang awake dhewe supaya sregep, setya, lan tanggung jawab marang tugas sing diwenehake.",
      horseInfo:
        "Ing sawetara crita pewayangan, Nakula dikenal telaten, sregep, lan trampil banget ngrumat sarta mangerteni jaran kanthi tanggung jawab."
    },
    {
      id: "sadewa",
      order: 5,
      name: "Sadewa",
      otherName: "Sedulur Kembar Nakula",
      title: "Pinter lan Tliti",
      image: "images/05_Sadewa.png",
      mother: "Dewi Madrim",
      orderLabel: "Sedulur nomer lima utawa ragil (kembare Nakula)",
      keywords: ["PINTER", "TENANG", "TLITI", "WICAKSANA"],
      shortTrait: "Pinter lan tliti",
      traitsText: "pinter, tenang, tliti, lan wicaksana.",
      role: "dikenal nduweni kawruh sing jembar ing sawetara crita.",
      attributeLabel: "Simbol: Gulungan Kawruh",
      teladan: [
        "Mriksa maneh pakaryan sadurunge diklumpukake.",
        "Mikir dhisik sadurunge tumindak.",
        "Ngrungokake katrangan kanthi temen.",
        "Nggoleki informasi sadurunge nggawe dudutan."
      ],
      narration:
        "Sadewa yaiku sedulur ragil Pandawa lan sedulur kembare Nakula. Dheweke dikenal minangka tokoh sing pinter, tenang, lan tliti. Sadewa mulangake marang awake dhewe supaya mikir sadurunge tumindak lan mriksa maneh pakaryan supaya ora ana kaluputan.",
      question: {
        prompt: "Apa sing becik ditindakake sadurunge nglumpukake tugas?",
        options: [
          { text: "Mriksa maneh wangsulane kanthi tliti", isCorrect: true, feedback: "Bener! Sikap tliti kaya Sadewa mbantu awake dhewe ngendhani kaluputan sadurunge nglumpukake tugas." },
          { text: "Langsung nglumpukake tanpa diwaca maneh", isCorrect: false, feedback: "Durung trep. Becike priksa maneh wangsulanmu dhisik supaya luwih tliti." }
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
    { id: 1, title: "Sampul", narration: "Sugeng rawuh ing Petualangan Ngerteni Pandawa Lima! Ing pasinaon iki, awake dhewe bakal ngenal seni wayang, mangerteni limang tokoh Pandawa, nyemak lelakone, lan nemokake tumindak becik sing bisa ditindakake ing urip saben dina. Ayo, miwiti petualangan iki!" },
    { id: 2, title: "Menu Utama", narration: "Iki menu utama media pasinaon awake dhewe. Kowe bisa milih materi sing arep disinaoni kanthi mencet tombol sing wis ana. Sinaua materi kanthi urut supaya luwih gampang mangerteni crita Pandawa Lima. Kowe uga bisa mbaleni materi lan nyoba dolanan uga evaluasi." },
    { id: 3, title: "Pituduh Panggunaan Media", narration: "Bocah-bocah, gunakna media iki kanthi manut pituduh sing wis disedhiyakake. Kowe bisa maca materi utawa ngrungokake katrangan liwat tombol swara. Penceten gambar tokoh kanggo mangerteni katrangan ngenani tokoh kasebut. Yen wis rampung sinau, aja lali nyoba dolanan lan nggarap evaluasi." },
    { id: 4, title: "Apersepsi – Ayo Ndelok!", narration: "Sadurunge sinau luwih adoh, gatekna gambar pagelaran wayang iki. Apa kowe tau ndeleng pagelaran kaya mangkene? Ing pagelaran wayang, ana tokoh-tokoh sing dimainake dening dhalang. Saben tokoh nduweni jeneng, watak, lan perane dhewe-dhewe. Dina iki awake dhewe bakal ngenal limang tokoh sing diarani Pandawa Lima." },
    { id: 5, title: "Capaian & Tujuan Pasinaon", narration: "Ing pungkasan pasinaon, kowe diajab bisa ngenal wayang lan limang tokoh Pandawa. Kowe uga bakal sinau mangerteni critane, nyritakake maneh kedadeyan penting, lan nemokake tumindak becik sing bisa ditiru ing urip saben dina." },
    { id: 6, title: "Ngerteni Wayang", narration: "Wayang minangka salah sawijining kabudayan Indonesia sing kudu dijaga. Ing pagelaran wayang kulit, tokoh-tokoh wayang dimainake dening dhalang. Dhalang ngobahake wayang lan ngucapake pacelathon supaya critane bisa dimangerteni para penonton. Liwat crita wayang, awake dhewe bisa sinau maneka warna piwulang urip." },
    { id: 7, title: "Ngerteni Pandawa Lima", narration: "Pandawa Lima yaiku sebutan kanggo limang sedulur ing crita Mahabharata lan pewayangan. Jenenge yaiku Yudistira, Bima, Arjuna, Nakula, lan Sadewa. Saben tokoh nduweni sipat lan kabisan sing beda. Bedane kuwi ndadekake dheweke bisa padha nglengkapi." },
    { id: 8, title: "Asal-Usul & Sesambungan Kulawarga", narration: "Limang Pandawa iku putrane Prabu Pandu. Yudistira, Bima, lan Arjuna iku putrane Dewi Kunti. Dene Nakula lan Sadewa iku putrane Dewi Madrim. Nakula lan Sadewa minangka sedulur kembar. Sanajan ibune beda, dheweke urip minangka sedulur lan padha tulung-tinulung." },
    { id: 9, title: "Yudistira – Sedulur Mbarep", narration: "Yudistira yaiku sedulur paling tuwa ing Pandawa. Dheweke uga dikenal kanthi jeneng Puntadewa. Yudistira digambarake minangka tokoh sing jujur, sabar, lan wicaksana. Dheweke ngupaya njupuk keputusan kanthi nimbang kahanan. Saka Yudistira, awake dhewe sinau supaya tansah jujur, tumindak adil, lan ora kesusu nalika njupuk keputusan." },
    { id: 10, title: "Bima – Kuwat & Wani", narration: "Bima yaiku sedulur nomer loro ing Pandawa. Dheweke uga dikenal kanthi jeneng Werkudara. Bima nduweni awak sing kuwat lan dikenal wani uga tegas. Ing crita wayang, Bima kerep digambarake nggawa gaman gada. Kekuwatane Bima mulangake marang awake dhewe yen kabisan kudu digunakake kanggo njaga lan nulungi, dudu kanggo nglarani wong liya." },
    { id: 11, title: "Arjuna – Tekun & Trampil", narration: "Arjuna yaiku sedulur nomer telu ing Pandawa. Dheweke dikenal minangka pemanah sing trampil banget. Kabisan Arjuna ora dumadakan diduweni, nanging amarga latihan lan sregep. Saka Arjuna, awake dhewe sinau yen kabisan bakal saya maju yen gelem usaha, latihan, lan konsentrasi." },
    { id: 12, title: "Nakula – Rajin & Setya", narration: "Nakula yaiku sedulur nomer papat ing Pandawa lan sedulur kembare Sadewa. Dheweke putrane Dewi Madrim. Ing sawetara crita pewayangan, Nakula dikenal nduweni kabisan ngrumat jaran. Nakula mulangake marang awake dhewe supaya sregep, setya, lan tanggung jawab marang tugas sing diwenehake." },
    { id: 13, title: "Sadewa – Pinter & Tliti", narration: "Sadewa yaiku sedulur ragil Pandawa lan sedulur kembare Nakula. Dheweke dikenal minangka tokoh sing pinter, tenang, lan tliti. Sadewa mulangake marang awake dhewe supaya mikir sadurunge tumindak lan mriksa maneh pakaryan supaya ora ana kaluputan." },
    { id: 14, title: "Beda & Saling Nglengkapi", narration: "Bocah-bocah, saiki awake dhewe wis ngenal limang Pandawa. Yudistira dikenal jujur lan wicaksana. Bima kuwat lan wani. Arjuna tekun lan trampil. Nakula rajin lan setya. Sadewa pinter lan tliti. Dheweke nduweni kaluwihan dhewe-dhewe. Awake dhewe uga kudu ngajeni bedane kanca lan gelem kerja bareng." },
    { id: 15, title: "Lelakon Pandawa Lima", narration: "Pandawa Lima urip ing kulawarga gedhe bebarengan karo kelompok Kurawa. Wiwitane, dheweke isih nduweni sesambungan minangka sedulur. Nanging, banjur ana pasulayan amarga perkara kuwasa lan pepenginane nguwasani kerajaan. Ing salah siji bagean crita, Pandawa kalah nalika dolanan dadu saengga kudu ngalami masa pangasingan. Sajrone wektu kasebut, dheweke ngadhepi akeh tantangan lan ngupaya tetep rukun. Sawise masa pangasingan rampung, pasulayan isih diterusake lan pungkasane dadi perang gedhe sing diarani Bharatayudha. Crita iki nduweni sawetara versi, mula awake dhewe sinau garis gedhene wae." },
    { id: 16, title: "Piwulang Becik", narration: "Crita Pandawa menehi sawetara piwulang. Awake dhewe bisa sinau supaya jujur, wani, tanggung jawab, kerja bareng, ora gampang nyerah, lan padha ngajeni. Tuladhane, ngomong jujur marang guru, nindakake piket bebarengan, nulungi kanca sing kangelan, lan ora ngece kanca sing nduweni kabisan beda." },
    { id: 17, title: "Ayo Dolanan!", narration: "Saiki wayahe dolanan! Cocogna saben tokoh Pandawa karo sipat utawa ciri sing trep. Wacanen pilihan kanthi tliti, banjur pasangna jeneng tokoh karo wangsulane. Yen wangsulanmu bener, bakal katon tandha apik. Yen durung trep, aja kuwatir, kowe bisa nyoba maneh." },
    { id: 18, title: "Evaluasi – Kuis Pangerten", narration: "Ayo nglunjaki pangertenmu! Pilih siji wangsulan sing paling trep. Garapen 10 pitakon kanthi tliti. Saben wangsulan bener entuk 10 poin. Skor paling dhuwur yaiku 100." },
    { id: 19, title: "Asil Evaluasi & Refleksi", narration: "Sugeng, kowe wis ngrampungake kuis! Gatekna nilai sing kokoleh. Nilai ora mung siji-sijine perkara sing penting. Sing luwih penting yaiku kowe mangerteni materi lan bisa nindakake tumindak becik ing urip saben dina. Saiki, pikirna tokoh sing paling koksenengi lan tumindak becik apa sing arep koktiru." },
    { id: 20, title: "Profil Penyusun & Panutup", narration: "Mangkono petualangan awake dhewe nalika ngenal Pandawa Lima. Muga-muga kowe saya ngerti wayang minangka kabudayan Indonesia lan bisa niru tumindak becik saka para tokoh. Elinga, saben wong nduweni kaluwihan dhewe-dhewe. Ayo padha ngajeni, tetulung, lan kerja bareng. Matur nuwun wis sinau bebarengan. Nganti ketemu maneh!" }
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
      desc: "Tokoh wayang digawe saka kulit sing dibentuk lan dihias nganggo tatahan lan warna sing endah."
    },
    {
      id: "dalang",
      title: "Dhalang",
      desc: "Dhalang yaiku wong sing nglakokake wayang lan nyritakake lakon liwat obahing wayang lan pacelathon para tokoh."
    },
    {
      id: "kelir",
      title: "Kelir",
      desc: "Kelir yaiku layar putih sing digunakake ing pagelaran wayang kulit minangka papan bayangane wayang."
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
