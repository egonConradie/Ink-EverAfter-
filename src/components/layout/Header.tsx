"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BOOK_NOW, NAV_ITEMS } from "@/constants/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/**
 * Sticky primary navigation (Spec §4.2). Fully keyboard accessible, marks the
 * current page with aria-current, gains a subtle backdrop once scrolled, and
 * collapses to an accessible mobile menu below the `lg` breakpoint.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-300",
        scrolled
          ? "bg-ivory/90 shadow-soft backdrop-blur"
          : "bg-ivory/70 backdrop-blur-sm",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-content items-center justify-between px-5 py-3 sm:px-8"
      >
        <Logo />

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "font-body text-sm tracking-wide transition-colors",
                  isActive(item.href)
                    ? "text-charcoal"
                    : "text-charcoal-soft hover:text-charcoal",
                )}
              >
                <span className="relative">
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300",
                      isActive(item.href) ? "w-full" : "w-0",
                    )}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button href={BOOK_NOW.href} className="hidden sm:inline-flex" size="md">
            {BOOK_NOW.label}
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-card text-charcoal lg:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="1.6" />
              <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="1.6" />
              <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </nav>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </header>
  );
}
