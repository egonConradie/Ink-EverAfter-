import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Constrains content to the site's reading width with responsive gutters.
 */
export function Container({
  children,
  className,
  size = "content",
}: {
  children: ReactNode;
  className?: string;
  size?: "content" | "narrow";
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        size === "narrow" ? "max-w-narrow" : "max-w-content",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * A page section with consistent vertical rhythm and optional surface tint.
 * `as` lets callers keep semantic landmarks correct.
 */
export function Section({
  children,
  className,
  as: Tag = "section",
  surface = "ivory",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  surface?: "ivory" | "champagne" | "cream" | "charcoal";
  id?: string;
}) {
  const surfaces: Record<string, string> = {
    ivory: "bg-ivory text-charcoal",
    champagne: "bg-champagne text-charcoal",
    cream: "bg-cream text-charcoal",
    charcoal: "bg-charcoal text-ivory-on-dark",
  };

  return (
    <Tag id={id} className={cn("py-section", surfaces[surface], className)}>
      {children}
    </Tag>
  );
}
