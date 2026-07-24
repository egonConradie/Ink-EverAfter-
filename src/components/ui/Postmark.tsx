import { cn } from "@/lib/utils";

/**
 * Postmark — the site's signature motif.
 *
 * A circular rubber-stamp mark drawn from the brand's own world (the vintage
 * South African postbox). It recurs as a section marker and hero seal, tying
 * the "posted letter" idea through the whole site. Decorative, so it is hidden
 * from assistive tech.
 */
export function Postmark({
  className,
  label = "Cape Town",
  center = "I&EA",
}: {
  className?: string;
  label?: string;
  center?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("h-24 w-24 text-gold-ink", className)}
      role="presentation"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <path
          id="postmark-top"
          d="M 60 60 m -44 0 a 44 44 0 1 1 88 0"
        />
        <path
          id="postmark-bottom"
          d="M 60 60 m 44 0 a 44 44 0 1 1 -88 0"
        />
      </defs>

      <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1" opacity="0.5" />

      <text
        fontSize="8.5"
        letterSpacing="2.4"
        fill="currentColor"
        fontFamily="Georgia, serif"
      >
        <textPath href="#postmark-top" startOffset="50%" textAnchor="middle">
          {label.toUpperCase()}
        </textPath>
      </text>
      <text
        fontSize="8.5"
        letterSpacing="2.4"
        fill="currentColor"
        fontFamily="Georgia, serif"
      >
        <textPath href="#postmark-bottom" startOffset="50%" textAnchor="middle">
          SOUTH AFRICA
        </textPath>
      </text>

      {/* Concentric flourish stars flanking the centre mark */}
      <text x="20" y="64" fontSize="9" fill="currentColor" opacity="0.7">
        ✦
      </text>
      <text x="92" y="64" fontSize="9" fill="currentColor" opacity="0.7">
        ✦
      </text>

      <text
        x="60"
        y="64"
        fontSize="15"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Georgia, serif"
        letterSpacing="0.5"
      >
        {center}
      </text>
    </svg>
  );
}
