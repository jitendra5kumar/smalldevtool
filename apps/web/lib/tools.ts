import toolConfigJson from "@tools/shared/toolsConfig.json";
import { categoryDefinitions, getPrimaryCategoryForTool, getToolSlugsByCategory, type ToolCategoryKey, type ToolSummary } from "./categories";
import { ToolConfig } from "./types";

export * from "./categories";

/** Server-side only: client components should import from `categories.ts` and receive tools as props. */
export const tools = toolConfigJson as ToolConfig[];

type HeaderMenuSection = {
  label: string;
  href: string;
  category: ToolCategoryKey;
  toolSlugs: string[];
};

const headerMenuSections: HeaderMenuSection[] = [
  {
    label: "PDF Tools",
    href: "/category/pdf-tools",
    category: "pdf-tools",
    toolSlugs: [
      "merge-pdf",
      "split-pdf",
      "pdf-compressor",
      "pdf-to-word-converter",
      "word-to-pdf-converter",
      "pdf-to-jpg-converter",
      "jpg-to-pdf-converter",
      "online-pdf-editor"
    ]
  },
  {
    label: "Image Tools",
    href: "/category/image-tools",
    category: "image-tools",
    toolSlugs: [
      "compress-image-to-kb",
      "photo-signature-resizer",
      "image-compressor",
      "image-resizer",
      "image-background-remover",
      "jpg-to-png-converter",
      "png-to-jpg-converter",
      "webp-to-jpg-converter"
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
  "pdf-to-word-converter",
  "compress-image-to-kb",
  "image-background-remover",
  "merge-pdf",
  "photo-signature-resizer",
  "json-formatter",
  "dns-lookup-tool",
  "ip-address-finder"
];

const toolBySlug = new Map(tools.map((tool) => [tool.slug, tool]));

function toolsFromSlugs(slugs: string[]) {
  return slugs.map((slug) => toolBySlug.get(slug)).filter((tool): tool is ToolConfig => Boolean(tool));
}

export function getToolBySlug(slug: string) {
  return toolBySlug.get(slug);
}

/** Only the fields that cards and search need, to keep the page payload small. */
export function getToolSummaries(): ToolSummary[] {
  return tools.map(({ slug, name, description }) => ({ slug, name, description }));
}

export function getToolsByCategory(slug: string) {
  return toolsFromSlugs(getToolSlugsByCategory(slug));
}

export function getCategoryStats() {
  return categoryDefinitions.map((category) => ({
    ...category,
    count: getToolsByCategory(category.slug).length
  }));
}

export function getPopularTools(limit = 6) {
  return toolsFromSlugs(popularToolSlugs).slice(0, limit);
}

export function getHeaderNavigationSections() {
  return headerMenuSections.map((section) => ({ ...section, tools: toolsFromSlugs(section.toolSlugs) }));
}

/** Hand-picked related tools first, then neighbours from the same category. */
export function getRelatedTools(slug: string, preferred: string[] = [], limit = 6) {
  const selected = getToolBySlug(slug);
  if (!selected) return [];

  const sameCategory = getToolSlugsByCategory(getPrimaryCategoryForTool(selected));
  const index = sameCategory.indexOf(slug);
  // Start from the tools that follow the current one so that links spread over the whole category.
  const neighbours = [...sameCategory.slice(index + 1), ...sameCategory.slice(0, Math.max(index, 0))];
  const slugs = Array.from(new Set([...preferred, ...neighbours])).filter((item) => item !== slug);
  return toolsFromSlugs(slugs).slice(0, limit);
}
