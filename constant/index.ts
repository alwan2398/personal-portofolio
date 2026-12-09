export const ROUTES = {
  home: "/",
  project: "/project",
  aboutAnchor: "#about",
  workAnchor: "#work",
  workStageAnchor: "#work-stage",
  servicesAnchor: "#services",
  contactAnchor: "#contact",
  topTarget: "top",
} as const;

export const SECTION_IDS = {
  about: "about",
  work: "work",
  workStage: "work-stage",
  services: "services",
  contact: "contact",
} as const;

export const NAV_THEMES = {
  light: "light",
  dark: "dark",
} as const;

export type NavTheme = (typeof NAV_THEMES)[keyof typeof NAV_THEMES];

export const SITE_NAME = "Muhamad Alwan" as const;

export const SITE_METADATA = {
  title: "Muhamad Alwan | Personal Portfolio",
  description:
    "Personal Portfolio of Muhamad Alwan | Software Engineer | Web Developer | AI Enthusiast",
} as const;

export const LOGO_TEXT = "MA" as const;

export const LOGO_CHARS = ["M", "A"] as const;

export const INTRO_DESCRIPTION =
  "I build web, mobile, and AI products around real user needs." as const;

export const INTRO_IMAGES = [
  "/images/intro-1.webp",
  "/images/intro-2.webp",
  "/images/intro-3.webp",
  "/images/intro-4.webp",
  "/images/intro-5.webp",
] as const;

export const INTRO_IMAGE_SIZES = "(max-width: 640px) 180px, 280px" as const;

export const ICON_PATHS = {
  github: "/icons/github-dark.svg",
  instagram: "/icons/instagram-dark.svg",
  linkedin: "/icons/linkedin-dark.svg",
  threads: "/icons/threads.svg",
  menu: "/icons/menu-dark.svg",
  close: "/icons/close.svg",
} as const;

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    ariaLabel: "GitHub profile",
    href: "https://github.com/alwan2398",
    icon: ICON_PATHS.github,
  },
  {
    id: "instagram",
    label: "Instagram",
    ariaLabel: "Instagram profile",
    href: "https://www.instagram.com/alwan.balweel",
    icon: ICON_PATHS.instagram,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    ariaLabel: "LinkedIn profile",
    href: "https://www.linkedin.com/in/muhamad-alwan-sholeh-66ab7a330/",
    icon: ICON_PATHS.linkedin,
  },
] as const;

export const MOBILE_HEADER_SOCIAL = SOCIAL_LINKS[1];

export const MOBILE_MENU_SOCIAL_LINKS = [
  SOCIAL_LINKS[0],
  {
    id: "threads",
    label: "Threads",
    ariaLabel: "Threads profile",
    href: "https://www.threads.com/@alwan.balweel/",
    icon: ICON_PATHS.threads,
  },
  SOCIAL_LINKS[2],
] as const;

export const WHATSAPP_URL = "https://wa.link/9487ur" as const;

export const INTRO_EASE = {
  name: "hop",
  curve: "0.9, 0, 0.1, 1",
  skipFade: "power2.out",
  colorFlip: "none",
} as const;

export const INTRO_COLORS = {
  lightText: "#FFFFFF",
  darkText: "#1A1A1E",
} as const;

export const INTRO_CLIP = {
  full: "inset(0% 0% 0% 0%)",
  hiddenBottom: "inset(100% 0% 0% 0%)",
  hiddenTop: "inset(0% 0% 100% 0%)",
} as const;

export const INTRO_SELECTORS = {
  frame: "[data-preloader-frame]",
  image: "[data-preloader-img]",
  charClass: "intro-char",
  navbarLogoCharM: '[data-navbar-logo-char="M"]',
  navbarLogoCharA: '[data-navbar-logo-char="A"]',
} as const;

