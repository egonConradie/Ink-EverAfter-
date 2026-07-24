"use client";

import { useEffect } from "react";

/**
 * Prevents the page behind an open overlay (mobile menu, lightbox) from
 * scrolling, restoring the previous value on close.
 */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
