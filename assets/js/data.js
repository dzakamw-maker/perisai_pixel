// Pusat konfigurasi dan konten statis kampanye "Perisai Pixel"
// Edit bagian `socials` di bawah ini untuk mengganti username/URL media sosial di semua halaman sekaligus.

window.PERISAI_DATA = {
  brand: {
    name: 'PERISAI PIXEL',
    tagline: 'Jadi Perisai, Bukan Penonton — Kampanye Anti-Bullying Pelajar Indonesia',
    hashtag: '#PerisaiPixel #LawanBullying',
    year: '2026'
  },

  navItems: [
    { id: 'beranda', stage: '01', label: 'Beranda', href: 'index.html' },
    { id: 'edukasi', stage: '02', label: 'Kenali Bullying', href: 'edukasi.html' },
    { id: 'aksi', stage: '03', label: 'Aksi & Bantuan', href: 'aksi.html' },
    { id: 'komunitas', stage: '04', label: 'Komunitas & Medsos', href: 'komunitas.html' }
  ],

  // Konfigurasi terpusat link media sosial (IG / TikTok / Threads)
  socials: [
    {
      id: 'instagram',
      name: 'Instagram',
      short: 'IG',
      handle: '@dzakaharja',
      url: 'https://www.instagram.com/dzakaharja/',
      bg: '#FFE4E6',
      accent: '#E11D48',
      focus: 'Infografis Pixel & Stiker Story',
      desc: 'Simpan carousel panduan menghadapi cyberbullying, template story kelas aman, dan kampanye visual harian.'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      short: 'TikTok',
      handle: '@ada_aja006',
      url: 'https://www.tiktok.com/@ada_aja006',
      bg: '#ECFEFF',
      accent: '#0891B2',
      focus: 'Video Skenario Upstander',
      desc: 'Tonton sketsa singkat cara menolong teman di lorong sekolah atau grup chat tanpa memperkeruh suasana.'
    },
    {
      id: 'threads',
      name: 'Threads',
      short: 'Threads',
      handle: '@dzakaharja',
      url: 'https://www.threads.com/@dzakaharja',
      bg: '#FEF3C7',
      accent: '#D97706',
      focus: 'Diskusi Ruang Aman Pelajar',
      desc: 'Ikut obrolan harian tentang empati digital, kesehatan mental remaja, dan cara membangun lingkaran teman suportif.'
    }
  ],

  // Halaman 1: Dialog RPG interaktif di Beranda
  dialogues: {
    intro: {
      speaker: 'KAPTEN PERISAI',
      text: 'Halo, Petualang! Bullying sering menyamar jadi "candaan biasa", padahal bisa melukai mental teman kita. Pilih topik di bawah untuk melihat misi kampanye!'
    },
    about: {
      speaker: 'KAPTEN PERISAI',
      text: 'Perisai Pixel adalah gerakan pelajar SMP–SMA untuk mengenali 4 bentuk bullying, melatih reaksi aman sebagai Upstander, dan saling melindungi baik di sekolah maupun media sosial.'
    },
    why: {
      speaker: 'KAPTEN PERISAI',
      text: 'Penelitian menunjukkan saat satu orang saksi berani membela atau mengalihkan situasi, tindakan bullying sering berhenti dalam hitungan detik. Kamu punya kekuatan itu!'
    },
    start: {
      speaker: 'KAPTEN PERISAI',
      text: 'Rute quest kita jelas: Babak 2 kenali wujud "Monster Bullying", Babak 3 latih skenario aksi & cara melapor ke SAPA 129/Guru BK, lalu Babak 4 tulis janjimu & sebarkan di medsos!'
    }
  },

  // Halaman 1: Kartu Fakta vs Mitos
  myths: [
    {
      id: 'm1',
      myth: '"Dibully itu cuma becandaan biar mental makin kuat."',
      fact: 'Candaan membuat semua orang tertawa bersama. Bullying bersifat menyakitkan, berulang, dan punya ketimpangan kuasa—dampaknya melemahkan rasa aman, bukan menguatkan.',
      tag: 'Mitos #1'
    },
    {
      id: 'm2',
      myth: '"Kalau didiamkan saja, pelakunya pasti bosan sendiri."',
      fact: 'Diam tanpa dukungan sering dianggap pembiaran. Dukungan teman sebaya (Upstander) dan pelaporan ke pihak aman jauh lebih efektif menghentikan siklus perundungan.',
      tag: 'Mitos #2'
    },
    {
      id: 'm3',
      myth: '"Cyberbullying tidak separah ejekan langsung di sekolah."',
      fact: 'Hinaan di medsos atau grup chat tersebar cepat dan bertahan 24 jam tanpa ruang aman di rumah, sehingga memicu kecemasan berat dan rasa malu berkepanjangan.',
      tag: 'Mitos #3'
    },
    {
      id: 'm4',
      myth: '"Melapor ke Guru BK atau orang tua artinya cepu."',
      fact: 'Mengadu untuk menjatuhkan orang iseng berbeda dengan melapor demi keselamatan. Melapor adalah aksi berani untuk menyelamatkan diri sendiri atau teman.',
      tag: 'Mitos #4'
    }
  ],

  // Halaman 2: Monsterpedia (4 Jenis Bullying)
  monsters: [
    {
      id: 'fisik',
      name: 'Physical Golem',
      category: 'Bullying Fisik',
      threat: 90,
      badgeBg: '#FFE4E6',
      badgeText: '#9F1239',
      barColor: '#E11D48',
      summary: 'Kekerasan langsung yang menyasar tubuh atau barang pribadi teman hingga terasa terancam.',
      attacks: [
        'Mendorong, menjegal, menampar, atau memukul di koridor/lapangan.',
        'Merusak, mencoret, membuang, atau menyembunyikan tas dan alat tulis.',
        'Memalak uang jajan atau memaksa melakukan sesuatu dengan ancaman fisik.'
      ],
      signs: [
        'Memar, luka, atau pakaian sobek yang alasannya selalu berubah-ubah.',
        'Enggan melewati area sepi, toilet sekolah, atau pulang sendirian.',
        'Barang pribadi sering hilang atau rusak tanpa penjelasan.'
      ],
      impact: 'Cedera fisik nyata, rasa waswas terus-menerus di lingkungan sekolah, dan turunnya kehadiran belajar.',
      counter: 'Segera menjauh ke area ramai atau ruang guru/BK. Dokumentasikan luka atau kerusakan barang, lalu laporkan ke Wali Kelas, Guru BK, atau Tim TPPK sekolah.'
    },
    {
      id: 'verbal',
      name: 'Verbal Slime',
      category: 'Bullying Verbal',
      threat: 85,
      badgeBg: '#ECFDF5',
      badgeText: '#065F46',
      barColor: '#10B981',
      summary: 'Serangan lewat kata-kata tajam, julukan buruk, atau hinaan berulang yang meruntuhkan harga diri.',
      attacks: [
        'Body-shaming, mengejek logat bicara, kondisi ekonomi, atau nama orang tua.',
        'Menghina terus-menerus lalu berdalih "ah baper, cuma bercanda".',
        'Membentak, mengintimidasi, atau mempermalukan di depan kelas.'
      ],
      signs: [
        'Tampak tegang setiap kali namanya dipanggil di kelas.',
        'Sering merendahkan diri sendiri dan kehilangan kepercayaan diri.',
        'Menjadi pendiam mendadak atau takut menjawab pertanyaan guru.'
      ],
      impact: 'Luka emosional mendalam, kecemasan sosial, stres akademik, hingga gangguan pola tidur.',
      counter: 'Tetap tenang agar tidak memberi reaksi yang dicari pelaku. Gunakan kalimat tegas singkat ("Stop, itu nggak lucu"), catat tanggal/kejadian, dan cari dukungan teman.'
    },
    {
      id: 'sosial',
      name: 'Social Ghost',
      category: 'Bullying Sosial',
      threat: 80,
      badgeBg: '#EFF6FF',
      badgeText: '#1E40AF',
      barColor: '#2563EB',
      summary: 'Perundungan relasional yang merusak reputasi dan mengucilkan seseorang dari pergaulan.',
      attacks: [
        'Sengaja tidak mengajak masuk kelompok tugas atau mengeluarkan dari grup chat.',
        'Menyebar rumor palsu untuk menghancurkan nama baik teman.',
        'Mengancam teman lain agar ikut menjauhi atau melakukan silent treatment.'
      ],
      signs: [
        'Tiba-tiba makan siang sendirian di sudut kantin atau perpustakaan.',
        'Terlihat cemas saat pembagian kelompok kerja di kelas.',
        'Ditinggalkan lingkaran pertemanan lama secara serentak tanpa sebab jelas.'
      ],
      impact: 'Kesepian berat, merasa tidak berharga di sekolah, dan terhambatnya perkembangan sosial remaja.',
      counter: 'Kehadiran SATU teman saja sudah cukup melemahkan Social Ghost. Ajak teman yang terkucil bergabung ke kelompokmu dan sampaikan situasi ke guru pembimbing.'
    },
    {
      id: 'cyber',
      name: 'Cyber Troll',
      category: 'Cyberbullying',
      threat: 95,
      badgeBg: '#F3E8FF',
      badgeText: '#5B21B6',
      barColor: '#7C3AED',
      summary: 'Perundungan lewat media sosial, aplikasi pesan, atau game online yang menyerang tanpa mengenal waktu.',
      attacks: [
        'Komentar jahat/kebencian berjamaah di IG, TikTok, Threads, atau X.',
        'Mengedit foto/video teman menjadi stiker ejekan atau meme memalukan.',
        'Teror DM anonim, penyebaran chat pribadi (doxing), atau akun palsu.'
      ],
      signs: [
        'Panik, gemetar, atau langsung menutup ponsel setiap ada notifikasi.',
        'Menghapus seluruh foto/akun media sosial secara mendadak.',
        'Sulit tidur dan murung setelah bermain ponsel atau game online.'
      ],
      impact: 'Tekanan psikologis 24/7 bahkan saat berada di rumah, ketakutan jejak digital, hingga isolasi diri.',
      counter: 'Jangan membalas emosi di kolom komentar. Screenshot semua bukti lengkap dengan username & waktu, blokir & laporkan akun ke platform, lalu konsultasi dengan orang tua/SAPA 129.'
    }
  ],

  // Halaman 2: Peran di sekitar bullying
  roles: [
    {
      id: 'upstander',
      title: 'Upstander (Ksatria Perisai)',
      badge: 'PERAN HARAPAN',
      color: '#10B981',
      desc: 'Saksi yang memilih tidak tinggal diam dan bertindak secara aman—mulai dari mengalihkan perhatian pelaku, mendampingi korban, hingga melapor ke guru/orang tua.',
      tips: 'Kamu tidak perlu berkelahi untuk jadi pahlawan. Menemani korban jalan ke kantin atau mengatakan "udah, nggak asik" sudah sangat berarti.'
    },
    {
      id: 'bystander',
      title: 'Bystander (Penonton Pasif)',
      badge: 'ZONA RISIKO',
      color: '#F59E0B',
      desc: 'Orang yang melihat atau membaca kejadian bullying tetapi memilih diam, ikut tertawa, atau malah merekam video untuk disebar ulang.',
      tips: 'Rekaman video bullying yang disebar ulang justru melipatgandakan trauma korban. Simpan bukti hanya untuk diserahkan ke pihak berwenang.'
    },
    {
      id: 'korban',
      title: 'Target / Korban',
      badge: 'BERHAK AMAN',
      color: '#2563EB',
      desc: 'Siapa pun bisa menjadi target bullying—bukan karena ia lemah atau salah, melainkan karena pelaku memilih menyalahgunakan kuasa.',
      tips: 'Ingat: kamu tidak pernah sendirian dan tidak harus menanggungnya diam-diam. Ceritakan ke orang dewasa yang kamu percaya.'
    },
    {
      id: 'pelaku',
      title: 'Pelaku (Aggressor)',
      badge: 'PERLU DIHENTIKAN',
      color: '#E11D48',
      desc: 'Individu atau kelompok yang menindas berulang kali, sering kali dipicu rasa ingin berkuasa, tekanan pergaulan, atau meniru kekerasan yang pernah dilihat.',
      tips: 'Menghentikan perilaku ini sejak dini lewat batas tegas dan konseling mencegah luka lebih luas bagi semua pihak.'
    }
  ],

  // Halaman 3: Kuis Skenario RPG
  quizScenarios: [
    {
      id: 's1',
      location: 'STAGE 1 · KORIDOR KELAS',
      monsterId: 'fisik',
      prompt: 'Saat jam istirahat, tas Raka sengaja dijegal sampai bukunya berhamburan, lalu dua siswa menertawakannya. Apa aksimu?',
      options: [
        {
          key: 'A',
          label: 'Ikut tertawa pelan supaya tidak ikut jadi sasaran mereka.',
          delta: -20,
          isBest: false,
          feedback: 'Ikut tertawa membuat pelaku merasa aksinya didukung. Raka jadi merasa sendirian di kelas.'
        },
        {
          key: 'B',
          label: 'Hampiri Raka, bantu pungut bukunya, lalu ajak ia berjalan bersama ke area kantin yang ramai.',
          delta: 25,
          isBest: true,
          feedback: 'Jurus Upstander tepat! Kamu memutus momentum pelaku tanpa memicu baku hantam dan langsung memberi rasa aman pada Raka.'
        },
        {
          key: 'C',
          label: 'Dorong balik si pelaku dengan keras sambil berteriak memakinya.',
          delta: -10,
          isBest: false,
          feedback: 'Membalas dengan kekerasan fisik justru berisiko memicu perkelahian dan membahayakan dirimu sendiri.'
        }
      ]
    },
    {
      id: 's2',
      location: 'STAGE 2 · GRUP CHAT KELAS',
      monsterId: 'cyber',
      prompt: 'Di grup WhatsApp, foto temanmu yang sedang tertidur dijadikan stiker editan yang menghina fisiknya. Banyak yang mengirim stiker tawa.',
      options: [
        {
          key: 'A',
          label: 'Kirim pesan tenang: "Eh tolong hapus ya, nggak nyaman liat teman dijadiin bahan ejekan", lalu DM temanmu untuk memastikan ia baik-baik saja.',
          delta: 25,
          isBest: true,
          feedback: 'Brilian! Menegur dengan tenang menghentikan efek ikut-ikutan di grup, dan pesan pribadi membuat temanmu tahu ia punya pembela.'
        },
        {
          key: 'B',
          label: 'Simpan stikernya diam-diam untuk dipakai saat bercanda nanti.',
          delta: -20,
          isBest: false,
          feedback: 'Menyimpan dan menyebarkan ulang stiker ejekan berarti ikut melanggengkan cyberbullying.'
        },
        {
          key: 'C',
          label: 'Mengeluarkan diri sendiri dari grup tanpa bilang apa-apa kepada siapa pun.',
          delta: 0,
          isBest: false,
          feedback: 'Menghindar memang aman, tapi korban tetap butuh satu dukungan nyata atau teguran sehat agar grup tidak beracun.'
        }
      ]
    },
    {
      id: 's3',
      location: 'STAGE 3 · KOLOM KOMENTAR MEDSOS',
      monsterId: 'verbal',
      prompt: 'Temanmu baru mengunggah karya gambarnya di TikTok/IG, lalu beberapa akun melempar komentar merendahkan dan mengejek penampilannya.',
      options: [
        {
          key: 'A',
          label: 'Tulis komentar suportif soal karyanya, screenshot komentar jahat sebagai bukti, dan ajak ia menyaring/memblokir akun pelaku.',
          delta: 25,
          isBest: true,
          feedback: 'Sempurna! Dukungan publik menggeser fokus komentar, sedangkan screenshot + fitur filter menjaga bukti dan ruang aman akun.'
        },
        {
          key: 'B',
          label: 'Membalas komentar mereka dengan kata-kata kasar yang lebih parah.',
          delta: -15,
          isBest: false,
          feedback: 'Perang komentar memperpanjang keributan algoritma dan meningkatkan jangkauan komentar jahat tersebut.'
        },
        {
          key: 'C',
          label: 'Membagikan tangkapan layar komentar jahat itu ke grup gosip lain.',
          delta: -20,
          isBest: false,
          feedback: 'Menyebarkan ulang hanya mempermalukan temanmu di tempat baru.'
        }
      ]
    },
    {
      id: 's4',
      location: 'STAGE 4 · TUGAS KELOMPOK',
      monsterId: 'sosial',
      prompt: 'Saat pembagian kelompok proyek, Dinda sengaja dicoret dari daftar oleh teman-temannya dan tidak diajak berdiskusi sama sekali.',
      options: [
        {
          key: 'A',
          label: 'Ajak Dinda bergabung ke kelompokmu dengan pembagian tugas yang adil, lalu informasikan ke guru bila pengucilan berlanjut.',
          delta: 25,
          isBest: true,
          feedback: 'Aksi Ksatria Perisai! Mengubah isolasi menjadi inklusi adalah counter terkuat menghadapi Social Ghost.'
        },
        {
          key: 'B',
          label: 'Diam saja karena anggota kelompokmu sudah pas.',
          delta: -10,
          isBest: false,
          feedback: 'Membiarkan teman terkucil membuat Social Ghost semakin kuat di kelas.'
        },
        {
          key: 'C',
          label: 'Menyuruh Dinda mengalah dan mengerjakan tugas sendirian saja.',
          delta: -15,
          isBest: false,
          feedback: 'Menyalahkan korban agar tidak merepotkan justru menambah beban mentalnya.'
        }
      ]
    }
  ],

  // Halaman 3: Panduan langkah aman
  actionGuides: {
    korban: {
      title: 'Equip Shield: Jika Kamu Mengalami Bullying',
      steps: [
        { num: '01', head: 'Prioritaskan Keselamatan Fisik', body: 'Jangan hadapi pelaku sendirian di tempat sepi. Segera pindah ke koridor ramai, kelas berpenghuni, atau ruang guru.' },
        { num: '02', head: 'Jangan Balas dengan Kekerasan', body: 'Menjawab singkat secara asertif ("Stop, aku nggak suka") atau langsung pergi jauh lebih aman daripada terpancing emosi.' },
        { num: '03', head: 'Simpan Bukti Secara Rapi', body: 'Screenshot chat/komentar (pastikan username & tanggal terlihat), catat waktu kejadian, serta siapa saja saksi di lokasi.' },
        { num: '04', head: 'Bicara ke Pihak Terpercaya', body: 'Ceritakan pada orang tua, Wali Kelas, Guru BK, atau gunakan layanan resmi SAPA 129. Kamu berhak dilindungi.' }
      ]
    },
    upstander: {
      title: 'Equip Shield: Jika Kamu Melihat Teman Dibully (Upstander)',
      steps: [
        { num: '01', head: 'Alihkan Perhatian dengan Aman', body: 'Potong situasi tanpa konfrontasi fisik—misalnya pura-pura memanggil korban karena dicari guru atau diajak ke kantin.' },
        { num: '02', head: 'Dampingi Korban Setelah Kejadian', body: 'Tanyakan keadaannya secara pribadi. Kalimat "Aku di pihakmu, itu bukan salahmu" sangat membantu pemulihan.' },
        { num: '03', head: 'Jangan Rekam untuk Konten Viral', body: 'Jangan memposting ulang video atau stiker ejekan. Jika merekam/screenshot demi bukti, serahkan langsung ke Guru BK/orang tua.' },
        { num: '04', head: 'Dampingi Saat Melapor', body: 'Banyak korban takut melapor sendirian. Menawarkan diri menemani ke ruang BK bisa menjadi titik balik penghentian bullying.' }
      ]
    }
  },

  // Halaman 4: Avatar dan preset awal untuk Pixel Pledge Wall
  pledgeAvatars: [
    { id: 'knight', name: 'Ksatria Perisai', role: 'Pelindung Koridor' },
    { id: 'scout', name: 'Pengintai Siber', role: 'Penjaga Komentar' },
    { id: 'healer', name: 'Penyembuh Empati', role: 'Pendengar Aman' },
    { id: 'mage', name: 'Penjaga Kata', role: 'Anti Ejekan' }
  ],

  pledgePresets: [
    'Saya berjanji tidak ikut menertawakan ejekan dan siap jadi teman yang aman.',
    'Saya akan berhenti menyebarkan stiker atau gosip yang menyakiti teman di grup chat.',
    'Saya berani menemani teman yang terkucil dan melapor ke pihak aman bila ada bullying.',
    'Saya memilih komentar yang membangun dan menghargai batas privasi di media sosial.'
  ],

  defaultPledges: [
    {
      id: 'seed-1',
      name: 'Nadia P.',
      group: 'XI RPL 2',
      avatar: 'knight',
      text: 'Mulai hari ini berhenti pakai julukan fisik buat bercanda. Kita jaga kelas tetap nyaman!',
      date: 'Contoh'
    },
    {
      id: 'seed-2',
      name: 'Rafi Akbar',
      group: 'OSIS Sekolah',
      avatar: 'scout',
      text: 'Kalau lihat teman dikeroyok di kolom komentar, aku bakal langsung kasih dukungan dan bantu lapor.',
      date: 'Contoh'
    },
    {
      id: 'seed-3',
      name: 'Salsa & Tim',
      group: 'Klub Mading',
      avatar: 'healer',
      text: 'Nggak ada yang boleh makan atau kerja kelompok sendirian di kelas kami.',
      date: 'Contoh'
    }
  ]
};