export const INTRO_TIMING = {
  progressInStart: 0,
  progressInDuration: 0.6,
  progressOutStart: 0.6,
  progressOutDuration: 0.6,
  imagesStart: 0.4,
  imagesDuration: 0.9,
  imagesStagger: 0.325,
  imagesInitialScale: 2,
  imagesFinalScale: 1,
  descStart: 1.0,
  descTotalSpan: 1.2,
  descMaxStagger: 0.14,
  descStaggerBudget: 0.4,
  nameStart: 1.6,
  nameDuration: 0.815,
  nameStagger: 0.035,
  exitStart: 2.8,
  imagesExitDuration: 0.8,
  descExitDuration: 0.65,
  descExitStagger: 0.06,
  charsExitDuration: 0.65,
  charsExitStagger: 0.015,
  charsExitOffsetPercent: 110,
  centerStart: 3.4,
  centerDuration: 0.9,
  wipeStart: 4.2,
  wipeDuration: 0.8,
  skipFadeDuration: 0.35,
  toNavbarStart: 4.3,
  toNavbarDuration: 1.0,
  colorFlipStart: 4.58,
  colorFlipDuration: 0.08,
  resizeDebounceMs: 120,
} as const;

export const INTRO_LABELS = {
  regionAria: "Intro animation",
  skipText: "Skip",
  skipAria: "Skip intro animation",
  homeLinkAria: "Muhamad Alwan home",
  navAria: "Primary navigation",
} as const;

export const PROJECT_COPY = {
  heading: "Projects",
  placeholder: "Project case studies are not published yet.",
  backToHome: "Back to home",
} as const;

export const MEDIA_QUERIES = {
  reducedMotion: "(prefers-reduced-motion: reduce)",
  finePointerHover: "(hover: hover) and (pointer: fine)",
  desktopFinePointer:
    "(hover: hover) and (pointer: fine) and (min-width: 768px)",
  desktopWidth: "(min-width: 768px)",
} as const;

export const KEYBOARD_KEYS = {
  escape: "Escape",
  tab: "Tab",
} as const;

export const STORAGE_KEYS = {
  language: "portfolio-language",
} as const;

export const LANGUAGES = ["id", "en"] as const;

export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "id";

export interface TranslationDictionary {
  readonly introDescription: string;
  readonly introSkip: string;
  readonly introSkipAria: string;
  readonly heroCta: string;
  readonly navMenu: string;
  readonly navClose: string;
  readonly menuDialogAria: string;
  readonly menuMain: {
    readonly about: string;
    readonly projects: string;
    readonly services: string;
  };
  readonly menuSmall: {
    readonly home: string;
    readonly contact: string;
    readonly whatsapp: string;
  };
  readonly languageToggleAria: string;
  readonly copyright: string;
  readonly sections: {
    readonly about: string;
    readonly work: string;
    readonly services: string;
    readonly contact: string;
  };
  readonly aboutLetter: {
    readonly photoAlt: string;
    readonly paragraphs: readonly [string, string, string, string];
  };
  readonly work: {
    readonly subtitle: string;
    readonly viewProject: string;
    readonly backToWork: string;
    readonly detailPlaceholder: string;
  };
}

