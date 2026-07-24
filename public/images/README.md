# Images — replacing the placeholders

Every image in this folder is an **on-brand SVG placeholder**, clearly labelled
`PLACEHOLDER · REPLACE WITH PHOTOGRAPHY`. They exist so the site looks complete
and correctly laid out before final photography is ready. Nothing here is stock
imagery.

## How to replace a placeholder

1. Add your real photograph to this folder (or `images/gallery/` for gallery
   shots). Prefer **`.webp`** or **`.avif`** for performance; `.jpg` is fine.
2. Update the matching `src` in the relevant constants file so it points at your
   new file, and keep the descriptive `alt` text (or improve it):
   - Hero, story & product images → `src/constants/content.ts` and
     `src/components/home/Hero.tsx` / `src/components/home/StoryTeaser.tsx` /
     `src/app/our-story/page.tsx`
   - Gallery images → `src/constants/gallery.ts`
   - Open Graph share card → `og/ink-and-ever-after-og.svg`
     (replace with a 1200×630 image and update references in
     `src/lib/metadata.ts` and `src/app/layout.tsx`)
3. Keep the `width`/`height` roughly proportional to the placeholder so layouts
   stay balanced. `next/image` handles responsive sizing from there.

Real raster images (`.webp`/`.avif`/`.jpg`) are automatically optimised by
`next/image`. SVG placeholders are served as-is.

## Suggested shots (from the brief, Section 7)

- Vintage typewriter — styled, and in use by a guest
- Vintage South African postbox — styled, and filled with envelopes
- Letter holder — displaying cards
- The keepsake scroll — rolled and packaged
- The full welcome-table setup, styled together
- A couple reading their collected messages

## Filenames currently referenced

```
images/hero-typewriter.svg
images/story-detail.svg
images/story-portrait.svg
images/product-typewriter.svg
images/product-postbox.svg
images/product-letter-holder.svg
images/gallery/typewriter-in-use.svg
images/gallery/postbox-styled.svg
images/gallery/letter-holder-cards.svg
images/gallery/couple-reading.svg
images/gallery/typewriter-florals.svg
images/gallery/postbox-envelopes.svg
images/gallery/scroll-keepsake.svg
images/gallery/welcome-table.svg
og/ink-and-ever-after-og.svg
```
