import Link from "next/link";
import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

/** Friendly 404 that stays on-brand and points back to safe ground. */
export default function NotFound() {
  return (
    <Section surface="ivory" className="text-center">
      <Container size="narrow">
        <Eyebrow>Return to sender</Eyebrow>
        <h1 className="mt-4 text-display-lg">This letter never arrived</h1>
        <p className="mx-auto mt-5 max-w-md text-charcoal-soft">
          The page you were looking for couldn&apos;t be found. Let&apos;s get you
          back to something lovely.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="secondary">
            Get in touch
          </Button>
        </div>
        <p className="mt-10 font-script text-3xl text-gold-ink">
          <Link href="/">Love Letters for Ever After</Link>
        </p>
      </Container>
    </Section>
  );
}
