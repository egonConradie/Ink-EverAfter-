import type {
  Faq,
  HowItWorksStep,
  PackageInclusion,
  Product,
} from "@/types";

/**
 * Approved website copy (Spec §5). Text is used as written, with only
 * typographic polish (smart quotes) permitted. Do not paraphrase.
 */

export const PRODUCTS: readonly Product[] = [
  {
    slug: "vintage-typewriter",
    name: "Vintage Typewriter",
    summary:
      "Give your guests the opportunity to leave messages in a truly unforgettable way. The vintage typewriter becomes an interactive guest experience where family and friends can type heartfelt notes, marriage advice and well wishes throughout your celebration.",
    description: [
      "Create a wedding keepsake unlike any other with our beautifully restored vintage typewriter experience. Instead of signing a traditional guestbook, your family and friends can sit down at a classic typewriter and leave heartfelt messages, marriage advice, funny memories, well wishes, or words of encouragement for the happy couple.",
      "The gentle sound of the keys, the timeless charm of the typewriter, and the personal touch of every typed message create a memorable experience that guests of all ages will enjoy. It becomes more than just a guestbook — it becomes an interactive part of your wedding day.",
      "A long, premium-quality scroll is provided, allowing every guest plenty of space to write. As the day unfolds, the scroll fills with authentic messages that tell the story of your celebration, creating a one-of-a-kind keepsake that can never be replicated.",
      "After your wedding, the completed scroll is carefully rolled, preserved, and beautifully packaged in an elegant keepsake scroll presentation. Ready to display or treasure for years to come, it serves as a lasting reminder of the love, laughter, and support shared on your special day.",
      "Because the best memories deserve more than a signature — they deserve a story.",
    ],
    perfectFor: [
      "Weddings",
      "Engagement parties",
      "Anniversaries",
      "Vow renewals",
      "Bridal showers",
    ],
    image: {
      src: "/images/product-typewriter.svg",
      alt: "A restored vintage typewriter with paper inserted, styled with soft florals on a wedding welcome table.",
      width: 1200,
      height: 900,
    },
  },
  {
    slug: "vintage-postbox",
    name: "Vintage South African Postbox",
    summary:
      "Collect cards, letters and messages in a beautifully restored vintage postbox. Guests simply post their letters and well wishes throughout the evening, creating a collection of personal memories for you to enjoy after your special day.",
    description: [
      "Collect cards, letters and messages in a beautifully restored vintage postbox. Guests simply post their letters and well wishes throughout the evening, creating a collection of personal memories for you to enjoy after your special day.",
    ],
    image: {
      src: "/images/product-postbox.svg",
      alt: "An authentic vintage South African postbox restored for weddings, ready for guests to post their letters.",
      width: 1200,
      height: 900,
    },
  },
  {
    slug: "letter-holder",
    name: "Letter Holder",
    summary:
      "An elegant display piece for wedding cards, envelopes and guest letters. Beautifully styled to complement any wedding aesthetic.",
    description: [
      "An elegant display piece for wedding cards, envelopes and guest letters. Beautifully styled to complement any wedding aesthetic.",
    ],
    image: {
      src: "/images/product-letter-holder.svg",
      alt: "An elegant vintage letter holder displaying wedding cards and envelopes, styled with florals.",
      width: 1200,
      height: 900,
    },
  },
] as const;

export const PACKAGE_INCLUSIONS: readonly PackageInclusion[] = [
  { label: "Vintage Typewriter" },
  { label: "Vintage South African Postbox" },
  { label: "Vintage Letter Holder / Card Station" },
  { label: "100 sheets of high-quality A5 typing paper for guests" },
  {
    label:
      "Premium long message scroll, with elegant keepsake scroll packaging after the event",
  },
  { label: "Typewriter paper and supplies" },
  { label: "Setup before guests arrive (with setup instructions)" },
  { label: "Collection after the event" },
] as const;

export const PACKAGE_PRICING = {
  price: "R2 000",
  priceAmount: 2000,
  currency: "ZAR",
  deposit: "R1 000",
  depositNote:
    "Refundable damage/safety deposit of R1 000, payable upon booking.",
} as const;

export const HOW_IT_WORKS: readonly HowItWorksStep[] = [
  {
    title: "Choose your package",
    detail:
      "Start with our complete vintage collection — typewriter, postbox and letter holder, styled as one.",
  },
  {
    title: "Secure your wedding date",
    detail:
      "Send an enquiry and reserve your date. We recommend booking two to three months ahead.",
  },
  {
    title: "We deliver and set up your items",
    detail:
      "We arrive before your guests, style the pieces beautifully and leave simple setup instructions.",
  },
  {
    title: "Your guests leave messages and letters",
    detail:
      "Throughout the day, guests type notes, write letters and post their well wishes.",
  },
  {
    title: "We collect the items and you keep the memories",
    detail:
      "We collect everything after the celebration, and your keepsake scroll is preserved to treasure.",
  },
] as const;

export const FAQS: readonly Faq[] = [
  {
    question: "How far do you travel?",
    answer: "We service Cape Town and surrounding areas.",
  },
  {
    question: "Can I rent individual items?",
    answer:
      "We would like to keep your event special with the complete package.",
  },
  {
    question: "How early should I book?",
    answer:
      "We recommend booking at least 2–3 months in advance to ensure availability.",
  },
  {
    question: "Do you deliver and collect?",
    answer: "Yes. Delivery and collection options are available.",
  },
  {
    question: "Is a damage deposit required?",
    answer: "Yes. A R1 000 safety deposit is payable upon booking.",
  },
] as const;

/** Package options for the booking form. Built as a list so future packages
 *  can be added without touching the form (Spec §15.5). */
export const PACKAGE_OPTIONS: readonly string[] = [
  "Complete Package — R2 000",
] as const;
