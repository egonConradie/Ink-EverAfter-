import { buildMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { GALLERY_IMAGES } from "@/constants/gallery";

export const metadata = buildMetadata({
  title: "Gallery",
  description:
    "A gallery of Ink & Ever After's vintage wedding pieces styled at real celebrations — the typewriter, South African postbox, letter holder and keepsake scroll.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <Section surface="ivory">
      <Container>
        <div className="max-w-narrow">
          <Eyebrow>Gallery</Eyebrow>
          <h1 className="mt-4 text-display-lg">Moments worth remembering</h1>
          <p className="mt-6 text-charcoal-soft">
            A glimpse of our vintage pieces styled for celebrations. Select any image
            to view it larger.
          </p>
        </div>

        <div className="mt-12">
          <GalleryGrid images={GALLERY_IMAGES} />
        </div>
      </Container>
    </Section>
  );
}
