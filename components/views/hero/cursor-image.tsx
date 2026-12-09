import { type RefObject } from "react";
import Image from "next/image";
import { HERO_CURSOR_CONFIG, INTRO_IMAGES } from "@/constant";
import { cn } from "@/lib/utils";

interface CursorImageProps {
  cardRef: RefObject<HTMLDivElement | null>;
  activeIndex: number;
}

export function CursorImage({ cardRef, activeIndex }: CursorImageProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        ref={cardRef}
        data-hero-cursor-image
        className="pointer-events-none absolute top-0 left-0 aspect-square w-[clamp(160px,16vw,220px)] overflow-hidden opacity-0 will-change-transform"
      >
        {INTRO_IMAGES.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            loading="eager"
            sizes={HERO_CURSOR_CONFIG.imageSizes}
            className={cn(
              "object-cover object-top",
              index === activeIndex ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
    </div>
  );
}
