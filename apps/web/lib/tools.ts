import toolConfigJson from "@tools/shared/toolsConfig.json";
import { ToolConfig } from "./types";

export const tools = toolConfigJson as ToolConfig[];

export type ToolCategoryKey =
  | "pdf-tools"
  | "image-tools"
  | "ai-tools"
  | "developer-tools"
  | "converters"
  | "text-tools"
  | "video-tools";

export type ToolCategory = {
  slug: ToolCategoryKey;
  title: string;
  shortTitle: string;
  description: string;
};

type HeaderMenuSection = {
  label: string;
  href: string;
  category: ToolCategoryKey;
  toolSlugs: string[];
};

const categoryDefinitions: ToolCategory[] = [
  {
    slug: "pdf-tools",
    title: "PDF Tools",
    shortTitle: "PDF",
    description: "Merge, compress, convert, and edit PDF documents in a clean workflow."
  },
  {
    slug: "image-tools",
    title: "Image Tools",
    shortTitle: "Image",
    description: "Resize, crop, compress, convert, and optimize images for any channel."
  },
  {
    slug: "ai-tools",
    title: "AI Tools",
    shortTitle: "AI",
    description: "Generate names, bios, and creative output with practical AI-assisted utilities."
  },
  {
    slug: "developer-tools",
    title: "Developer Tools",
    shortTitle: "Developer",
    description: "Fast coding helpers for formatting, encoding, and day-to-day development tasks."
  },
  {
    slug: "converters",
    title: "Converters",
    shortTitle: "Convert",
    description: "Convert across popular file and content formats with one-click output."
  },
  {
    slug: "text-tools",
    title: "Text Tools",
    shortTitle: "Text",
    description: "Analyze, optimize, and transform text for SEO, writing, and content workflows."
  },
  {
    slug: "video-tools",
    title: "Video Tools",
    shortTitle: "Video",
    description: "Tools tailored for video creators, from YouTube metadata to media support utilities."
  }
];

const headerMenuSections: HeaderMenuSection[] = [
  {
    label: "PDF Tools",
    href: "/category/pdf-tools",
    category: "pdf-tools",
    toolSlugs: [
      "merge-pdf",
      "pdf-compressor",
      "pdf-to-word-converter",
      "word-to-pdf-converter",
      "pdf-to-jpg-converter",
      "jpg-to-pdf-converter",
      "online-pdf-editor",
      "excel-to-pdf-converter"
    ]
  },
  {
    label: "Image Tools",
    href: "/category/image-tools",
    category: "image-tools",
    toolSlugs: [
      "image-compressor",
      "image-resizer",
      "image-cropper",
      "image-background-remover",
      "image-color-picker",
      "jpg-to-png-converter",
      "png-to-jpg-converter",
      "favicon-generator"
    ]
  },
  {
    label: "AI Tools",
    href: "/category/ai-tools",
    category: "ai-tools",
    toolSlugs: [
      "business-name-generator",
      "random-name-generator",
      "username-generator",
      "instagram-bio-generator",
      "seo-title-generator",
      "article-rewriter",
      "hashtag-generator",
      "youtube-title-generator"
    ]
  },
  {
    label: "Converters",
    href: "/category/converters",
    category: "converters",
    toolSlugs: [
      "pdf-to-word-converter",
      "word-to-pdf-converter",
      "jpg-to-png-converter",
      "png-to-jpg-converter",
      "image-to-base64-converter",
      "base64-to-image-converter",
      "markdown-to-html-converter",
      "jpg-to-pdf-converter"
    ]
  }
];

const popularToolSlugs = [
  "dns-lookup-tool",
  "ip-address-finder",
  "image-compressor",
  "image-background-remover",
  "pdf-to-word-converter", 
  "word-to-pdf-converter",  
  "youtube-title-generator",
   "business-name-generator",
  
];