export const TRANSLATIONS = {
  id: {
    introDescription:
      "Membangun produk web, mobile, dan AI sesuai kebutuhan pengguna.",
    introSkip: "Lewati",
    introSkipAria: "Lewati animasi pembuka",
    heroCta: "Karya Pilihan",
    navMenu: "Menu",
    navClose: "Tutup",
    menuDialogAria: "Menu navigasi",
    menuMain: {
      about: "Tentang",
      projects: "Proyek",
      services: "Layanan",
    },
    menuSmall: {
      home: "Beranda",
      contact: "Kontak",
      whatsapp: "WhatsApp",
    },
    languageToggleAria: "Pilih bahasa",
    copyright: "© 2026 Muhamad Alwan",
    sections: {
      about: "Tentang",
      work: "Proyek",
      services: "Layanan",
      contact: "Kontak",
    },
    aboutLetter: {
      photoAlt: "Foto potret Muhamad Alwan Sholeh",
      paragraphs: [
        "Software yang baik seharusnya terasa mudah dipakai, meski logika di baliknya rumit. Saya Muhamad Alwan Sholeh, Software Developer di Bekasi yang membangun aplikasi web, mobile, dan berbasis AI. Saya mengerjakannya secara utuh, dari antarmuka responsif dan integrasi API sampai database, autentikasi, dan AI chat.",
        "Saya memulai sebagai Frontend Developer Intern di ZES Agency, menyempurnakan antarmuka dengan React.js, Next.js, dan Tailwind CSS. Setelah itu saya mengerjakan proyek web dan mobile mandiri dengan React Native dan Flutter. Kini saya freelance mengerjakan aplikasi client dari awal sampai deployment, termasuk CRUD dan database.",
        "Belakangan saya fokus memadukan product engineering dengan AI. Saya membangun Winkly, aplikasi AI companion dengan React Native, Expo, dan Convex, yang dirilis sebagai APK Android. Saya juga sedang kuliah di Universitas Terbuka, jurusan Sistem Informasi.",
        "Saya selalu lebih suka membangun daripada sekadar membicarakannya. Setiap proyek adalah kesempatan menyelesaikan masalah nyata dengan rapi dan memberi pengalaman yang lebih baik bagi pengguna. Untuk kode yang matang dan produk yang tahan lama.",
      ],
    },
    work: {
      subtitle: "Empat proyek, dibangun dari awal sampai jadi.",
      viewProject: "Lihat proyek",
      backToWork: "Kembali ke Karya Pilihan",
      detailPlaceholder: "Studi kasus proyek ini belum dipublikasikan.",
    },
  },
  en: {
    introDescription:
      "I build web, mobile, and AI products around real user needs.",
    introSkip: "Skip",
    introSkipAria: "Skip intro animation",
    heroCta: "Selected Work",
    navMenu: "Menu",
    navClose: "Close",
    menuDialogAria: "Navigation menu",
    menuMain: {
      about: "About",
      projects: "Projects",
      services: "Services",
    },
    menuSmall: {
      home: "Home",
      contact: "Contact",
      whatsapp: "WhatsApp",
    },
    languageToggleAria: "Select language",
    copyright: "© 2026 Muhamad Alwan",
    sections: {
      about: "About",
      work: "Selected Work",
      services: "Services",
      contact: "Contact",
    },
    aboutLetter: {
      photoAlt: "Portrait of Muhamad Alwan Sholeh",
      paragraphs: [
        "Good software should feel effortless to use, even when the logic behind it is complex. I am Muhamad Alwan Sholeh, a Software Developer in Bekasi building web, mobile, and AI-powered applications. I handle the full build, from responsive interfaces and API integrations to databases, authentication, and AI chat.",
        "I started as a Frontend Developer Intern at ZES Agency, refining interfaces with React.js, Next.js, and Tailwind CSS. Since then, I have worked on independent web and mobile projects with React Native and Flutter. Today, I freelance on end-to-end client apps, covering CRUD, databases, and deployment.",
        "Lately, I have focused on combining product engineering with AI. I built Winkly, an AI companion app using React Native, Expo, and Convex, shipping it as an Android APK. I am also studying Information Systems at Universitas Terbuka.",
        "I have always preferred building over talking about it. Every project is a chance to solve a real problem cleanly and craft a better experience for the user. Here is to thoughtful code and products built to last.",
      ],
    },
    work: {
      subtitle: "Four projects, built end to end.",
      viewProject: "View project",
      backToWork: "Back to Selected Work",
      detailPlaceholder: "This project case study is not published yet.",
    },
  },
} as const satisfies Record<Language, TranslationDictionary>;

export const HERO_COPY = {
  subtitleLineOne: "Creative Frontend",
  subtitleLineTwo: "Full-stack Developer",
  headlineAria: "Building products, not just pages",
  wordBuilding: "BUILDING",
  wordProducts: "PRODUCTS",
  wordNot: "NOT",
  wordJust: "JUST",
  wordPages: "PAGES",
  ctaLabel: "Selected Work",
  workSectionAria: "Selected work",
} as const;

