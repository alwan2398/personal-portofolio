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
  "/images/intro-1.png",
  "/images/intro-2.png",
  "/images/intro-3.png",
  "/images/intro-4.png",
  "/images/intro-5.png",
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
