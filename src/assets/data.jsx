export const myData = {
  navigation: [
    { index: "01", label: { en: "About", id: "Tentang" }, href: "#about" },
    { index: "02", label: { en: "Experience", id: "Pengalaman" }, href: "#experience" },
    { index: "03", label: { en: "Projects", id: "Proyek" }, href: "#projects" },
    { index: "04", label: { en: "Contact", id: "Kontak" }, href: "#contact" },
  ],
  biodata: [
    {
      brand: "FAHRUL SETIAWAN",
      brandSub: "PORTFOLIO DESK · WIB",
      name: "Fahrul Setiawan",
      role: "IT Generalist",
      headlinePrefix: { en: "Connecting ", id: "Menghubungkan " },
      headlineAccent: "systems",
      headlineSuffix: ", design, and code.",
      desc: {
        en: "Connecting IT operations, cloud systems, visual design, and web development into reliable digital solutions.",
        id: "Menghubungkan operasi TI, sistem cloud, desain visual, dan pengembangan web menjadi solusi digital yang andal.",
      },
      location: "Surabaya, East Java, Indonesia",
      currentRole: "Junior Programmer",
      currentCompany: "PT. VPoint Media Solusindo",
      currentPeriod: "Oct 2024 – Present · Full-time",
      currentMode: {
        en: "On-site · Android & VB.NET",
        id: "On-site · Android & VB.NET",
      },
      resumeUrl: "/docs/resume.pdf",
      linkedinUrl: "https://www.linkedin.com/in/fahrul-sn/",
    },
  ],
  heroDeck: [
    {
      id: "eng",
      code: "01 // SHIPPED",
      title: { en: "Retail & ERP Apps", id: "Aplikasi Ritel & ERP" },
      meta: "Android · VB.NET",
      note: {
        en: "Daily production apps at PT. VPoint Media Solusindo",
        id: "Aplikasi produksi harian di PT. VPoint Media Solusindo",
      },
      href: "#experience",
      tilt: -4,
    },
    {
      id: "cloud",
      code: "02 // CLOUD & OPS",
      title: { en: "Cloud & Systems", id: "Cloud & Sistem" },
      meta: "GCP · Docker · Node.js",
      note: {
        en: "Bangkit Academy Cloud Cohort + IT infrastructure roots",
        id: "Kohort Cloud Bangkit Academy + fondasi infrastruktur TI",
      },
      href: "#about",
      tilt: 1.5,
      featured: true,
    },
    {
      id: "ui",
      code: "03 // CRAFT",
      title: { en: "Interactive Web & AI", id: "Web Interaktif & AI" },
      meta: "React · Konva.js · ML",
      note: {
        en: "Canvas low-code UX, NLP moderation & waste detection",
        id: "UX kanvas low-code, moderasi NLP & deteksi sampah ML",
      },
      href: "#projects",
      tilt: 4.5,
    },
  ],
  telemetry: [
    {
      label: { en: "EXPERIENCE SPAN", id: "RENTANG PENGALAMAN" },
      value: { en: "2018 – Present", id: "2018 – Sekarang" },
      sub: {
        en: "5 roles across IT, design & dev",
        id: "5 peran di bidang TI, desain & dev",
      },
    },
    {
      label: { en: "PRIMARY STACK", id: "STACK UTAMA" },
      value: "Android · VB.NET",
      sub: {
        en: "Retail & business applications",
        id: "Aplikasi ritel & operasional bisnis",
      },
    },
    {
      label: { en: "AVAILABILITY", id: "KETERSEDIAAN" },
      value: { en: "Open to Connect", id: "Terbuka Berkolaborasi" },
      sub: "Surabaya, ID · UTC+7 (WIB)",
      accent: true,
    },
  ],
  storyBridges: [
    {
      id: "hero-about",
      chapter: "CH.00 → CH.01",
      era: "2018 · ORIGIN",
      titlePrefix: { en: "Before code, ", id: "Sebelum kode, " },
      titleAccent: { en: "systems", id: "sistem" },
      titleSuffix: {
        en: " lived in racks & terminals.",
        id: " berjalan di rak server & terminal.",
      },
      caption: {
        en: "Hardware diagnostics, OS rollouts, and cloud signage shaped how every application gets built.",
        id: "Diagnostik perangkat keras, instalasi OS, dan cloud signage membentuk cara setiap aplikasi dibangun.",
      },
      metric: { en: "FOUNDATION", id: "FONDASI" },
      targetHref: "#about",
      targetLabel: { en: "01 About", id: "01 Tentang" },
    },
    {
      id: "about-experience",
      chapter: "CH.01 → CH.02",
      era: { en: "2019 — PRESENT", id: "2019 — SEKARANG" },
      titlePrefix: { en: "From static tools to ", id: "Dari web statis ke " },
      titleAccent: { en: "production", id: "produksi" },
      titleSuffix: { en: " software.", id: " perangkat lunak." },
      caption: {
        en: "Internal operations web tools grew into cloud training at Bangkit, canvas UX at Spheeres, and retail apps at VPoint.",
        id: "Web operasional internal berkembang menjadi pelatihan cloud di Bangkit, UX kanvas di Spheeres, hingga aplikasi ritel di VPoint.",
      },
      metric: { en: "5 ROLES", id: "5 PERAN" },
      targetHref: "#experience",
      targetLabel: { en: "02 Experience", id: "02 Pengalaman" },
    },
    {
      id: "experience-projects",
      chapter: "CH.02 → CH.03",
      era: { en: "PROOF OF WORK", id: "BUKTI KARYA" },
      titlePrefix: { en: "Ideas tested under ", id: "Ide diuji di bawah " },
      titleAccent: { en: "real", id: "beban" },
      titleSuffix: { en: " workloads.", id: " kerja nyata." },
      caption: {
        en: "Turning Indonesian NLP moderation and ML waste classification into deployed, usable systems.",
        id: "Mengubah moderasi NLP bahasa Indonesia dan klasifikasi sampah ML menjadi sistem yang siap dipakai.",
      },
      metric: { en: "SHIPPED BUILDS", id: "PRODUK RILIS" },
      targetHref: "#projects",
      targetLabel: { en: "03 Projects", id: "03 Proyek" },
    },
    {
      id: "projects-contact",
      chapter: "CH.03 → CH.04",
      era: { en: "OPEN CHANNEL", id: "KANAL TERBUKA" },
      titlePrefix: { en: "Ready for the ", id: "Siap untuk " },
      titleAccent: { en: "next", id: "langkah" },
      titleSuffix: { en: " build.", id: " berikutnya." },
      caption: {
        en: "Bridging systems reliability, thoughtful interfaces, and maintainable code for teams that ship.",
        id: "Menjembatani keandalan sistem, antarmuka yang rapi, dan kode yang mudah dirawat untuk tim yang bergerak cepat.",
      },
      metric: "WIB · UTC+7",
      targetHref: "#contact",
      targetLabel: { en: "04 Connect", id: "04 Kontak" },
    },
  ],
  about: {
    chapters: ["01 // 2018", "02 // 2019–2024", "03 // PRESENT"],
    paragraphs: [
      {
        before: {
          en: "My journey in technology began in 2018 as an IT Support Staff, handling OS and software deployments, hardware and network troubleshooting, cloud signage monitoring, and marketing media. That hands-on foundation taught me how infrastructure, tooling, and user-facing design connect.",
          id: "Perjalanan saya di dunia teknologi dimulai pada 2018 sebagai staf IT Support yang menangani instalasi OS dan perangkat lunak, troubleshooting perangkat keras dan jaringan, pemantauan cloud signage, serta media pemasaran. Fondasi teknis ini mengajarkan bagaimana infrastruktur, perkakas, dan desain antarmuka saling terhubung.",
        },
      },
      {
        before: {
          en: "In 2019, building a static website for company operations sparked my transition into software and web engineering. While pursuing a Computer Science degree, I deepened my cloud architecture skills through ",
          id: "Pada 2019, membangun situs web statis untuk operasional perusahaan memicu ketertarikan saya masuk ke rekayasa perangkat lunak dan web. Sembari menempuh studi Ilmu Komputasi, saya memperdalam arsitektur cloud melalui ",
        },
        highlight: "Bangkit Academy",
        after: {
          en: " and later built interactive canvas experiences as a Low-Code Developer Intern at Spheeres.",
          id: " dan kemudian membangun pengalaman kanvas interaktif sebagai Low-Code Developer Intern di Spheeres.",
        },
      },
      {
        before: {
          en: "Today, as an IT Generalist, I bridge troubleshooting, cloud systems, UI/UX craft, and web engineering to ship practical, maintainable solutions. Outside of work, I play badminton and spend time with my cats.",
          id: "Saat ini, sebagai IT Generalist, saya menjembatani troubleshooting, sistem cloud, desain UI/UX, dan rekayasa web untuk menghadirkan solusi yang praktis dan mudah dirawat. Di luar jam kerja, saya bermain bulu tangkis dan menghabiskan waktu bersama kucing-kucing saya.",
        },
      },
    ],
    capabilities: [
      { domain: "Mobile", focus: "Android Development", active: true },
      { domain: "Desktop / ERP", focus: "Visual Basic .NET (VB.NET)", active: true },
      { domain: "Cloud & Web", focus: "GCP · React · Node.js · Docker", active: false },
      { domain: "Visual & Media", focus: "UI/UX · Corel Draw · Photoshop", active: false },
    ],
    coreChips: [
      { name: "Android", level: "Active", hot: true },
      { name: "VB.NET", level: "Active", hot: true },
      { name: "React", level: "Web", hot: false },
      { name: "GCP", level: "Cloud", hot: false },
      { name: "Node.js", level: "API", hot: false },
      { name: "Docker", level: "Ops", hot: false },
      { name: "Konva.js", level: "Canvas", hot: false },
      { name: "JavaScript", level: "Core", hot: false },
      { name: "UI / UX", level: "Design", hot: false },
    ],
  },
  marquee: {
    topRow: [
      { label: "Android", tag: "Mobile" },
      { label: "VB.NET", tag: "ERP" },
      { label: "React", tag: "Frontend" },
      { label: "Google Cloud", tag: "Cloud" },
      { label: "Node.js", tag: "API" },
      { label: "Docker", tag: "Container" },
      { label: "Konva.js", tag: "Canvas" },
      { label: "TensorFlow", tag: "ML" },
    ],
    bottomRow: [
      { label: "PT. VPoint Media Solusindo", tag: "Active" },
      { label: "Spheeres", tag: "Low-Code" },
      { label: "Bangkit Academy", tag: "GCP Cohort" },
      { label: "Golden Nusantara", tag: "Design & Ops" },
      { label: "SinarOzora Lestari", tag: "IT Ops" },
      { label: "aisa Bot", tag: "NLP" },
      { label: "Sortify App", tag: "Android + ML" },
    ],
  },
  exper: [
    {
      year: "Oct 2024 - Present",
      pos: "Junior Programmer",
      comp: "PT. VPoint Media Solusindo",
      category: "Engineering",
      status: "ACTIVE",
      location: "Surabaya · Full-time · On-site",
      skills: ["Android Development", "Visual Basic .NET (VB.NET)"],
      desc: {
        en: "Developing and maintaining Android and VB.NET applications for retail and business operations.",
        id: "Mengembangkan dan memelihara aplikasi Android serta VB.NET untuk kebutuhan operasional ritel dan bisnis.",
      },
    },
    {
      year: "Jan - Jul 2024",
      pos: "Low-Code Developer Intern",
      comp: "Spheeres",
      category: "Engineering",
      status: "COMPLETED",
      location: "Internship",
      skills: ["Konva.js"],
      desc: {
        en: "Developed the front-end application for Spheres Low Code using Konva.js.",
        id: "Mengembangkan aplikasi front-end untuk platform Spheres Low Code menggunakan Konva.js.",
      },
    },
    {
      year: "Feb - Jul 2023",
      pos: "Cloud Computing Cohort",
      comp: "Bangkit Academy",
      category: "Cloud & IT",
      status: "COMPLETED",
      location: "Cohort Program",
      skills: ["Google Cloud", "JavaScript", "Node.js", "Hapi", "Docker"],
      desc: {
        en: "Learning technical aspects of cloud computing and GCP and soft skills such as critical thinking, project management, and time management. Collaborating on a team project to create a useful product for the community.",
        id: "Mempelajari aspek teknis cloud computing dan Google Cloud Platform serta kolaborasi tim lintas disiplin untuk membangun produk yang bermanfaat bagi masyarakat.",
      },
    },
    {
      year: "2020 - 2023",
      pos: "Admin Design Staff",
      comp: "Golden Nusantara",
      category: "IT & Design",
      status: "COMPLETED",
      location: "Operations & Design",
      skills: ["Corel Draw", "Photoshop"],
      desc: {
        en: "Providing custom design solutions based on client requests and redesigning client-provided designs for production purposes. Managing warehouse stock administration and handling monthly tax input and reporting.",
        id: "Menyediakan solusi desain kustom sesuai permintaan klien, menyiapkan ulang desain untuk produksi, mengelola administrasi stok gudang, serta menangani input dan pelaporan pajak bulanan.",
      },
    },
    {
      year: "2018 - 2020",
      pos: "IT Support Staff",
      comp: "SinarOzora Lestari",
      category: "Cloud & IT",
      status: "COMPLETED",
      location: "IT Operations",
      skills: [
        "HTML",
        "CSS",
        "Corel Draw",
        "Photoshop",
        "After Effect",
        "Vegas Pro",
      ],
      desc: {
        en: "Performing installation of operating systems and software on office products and equipment, designing brochures, editing videos for marketing and presentation purposes, creating simple websites, monitoring product display signage through cloud services, and troubleshooting hardware, software, and network issues.",
        id: "Menangani instalasi OS dan perangkat lunak kantor, desain brosur, penyuntingan video pemasaran, pembuatan web sederhana, pemantauan cloud display signage, serta troubleshooting perangkat keras, perangkat lunak, dan jaringan.",
      },
    },
  ],
  projects: [
    {
      title: "aisa",
      filterKey: "NLP / AI",
      category: "NLP · DISCORD BOT",
      img: "/img/aisa.jpg",
      link: "https://aisa-three.vercel.app/",
      github: "https://github.com/fahrulsn/aisa-bot",
      techs: [
        "NLP",
        "Machine Learning",
        "Python",
        "Tensorflow",
        "Flask",
        "Docker",
      ],
      desc: {
        en: "aisa is a Discord bot designed to detect hate speech and offensive language in Indonesian. The bot uses natural language processing (NLP) techniques to identify and flag inappropriate messages in Discord servers.",
        id: "aisa adalah bot Discord yang dirancang untuk mendeteksi ujaran kebencian dan bahasa kasar dalam bahasa Indonesia menggunakan teknik pemrosesan bahasa alami (NLP) untuk menandai pesan di server Discord.",
      },
      highlights: {
        en: [
          "Indonesian hate-speech & abusive language classification pipeline",
          "Flask API inference service packaged in Docker",
          "Real-time Discord message flagging for server moderation",
        ],
        id: [
          "Pipeline klasifikasi ujaran kebencian & kata kasar berbahasa Indonesia",
          "Layanan inferensi API Flask yang dikemas dengan Docker",
          "Penandaan pesan Discord secara real-time untuk moderasi server",
        ],
      },
    },
    {
      title: "Sortify App",
      filterKey: "Android & Cloud",
      category: "ML · ANDROID + CLOUD",
      img: "/img/sortify.jpg",
      link: "https://sortify-web.vercel.app/",
      github: "https://github.com/Sortify-Capstone/Sortify",
      techs: [
        "Google Cloud",
        "Machine Learning",
        "Android",
        "JavaScript",
        "Docker",
      ],
      desc: {
        en: "Sortify is an image waste detection app to detect user's type of waste. It can detect type of waste to distinguish different kinds of waste and identify recyclable waste also with voice assist feature for disabilities.",
        id: "Sortify adalah aplikasi deteksi sampah berbasis gambar untuk mengenali jenis sampah yang dapat didaur ulang, dilengkapi fitur asisten suara untuk aksesibilitas penyandang disabilitas.",
      },
      highlights: {
        en: [
          "Bangkit Academy capstone combining Android client and Google Cloud services",
          "Image-based recyclable vs non-recyclable waste classification",
          "Accessible voice-assist feedback for visually impaired users",
        ],
        id: [
          "Proyek capstone Bangkit Academy yang menggabungkan klien Android dan layanan Google Cloud",
          "Klasifikasi citra jenis sampah yang dapat didaur ulang maupun tidak",
          "Fitur asisten suara aksesibel untuk membantu pengguna tunanetra",
        ],
      },
    },
  ],
  faq: [
    {
      q: {
        en: "What kind of roles or projects do you focus on?",
        id: "Peran atau proyek seperti apa yang menjadi fokus utama Anda?",
      },
      a: {
        en: "Currently I build Android and VB.NET applications for retail and business operations at PT. VPoint Media Solusindo, while also crafting web interfaces with React, cloud APIs with Node.js/GCP, and solving hands-on IT operations challenges.",
        id: "Saat ini saya mengembangkan aplikasi Android dan VB.NET untuk operasional ritel dan bisnis di PT. VPoint Media Solusindo, sekaligus membangun antarmuka web React, API cloud dengan Node.js/GCP, serta menangani kebutuhan operasional TI.",
      },
    },
    {
      q: {
        en: "Why do you describe yourself as an IT Generalist?",
        id: "Mengapa Anda menyebut diri sebagai IT Generalist?",
      },
      a: {
        en: "My background spans hardware/network troubleshooting and OS deployments (since 2018), visual design, cloud computing (Bangkit Academy), canvas front-end engineering (Spheeres), and production mobile/desktop apps. That range helps connect business needs directly to working software.",
        id: "Latar belakang saya mencakup troubleshooting jaringan/perangkat keras dan instalasi OS sejak 2018, desain visual, cloud computing (Bangkit Academy), front-end kanvas (Spheeres), hingga aplikasi produksi mobile/desktop. Cakupan ini memudahkan menerjemahkan kebutuhan bisnis langsung menjadi sistem yang berjalan.",
      },
    },
    {
      q: {
        en: "Where are you based, and do you work with remote teams?",
        id: "Di mana domisili Anda, dan apakah terbuka untuk tim remote?",
      },
      a: {
        en: "I am based in Surabaya, East Java, Indonesia (WIB / UTC+7). My current full-time role is on-site in Surabaya, and I am open to discussing collaborations, side builds, or remote opportunities that align with my schedule.",
        id: "Saya berdomisili di Surabaya, Jawa Timur (WIB / UTC+7). Peran penuh waktu saya saat ini bersifat on-site di Surabaya, namun saya terbuka berdiskusi untuk kolaborasi proyek, side build, atau peluang remote yang sesuai jadwal.",
      },
    },
    {
      q: {
        en: "What tools and stack do you use most reliably?",
        id: "Perkakas dan teknologi apa yang paling sering Anda gunakan?",
      },
      a: {
        en: "For daily production work: Android Development and Visual Basic .NET (VB.NET). For web, cloud, and interactive prototypes: React, JavaScript, Node.js, Konva.js, Docker, and Google Cloud Platform, plus Corel Draw and Photoshop for visual assets.",
        id: "Untuk pekerjaan produksi harian: Android Development dan Visual Basic .NET (VB.NET). Untuk web, cloud, dan prototipe interaktif: React, JavaScript, Node.js, Konva.js, Docker, dan Google Cloud Platform, ditambah Corel Draw serta Photoshop untuk aset visual.",
      },
    },
    {
      q: {
        en: "How can we start a conversation or send a brief?",
        id: "Bagaimana cara tercepat memulai diskusi atau mengirim brief?",
      },
      a: {
        en: "Use the 10-second brief builder below to assemble your project scope and copy it in one click, then reach out directly via LinkedIn (@fahrul-sn) or check my repositories on GitHub (@fahrulsn).",
        id: "Gunakan pembuat brief 10 detik di bawah untuk memilih kebutuhan proyek dan menyalinnya dalam satu klik, lalu hubungi saya langsung melalui LinkedIn (@fahrul-sn) atau lihat repositori saya di GitHub (@fahrulsn).",
      },
    },
  ],
  briefBuilder: {
    scopes: [
      { id: "app", label: { en: "Android / Desktop App", id: "Aplikasi Android / Desktop" } },
      { id: "web", label: { en: "Web / UI Engineering", id: "Rekayasa Web / UI" } },
      { id: "cloud", label: { en: "Cloud & IT Ops", id: "Cloud & Operasi TI" } },
      { id: "collab", label: { en: "Project / Collab", id: "Proyek / Kolaborasi" } },
    ],
    stacks: ["Android", "VB.NET", "React", "Node.js", "GCP / Docker", "UI / UX"],
  },
  socials: [
    {
      key: "linkedin",
      label: "LinkedIn",
      handle: "fahrul-sn",
      url: "https://www.linkedin.com/in/fahrul-sn/",
    },
    {
      key: "github",
      label: "GitHub",
      handle: "fahrulsn",
      url: "https://github.com/fahrulsn",
    },
    {
      key: "instagram",
      label: "Instagram",
      handle: "fahrul.sn",
      url: "https://www.instagram.com/fahrul.sn/",
    },
  ],
};