export const HERO_WEIGHT_CONFIG = {
  heavyWeight: 800,
  lightWeight: 200,
  radiusPx: 300,
  smoothing: 0.1,
  snapEpsilon: 0.1,
  maxDeltaRatio: 4,
  resizeDebounceMs: 120,
  segmentSelector: "[data-headline-segment]",
  charClass: "hero-char",
  baseWeightAttr: "data-weight-base",
} as const;

export const HERO_CURSOR_CONFIG = {
  swapDistancePx: 100,
  followDuration: 0.45,
  followEase: "power3.out",
  rotateDuration: 0.35,
  rotateEase: "power2.out",
  fadeDuration: 0.25,
  fadeEase: "power2.out",
  hiddenScale: 0.92,
  visibleScale: 1,
  imageSizes: "220px",
  tiltsDeg: [-7, 5, -4, 8, -6, 4, -8, 6],
} as const;

export const HERO_CTA_CONFIG = {
  slideDuration: 0.35,
  slideEase: "power3.inOut",
  hiddenOffsetPercent: 105,
  visibleOffsetPercent: 0,
  wavePath:
    "M1 5.5C9 1.5 17 9.5 25 5.5C33 1.5 41 9.5 49 5.5C57 1.5 65 9.5 73 5.5C81 1.5 89 9.5 97 5.5C105 1.5 113 9.5 121 5.5",
  waveViewBox: "0 0 122 10",
  waveStrokeWidth: 2,
  arrowSize: 14,
  arrowStrokeWidth: 2.25,
} as const;

export const LENIS_CONFIG = {
  lerp: 0.1,
  scrollToDuration: 1.1,
} as const;

export const MENU_ANIMATION_CONFIG = {
  duration: 1,
  reducedDuration: 0.25,
  ease: "power3.inOut",
  reducedEase: "power2.out",
  overlap: "-=0.8",
  pageClosedScale: 0.5,
  contentStartZ: -350,
  perspectivePx: 1000,
  desktopBlurPx: 10,
  mobileBlurPx: 4,
  rollDuration: 0.5,
  rollEase: "power3.out",
  rollStaggerAmount: 0.2,
  dimmedOpacity: 0.3,
  menuId: "fullscreen-menu",
  pageWrapperSelector: "[data-page-wrapper]",
  navThemeAttr: "data-nav-theme",
} as const;

export const MENU_MAIN_LINKS = [
  { id: "about", key: "about", target: ROUTES.aboutAnchor },
  { id: "projects", key: "projects", target: ROUTES.workStageAnchor },
  { id: "services", key: "services", target: ROUTES.servicesAnchor },
] as const;

export const MENU_SMALL_LINKS = [
  { id: "home", key: "home", target: ROUTES.topTarget, external: false },
  {
    id: "contact",
    key: "contact",
    target: ROUTES.contactAnchor,
    external: false,
  },
  { id: "whatsapp", key: "whatsapp", target: WHATSAPP_URL, external: true },
] as const;

export const ABOUT_COPY = {
  headlineAria: "A quick look at who I am",
  headlineLines: ["A QUICK", "LOOK AT", "WHO I AM"],
  signatureName: "Muhamad Alwan Sholeh",
  signatureRole: "Software Developer",
  photoSrc: "/images/intro-3.webp",
  photoSizes: "88px",
} as const;

