import { Container, Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Postmark } from "@/components/ui/Postmark";

/**
 * Closing call-to-action banner encouraging enquiries (Spec §5.1). Set on the
 * charcoal surface for contrast and a sense of arrival at the page's end.
 */
export function CtaBanner() {
  return (
    <Section surface="charcoal" className="relative overflow-hidden text-center">
      <Container size="narrow" className="relative z-10">
        <Postmark
          className="mx-auto h-20 w-20 text-gold"
          center="I&EA"
        />
        <h2 className="mt-6 text-display-md text-ivory">
          Ready to create timeless memories?
        </h2>
        <p className="mx-auto mt-5 max-w-md text-ivory-on-dark/80">
          Get in touch today to check availability and reserve your wedding date.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/contact#booking" size="lg">
            Book Your Date
          </Button>
          <Button
            href="/products"
            size="lg"
            variant="secondary"
            className="border-ivory/40 text-ivory hover:bg-ivory hover:text-charcoal"
          >
            See the package
          </Button>
        </div>
        <p className="mt-10 font-script text-3xl text-gold">Love Letters for Ever After</p>
      </Container>
    </Section>
  );
}
