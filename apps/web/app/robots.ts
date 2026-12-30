import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Pages that must stay out of search use noindex, which only works when they can be crawled. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`
  };
}
