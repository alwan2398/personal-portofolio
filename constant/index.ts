export const ROUTES = {
  home: "/",
  project: "/project",
  aboutAnchor: "#about",
  workAnchor: "#work",
  servicesAnchor: "#services",
  contactAnchor: "#contact",
  topTarget: "top",
} as const;

export const SECTION_IDS = {
  about: "about",
  work: "work",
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
    // TODO: replace placeholder with real GitHub URL
    href: "https://github.com/alwan2398",
    icon: ICON_PATHS.github,
  },
  {
    id: "instagram",
    label: "Instagram",
    ariaLabel: "Instagram profile",
    // TODO: replace placeholder with real Instagram URL
    href: "https://www.instagram.com/alwan.balweel",
    icon: ICON_PATHS.instagram,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    ariaLabel: "LinkedIn profile",
    // TODO: replace placeholder with real LinkedIn URL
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
    // TODO: replace placeholder with real Threads URL
    href: "https://www.threads.com/@alwan.balweel/",
    icon: ICON_PATHS.threads,
  },
  SOCIAL_LINKS[2],
] as const;

// TODO: replace placeholder with real WhatsApp phone number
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
    readonly viewProjectPrefix: string;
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
      subtitle: "Tiga produk, dibangun dari awal sampai jadi.",
      viewProjectPrefix: "Lihat proyek",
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
      subtitle: "Three products, built end to end.",
      viewProjectPrefix: "View project",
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
  { id: "projects", key: "projects", target: ROUTES.workAnchor },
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
    nameLineTwo: "Modern Website",
    coverSrc: "/projects/volcut.webp",
    coverAlt: {
      en: "Volcut Barbershop landing page showcase",
      id: "Tampilan landing page Volcut Barbershop",
    },
    type: {
      en: "Landing Page",
      id: "Landing Page",
    },
    features: {
      en: ["Online Booking CTA", "Services & Pricing", "Gallery & Location"],
      id: ["CTA Booking Online", "Layanan & Harga", "Galeri & Lokasi"],
    },
    paragraphs: {
      en: [
        "A modern landing page for Volcut Barbershop that presents its services, pricing, and character in one clear scroll. Visitors can go from first look to booking without friction.",
        "I handled the design and development, from layout and animation to responsive behavior and deployment. The result is a fast, mobile-first site built to make the shop easy to find and book.",
      ],
      id: [
        "Landing page modern untuk Volcut Barbershop yang menampilkan layanan, harga, dan karakter barbershop dalam satu alur scroll yang jelas. Pengunjung bisa langsung dari melihat sampai melakukan booking tanpa hambatan.",
        "Saya mengerjakan desain dan pengembangannya, dari tata letak dan animasi sampai perilaku responsif dan deployment. Hasilnya situs yang cepat dan mobile-first, dibuat agar barbershop mudah ditemukan dan dipesan.",
      ],
    },
  },
  {
    slug: "love-ai",
    nameLineOne: "Love AI",
    nameLineTwo: "Chat Companion",
    coverSrc: "/projects/love-ai.webp",
    coverAlt: {
      en: "Love AI web chat companion application showcase",
      id: "Tampilan aplikasi web teman chat Love AI",
    },
    type: {
      en: "SaaS Application",
      id: "Aplikasi SaaS",
    },
    features: {
      en: [
        "AI Chat Companion",
        "Authentication & Profiles",
        "Conversation History",
      ],
      id: ["Teman Chat AI", "Autentikasi & Profil", "Riwayat Percakapan"],
    },
    paragraphs: {
      en: [
        "A web-based AI chat companion built for natural, ongoing conversations. Users sign in, continue chats across sessions, and return to a companion that feels consistent.",
        "I built the full stack, from the chat interface and authentication to the database and AI integration. The focus was a simple interface with reliable behavior behind it.",
      ],
      id: [
        "Teman chat AI berbasis web untuk percakapan yang natural dan berkelanjutan. Pengguna masuk, melanjutkan obrolan lintas sesi, dan kembali ke teman yang terasa konsisten.",
        "Saya membangun full stack-nya, dari antarmuka chat dan autentikasi sampai database dan integrasi AI. Fokusnya antarmuka yang sederhana dengan perilaku yang andal di baliknya.",
      ],
    },
  },
  {
    slug: "winkly-ai",
    nameLineOne: "Winkly App",
    nameLineTwo: "AI Companion App",
    coverSrc: "/projects/winkly.webp",
    coverAlt: {
      en: "Winkly AI Android companion mobile application showcase",
      id: "Tampilan aplikasi mobile Android teman chat Winkly AI",
    },
    type: {
      en: "Mobile Application",
      id: "Aplikasi Mobile",
    },
    features: {
      en: ["AI Companion Chat", "Realtime Sync", "Android APK Release"],
      id: ["Chat Teman AI", "Sinkronisasi Realtime", "Rilis APK Android"],
    },
    paragraphs: {
      en: [
        "An AI companion app for Android that makes everyday conversation feel personal and effortless. Realtime sync keeps every chat instant and consistent.",
        "I built it end to end with React Native, Expo, and Convex, and shipped it as an Android APK.",
      ],
      id: [
        "Aplikasi teman AI untuk Android yang membuat percakapan sehari-hari terasa personal dan mudah. Sinkronisasi realtime menjaga setiap chat tetap instan dan konsisten.",
        "Saya membangunnya dari awal sampai akhir dengan React Native, Expo, dan Convex, lalu merilisnya sebagai APK Android.",
      ],
    },
  },
] as const;

export type ProjectItem = (typeof PROJECTS)[number];

export const WORK_COPY = {
  heading: "Selected Work",
  coverSizes: "(max-width: 1023px) calc(100vw - 32px), 24vw",
  arrowIconSize: 20,
  arrowIconStrokeWidth: 1.75,
} as const;

export const PROJECT_REVEAL_CONFIG = {
  desktopQuery: "(min-width: 1024px)",
  mobileQuery: "(max-width: 1023px)",
  triggerStart: "top 80%",
  mobileDurationScale: 0.7,
  lineDuration: 0.8,
  lineEase: "power3.out",
  coverStartOffset: 0.15,
  coverClipDuration: 1.1,
  coverImageDuration: 1.3,
  coverEase: "power3.out",
  coverHiddenClipPath: "inset(100% 0% 0% 0% round 12px)",
  coverVisibleClipPath: "inset(0% 0% 0% 0% round 12px)",
  coverImageStartYPercent: 20,
  coverImageStartScale: 1.15,
  textDuration: 1.0,
  textEase: "power4.out",
  textStagger: 0.08,
  textStartYPercent: 110,
  nameStartOffset: 0.15,
  metaStartOffset: 0.3,
  paragraphOneStartOffset: 0.4,
  paragraphTwoStartOffset: 0.52,
  buttonStartOffset: 0.65,
  buttonDuration: 0.75,
  buttonStartYPercent: 100,
  reducedFadeDuration: 0.45,
  reducedFadeEase: "power2.out",
  selectors: {
    row: "[data-project-row]",
    line: "[data-row-line]",
    coverMask: "[data-row-cover-mask]",
    coverImage: "[data-row-cover-image]",
    nameOne: "[data-row-name-one]",
    nameTwo: "[data-row-name-two]",
    type: "[data-row-type]",
    feature: "[data-row-feature]",
    paragraphOne: "[data-row-p1]",
    paragraphTwo: "[data-row-p2]",
    buttonMask: "[data-row-button-mask]",
    button: "[data-row-button]",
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
