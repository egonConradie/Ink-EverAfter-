import type { BlogPost } from "@/types";

/**
 * Blog content store. Launched with the single approved article (Spec §8),
 * structured so additional posts can be appended and rendered by the same
 * listing and article templates.
 */

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "vintage-typewriter-guest-book",
    title:
      "Why a Vintage Typewriter Guest Book Is the Wedding Trend Couples Will Treasure Forever",
    excerpt:
      "A timeless alternative that turns heartfelt messages into treasured keepsakes — and why more Cape Town couples are choosing it over the traditional guest book.",
    publishedAt: "2025-01-15",
    readingMinutes: 5,
    intro: [
      "When planning a wedding, every couple wants to create a day that feels personal, memorable and uniquely theirs. While traditional guest books have long been a wedding staple, more and more couples are looking for creative ways to capture the love, advice and well wishes of their guests.",
      "Enter the vintage typewriter guest book — a timeless alternative that turns heartfelt messages into treasured keepsakes.",
    ],
    sections: [
      {
        heading: "A Guest Book Experience, Not Just a Guest Book",
        paragraphs: [
          "A vintage typewriter immediately captures attention.",
          "Guests are naturally drawn to it, curious to press the keys and leave a message for the newlyweds. Unlike a traditional guest book that may be signed and forgotten, a typewriter creates an interactive experience that becomes part of the celebration itself.",
          "From childhood memories and marriage advice to funny stories and words of encouragement, every typed message becomes a meaningful snapshot in time.",
        ],
      },
      {
        heading: "The Beauty of Imperfection",
        paragraphs: [
          "One of the most charming aspects of a vintage typewriter is that every page is completely unique.",
          "The slight imperfections, varied spacing and distinctive typewriter font give each message character and authenticity. In a world of digital communication, there's something incredibly special about words that have been physically typed by hand.",
          "Years after the wedding, couples can look back on these messages and relive the emotions of their special day.",
        ],
      },
      {
        heading: "A Perfect Addition to Any Wedding Style",
        paragraphs: [
          "Whether you're planning a vineyard wedding, a modern celebration, a garden ceremony or a rustic farm wedding, a vintage typewriter blends beautifully into almost any décor style.",
          "Paired with fresh florals, candles, envelopes and elegant stationery, it creates a stunning display and serves as both a guest activity and décor feature.",
        ],
      },
      {
        heading: "Pair It with a Vintage Postbox",
        paragraphs: [
          "For an even more memorable experience, many couples choose to pair a vintage typewriter with a traditional South African postbox.",
          "Guests can type a message, write a personal letter or place a handwritten note into the postbox throughout the day. At the end of the evening, the couple receives a collection of heartfelt messages to open and enjoy together.",
          "It's a beautiful way to preserve memories that might otherwise be forgotten.",
        ],
      },
      {
        heading: "Creating Keepsakes That Last a Lifetime",
        paragraphs: [
          "Wedding flowers fade. The cake gets eaten. The music eventually stops.",
          "But the words of your loved ones remain.",
          "A vintage typewriter guest book allows you to preserve the voices, personalities and love of the people who celebrated your wedding day with you. These messages become a keepsake you can revisit on anniversaries, special occasions and throughout your marriage.",
        ],
      },
    ],
    closing: {
      heading: "Let Your Love Story Live On",
      paragraphs: [
        "At Ink & Ever After, we believe that the most meaningful wedding memories are the ones you can hold onto forever.",
        "Our carefully curated collection of vintage wedding rentals, including our signature typewriter, vintage South African postbox and elegant letter holder, helps couples create unforgettable moments and lasting keepsakes.",
        "If you're looking for a unique and timeless alternative to a traditional guest book, we'd love to be part of your special day.",
      ],
      signature: "Ink & Ever After",
      tagline: "Love Letters for Ever After.",
    },
  },
] as const;

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
