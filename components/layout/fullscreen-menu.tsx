"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import {
  LANGUAGES,
  MEDIA_QUERIES,
  MENU_ANIMATION_CONFIG,
  MENU_MAIN_LINKS,
  MENU_SMALL_LINKS,
  MOBILE_MENU_SOCIAL_LINKS,
  ROUTES,
  TRANSLATIONS,
} from "@/constant";
import { useMenuTimeline } from "@/hooks/use-menu-timeline";
import { useLanguageStore } from "@/stores/language-store";
import { useMenuStore } from "@/stores/menu-store";
import { MaskIcon } from "@/components/layout/mask-icon";
import { MenuLink } from "@/components/layout/menu-link";
import { cn } from "@/lib/utils";

function subscribeRollEligibility(onStoreChange: () => void) {
  const desktopQuery = window.matchMedia(MEDIA_QUERIES.desktopFinePointer);
  const motionQuery = window.matchMedia(MEDIA_QUERIES.reducedMotion);

  desktopQuery.addEventListener("change", onStoreChange);
  motionQuery.addEventListener("change", onStoreChange);

  return () => {
    desktopQuery.removeEventListener("change", onStoreChange);
    motionQuery.removeEventListener("change", onStoreChange);
  };
}

function getRollEligibilitySnapshot() {
  return (
    window.matchMedia(MEDIA_QUERIES.desktopFinePointer).matches &&
    !window.matchMedia(MEDIA_QUERIES.reducedMotion).matches
  );
}

function getRollEligibilityServerSnapshot() {
  return false;
}

export function FullscreenMenu() {
  const backdropRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const isOpen = useMenuStore((state) => state.isOpen);
  const closeMenu = useMenuStore((state) => state.close);
  const setPendingTarget = useMenuStore((state) => state.setPendingTarget);
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const canRoll = useSyncExternalStore(
    subscribeRollEligibility,
    getRollEligibilitySnapshot,
    getRollEligibilityServerSnapshot
  );

  useMenuTimeline({ backdropRef, overlayRef, contentRef });

  const handleAnchorSelect = useCallback(
    (target: string) => {
      setHoveredId(null);
      setPendingTarget(target);
      closeMenu();
    },
    [setPendingTarget, closeMenu]
  );

  const t = TRANSLATIONS[language];

  return (
    <>
      <div
        ref={backdropRef}
        aria-hidden="true"
        data-menu-backdrop
        className="pointer-events-none fixed inset-0 -z-10 bg-graphite opacity-0 invisible"
      />

      <div
        ref={overlayRef}
        id={MENU_ANIMATION_CONFIG.menuId}
        role="dialog"
        aria-modal="true"
        aria-label={t.menuDialogAria}
        aria-hidden={!isOpen}
        data-fullscreen-menu
        className="pointer-events-none fixed inset-0 z-40 overflow-y-auto opacity-0 invisible"
        style={{ perspective: `${MENU_ANIMATION_CONFIG.perspectivePx}px` }}
      >
        <div
          ref={contentRef}
          data-menu-content
          className="flex min-h-[100svh] w-full flex-col items-center justify-between gap-6 px-6 pt-20 pb-6 text-background md:px-10 md:pt-24 md:pb-8 [@media(max-height:560px)]:gap-3 [@media(max-height:560px)]:pt-16 [@media(max-height:560px)]:pb-4"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="flex flex-1 flex-col items-center justify-center gap-6 md:gap-8 [@media(max-height:560px)]:gap-2.5">
            <ul className="flex flex-col items-center gap-1 md:gap-2 [@media(max-height:560px)]:gap-0">
              {MENU_MAIN_LINKS.map((item) => (
                <li key={item.id}>
                  <MenuLink
                    id={item.id}
                    label={t.menuMain[item.key]}
                    href={`${ROUTES.home}${item.target}`}
                    variant="main"
                    canRoll={canRoll}
                    isDimmed={hoveredId !== null && hoveredId !== item.id}
                    onActiveChange={setHoveredId}
                    onNavigate={() => handleAnchorSelect(item.target)}
                  />
                </li>
              ))}
            </ul>

            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 md:gap-x-8">
              {MENU_SMALL_LINKS.map((item) => (
                <li key={item.id}>
                  <MenuLink
                    id={item.id}
                    label={t.menuSmall[item.key]}
                    href={
                      item.external
                        ? item.target
                        : item.target === ROUTES.topTarget
                          ? ROUTES.home
                          : `${ROUTES.home}${item.target}`
                    }
                    variant="small"
                    external={item.external}
                    canRoll={canRoll}
                    isDimmed={hoveredId !== null && hoveredId !== item.id}
                    onActiveChange={setHoveredId}
                    onNavigate={
                      item.external
                        ? undefined
                        : () => handleAnchorSelect(item.target)
                    }
                  />
                </li>
              ))}
            </ul>

            <div
              data-mobile-menu-socials
              className="flex items-center justify-center gap-1 md:hidden"
            >
              {MOBILE_MENU_SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  data-mobile-menu-social={item.id}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-background transition-colors hover:text-electric focus-visible:text-electric focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  <MaskIcon src={item.icon} className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex w-full max-w-5xl flex-col items-center justify-between gap-3 sm:flex-row [@media(max-height:560px)]:gap-2">
            <div
              role="group"
              aria-label={t.languageToggleAria}
              className="inline-flex items-center gap-1"
            >
              {LANGUAGES.map((lang) => {
                const isSelected = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    data-lang-option={lang}
                    aria-pressed={isSelected}
                    onClick={() => setLanguage(lang)}
                    className={cn(
                      "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md px-3 text-xs font-medium uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background",
                      isSelected
                        ? "bg-background text-graphite"
                        : "border border-background/35 text-background hover:border-background"
                    )}
                  >
                    {lang.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <p className="text-xs tracking-[0.04em] text-background/80">
              {t.copyright}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
