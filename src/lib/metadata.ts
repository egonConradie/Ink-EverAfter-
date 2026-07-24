import type { Metadata } from "next";
import { SITE } from "@/constants/site";

/**
 * Builds page-level metadata with sensible, brand-consistent defaults so every
 * route gets a unique title, description, canonical URL and Open Graph/Twitter
 * card without repeating boilerplate (Spec §11).
 */
interface PageMetaInput {
  title: string;
  description: string;
  path: string; // e.g. "/products"
  ogImage?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage = "/og/ink-and-ever-after-og.svg",
}: PageMetaInput): Metadata {
  const canonical = new URL(path, SITE.url).toString();
  const fullTitle = `${title} | ${SITE.name} Cape Town`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      url: canonical,
      siteName: SITE.name,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