export const ABOUT_LETTER_CONFIG = {
  panelCount: 3,
  perspectivePx: 1600,
  foldedAngleDeg: 180,
  openAngleDeg: 0,
  middleFoldedZ: 6,
  bottomFoldedZ: 3,
  openZ: 0,
  shadowZ: -2,
  closedTiltDeg: -1.5,
  halfTiltDeg: -0.75,
  openTiltDeg: 0,
  peakShadeOpacity: 0.22,
  flatShadeOpacity: 0,
  unfoldDuration: 0.75,
  unfoldEase: "power2.inOut",
  state1Start: "top 30%",
  state2Start: "top 0%",
  state1ViewportRatio: 0.3,
  state2ViewportRatio: 0,
  labels: {
    closed: "closed",
    half: "half",
    open: "open",
  },
  resizeDebounceMs: 120,
  paperGrainDataUri:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
  creaseGradient:
    "linear-gradient(to bottom, rgba(26, 26, 30, 0.1) 0%, rgba(26, 26, 30, 0.03) 38%, rgba(255, 255, 255, 0.9) 58%, rgba(255, 255, 255, 0) 100%)",
} as const;

export const PROJECTS = [
  {
    slug: "volcut-barbershop",
    nameLineOne: "Volcut Barbershop",
    nameLineTwo: "Cinematic Landing Page",
    cardColor: "electric",
    textColor: "white",
    github: "https://github.com/alwan2398/website-barbershop-voolcut",
    coverSrc: "/projects/volcut.webp",
    coverAlt: {
      en: "Volcut Barbershop dark cinematic landing page preview",
      id: "Pratinjau landing page sinematik Volcut Barbershop",
    },
    type: {
      en: "Landing Page",
      id: "Landing Page",
    },
    summary: {
      en: "Barbershops often look generic on social media and fail to show their craft online. I built a cinematic landing page for Volcut using Vanilla JavaScript, GSAP, and ScrollReveal.js. Visitors feel the shop's atmosphere from the first scroll and move straight to services and contact.",
      id: "Banyak barbershop hanya mengandalkan media sosial statis, sehingga karakter layanannya kurang terasa. Saya membangun landing page sinematik untuk Volcut dengan Vanilla JavaScript, GSAP, dan ScrollReveal.js. Pengunjung langsung merasakan nuansa barbershop sejak scroll pertama dan terarah menuju layanan hingga kontak.",
    },
    features: {
      en: ["GSAP Scroll Motion", "8-Section Layout", "GPU-Accelerated UI"],
      id: ["Animasi Scroll GSAP", "Struktur 8 Section", "UI Akselerasi GPU"],
    },
    paragraphs: {
      en: [
        "Eight semantic sections guide visitors from brand story and portfolio work straight to services, barbers, and contact.",
        "I limited GSAP transitions to transform and opacity so scroll animations run on the GPU without dropping frames on mobile. CSS Variables keep colors and spacing consistent across every screen size.",
      ],
      id: [
        "Delapan section semantik memandu pengunjung dari cerita brand dan galeri karya menuju daftar layanan, tim barber, hingga kontak.",
        "Saya membatasi transisi GSAP pada properti transform dan opacity agar animasi tetap ringan di perangkat mobile tanpa penurunan FPS. CSS Variables menjaga warna dan ukuran antarmuka tetap konsisten di semua layar.",
      ],
    },
  },
  {
    slug: "waroeng-steak",
    nameLineOne: "Waroeng Steak",
    nameLineTwo: "Restaurant Landing Page",
    cardColor: "lime",
    textColor: "graphite",
    github: "https://github.com/alwan2398/waroeng-steak",
    coverSrc: "/projects/waroeng-steak.webp",
    coverAlt: {
      en: "Waroeng Steak dark interactive restaurant landing page preview",
      id: "Pratinjau landing page restoran interaktif Waroeng Steak",
    },
    type: {
      en: "Landing Page",
      id: "Landing Page",
    },
    summary: {
      en: "Diners often struggle to find menus and booking info scattered across social media. I built a responsive landing page for Waroeng Steak using Semantic HTML5, CSS3, Vanilla JavaScript, and ScrollReveal.js. Visitors can browse the menu, check events, and reserve a table in one place.",
      id: "Calon pengunjung sering kesulitan mencari menu dan info reservasi yang tersebar di media sosial. Saya membangun landing page responsif untuk Waroeng Steak dengan Semantic HTML5, CSS3, Vanilla JavaScript, dan ScrollReveal.js. Pengunjung bisa langsung melihat menu, jadwal acara, dan memesan meja di satu tempat.",
    },
    features: {
      en: ["Interactive Menu", "Table Reservation", "Events & Contact"],
      id: ["Menu Interaktif", "Reservasi Meja", "Acara & Kontak"],
    },
    paragraphs: {
      en: [
        "Eight modular sections organize the story, menu, events, contact, and table reservation flow, paired with a quick scroll-up button.",
        "I built the site without heavy frameworks to keep load times fast and animations running at 60fps. CSS Variables handle global theming, while Semantic HTML tags support organic SEO and screen readers.",
      ],
      id: [
        "Delapan section modular menata profil restoran, menu, acara, kontak, hingga alur reservasi meja, lengkap dengan tombol scroll-up.",
        "Saya membangunnya tanpa framework berat agar waktu muat tetap cepat dan animasi berjalan di 60fps. CSS Variables mempermudah pengaturan tema global, sementara Semantic HTML mendukung SEO organik dan pembaca layar.",
      ],
    },
  },
  {
    slug: "love-ai",
    nameLineOne: "Love AI",
    nameLineTwo: "AI Character Companion",
    cardColor: "orange",
    textColor: "graphite",
    github: "https://github.com/alwan2398/ai-roleplay-chat",
    coverSrc: "/projects/love-ai.webp",
    coverAlt: {
      en: "Love AI full-stack character chat web application preview",
      id: "Pratinjau aplikasi web chat karakter Love AI",
    },
    type: {
      en: "SaaS Application",
      id: "Aplikasi SaaS",
    },
    summary: {
      en: "Generic AI chats often lose character context across sessions. I built Love AI as a full-stack character companion app using Next.js 16, PostgreSQL, Better Auth, and OpenRouter. Users create custom AI characters and hold personality-driven conversations that persist across visits.",
      id: "Chat AI biasa sering kehilangan konteks karakter saat sesi berganti. Saya membangun Love AI sebagai aplikasi web teman karakter AI full-stack dengan Next.js 16, PostgreSQL, Better Auth, dan OpenRouter. Pengguna bisa membuat karakter kustom dan mengobrol sesuai kepribadiannya lintas sesi.",
    },
    features: {
      en: [
        "Custom AI Characters",
        "Personality-Driven Chat",
        "Auth & Media Uploads",
      ],
      id: [
        "Karakter AI Kustom",
        "Chat Berbasis Kepribadian",
        "Autentikasi & Unggah Media",
      ],
    },
    paragraphs: {
      en: [
        "Users can browse existing characters or build their own by setting a profile image, backstory, personality, and opening message.",
        "Each reply combines character traits with conversation history through OpenRouter and Hermes 3 Instruct. NeonDB and Drizzle ORM handle persistent storage, ImageKit manages character uploads, and Better Auth secures user accounts.",
      ],
      id: [
        "Pengguna bisa menjelajahi karakter yang tersedia atau membuat karakter sendiri lengkap dengan foto profil, latar belakang, kepribadian, dan pesan pembuka.",
        "Setiap balasan menggabungkan sifat karakter dan riwayat obrolan lewat OpenRouter dengan model Hermes 3 Instruct. NeonDB bersama Drizzle ORM menyimpan data persisten, ImageKit mengelola unggahan gambar, dan Better Auth mengamankan akun pengguna.",
      ],
    },
  },
  {
    slug: "winkly-ai",
    nameLineOne: "Winkly AI",
    nameLineTwo: "Mobile AI Companion",
    cardColor: "graphite",
    textColor: "white",
    github: "https://github.com/alwan2398/winkly-app",
    coverSrc: "/projects/winkly.webp",
    coverAlt: {
      en: "Winkly AI Android character companion mobile app preview",
      id: "Pratinjau aplikasi mobile teman karakter Winkly AI di Android",
    },
    type: {
      en: "Mobile Application",
      id: "Aplikasi Mobile",
    },
    summary: {
      en: "Web AI chats rarely feel natural on a phone. I built Winkly as a mobile character companion app using React Native, Expo, and Convex, then shipped it as an Android APK. Users discover public characters, keep private ones in Favorites, and chat with realtime sync.",
      id: "Chat AI berbasis web sering terasa kurang natural saat dipakai di ponsel. Saya membangun Winkly sebagai aplikasi mobile teman karakter AI dengan React Native, Expo, dan Convex, lalu merilisnya sebagai APK Android. Pengguna bisa menjelajahi karakter publik, menyimpan karakter privat di Favorit, dan mengobrol dengan sinkronisasi realtime.",
    },
    features: {
      en: [
        "Public & Private Characters",
        "Immersive Chat Room",
        "Android APK Build",
      ],
      id: [
        "Karakter Publik & Privat",
        "Ruang Chat Imersif",
        "Rilis APK Android",
      ],
    },
    paragraphs: {
      en: [
        "The chat room sets each character's profile image as a dynamic background, turning standard text threads into a personal mobile experience.",
        "Clerk secures user accounts, ImageKit delivers character media, and Convex syncs conversations reactively. OpenRouter powers replies with Hermes 3 Instruct using each character's personality, backstory, and chat history.",
      ],
      id: [
        "Ruang chat menampilkan foto profil karakter sebagai latar belakang dinamis, membuat percakapan di ponsel terasa lebih personal.",
        "Clerk mengamankan akun pengguna, ImageKit mengelola media karakter, dan Convex menyinkronkan percakapan secara reaktif. OpenRouter menjalankan balasan dengan Hermes 3 Instruct berdasarkan kepribadian, latar belakang, dan riwayat chat tiap karakter.",
      ],
    },
  },
] as const;

