import type { Metadata } from "next";
import {
  Playfair_Display,
  Montserrat,
  Great_Vibes,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/constants/site";
import { SkipLink } from "@/components/layout/SkipLink";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd, localBusinessSchema } from "@/components/seo/JsonLd";

/*
 * Fonts are loaded through next/font, which self-hosts and subsets them,
 * applies `font-display: swap`, and exposes each as a CSS variable consumed by
 * the Tailwind token layer. Weights are kept minimal for performance (§13).
 */
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Vintage Wedding Guestbook Rentals, Cape Town`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "vintage typewriter guest book Cape Town",
    "wedding guestbook rental Cape Town",
    "vintage wedding rentals",
    "South African postbox wedding",
    "typewriter guestbook",
  ],
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    title: `${SITE.name} — Love Letters for Ever After`,
    description: SITE.description,
    url: SITE.url,
    images: [{ url: "/og/ink-and-ever-after-og.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Love Letters for Ever After`,
    description: SITE.description,
    images: ["/og/ink-and-ever-after-og.svg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-ZA"
      className={`${playfair.variable} ${montserrat.variable} ${cormorant.variable} ${greatVibes.variable}`}
    >
      <body>
        <SkipLink />
        <JsonLd data={localBusinessSchema()} />
        <AnnouncementBar />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
