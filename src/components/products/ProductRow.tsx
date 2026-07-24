import type { Product } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

/**
 * A single product presented as an editorial row, alternating image side by
 * index for visual rhythm (Spec §5.3, §9). Uses the product's full description
 * and, where present, the "Perfect for" tags.
 */
export function ProductRow({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const imageFirst = index % 2 === 0;

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal
        className={cn(
          "relative aspect-[5/4] w-full",
          imageFirst ? "lg:order-1" : "lg:order-2",
        )}
      >
        <Photo
          image={product.image}
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="shadow-soft"
        />
      </Reveal>

      <Reveal className={cn(imageFirst ? "lg:order-2" : "lg:order-1")}>
        <Eyebrow>{`0${index + 1} · The collection`}</Eyebrow>
        <h2 className="mt-4 text-display-sm">{product.name}</h2>

        <div className="mt-5 space-y-4 text-charcoal-soft">
          {product.description.map((paragraph, i) => (
            <p key={i} className={i === product.description.length - 1 ? "font-serif text-lg italic text-charcoal" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        {product.perfectFor && (
          <div className="mt-7">
            <p className="text-eyebrow font-semibold uppercase text-gold-ink">
              Perfect for
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.perfectFor.map((item) => (
                <li
                  key={item}
                  className="rounded-pill border border-champagne-deep bg-cream px-3 py-1 text-sm text-charcoal"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </article>
  );
}
