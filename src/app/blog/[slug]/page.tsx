import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Section } from "@/components/ui/Section";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { JsonLd, articleSchema } from "@/components/seo/JsonLd";
import { BLOG_POSTS, getBlogPost } from "@/content/blog";

interface PageProps {
  params: { slug: string };
}

/** Pre-render every known article at build time (Spec §13 static generation). */
export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return { title: "Article not found" };

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogArticlePage({ params }: PageProps) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <Section surface="ivory" className="py-0">
      <JsonLd data={articleSchema(post)} />
      <ArticleBody post={post} />
    </Section>
  );
}
