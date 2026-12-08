"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ICON_PATHS,
  INTRO_LABELS,
  MENU_ANIMATION_CONFIG,
  MOBILE_HEADER_SOCIAL,
  NAV_THEMES,
  ROUTES,
  SOCIAL_LINKS,
  TRANSLATIONS,
} from "@/constant";
import { useNavTheme } from "@/hooks/use-nav-theme";
import { useIntroStore } from "@/stores/intro-store";
import { useLanguageStore } from "@/stores/language-store";
import { useMenuStore } from "@/stores/menu-store";
import { Logo } from "@/components/layout/logo";
import { MaskIcon } from "@/components/layout/mask-icon";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const hasPlayed = useIntroStore((state) => state.hasPlayed);
  const isOpen = useMenuStore((state) => state.isOpen);
  const toggleMenu = useMenuStore((state) => state.toggle);
  const closeMenu = useMenuStore((state) => state.close);
  const setPendingTarget = useMenuStore((state) => state.setPendingTarget);
  const language = useLanguageStore((state) => state.language);

  const navTheme = useNavTheme();
  const t = TRANSLATIONS[language];
  const isIntroActive = pathname === ROUTES.home && !hasPlayed;
  const isDarkHeader = navTheme === NAV_THEMES.dark;

  const focusRingClass = isDarkHeader
    ? "focus-visible:outline-background"
    : "focus-visible:outline-electric";

  const handleLogoClick = () => {
    if (isOpen && pathname === ROUTES.home) {
      setPendingTarget(ROUTES.topTarget);
      closeMenu();
    }
  };

  return (
    <header
      data-site-header
      data-header-theme={navTheme}
      className={cn(
        "fixed inset-x-0 top-0 z-[55] grid h-16 grid-cols-[1fr_auto_1fr] items-center px-6 transition-colors duration-300 md:h-20 md:px-10",
        isDarkHeader ? "text-background" : "text-graphite"
      )}
    >
      <div
        className={cn(
          "flex items-center justify-start transition-opacity duration-500",
          isIntroActive &&
            "pointer-events-none opacity-0 motion-reduce:pointer-events-auto motion-reduce:opacity-100"
        )}
      >
        <a
          href={MOBILE_HEADER_SOCIAL.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={MOBILE_HEADER_SOCIAL.ariaLabel}
          data-mobile-header-social
          tabIndex={isIntroActive ? -1 : undefined}
          className={cn(
            "-ml-2.5 inline-flex h-11 w-11 items-center justify-center rounded-md transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden",
            focusRingClass
          )}
        >
          <MaskIcon src={MOBILE_HEADER_SOCIAL.icon} className="h-6 w-6" />
        </a>

        <div
          data-desktop-header-socials
          className="-ml-2 hidden items-center md:flex"
        >
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
              data-desktop-social={item.id}
              tabIndex={isIntroActive ? -1 : undefined}
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-md transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2",
                focusRingClass
              )}
            >
              <MaskIcon src={item.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <nav aria-label={INTRO_LABELS.navAria} className="justify-self-center">
        <Link
          href={ROUTES.home}
          aria-label={INTRO_LABELS.homeLinkAria}
          tabIndex={isIntroActive ? -1 : undefined}
          onClick={handleLogoClick}
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 transition-colors hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2",
            focusRingClass,
            isIntroActive &&
              "pointer-events-none opacity-0 motion-reduce:pointer-events-auto motion-reduce:opacity-100"
          )}
        >
          <Logo asTarget />
        </Link>
      </nav>

      <div
        className={cn(
          "flex items-center justify-end transition-opacity duration-500",
          isIntroActive &&
            "pointer-events-none opacity-0 motion-reduce:pointer-events-auto motion-reduce:opacity-100"
        )}
      >
        <button
          type="button"
          data-menu-toggle
          aria-label={isOpen ? t.navClose : t.navMenu}
          aria-expanded={isOpen}
          aria-controls={MENU_ANIMATION_CONFIG.menuId}
          tabIndex={isIntroActive ? -1 : undefined}
          onClick={toggleMenu}
          className={cn(
            "-mr-2.5 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-md text-xs font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 md:mr-0 md:px-2 md:text-sm",
            focusRingClass
          )}
        >
          <span className="hidden md:inline">
            {isOpen ? t.navClose : t.navMenu}
          </span>
          <MaskIcon
            src={isOpen ? ICON_PATHS.close : ICON_PATHS.menu}
            className="h-6 w-6 md:h-5 md:w-5"
          />
        </button>
      </div>
    </header>
  );
}
