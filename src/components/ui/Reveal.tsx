"use client";

import type { ElementType, ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

/**
 * Wraps children in a scroll-triggered fade-and-rise. Purely presentational and
 * reduced-motion-safe (handled inside the hook / CSS).
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  style?: React.CSSProperties;
}) {
  const ref = useScrollReveal<HTMLElement>();
  return (
    <Tag ref={ref} style={style} className={cn("reveal", className)}>
      {children}
    </Tag>
  );
}
