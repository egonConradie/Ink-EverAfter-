/**
 * Shared domain types for Ink & Ever After.
 * Keeping these central means content shapes are validated everywhere they are
 * consumed (constants, pages, components) and refactors stay type-safe.
 */

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface Product {
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
  readonly description: readonly string[];
  readonly perfectFor?: readonly string[];
  readonly image: ImagePlaceholder;
}

export interface PackageInclusion {
  readonly label: string;
}

export interface Faq {
  readonly question: string;
  readonly answer: string;
}

export interface HowItWorksStep {
  readonly title: string;
  readonly detail: string;
}

export interface ImagePlaceholder {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface BlogSection {
  readonly heading?: string;
  readonly paragraphs: readonly string[];
}

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly publishedAt: string; // ISO date
  readonly readingMinutes: number;
  readonly intro: readonly string[];
  readonly sections: readonly BlogSection[];
  readonly closing: {
    readonly heading: string;
    readonly paragraphs: readonly string[];
    readonly signature: string;
    readonly tagline: string;
  };
}

/** The shape submitted by the booking form and validated on the server. */
export interface EnquiryPayload {
  readonly names: string;
  readonly email: string;
  readonly mobile: string;
  readonly eventDate: string;
  readonly venue: string;
  readonly packageRequired: string;
  readonly message?: string;
  /** Honeypot — must be empty for a legitimate submission. */
  readonly company?: string;
}
