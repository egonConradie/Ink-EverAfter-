import { CONTACT, SITE } from "@/constants/site";
import { FAQS, PACKAGE_PRICING } from "@/constants/content";
import type { BlogPost, Faq } from "@/types";

/**
 * Structured data (Schema.org) for rich results (Spec §11). Each builder
 * returns a plain object that is serialised into a JSON-LD script tag by the
 * <JsonLd> component. Kept declarative and typed so schemas stay valid.
 */

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Data is our own constant content, not user input — safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.localName,
    description: SITE.description,
    url: SITE.url,
    email: CONTACT.primaryEmail,
    image: `${SITE.url}/og/ink-and-ever-after-og.svg`,
    areaServed: "Cape Town, South Africa",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cape Town",
      addressCountry: "ZA",
    },
    slogan: SITE.tagline,
    priceRange: "R2 000",
  };
}

export function packageProductSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "The Complete Ink & Ever After Package",
    description:
      "A complete vintage wedding guestbook rental: restored typewriter, vintage South African postbox, elegant letter holder, premium keepsake scroll, paper supplies, setup and collection.",
    brand: { "@type": "Brand", name: SITE.name },
    offers: {
      "@type": "Offer",
      priceCurrency: PACKAGE_PRICING.currency,
      price: PACKAGE_PRICING.priceAmount,
      availability: "https://schema.org/InStock",
      url: `${SITE.url}/products`,
      areaServed: "Cape Town, South Africa",
    },
  };
}

export function faqSchema(faqs: readonly Faq[] = FAQS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function articleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: SITE.name },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/og/ink-and-ever-after-og.svg`,
      },
    },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };
}
