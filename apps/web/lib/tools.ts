import toolConfigJson from "@tools/shared/toolsConfig.json";
import { categoryDefinitions, getPrimaryCategoryForTool, getToolSlugsByCategory, type ToolCategoryKey, type ToolSummary } from "./categories";
import { ToolConfig } from "./types";

export * from "./categories";

/** Server-side only: client components should import from `categories.ts` and receive tools as props. */
export const tools = toolConfigJson as ToolConfig[];

type HeaderMenuSection = { label: string; category: ToolCategoryKey; toolSlugs: string[] };

const headerMenuSections: HeaderMenuSection[] = [
  {
    label: "PDF",
    category: "pdf-tools",
    toolSlugs: [
      "merge-pdf", "split-pdf", "pdf-compressor", "online-pdf-editor", "pdf-to-word-converter", "word-to-pdf-converter",
      "pdf-to-jpg-converter", "jpg-to-pdf-converter"
    ]
  },
  {
    label: "Image",
    category: "image-tools",
    toolSlugs: [
      "image-compressor", "compress-image-to-kb", "image-resizer", "image-cropper", "photo-signature-resizer",
      "image-background-remover", "jpg-to-png-converter", "webp-to-jpg-converter"
    ]
  },
  {
    label: "Developer",
    category: "developer-tools",
    toolSlugs: [
      "json-formatter", "json-validator", "base64-encoder-decoder", "url-encoder", "regex-tester", "uuid-generator",
      "html-formatter", "javascript-minifier"
    ]
  },
  {
    label: "Text",
    category: "text-tools",
    toolSlugs: [
      "word-counter", "character-counter", "text-case-converter", "text-diff-checker", "duplicate-line-remover",
      "grammar-checker", "paraphrasing-tool", "text-to-speech"
    ]
  },
  {
    label: "Calculators",
    category: "calculators",
    toolSlugs: [
      "percentage-calculator", "loan-emi-calculator", "age-calculator", "discount-calculator", "salary-calculator",
      "date-calculator", "date-difference-calculator", "unit-converter"
    ]
  },
  {
    label: "AI",
    category: "ai-tools",
    toolSlugs: [
      "business-name-generator", "username-generator", "instagram-bio-generator", "instagram-caption-generator",
      "hashtag-generator", "random-name-generator", "fake-address-generator", "fake-email-generator"
    ]
  }
];

const popularToolSlugs = [
  "merge-pdf",
  "compress-image-to-kb",
  "pdf-to-word-converter",
  "image-background-remover",
  "photo-signature-resizer",
  "json-formatter",
  "qr-code-generator",
  "word-counter",
  "loan-emi-calculator"
];

/** Day a tool first went online. Tools without an entry were there from the start. */
const addedOn: Record<string, string> = {
  ...Object.fromEntries(
    ["compress-image-to-kb", "photo-signature-resizer", "split-pdf", "webp-to-jpg-converter", "json-to-csv-converter"].map(
      (slug) => [slug, "2026-12-25"]
    )
  ),
  ...Object.fromEntries(
    [
      "invoice-generator", "resume-builder", "text-diff-checker", "json-validator", "unit-converter", "pdf-to-png-converter",
      "salary-calculator", "date-calculator", "uuid-generator", "html-formatter", "character-counter",
      "duplicate-line-remover", "png-to-pdf-converter"
    ].map((slug) => [slug, "2026-12-30"])
  )
};

const toolBySlug = new Map(tools.map((tool) => [tool.slug, tool]));

export function toolsFromSlugs(slugs: string[]) {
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

/** Newest first. */
export function getRecentlyAddedTools(limit = 9) {
  const slugs = Object.keys(addedOn).sort((a, b) => addedOn[b].localeCompare(addedOn[a]));
  return toolsFromSlugs(slugs).slice(0, limit).map((tool) => ({ ...tool, addedOn: addedOn[tool.slug] }));
}

export function getHeaderNavigationSections() {
  return headerMenuSections.map((section) => ({
    ...section,
    href: `/category/${section.category}`,
    tools: toolsFromSlugs(section.toolSlugs)
  }));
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
