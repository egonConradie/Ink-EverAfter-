import { buildMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/faqs/FaqAccordion";
import { FAQS } from "@/constants/content";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Ink & Ever After's vintage wedding rentals in Cape Town — travel area, booking lead time, delivery, collection and the refundable deposit.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <Section surface="ivory">
      <Container size="narrow">
        <div className="text-center">
          <Eyebrow>Good to know</Eyebrow>
          <h1 className="mt-4 text-display-lg">Frequently asked questions</h1>
          <p className="mx-auto mt-6 max-w-lg text-charcoal-soft">
            Everything you might want to know before you book. Can&apos;t find your
            answer? We&apos;re only an email away.
          </p>
        </div>

        <div className="mt-12">
          <FaqAccordion faqs={FAQS} />
        </div>

        <div className="mt-12 text-center">
          <Button href="/contact" variant="secondary">
            Ask us anything
          </Button>
        </div>
      </Container>

      <JsonLd data={faqSchema(FAQS)} />
    </Section>
  );
}
