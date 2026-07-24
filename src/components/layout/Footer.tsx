import Link from "next/link";
import { BOOK_NOW, CONTACT, NAV_ITEMS, SITE } from "@/constants/site";
import { Logo } from "./Logo";

/**
 * Site footer (Spec §6.3). Prominently surfaces contact details with
 * `mailto:`/`tel:` links, the location, and navigation. Fields not yet supplied
 * (phone, hours, socials — Spec §16) are simply omitted, never shown empty.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory-on-dark">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo tone="light" withTagline />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory-on-dark/75">
              Beautifully curated vintage wedding rentals for couples who treasure
              meaningful details and timeless traditions.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h2 className="text-eyebrow font-semibold uppercase text-gold">
              Explore
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory-on-dark/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={BOOK_NOW.href}
                  className="text-gold transition-colors hover:text-ivory"
                >
                  {BOOK_NOW.label}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-eyebrow font-semibold uppercase text-gold">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT.primaryEmail}`}
                  className="text-ivory-on-dark/85 transition-colors hover:text-gold"
                >
                  {CONTACT.primaryEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.secondaryEmail}`}
                  className="text-ivory-on-dark/70 transition-colors hover:text-gold"
                >
                  {CONTACT.secondaryEmail}
                </a>
              </li>
              {CONTACT.phone && (
                <li>
                  <a
                    href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                    className="text-ivory-on-dark/85 transition-colors hover:text-gold"
                  >
                    {CONTACT.phone}
                  </a>
                </li>
              )}
              {CONTACT.businessHours && (
                <li className="text-ivory-on-dark/70">{CONTACT.businessHours}</li>
              )}
              <li className="pt-1 text-ivory-on-dark/70">{CONTACT.location}</li>
            </ul>

            {(CONTACT.social.instagram || CONTACT.social.facebook) && (
              <ul className="mt-5 flex gap-4 text-sm">
                {CONTACT.social.instagram && (
                  <li>
                    <a href={CONTACT.social.instagram} className="hover:text-gold">
                      Instagram
                    </a>
                  </li>
                )}
                {CONTACT.social.facebook && (
                  <li>
                    <a href={CONTACT.social.facebook} className="hover:text-gold">
                      Facebook
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory-on-dark/15 pt-6 text-xs text-ivory-on-dark/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.localName}. All rights reserved.
          </p>
          <p className="font-script text-base text-gold">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
