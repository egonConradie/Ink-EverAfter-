import { cn } from "@/lib/utils";

/**
 * A torn-paper (deckle) edge between sections, evoking aged letter paper
 * instead of a hard rule. `fill` should match the section ABOVE the divider so
 * the tear reads as the paper edge of that section.
 */
export function DeckleDivider({
  fill = "#F8F5F0",
  className,
}: {
  fill?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative -mt-px leading-[0]", className)} aria-hidden="true">
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-10"
      >
        <path
          fill={fill}
          d="M0,0 L1440,0 L1440,18 C1380,30 1320,10 1260,20 C1200,30 1140,14 1080,22 C1020,30 960,12 900,20 C840,28 780,10 720,20 C660,30 600,12 540,20 C480,28 420,12 360,22 C300,30 240,12 180,20 C120,28 60,14 0,22 Z"
        />
      </svg>
    </div>
  );
}
