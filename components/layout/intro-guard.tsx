"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/constant";
import { useIntroStore } from "@/stores/intro-store";

export function IntroGuard() {
  const pathname = usePathname();
  const markPlayed = useIntroStore((state) => state.markPlayed);

  useEffect(() => {
    if (pathname !== ROUTES.home) {
      markPlayed();
    }
  }, [pathname, markPlayed]);

  return null;
}
