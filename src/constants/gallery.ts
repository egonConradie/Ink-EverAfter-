import type { ImagePlaceholder } from "@/types";

/**
 * Gallery imagery (Spec §5.4 / §7).
 *
 * These entries currently point to on-brand SVG placeholders. To publish real
 * photography, drop the final images into /public/images (matching the required
 * shots in Spec §7) and update the `src` values here — alt text is already
 * written for each intended shot.
 */
export const GALLERY_IMAGES: readonly ImagePlaceholder[] = [
  {
    src: "/images/gallery/typewriter-in-use.svg",
    alt: "A wedding guest typing a heartfelt message at the vintage typewriter.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/gallery/postbox-styled.svg",
    alt: "The vintage South African postbox styled with florals on a welcome table.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/gallery/letter-holder-cards.svg",
    alt: "The elegant letter holder displaying wedding cards and envelopes.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/gallery/couple-reading.svg",
    alt: "The couple reading through their collected letters after the celebration.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/gallery/typewriter-florals.svg",
    alt: "The vintage typewriter styled with fresh flowers and stationery.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/gallery/postbox-envelopes.svg",
    alt: "The postbox filled with envelopes and well wishes from guests.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/gallery/scroll-keepsake.svg",
    alt: "The premium keepsake scroll rolled and beautifully packaged after the wedding.",
    width: 800,
    height: 1000,
  },
  {
    src: "/images/gallery/welcome-table.svg",
    alt: "The full Ink & Ever After setup styled together on a wedding welcome table.",
    width: 800,
    height: 1000,
  },
] as const;
