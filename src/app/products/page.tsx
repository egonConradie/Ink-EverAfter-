import { buildMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ProductRow } from "@/components/products/ProductRow";
import { PackageCard } from "@/components/products/PackageCard";
import { PRODUCTS } from "@/constants/content";
import { JsonLd, packageProductSchema } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Our Vintage Collection",
  description:
    "Explore the Ink & Ever After collection — a restored vintage typewriter, an authentic South African postbox and an elegant letter holder, available as one complete Cape Town wedding package for R2 000.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={packageProductSchema()} />

      <Section surface="ivory" className="pb-section-sm">
        <Container size="narrow" className="text-center">
          <Eyebrow>The collection</Eyebrow>
          <h1 className="mt-4 text-display-lg">Vintage pieces, styled as one</h1>
          <p className="mx-auto mt-6 max-w-xl text-charcoal-soft">
            Three characterful pieces work together to give your guests a memorable way
            to leave messages, letters and well wishes — offered as one complete,
            beautifully coordinated package.
          </p>
        </Container>
      </Section>

      <Section surface="ivory" className="pt-0">
        <Container className="space-y-20 lg:space-y-28">
          {PRODUCTS.map((product, index) => (
            <ProductRow key={product.slug} product={product} index={index} />
          ))}
        </Container>
      </Section>

      <Section surface="champagne">
        <Container>
          <Reveal className="mx-auto max-w-narrow text-center">
            <Eyebrow>The complete package</Eyebrow>
            <h2 className="mt-4 text-display-md">Everything you need, in one</h2>
            <p className="mx-auto mt-5 max-w-lg text-charcoal-soft">
              Our vintage pieces are rented together as a complete package, so your
              setup always feels considered and cohesive.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <PackageCard />
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
