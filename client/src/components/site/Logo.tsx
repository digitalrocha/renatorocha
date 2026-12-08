import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type MarkProps = {
  className?: string;
  /** "acid" (padrão) usa o verde-limão da marca; "outline" é a versão monocromática. */
  variant?: "acid" | "outline";
};

export function LogoMark({ className, variant = "acid" }: MarkProps) {
  const acid = variant === "acid";

  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label={site.brand}
    >
      <rect
        width="40"
        height="40"
        rx="9"
        fill={acid ? "var(--color-acid)" : "transparent"}
        stroke={acid ? "none" : "currentColor"}
        strokeWidth={acid ? 0 : 1.5}
      />
      <path
        d="M13 29.5V10.5h6.8a5.9 5.9 0 0 1 0 11.8H13"
        fill="none"
        stroke={acid ? "var(--color-ink)" : "currentColor"}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 22.3 24.8 29.5"
        fill="none"
        stroke={acid ? "var(--color-ink)" : "currentColor"}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  const isLight = tone === "light";

  return (
    <a href="#top" className="group flex items-center gap-3">
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[15px] font-semibold tracking-tight",
            isLight ? "text-paper" : "text-ink"
          )}
        >
          {site.brand}
        </span>
        <span
          className={cn(
            "label-mono mt-1 text-[9.5px]",
            isLight ? "text-paper/55" : "text-ash"
          )}
        >
          {site.role}
        </span>
      </span>
    </a>
  );
}
