import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { PackageCard } from "@/components/products/PackageCard";

/**
 * Featured package summary on the home page (Spec §5.1 recommended sections),
 * reusing the shared PackageCard so pricing stays consistent everywhere.
 */
export function PackageSummary() {
  return (
    <Section surface="ivory">
      <Container>
        <Reveal className="mx-auto max-w-narrow text-center">
          <Eyebrow>What&apos;s included</Eyebrow>
          <h2 className="mt-4 text-display-md">One package, thoughtfully complete</h2>
        </Reveal>
        <Reveal className="mt-12">
          <PackageCard />
        </Reveal>
      </Container>
    </Section>
  );
}
