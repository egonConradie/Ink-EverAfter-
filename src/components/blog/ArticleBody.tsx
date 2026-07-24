import Link from "next/link";
import type { BlogPost } from "@/types";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

/**
 * Renders a full blog article from structured content (Spec §8). Uses semantic
 * headings and a readable measure, closing with the CTA that links to the
 * booking page.
 */
export function ArticleBody({ post }: { post: BlogPost }) {
  return (
    <article>
      <Container size="narrow" className="py-section-sm">
        <p className="text-eyebrow font-semibold uppercase text-gold-ink">
          {formatDate(post.publishedAt)} · {post.readingMinutes} min read
        </p>
        <h1 className="mt-4 text-display-lg">{post.title}</h1>

        <div className="prose-letter mt-10">
          {post.intro.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}

          {post.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              {section.heading && (
                <h2 className="mb-4 font-display text-display-sm">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        {/* Closing CTA */}
        <div className="mt-14 rounded-card bg-champagne p-8 text-center sm:p-12">
          <h2 className="font-display text-display-sm">{post.closing.heading}</h2>
          <div className="prose-letter mx-auto mt-5 text-center">
            {post.closing.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 font-display text-xl text-charcoal">
            {post.closing.signature}
          </p>
          <p className="font-script text-3xl text-gold-ink">
            {post.closing.tagline}
          </p>
          <div className="mt-8">
            <Button href="/contact#booking" size="lg">
              Check availability &amp; reserve your date
            </Button>
          </div>
        </div>

        <p className="mt-10 text-center">
          <Link href="/blog" className="text-sm text-gold-ink hover:text-charcoal">
            ← Back to all articles
          </Link>
        </p>
      </Container>
    </article>
  );
}
