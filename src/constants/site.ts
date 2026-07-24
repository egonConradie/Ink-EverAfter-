import type { NavItem } from "@/types";

/**
 * Single source of truth for brand identity, contact details and navigation.
 * Values marked "owner-confirm" correspond to Spec §16 items that were not yet
 * supplied; they are isolated here so the owner can fill them in one place.
 */

export const SITE = {
  name: "Ink & Ever After",
  localName: "Ink & Ever After Cape Town",
  tagline: "Love Letters for Ever After",
  description:
    "Premium vintage wedding guestbook rentals in Cape Town — a restored typewriter, an authentic South African postbox and an elegant letter holder for messages your guests will treasure forever.",
  // Resolved from NEXT_PUBLIC_SITE_URL at runtime; this is the safe fallback.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.inkandeverafter.co.za",
  locale: "en_ZA",
  location: "Cape Town, South Africa",
} as const;

export const CONTACT = {
  primaryEmail: "hello@inkandeverafter.co.za",
  secondaryEmail: "inkandeverafter@gmail.com",
  location: "Cape Town, South Africa",
  // owner-confirm (Spec §16.2 / §16.3 / §16.4): fill when available.
  phone: null as string | null,
  whatsapp: null as string | null,
  businessHours: null as string | null,
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
  },
} as const;

/** Primary navigation. "Book Now" is rendered separately as a CTA button. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
] as const;

export const BOOK_NOW: NavItem = { label: "Book Now", href: "/contact#booking" };

/** Rotating announcement bar copy (nod to the "free shipping" marquee in the
 *  reference sites, re-cast for a local rental brand). */
export const ANNOUNCEMENTS: readonly string[] = [
  "Now booking Cape Town weddings & celebrations",
  "Delivery, styling & collection included",
  "Love letters for ever after",
] as const;
