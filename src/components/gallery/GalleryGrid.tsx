"use client";

import { useCallback, useEffect, useState } from "react";
import type { ImagePlaceholder } from "@/types";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/utils";

/**
 * Responsive masonry-style gallery with an accessible lightbox (Spec §5.4,
 * §12). The lightbox is keyboard-operable: Escape closes, ArrowLeft/ArrowRight
 * navigate, and focus is managed. An empty collection shows a graceful message
 * instead of a blank grid (Spec §10.5).
 */
export function GalleryGrid({
  images,
}: {
  images: readonly ImagePlaceholder[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;

  useLockBodyScroll(isOpen);

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  );
  const prev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? i : (i - 1 + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close, next, prev]);

  if (images.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-champagne-deep bg-cream p-16 text-center">
        <p className="font-display text-2xl text-charcoal">Our gallery is being styled</p>
        <p className="mt-3 text-charcoal-soft">
          Beautiful moments are on their way. In the meantime, we&apos;d love to tell
          you more about the experience.
        </p>
      </div>
    );
  }

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3 [&>li]:mb-3 sm:[&>li]:mb-4">
        {images.map((image, index) => (
          <li key={image.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group block w-full overflow-hidden rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
              aria-label={`View larger: ${image.alt}`}
            >
              <span className="block transition-transform duration-500 ease-letter group-hover:scale-[1.03]">
                <Photo image={image} sizes="(max-width: 640px) 50vw, 33vw" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {isOpen && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-ivory hover:bg-ivory/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="1.8" />
              <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>

          <LightboxArrow direction="prev" onClick={prev} />

          <figure
            className="max-h-[85vh] max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="overflow-hidden rounded-card">
              <Photo
                image={images[activeIndex]}
                sizes="90vw"
                className="max-h-[80vh] w-auto"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-ivory-on-dark/80">
              {images[activeIndex].alt}
            </figcaption>
          </figure>

          <LightboxArrow direction="next" onClick={next} />
        </div>
      )}
    </>
  );
}

function LightboxArrow({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  const isPrev = direction === "prev";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={isPrev ? "Previous image" : "Next image"}
      className={cn(
        "absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-ivory hover:bg-ivory/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold",
        isPrev ? "left-2 sm:left-6" : "right-2 sm:right-6",
      )}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d={isPrev ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
