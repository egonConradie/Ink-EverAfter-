import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Postmark } from "@/components/ui/Postmark";
import { Photo } from "@/components/ui/Photo";
import { ScriptAmpersand } from "@/components/ui/ScriptAmpersand";
import { SITE } from "@/constants/site";

/**
 * Home hero (Spec §5.1). The page's thesis: an oversized Playfair headline set
 * against a styled photograph, with the brand's postmark seal and script
 * tagline. Elements fade-and-rise on load in a short, staggered sequence
 * (reduced-motion collapses this via global CSS).
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <Container className="grid items-center gap-12 py-section lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Copy */}
        <div className="relative z-10">
          <div className="animate-fade-rise [animation-delay:80ms]">
            <Eyebrow>Vintage wedding guestbook rentals · Cape Town</Eyebrow>
          </div>

          <h1 className="mt-5 text-display-xl animate-fade-rise [animation-delay:160ms]">
            Timeless Wedding
            <br />
            Memories
          </h1>

          <p className="mt-4 max-w-md font-script text-3xl text-gold-ink animate-fade-rise [animation-delay:220ms]">
            {SITE.tagline}
          </p>

          <div className="mt-7 max-w-xl space-y-4 text-charcoal-soft animate-fade-rise [animation-delay:300ms]">
            <p>Create meaningful moments your guests will remember forever.</p>
            <p>
              At Ink <ScriptAmpersand /> Ever After, we offer beautifully curated
              vintage wedding rentals including a classic typewriter, authentic
              South African postbox and elegant letter holder.
            </p>
            <p>
              Give your guests a unique way to leave heartfelt messages, advice and
              love letters that will become treasured keepsakes long after your
              wedding day.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4 animate-fade-rise [animation-delay:380ms]">
            <Button href="/contact#booking" size="lg">
              Book Your Date
            </Button>
            <Button href="/products" variant="secondary" size="lg">
              Explore the collection
            </Button>
          </div>
        </div>

        {/* Image + seal */}
        <div className="relative animate-fade-in [animation-delay:200ms]">
          <div className="relative aspect-[4/5] w-full">
            <Photo
              image={{
                src: "/images/hero-typewriter.svg",
                alt: "A restored vintage typewriter on a wedding welcome table, paper inserted and styled with soft florals.",
                width: 1000,
                height: 1250,
              }}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="shadow-lift"
            />
          </div>

          <Postmark
            className="absolute -bottom-6 -left-6 h-28 w-28 rotate-[-8deg] rounded-full bg-ivory/85 p-2 shadow-soft backdrop-blur-sm sm:-left-8"
            center="I&EA"
          />
        </div>
      </Container>
    </section>
  );
}
