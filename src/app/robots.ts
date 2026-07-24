import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

/** Generates /robots.txt with a pointer to the sitemap (Spec §11). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", SITE.url).toString(),
    host: SITE.url,
  };
}
