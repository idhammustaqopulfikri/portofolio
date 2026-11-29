const PORTFOLIO_DATA = {
  profile: {
    name: "Idham Mustaqopul Fikri",
    firstName: "Idham",
    lastName: "Mustaqopul Fikri",
    roles: ["Web Developer", "UI/UX Designer", "Programmer"],
    description: "Saya adalah web developer dan UI/UX designer yang passionate membangun website modern, cepat, dan berorientasi pada pengalaman pengguna. Fokus saya adalah menciptakan solusi digital yang bersih, responsif, dan berdampak.",
    email: "hello@rizkypratama.dev",
    whatsapp: "+62 812-3456-7890",
    location: "Indonesia",
    yearsExperience: "3+",
    availability: "Available for freelance projects"
  },

  socials: [
    { name: "GitHub", url: "https://github.com/idhammustaqopulfikri", icon: "github" },
    { name: "X", url: "https://x.com/IMustaqopul", icon: "x" },
    { name: "Instagram", url: "https://www.instagram.com/idhammustaqopulfikri07/", icon: "instagram" },
    { name: "TikTok", url: "https://www.tiktok.com/@idhammustaqopul", icon: "tiktok" }
  ],

  about: {
    lead: "Saya membantu brand, startup, dan bisnis berkembang melalui website yang cepat, mudah digunakan, dan memiliki desain yang berkelas.",
    text: "Dengan latar belakang sebagai web developer dan UI/UX designer, saya telah mengembangkan berbagai proyek website company profile, e-commerce, dashboard, dan landing page. Saya menikmati proses merancang antarmuka yang intuitif, menulis kode yang terstruktur, serta mengoptimalkan performa agar pengalaman pengguna tetap mulus di semua perangkat.",
    info: [
      { label: "Nama", value: "Idham Mustaqopul Fikri" },
      { label: "Profesi", value: "Web Developer | UI/UX Designer" },
      { label: "Lokasi", value: "Indonesia" },
      { label: "Bahasa", value: "Indonesia & English" },
      { label: "Fokus", value: "Frontend, CMS, Web Apps" }
    ],
    stats: [
      { value: "12+", label: "Projects Completed" },
      { value: "3+", label: "Years Experience" },
      { value: "8+", label: "Certificates" },
      { value: "98%", label: "Client Satisfaction" }
    ]
  },

  skills: [
    {
      category: "Frontend Development",
      icon: "frontend",
      items: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 92 },
        { name: "JavaScript", level: 88 },
        { name: "Bootstrap 5", level: 90 }
      ]
    },
    {
      category: "Backend Development",
      icon: "backend",
      items: [
        { name: "PHP", level: 86 },
        { name: "Laravel", level: 78 },
        { name: "MySQL", level: 82 },
        { name: "REST API", level: 76 }
      ]
    },
    {
      category: "CMS Development",
      icon: "cms",
      items: [
        { name: "WordPress", level: 94 },
        { name: "WooCommerce", level: 89 },
        { name: "OpenCart", level: 84 },
        { name: "Theme Customization", level: 91 }
      ]
    },
    {
      category: "UI/UX Design",
      icon: "design",
      items: [
        { name: "Figma", level: 87 },
        { name: "Design System", level: 82 },
        { name: "Wireframing", level: 88 },
        { name: "Prototyping", level: 84 }
      ]
    },
    {
      category: "Tools & Technologies",
      icon: "tools",
      items: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 96 },
        { name: "XAMPP / Laragon", level: 88 },
        { name: "Chrome DevTools", level: 89 }
      ]
    },
    {
      category: "Database Management",
      icon: "database",
      items: [
        { name: "MySQL", level: 84 },
        { name: "Database Design", level: 80 },
        { name: "Query Optimization", level: 75 },
        { name: "Data Modeling", level: 78 }
      ]
    }
  ],

  projects: [
    {
      title: "Nusantara Commerce",
      category: "e-commerce",
      image: "assets/img/project-ecommerce.svg",
      description: "Toko online modern dengan katalog produk, pencarian cepat, checkout responsif, dan integrasi dashboard penjualan.",
      tech: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      live: "https://example.com",
      github: "https://github.com/rizkypratama/nusantara-commerce",
      details: ["Product catalog & search", "Admin dashboard", "Responsive storefront", "Secure checkout flow"]
    },
    {
      title: "Aurora Studio",
      category: "website",
      image: "assets/img/project-website.svg",
      description: "Website company profile untuk studio kreatif dengan animasi scroll, section layanan, portofolio, dan form kontak.",
      tech: ["HTML5", "CSS3", "JavaScript", "GSAP"],
      live: "https://example.com",
      github: "https://github.com/rizkypratama/aurora-studio",
      details: ["Premium landing experience", "Scroll animations", "Responsive layout", "SEO-ready structure"]
    },
    {
      title: "TaskFlow Dashboard",
      category: "ui-ux",
      image: "assets/img/project-dashboard.svg",
      description: "Dashboard manajemen tugas dengan kanban board, filter status, dark mode, dan visualisasi progres tim.",
      tech: ["React", "Tailwind CSS", "Figma", "JavaScript"],
      live: "https://example.com",
      github: "https://github.com/rizkypratama/taskflow-dashboard",
      details: ["Kanban workflow", "Team productivity UI", "Interactive charts", "Accessible components"]
    },
    {
      title: "GreenMart CMS",
      category: "e-commerce",
      image: "assets/img/project-cms.svg",
      description: "Website toko kelontong modern berbasis WordPress dan WooCommerce dengan katalog produk, keranjang, checkout, dan halaman promo.",
      tech: ["WordPress", "WooCommerce", "PHP", "MySQL"],
      live: "https://example.com",
      github: "https://github.com/rizkypratama/greenmart-cms",
      details: ["WooCommerce setup", "Custom theme", "Product management", "Mobile-first design"]
    },
    {
      title: "FinSight Analytics",
      category: "website",
      image: "assets/img/project-analytics.svg",
      description: "Landing page SaaS analytics dengan visualisasi data, pricing section, testimonial, dan animasi premium.",
      tech: ["HTML5", "CSS3", "JavaScript", "Chart.js"],
      live: "https://example.com",
      github: "https://github.com/rizkypratama/finsight-analytics",
      details: ["SaaS landing page", "Data visualization", "Conversion-focused CTA", "Fast loading design"]
    },
    {
      title: "KelasKita Platform",
      category: "ui-ux",
      image: "assets/img/project-platform.svg",
      description: "Platform pembelajaran online dengan desain antarmuka intuitif, sistem kelas, progress belajar, dan profil peserta.",
      tech: ["Figma", "HTML5", "CSS3", "Bootstrap"],
      live: "https://example.com",
      github: "https://github.com/rizkypratama/kelaskita-platform",
      details: ["Learning platform UI", "Course cards", "Student dashboard", "Mobile app prototype"]
    }
  ],

  timeline: [
    {
      type: "education",
      title: "S1 Informatika",
      organization: "Universitas Nusantara",
      period: "2019 — 2023",
      description: "Mempelajari dasar pemrograman, basis data, rekayasa perangkat lunak, jaringan, dan pengembangan aplikasi web."
    },
    {
      type: "work",
      title: "Web Developer",
      organization: "PT Digital Nusantara",
      period: "2023 — Present",
      description: "Mengembangkan website company profile, landing page, dan fitur internal berbasis PHP, Laravel, MySQL, dan JavaScript."
    },
    {
      type: "organization",
      title: "Head of Web Division",
      organization: "Himpunan Mahasiswa Informatika",
      period: "2021 — 2022",
      description: "Memimpin tim pengembangan website organisasi, mengelola agenda pelatihan, dan membangun sistem informasi kegiatan."
    },
    {
      type: "training",
      title: "Web Development Bootcamp",
      organization: "Code Academy Indonesia",
      period: "2022",
      description: "Pelatihan intensif frontend, backend, Git, deployment, dan studi kasus proyek website modern."
    },
    {
      type: "education",
      title: "UI/UX Design Fundamental",
      organization: "Design School Online",
      period: "2023",
      description: "Belajar riset pengguna, wireframing, prototyping, design system, dan testing pengalaman pengguna dengan Figma."
    },
    {
      type: "work",
      title: "Freelance Web Developer",
      organization: "Independent Projects",
      period: "2022 — Present",
      description: "Mengerjakan proyek website untuk UMKM, startup, dan personal brand dengan fokus pada desain premium dan performa cepat."
    }
  ],

  certificates: [
    {
      title: "Frontend Developer Certification",
      provider: "Meta / Coursera",
      year: "2023",
      image: "assets/img/certificate-frontend.svg",
      link: "https://example.com/certificate/frontend"
    },
    {
      title: "Laravel Fundamentals",
      provider: "Laravel Official",
      year: "2023",
      image: "assets/img/certificate-laravel.svg",
      link: "https://example.com/certificate/laravel"
    },
    {
      title: "UI/UX Design Certificate",
      provider: "Designlab",
      year: "2024",
      image: "assets/img/certificate-uiux.svg",
      link: "https://example.com/certificate/uiux"
    },
    {
      title: "WordPress & WooCommerce",
      provider: "WP Elevation",
      year: "2024",
      image: "assets/img/certificate-wordpress.svg",
      link: "https://example.com/certificate/wordpress"
    }
  ]
};
