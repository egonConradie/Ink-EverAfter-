import Link from "next/link";
import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { GALLERY_IMAGES } from "@/constants/gallery";

/**
 * A preview strip of gallery imagery on the home page (Spec §5.1), linking
 * through to the full Gallery. Shows the first four images.
 */
export function GalleryPreview() {
  const preview = GALLERY_IMAGES.slice(0, 4);

  return (
    <Section surface="cream">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Eyebrow>Gallery</Eyebrow>
            <h2 className="mt-4 text-display-md">Moments worth remembering</h2>
          </div>
          <Button href="/gallery" variant="ghost">
            View the full gallery →
          </Button>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {preview.map((image, index) => (
            <Reveal
              key={image.src}
              style={{ transitionDelay: `${index * 60}ms` }}
              className="aspect-[4/5] overflow-hidden rounded-card"
            >
              <Link href="/gallery" className="block h-full w-full">
                <Photo image={image} sizes="(max-width: 768px) 50vw, 25vw" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
