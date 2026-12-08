"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { MENU_ANIMATION_CONFIG } from "@/constant";
import { cn } from "@/lib/utils";

gsap.registerPlugin(SplitText);

interface MenuLinkProps {
  id: string;
  label: string;
  href: string;
  variant: "main" | "small";
  external?: boolean;
  canRoll: boolean;
  isDimmed: boolean;
  onActiveChange: (id: string | null) => void;
  onNavigate?: () => void;
}

export function MenuLink({
  id,
  label,
  href,
  variant,
  external = false,
  canRoll,
  isDimmed,
  onActiveChange,
  onNavigate,
}: MenuLinkProps) {
  const originalRef = useRef<HTMLSpanElement>(null);
  const cloneRef = useRef<HTMLSpanElement>(null);
  const originalCharsRef = useRef<HTMLElement[]>([]);
  const cloneCharsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const originalEl = originalRef.current;
    const cloneEl = cloneRef.current;
    if (!canRoll || !originalEl || !cloneEl) {
      originalCharsRef.current = [];
      cloneCharsRef.current = [];
      return;
    }

    let cancelled = false;
    let origSplit: SplitText | null = null;
    let cloneSplit: SplitText | null = null;

    const fontsReady = document.fonts
      ? document.fonts.ready
      : Promise.resolve();

    void fontsReady.then(() => {
      if (cancelled) return;

      origSplit = SplitText.create(originalEl, {
        type: "chars",
        aria: "none",
      });
      cloneSplit = SplitText.create(cloneEl, {
        type: "chars",
        aria: "none",
      });

      originalCharsRef.current = origSplit.chars as HTMLElement[];
      cloneCharsRef.current = cloneSplit.chars as HTMLElement[];
    });

    return () => {
      cancelled = true;
      gsap.killTweensOf(originalCharsRef.current);
      gsap.killTweensOf(cloneCharsRef.current);
      origSplit?.revert();
      cloneSplit?.revert();
      originalCharsRef.current = [];
      cloneCharsRef.current = [];
    };
  }, [canRoll, label]);

  const rollIn = useCallback(() => {
    if (!canRoll) return;
    onActiveChange(id);

    const origChars = originalCharsRef.current;
    const cloneChars = cloneCharsRef.current;
    if (origChars.length === 0 || cloneChars.length === 0) return;

    gsap.to(origChars, {
      yPercent: -100,
      duration: MENU_ANIMATION_CONFIG.rollDuration,
      ease: MENU_ANIMATION_CONFIG.rollEase,
      stagger: { amount: MENU_ANIMATION_CONFIG.rollStaggerAmount, from: "start" },
      overwrite: true,
    });
    gsap.to(cloneChars, {
      yPercent: -100,
      duration: MENU_ANIMATION_CONFIG.rollDuration,
      ease: MENU_ANIMATION_CONFIG.rollEase,
      stagger: { amount: MENU_ANIMATION_CONFIG.rollStaggerAmount, from: "start" },
      overwrite: true,
    });
  }, [canRoll, id, onActiveChange]);

  const rollOut = useCallback(() => {
    if (!canRoll) return;
    onActiveChange(null);

    const origChars = originalCharsRef.current;
    const cloneChars = cloneCharsRef.current;
    if (origChars.length === 0 || cloneChars.length === 0) return;

    gsap.to(origChars, {
      yPercent: 0,
      duration: MENU_ANIMATION_CONFIG.rollDuration,
      ease: MENU_ANIMATION_CONFIG.rollEase,
      stagger: { amount: MENU_ANIMATION_CONFIG.rollStaggerAmount, from: "end" },
      overwrite: true,
    });
    gsap.to(cloneChars, {
      yPercent: 0,
      duration: MENU_ANIMATION_CONFIG.rollDuration,
      ease: MENU_ANIMATION_CONFIG.rollEase,
      stagger: { amount: MENU_ANIMATION_CONFIG.rollStaggerAmount, from: "end" },
      overwrite: true,
    });
  }, [canRoll, onActiveChange]);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (external) return;
    event.preventDefault();
    event.currentTarget.blur();
    onActiveChange(null);
    onNavigate?.();
  };

  const accentTextClass =
    variant === "main" ? "text-electric" : "text-sky-soft";
  const staticHoverClass =
    variant === "main"
      ? "hover:text-electric focus-visible:text-electric"
      : "hover:text-sky-soft focus-visible:text-sky-soft";

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      data-menu-link={id}
      onMouseEnter={rollIn}
      onMouseLeave={rollOut}
      onFocus={rollIn}
      onBlur={rollOut}
      onClick={handleClick}
      style={
        canRoll && isDimmed
          ? { opacity: MENU_ANIMATION_CONFIG.dimmedOpacity }
          : undefined
      }
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-sm px-2 text-background transition-[opacity,color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background",
        !canRoll && staticHoverClass,
        variant === "main"
          ? "font-display-serif text-[clamp(2.25rem,min(10vw,9svh),5.75rem)] font-extralight uppercase leading-[0.95] tracking-[-0.02em]"
          : "font-secondary text-sm uppercase leading-none tracking-[0.08em] sm:text-base"
      )}
    >
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="relative inline-block overflow-hidden align-top"
      >
        <span ref={originalRef} className="inline-block whitespace-nowrap">
          {label}
        </span>
        {canRoll ? (
          <span
            ref={cloneRef}
            className={cn(
              "pointer-events-none absolute top-full left-0 inline-block whitespace-nowrap",
              accentTextClass
            )}
          >
            {label}
          </span>
        ) : null}
      </span>
    </a>
  );
}
