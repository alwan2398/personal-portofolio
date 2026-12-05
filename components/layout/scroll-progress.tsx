"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ROUTES } from "@/constant";
import { useIntroStore } from "@/stores/intro-store";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const hasPlayed = useIntroStore((state) => state.hasPlayed);
  const isIntroActive = pathname === ROUTES.home && !hasPlayed;

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    gsap.set(bar, { scaleX: 0 });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        gsap.set(bar, { scaleX: self.progress });
      },
      onRefresh: (self) => {
        const scrollable =
          document.documentElement.scrollHeight > window.innerHeight + 1;
        gsap.set(bar, { scaleX: scrollable ? self.progress : 0 });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]",
        isIntroActive && "opacity-0 motion-reduce:opacity-100"
      )}
    >
      <div
        ref={barRef}
        data-scroll-progress
        className="h-full w-full origin-left scale-x-0 bg-electric"
      />
    </div>
  );
}
