import { buildMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BookingForm } from "@/components/contact/BookingForm";
import { CONTACT } from "@/constants/site";
import { PACKAGE_PRICING } from "@/constants/content";

export const metadata = buildMetadata({
  title: "Contact & Booking",
  description:
    "Check availability and reserve your Cape Town wedding date with Ink & Ever After. Send an enquiry for the complete vintage guestbook package, or email us directly.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section surface="ivory">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Intro & details */}
        <div>
          <Eyebrow>Contact &amp; booking</Eyebrow>
          <h1 className="mt-4 text-display-lg">
            Let&apos;s create something memorable
          </h1>
          <p className="mt-6 text-charcoal-soft">
            Tell us a little about your celebration and we&apos;ll be in touch to
            confirm availability for your date. We recommend enquiring two to three
            months ahead.
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-eyebrow font-semibold uppercase text-gold-ink">
                Email us
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${CONTACT.primaryEmail}`}
                  className="text-charcoal underline-offset-4 hover:text-gold-ink hover:underline"
                >
                  {CONTACT.primaryEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-eyebrow font-semibold uppercase text-gold-ink">
                Where we work
              </dt>
              <dd className="mt-2 text-charcoal-soft">
                {CONTACT.location} &amp; surrounding areas
              </dd>
            </div>
            <div>
              <dt className="text-eyebrow font-semibold uppercase text-gold-ink">
                The package
              </dt>
              <dd className="mt-2 text-charcoal-soft">
                Complete vintage collection — {PACKAGE_PRICING.price}, plus a{" "}
                {PACKAGE_PRICING.deposit} refundable deposit. Delivery, setup and
                collection included.
              </dd>
            </div>
          </dl>
        </div>

        {/* Form (anchor target for "Book Now") */}
        <div id="booking" className="scroll-mt-28">
          <BookingForm />
        </div>
      </Container>
    </Section>
  );
}
