export const ROUTES = {
  home: "/",
  project: "/project",
  workAnchor: "#work",
} as const;

export const SECTION_IDS = {
  work: "work",
} as const;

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
} as const;

export const KEYBOARD_KEYS = {
  escape: "Escape",
} as const;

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
