"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MENU_ANIMATION_CONFIG,
  NAV_THEMES,
  TRANSITION_GRID_CONFIG,
  type NavTheme,
} from "@/constant";
import { useMenuStore } from "@/stores/menu-store";

export function useNavTheme(headerHeightPx = 36): NavTheme {
  const pathname = usePathname();
  const isMenuOpen = useMenuStore((state) => state.isOpen);
  const [sectionTheme, setSectionTheme] = useState<NavTheme>(NAV_THEMES.light);

  useEffect(() => {
    const detectTheme = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>(
          `[${MENU_ANIMATION_CONFIG.navThemeAttr}]`
        )
      );
      if (sections.length === 0) {
        setSectionTheme(NAV_THEMES.light);
        return;
      }

      const probeY = headerHeightPx;
      let matched: NavTheme = NAV_THEMES.light;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const attr = section.getAttribute(MENU_ANIMATION_CONFIG.navThemeAttr);
          matched =
            attr === NAV_THEMES.dark ? NAV_THEMES.dark : NAV_THEMES.light;
          break;
        }
      }

      setSectionTheme(matched);
    };

    detectTheme();
    window.addEventListener("scroll", detectTheme, { passive: true });
    window.addEventListener("resize", detectTheme);
    window.addEventListener(TRANSITION_GRID_CONFIG.settledEventName, detectTheme);
    ScrollTrigger.addEventListener("refresh", detectTheme);

    return () => {
      window.removeEventListener("scroll", detectTheme);
      window.removeEventListener("resize", detectTheme);
      window.removeEventListener(
        TRANSITION_GRID_CONFIG.settledEventName,
        detectTheme
      );
      ScrollTrigger.removeEventListener("refresh", detectTheme);
    };
  }, [pathname, headerHeightPx]);

  return isMenuOpen ? NAV_THEMES.dark : sectionTheme;
}