const aiFocusedSlugs = new Set([
  "business-name-generator",
  "random-name-generator",
  "fake-address-generator",
  "username-generator",
  "instagram-bio-generator",
  "seo-title-generator",
  "hashtag-generator",
  "article-rewriter"
]);

const textFocusedKeywords = [
  "text",
  "word",
  "keyword",
  "meta",
  "title",
  "description",
  "lorem",
  "plagiarism",
  "article"
];

const imageKeywords = ["image", "jpg", "jpeg", "png", "favicon", "background"];
const converterKeywords = ["converter", "-to-", "base64", "markdown", "html"];

function includesAny(haystack: string, keywords: string[]) {
  return keywords.some((keyword) => haystack.includes(keyword));
}

function slugToSeed(slug: string) {
  return slug.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

export function getToolBySlug(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}

export function getCategories() {
  return categoryDefinitions;
}

export function getCategoryBySlug(slug: string) {
  return categoryDefinitions.find((category) => category.slug === slug);
}

export function getPrimaryCategoryForTool(tool: ToolConfig): ToolCategoryKey {
  const source = `${tool.slug} ${tool.name} ${tool.description}`.toLowerCase();

  if (source.includes("youtube") || source.includes("video")) return "video-tools";
  if (source.includes("pdf")) return "pdf-tools";
  if (includesAny(source, imageKeywords)) return "image-tools";
  if (tool.category === "developer") return "developer-tools";
  if (aiFocusedSlugs.has(tool.slug) || tool.category === "generator" || tool.category === "social") return "ai-tools";
  if (tool.category === "seo" || includesAny(source, textFocusedKeywords)) return "text-tools";
  if (includesAny(source, converterKeywords)) return "converters";

  return "converters";
}

export function getAudienceCategory(tool: ToolConfig) {
  return getCategoryBySlug(getPrimaryCategoryForTool(tool))?.title || "Converters";
}

export function getToolsByCategory(slug: string) {
  return tools.filter((tool) => getPrimaryCategoryForTool(tool) === slug);
}

export function getCategoryStats() {
  return categoryDefinitions.map((category) => ({
    ...category,
    count: getToolsByCategory(category.slug).length
  }));
}

export function getTrendingTools(limit = 6) {
  return [...tools]
    .map((tool) => ({
      ...tool,
      monthlyUsers: 12000 + Math.abs(slugToSeed(tool.slug)) * 33
    }))
    .sort((a, b) => b.monthlyUsers - a.monthlyUsers)
    .slice(0, limit);
}

export function getPopularTools(limit = 6) {
  const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));
  const curated = popularToolSlugs
    .map((slug) => bySlug.get(slug))
    .filter((tool): tool is ToolConfig => Boolean(tool));

  if (curated.length >= limit) return curated.slice(0, limit);

  const fallback = tools.filter((tool) => !popularToolSlugs.includes(tool.slug));
  return [...curated, ...fallback].slice(0, limit);
}

export function getHeaderNavigationSections() {
  return headerMenuSections.map((section) => {
    const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));
    const preferredTools = section.toolSlugs
      .map((slug) => bySlug.get(slug))
      .filter((tool): tool is ToolConfig => Boolean(tool));

    return {
      ...section,
      tools: preferredTools
    };
  });
}

export function getRelatedTools(slug: string, limit = 6) {
  const selected = getToolBySlug(slug);
  if (!selected) return [];

  const targetCategory = getPrimaryCategoryForTool(selected);
  const sameCategory = tools.filter((tool) => getPrimaryCategoryForTool(tool) === targetCategory);
  const selectedIndex = sameCategory.findIndex((tool) => tool.slug === slug);

  // Start from the tools that follow the current one so every tool page links to
  // a different set of neighbours (spreads internal links across the whole category).
  const rotated = [...sameCategory.slice(selectedIndex + 1), ...sameCategory.slice(0, Math.max(selectedIndex, 0))];

  return rotated.filter((tool) => tool.slug !== slug).slice(0, limit);
}
