import Link from "next/link";
import type { BlogPost } from "@/types";
import { formatDate } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Blog listing card (Spec §8). Links to the full article and surfaces the
 * publish date and reading time.
 */
export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group rounded-card border border-champagne-deep bg-cream p-8 shadow-soft transition-shadow hover:shadow-lift sm:p-10">
      <Eyebrow>
        {formatDate(post.publishedAt)} · {post.readingMinutes} min read
      </Eyebrow>
      <h2 className="mt-4 font-display text-display-sm leading-tight">
        <Link
          href={`/blog/${post.slug}`}
          className="transition-colors hover:text-gold-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
        >
          {post.title}
        </Link>
      </h2>
      <p className="mt-4 text-charcoal-soft">{post.excerpt}</p>
      <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-ink">
        Read the article
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </p>
    </article>
  );
}
