import { buildMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BlogCard } from "@/components/blog/BlogCard";
import { BLOG_POSTS } from "@/content/blog";

export const metadata = buildMetadata({
  title: "Journal",
  description:
    "Ideas, inspiration and wedding trends from Ink & Ever After — including why a vintage typewriter guest book is the keepsake couples treasure forever.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <Section surface="ivory">
      <Container size="narrow">
        <div className="text-center">
          <Eyebrow>Journal</Eyebrow>
          <h1 className="mt-4 text-display-lg">Stories &amp; inspiration</h1>
          <p className="mx-auto mt-6 max-w-lg text-charcoal-soft">
            Thoughts on vintage details, meaningful traditions and creating wedding
            memories that last.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
