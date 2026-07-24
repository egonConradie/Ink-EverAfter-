import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";

/**
 * "The Story Behind Ink & Ever After" teaser on the home page (Spec §5.1),
 * linking through to the full Our Story page.
 */
export function StoryTeaser() {
  return (
    <Section surface="champagne">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-[5/4] w-full">
            <Photo
              image={{
                src: "/images/story-detail.svg",
                alt: "A couple reading through typed messages collected on their wedding day.",
                width: 1000,
                height: 800,
              }}
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="shadow-soft"
            />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <Eyebrow>Our story</Eyebrow>
          <h2 className="mt-4 text-display-md">
            The Story Behind Ink &amp; Ever After
          </h2>
          <p className="mt-6 font-serif text-xl italic text-charcoal">
            Every great love story deserves a beautiful way to be remembered.
          </p>
          <p className="mt-5 text-charcoal-soft">
            We created Ink &amp; Ever After for couples who appreciate meaningful
            details and timeless traditions. Our carefully selected vintage pieces
            add character, charm and nostalgia to weddings while helping you collect
            memories you&apos;ll treasure for a lifetime.
          </p>
          <div className="mt-8">
            <Button href="/our-story" variant="secondary">
              Read our story
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
