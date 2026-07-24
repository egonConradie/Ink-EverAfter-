import { ANNOUNCEMENTS } from "@/constants/site";

/**
 * A slim marquee at the very top of the page (a refined nod to the reference
 * sites' scrolling banners). The scrolling copy is duplicated for a seamless
 * loop and marked aria-hidden; a single static, screen-reader-only copy
 * conveys the message without motion. Animation pauses under reduced-motion via
 * the global CSS rule.
 */
export function AnnouncementBar() {
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <div className="bg-charcoal text-ivory-on-dark">
      <p className="sr-only">{ANNOUNCEMENTS.join(". ")}.</p>
      <div className="overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee whitespace-nowrap py-2">
          {items.map((item, index) => (
            <span
              key={index}
              className="mx-6 text-[0.7rem] font-medium uppercase tracking-[0.2em]"
            >
              {item}
              <span className="ml-6 text-gold">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
