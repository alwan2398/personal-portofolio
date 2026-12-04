"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { INTRO_LABELS, ROUTES } from "@/constant";
import { useIntroStore } from "@/stores/intro-store";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const hasPlayed = useIntroStore((state) => state.hasPlayed);
  const isIntroActive = pathname === ROUTES.home && !hasPlayed;

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-center px-4 sm:h-20 sm:px-8">
      <nav aria-label={INTRO_LABELS.navAria}>
        <Link
          href={ROUTES.home}
          aria-label={INTRO_LABELS.homeLinkAria}
          tabIndex={isIntroActive ? -1 : undefined}
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 text-graphite transition-colors hover:text-graphite/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric",
            isIntroActive &&
              "pointer-events-none opacity-0 motion-reduce:pointer-events-auto motion-reduce:opacity-100"
          )}
        >
          <Logo asTarget />
        </Link>
      </nav>
    </header>
  );
}
