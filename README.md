# Ink &amp; Ever After

Marketing &amp; booking website for **Ink &amp; Ever After** — premium vintage
wedding guestbook rentals in Cape Town (restored typewriter, South African
postbox &amp; letter holder). Built to be fast, accessible, SEO-ready and easy
to hand over.

> _Love Letters for Ever After._

---

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for a token-driven design system
- **React Hook Form** + **Zod** for form handling &amp; validation (shared
  client/server schema)
- **Resend** for delivering booking enquiries by email
- `next/font` self-hosted Google fonts; `next/image` for image optimization

---

## Getting started

### Prerequisites

- **Node.js 18.18+** (Node 20 LTS recommended)
- npm (bundled with Node)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in real values:

```bash
cp .env.example .env.local
```

| Variable                | Purpose                                                        |
| ----------------------- | -------------------------------------------------------------- |
| `RESEND_API_KEY`        | API key from [resend.com](https://resend.com) for sending mail |
| `ENQUIRY_TO_EMAIL`      | Where enquiries are delivered (e.g. `hello@inkandeverafter.co.za`) |
| `ENQUIRY_FROM_EMAIL`    | Verified Resend sender (e.g. `bookings@inkandeverafter.co.za`)  |
| `NEXT_PUBLIC_SITE_URL`  | Public site URL — used for canonical URLs, sitemap &amp; OG     |

> The contact form works without keys in development, but emails will only be
> delivered once `RESEND_API_KEY` and a verified `ENQUIRY_FROM_EMAIL` are set.
> During testing you may set `ENQUIRY_FROM_EMAIL=onboarding@resend.dev`.

### 3. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm run start
```

Other scripts: `npm run lint` (ESLint) and `npm run typecheck` (tsc).

---

## Deployment (Vercel — recommended)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project at [vercel.com/new](https://vercel.com/new). Next.js is
   detected automatically.
3. Add the environment variables from the table above in **Project Settings →
   Environment Variables**.
4. In [Resend](https://resend.com), verify your sending domain and set
   `ENQUIRY_FROM_EMAIL` to an address on that domain.
5. Deploy. `sitemap.xml` and `robots.txt` are generated automatically; set
   `NEXT_PUBLIC_SITE_URL` to your production URL so they contain absolute links.

The app is a standard Next.js project and can also run anywhere Node is
available (`npm run build && npm run start`).

---

## Replacing placeholder images

All imagery ships as clearly-labelled, on-brand SVG placeholders. See
[`public/images/README.md`](public/images/README.md) for exactly which files to
replace and where they are referenced. Prefer `.webp`/`.avif`; `next/image`
optimises the rest.

---

## Owner details still to confirm

A few brand details were left as safe, isolated constants so they can be filled
in one place — `src/constants/site.ts` (`CONTACT`): phone number, WhatsApp link,
business hours and social profiles. When a value is empty it is simply omitted
from the UI (e.g. the footer), never shown blank.

To add copy or a new blog article, edit `src/content/blog.ts`; to adjust
pricing, package inclusions, products or FAQs, edit `src/constants/content.ts`.

---

## Project structure

```
src/
├── app/                 # App Router routes, layouts, API route, sitemap, robots
│   ├── api/enquiry/      # POST endpoint → validates & emails via Resend
│   ├── blog/[slug]/      # Individual article pages (statically generated)
│   ├── (routes)/         # our-story, products, gallery, faqs, contact, blog
│   ├── layout.tsx        # Root layout: fonts, header, footer, base metadata
│   └── page.tsx          # Home
├── components/
│   ├── layout/           # Header, Footer, MobileMenu, AnnouncementBar, SkipLink
│   ├── ui/               # Button, Section, Postmark, Photo, Reveal, etc.
│   ├── home/             # Home-page sections
│   ├── products/ gallery/ faqs/ contact/ blog/   # Feature components
│   └── seo/              # JSON-LD structured data
├── constants/            # Site config, content copy, gallery manifest
├── content/              # Blog article data
├── hooks/                # Scroll reveal, reduced motion, scroll lock
├── lib/                  # utils, metadata builder, Zod schema
├── services/             # Resend email service
└── types/                # Shared TypeScript types
```

---

## Accessibility &amp; SEO

- Semantic landmarks, one `<h1>` per page, skip link, visible keyboard focus,
  `prefers-reduced-motion` respected, accessible forms &amp; accordion.
- Per-page titles/descriptions, canonical URLs, Open Graph &amp; Twitter cards,
  `sitemap.xml`, `robots.txt`, and Schema.org structured data (LocalBusiness,
  Product/Offer, FAQPage, Article).

---

© Ink &amp; Ever After Cape Town.
