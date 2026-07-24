import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";
import { BLOG_POSTS } from "@/content/blog";

/**
 * Generates the XML sitemap at /sitemap.xml (Spec §11). Static routes plus one
 * entry per blog post so new articles are indexed automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/our-story", "/products", "/gallery", "/faqs", "/contact", "/blog"];

  const staticEntries: MetadataRoute.Sitemap = routes.map((path) => ({
    url: new URL(path || "/", SITE.url).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: new URL(`/blog/${post.slug}`, SITE.url).toString(),
    lastModified: new Date(post.publishedAt),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries];
}
