import { buildMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { StoryTeaser } from "@/components/home/StoryTeaser";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PackageSummary } from "@/components/home/PackageSummary";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { CtaBanner } from "@/components/home/CtaBanner";
import { DeckleDivider } from "@/components/ui/DeckleDivider";
import { JsonLd, packageProductSchema } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Vintage Wedding Guestbook Rentals",
  description:
    "Ink & Ever After rents beautifully curated vintage wedding pieces in Cape Town — a classic typewriter, South African postbox and letter holder for messages your guests will treasure forever.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={packageProductSchema()} />
      <Hero />
      <StoryTeaser />
      {/* Deckle edge reads as the torn paper of the champagne section above. */}
      <DeckleDivider fill="#E8DCCB" />
      <HowItWorks />
      <PackageSummary />
      <GalleryPreview />
      <CtaBanner />
    </>
  );
}
