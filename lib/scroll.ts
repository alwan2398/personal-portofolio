import type Lenis from "lenis";
import { LENIS_CONFIG, MEDIA_QUERIES, ROUTES } from "@/constant";

let lenisInstance: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenisInstance(): Lenis | null {
  return lenisInstance;
}

export function scrollToTarget(target: string) {
  if (typeof window === "undefined") return;

  const isReducedMotion = window.matchMedia(
    MEDIA_QUERIES.reducedMotion
  ).matches;

  if (target === ROUTES.topTarget) {
    if (lenisInstance && !isReducedMotion) {
      lenisInstance.scrollTo(0, { duration: LENIS_CONFIG.scrollToDuration });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    return;
  }

  const element = document.querySelector<HTMLElement>(target);
  if (!element) return;

  if (lenisInstance && !isReducedMotion) {
    lenisInstance.scrollTo(element, {
      duration: LENIS_CONFIG.scrollToDuration,
    });
  } else {
    element.scrollIntoView({ behavior: "auto" });
  }
}
