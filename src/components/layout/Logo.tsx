import Link from "next/link";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

/**
 * Brand logo lockup (Spec §3.4): a small vintage typewriter icon above a
 * Playfair Display wordmark, with the ampersand in delicate script and the
 * tagline available for the full lockup. Works on both ivory and charcoal via
 * the `tone` prop (light/dark variants).
 */
export function Logo({
  tone = "dark",
  withTagline = false,
  className,
}: {
  tone?: "dark" | "light";
  withTagline?: boolean;
  className?: string;
}) {
  const ink = tone === "light" ? "text-ivory" : "text-charcoal";
  const accent = tone === "light" ? "text-gold" : "text-gold-ink";

  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — home`}
      className={cn("group inline-flex flex-col items-center leading-none", className)}
    >
      {/* Vintage typewriter icon */}
      <svg
        viewBox="0 0 48 32"
        className={cn("mb-1 h-6 w-9 transition-transform duration-300 group-hover:-translate-y-0.5", accent)}
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 6h20l3 9H11z" />
        <path d="M8 15h32l3 11H5z" />
        <path d="M20 6V3h8v3" />
        <line x1="12" y1="20" x2="36" y2="20" />
        <line x1="16" y1="26" x2="32" y2="26" strokeWidth="2.4" />
        <circle cx="9" cy="12" r="0.6" fill="currentColor" />
        <circle cx="39" cy="12" r="0.6" fill="currentColor" />
      </svg>

      <span className={cn("font-display text-xl tracking-tight sm:text-2xl", ink)}>
        Ink <span className={cn("font-script align-baseline text-2xl sm:text-3xl", accent)}>&amp;</span> Ever After
      </span>

      {withTagline && (
        <span className={cn("mt-1 font-script text-lg", accent)}>{SITE.tagline}</span>
      )}
    </Link>
  );
}
