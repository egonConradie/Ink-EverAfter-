import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { HOW_IT_WORKS } from "@/constants/content";

/**
 * "How It Works" (Spec §5.1). A genuine ordered process, so numbered markers
 * carry real information (the sequence a couple moves through). Rendered as a
 * connected timeline that reads top-to-bottom on mobile and as a flowing row on
 * larger screens.
 */
export function HowItWorks() {
  return (
    <Section surface="ivory">
      <Container>
        <Reveal className="max-w-narrow">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 text-display-md">
            From first hello to lasting keepsake
          </h2>
          <p className="mt-5 text-charcoal-soft">
            Five simple steps stand between you and a collection of messages
            you&apos;ll treasure long after the day itself.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {HOW_IT_WORKS.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              className="relative"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              {/* Connector line on large screens */}
              {index < HOW_IT_WORKS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-6 top-6 hidden h-px w-full bg-champagne-deep lg:block"
                />
              )}

              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory font-display text-lg text-gold-ink shadow-stamp">
                {index + 1}
              </div>
              <h3 className="mt-5 font-display text-xl leading-snug">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                {step.detail}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
