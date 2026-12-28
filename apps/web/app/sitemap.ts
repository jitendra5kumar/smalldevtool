import type { MetadataRoute } from "next";
import { getCategories, tools } from "@/lib/tools";
import { getBlogPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

// Day the copy on every tool and category page was last rewritten. Change it only after a real
// content update: search engines ignore lastmod once it stops matching what they see.
const TOOL_CONTENT_UPDATED = new Date("2026-12-25");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;
  const categories = getCategories();
  const blogPosts = await getBlogPosts();

  const entries: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/categories`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/pricing`, changeFrequency: "monthly", priority: 0.5 },
    ...["about", "contact", "privacy", "terms", "disclaimer"].map((page) => ({
      url: `${baseUrl}/${page}`,
      changeFrequency: "yearly" as const,
      priority: 0.3
    })),
    ...categories.map((category) => ({
      url: `${baseUrl}/category/${category.slug}`,
      lastModified: TOOL_CONTENT_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),
    ...tools.map((tool) => ({
      url: `${baseUrl}/tools/${tool.slug}`,
      lastModified: TOOL_CONTENT_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.9
    })),
    ...blogPosts.map((post) => {
      const date = new Date(post.date);
      return {
        url: `${baseUrl}/blog/${post.slug}`,
        // Only real dates are sent: search engines ignore lastmod when it is always "now".
        ...(Number.isNaN(date.getTime()) ? {} : { lastModified: date }),
        changeFrequency: "monthly" as const,
        priority: 0.7
      };
    })
  ];

  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
