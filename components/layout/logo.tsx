import { LOGO_CHARS, LOGO_TEXT } from "@/constant";
import { cn } from "@/lib/utils";

export const LOGO_BASE_CLASS =
  "font-primary font-bold uppercase leading-none tracking-[-0.03em]";

interface LogoProps {
  className?: string;
  asTarget?: boolean;
}

export function Logo({ className, asTarget = false }: LogoProps) {
  return (
    <span
      data-navbar-logo={asTarget ? "" : undefined}
      aria-label={LOGO_TEXT}
      className={cn(
        LOGO_BASE_CLASS,
        "inline-flex select-none items-baseline justify-center text-xl sm:text-2xl",
        className
      )}
    >
      <span
        data-navbar-logo-char={asTarget ? LOGO_CHARS[0] : undefined}
        aria-hidden="true"
        className="inline-block"
      >
        {LOGO_CHARS[0]}
      </span>
      <span
        data-navbar-logo-char={asTarget ? LOGO_CHARS[1] : undefined}
        aria-hidden="true"
        className="inline-block"
      >
        {LOGO_CHARS[1]}
      </span>
    </span>
  );
}