export type ProjectItem = (typeof PROJECTS)[number];
export type ProjectCardColor = ProjectItem["cardColor"];

export const WORK_COPY = {
  heading: "Selected Work",
  coverSizes: "(max-width: 1023px) calc(100vw - 64px), 520px",
  arrowIconSize: 18,
  arrowIconStrokeWidth: 1.75,
} as const;

export const WORK_HEADING_ANIMATION_CONFIG = {
  triggerStart: "top 80%",
  charDuration: 0.7,
  charStagger: 0.025,
  ease: "power3.out",
  subtitleDuration: 0.55,
  subtitleOffsetY: 16,
} as const;

export const CARD_STACK_ANIMATION_CONFIG = {
  desktopQuery:
    "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobileQuery: "(max-width: 1023px)",
  perspectivePx: 1200,
  stackOffsetY: 24,
  stackScaleStep: 0.05,
  exitRotationXDeg: 55,
  exitYStageFactor: 1.1,
  scrub: 0.3,
  pinStart: "top top",
  scrollPerCardPercent: 100,
  restProgressEpsilon: 0.001,
  exitCompleteEpsilon: 0.999,
  frontHandoffProgress: 0.45,
  mobileFrontViewportRatio: 0.35,
  resizeDebounceMs: 150,
  refreshPriority: -1,
  maxCardHeightPx: 560,
  viewportHeightReservePx: 160,
  minCardHeightCapPx: 320,
  mobileStickyReservePx: 16,
  mobileFallbackHeaderPx: 64,
  selectors: {
    item: "[data-project-stack-item]",
    card: "[data-project-card]",
    header: "[data-site-header]",
  },
} as const;

export const TRANSITION_GRID_CONFIG = {
  desktopQuery: "(min-width: 768px)",
  desktop: {
    rows: 4,
    cols: 16,
  },
  mobile: {
    rows: 6,
    cols: 8,
  },
  blockDuration: 0.6,
  blockEase: "power3.out",
  blockStaggerEach: 0.025,
  reducedDuration: 0.3,
  reducedEase: "power2.out",
  labelFadeInDuration: 0.2,
  labelHoldDuration: 0.15,
  labelFadeOutDuration: 0.25,
  resizeDebounceMs: 150,
  settledEventName: "route-transition-settled",
} as const;
