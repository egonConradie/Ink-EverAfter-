import { buildMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Postmark } from "@/components/ui/Postmark";
import { Button } from "@/components/ui/Button";
import { ScriptAmpersand } from "@/components/ui/ScriptAmpersand";

export const metadata = buildMetadata({
  title: "Our Story",
  description:
    "The story behind Ink & Ever After — vintage wedding rentals created for couples who treasure meaningful details, timeless traditions and memories that last a lifetime.",
  path: "/our-story",
});

export default function OurStoryPage() {
  return (
    <>
      <Section surface="ivory" className="pb-section-sm">
        <Container size="narrow" className="text-center">
          <div className="mx-auto mb-6 w-fit">
            <Postmark className="h-20 w-20" />
          </div>
          <Eyebrow>Our story</Eyebrow>
          <h1 className="mt-4 text-display-lg">
            Every love story deserves to be remembered
          </h1>
          <p className="mt-6 font-serif text-xl italic text-charcoal">
            Because the best memories deserve more than a signature — they deserve a
            story.
          </p>
        </Container>
      </Section>

      <Section surface="champagne">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] w-full">
              <Photo
                image={{
                  src: "/images/story-portrait.svg",
                  alt: "A beautifully styled vintage welcome table with the typewriter, postbox and letter holder.",
                  width: 1000,
                  height: 1250,
                }}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="shadow-lift"
              />
            </div>
          </Reveal>

          <Reveal>
            <h2 className="text-display-md">The Story Behind Ink &amp; Ever After</h2>
            <div className="prose-letter mt-6">
              <p>
                We created Ink <ScriptAmpersand /> Ever After for couples who
                appreciate meaningful details and timeless traditions. Our carefully
                selected vintage pieces add character, charm and nostalgia to weddings
                while helping you collect memories you&apos;ll treasure for a lifetime.
              </p>
              <p>
                There&apos;s something quietly magical about a typed note, a posted
                letter, a message written by hand in the middle of a celebration. Long
                after the flowers fade and the music stops, those words remain — a
                keepsake you can return to on every anniversary.
              </p>
              <p>
                Each piece in our collection is restored and styled with care, then
                delivered, set up and collected so you can focus on the day itself.
                All you keep are the memories.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section surface="ivory" className="text-center">
        <Container size="narrow">
          <h2 className="text-display-md">Let&apos;s create something memorable</h2>
          <p className="mx-auto mt-5 max-w-md text-charcoal-soft">
            We&apos;d be honoured to be part of your celebration. Reach out to check
            availability for your date.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact#booking" size="lg">
              Book Your Date
            </Button>
            <Button href="/products" variant="secondary" size="lg">
              Explore the collection
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
