"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImagePlaceholder } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Image wrapper around next/image.
 *
 * - Real photography (webp/avif/jpg) is optimised and lazy-loaded by default.
 * - On-brand SVG placeholders are served unoptimised so they render reliably
 *   until final photography is dropped in (Spec §7, §13).
 * - A broken/missing image degrades to a labelled champagne panel rather than a
 *   broken-image icon (Spec §10.5 error handling).
 */
export function Photo({
  image,
  className,
  sizes,
  priority = false,
  rounded = true,
}: {
  image: ImagePlaceholder;
  className?: string;
  sizes?: string;
  priority?: boolean;
  rounded?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const isSvg = image.src.toLowerCase().endsWith(".svg");

  if (failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-champagne text-center text-xs uppercase tracking-widest text-gold-deep",
          rounded && "rounded-card",
          className,
        )}
        role="img"
        aria-label={image.alt}
      >
        <span className="px-6">Photography coming soon</span>
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      unoptimized={isSvg}
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", rounded && "rounded-card", className)}
    />
  );
}
