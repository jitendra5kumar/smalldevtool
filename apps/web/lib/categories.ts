/**
 * Category data and helpers that are safe to import from client components.
 * Keep this file free of `toolsConfig.json`, otherwise the full tool list ends up in the browser bundle.
 */
export type ToolCategoryKey =
  | "pdf-tools"
  | "image-tools"
  | "ai-tools"
  | "developer-tools"
  | "calculators"
  | "security-network-tools"
  | "converters"
  | "text-tools"
  | "video-tools"
  | "productivity-tools";

export type ToolCategory = {
  slug: ToolCategoryKey;
  title: string;
  shortTitle: string;
  description: string;
};

/** The few fields that cards, search and filters need. */
export type ToolSummary = { slug: string; name: string; description: string };

export const categoryDefinitions: ToolCategory[] = [
  {
    slug: "pdf-tools",
    title: "PDF Tools",
    shortTitle: "PDF",
    description: "Merge, split, compress, convert and edit PDF documents."
  },
  {
    slug: "image-tools",
    title: "Image Tools",
    shortTitle: "Image",
    description: "Compress to an exact KB, resize, crop and convert photos, signatures and graphics."
  },
  {
    slug: "ai-tools",
    title: "AI Tools",
    shortTitle: "AI",
    description: "Generate names, bios, captions, hashtags and sample data from a short prompt."
  },
  {
    slug: "developer-tools",
    title: "Developer Tools",
    shortTitle: "Developer",
    description: "Format, encode, minify, convert and test code and data without leaving the browser tab."
  },
  {
    slug: "calculators",
    title: "Calculators",
    shortTitle: "Calculate",
    description: "Work out loan EMI, age, percentages, discounts, pay, dates and unit conversions."
  },
  {
    slug: "security-network-tools",
    title: "Security & Network Tools",
    shortTitle: "Security",
    description: "Create passwords and hashes, and check DNS, SSL certificates, IP addresses and HTTP headers."
  },
  {
    slug: "converters",
    title: "Converters",
    shortTitle: "Convert",
    description: "Convert documents, images and data from one format to another."
  },
  {
    slug: "text-tools",
    title: "Text Tools",
    shortTitle: "Text",
    description: "Count, clean up, rewrite and check text for writing and SEO work."
  },
  {
    slug: "video-tools",
    title: "Video Tools",
    shortTitle: "Video",
    description: "Write titles and tags for YouTube videos."
  },
  {
    slug: "productivity-tools",
    title: "Productivity Tools",
    shortTitle: "Productivity",
    description: "Create invoices, resumes, QR codes and passwords for everyday work."
  }
];

/**
 * Tools per category, in display order. A tool may be listed twice (a PDF converter is both a PDF tool
 * and a converter). The first category that lists it is its primary one, used for breadcrumbs.
 */
const toolSlugsByCategory: Record<ToolCategoryKey, string[]> = {
  "pdf-tools": [
    "pdf-compressor", "merge-pdf", "split-pdf", "pdf-to-word-converter", "word-to-pdf-converter", "pdf-to-jpg-converter",
    "pdf-to-png-converter", "jpg-to-pdf-converter", "png-to-pdf-converter", "online-pdf-editor", "excel-to-pdf-converter", "powerpoint-to-pdf-converter"
  ],
  "image-tools": [
    "compress-image-to-kb", "photo-signature-resizer", "image-compressor", "image-resizer", "image-cropper",
    "image-background-remover", "jpg-to-png-converter", "png-to-jpg-converter", "webp-to-jpg-converter",
    "image-color-picker", "favicon-generator", "qr-code-generator", "image-to-base64-converter", "base64-to-image-converter"
  ],
  "video-tools": ["youtube-title-generator", "youtube-tag-generator"],
  "ai-tools": [
    "business-name-generator", "username-generator", "instagram-bio-generator", "instagram-caption-generator",
    "instagram-hashtag-generator", "hashtag-generator", "random-name-generator", "fake-address-generator", "fake-email-generator"
  ],
  "developer-tools": [
    "json-formatter", "json-validator", "json-to-csv-converter", "base64-encoder-decoder", "url-encoder", "url-decoder",
    "regex-tester", "uuid-generator", "html-formatter", "markdown-to-html-converter", "html-minifier", "css-minifier", "javascript-minifier", "color-picker-tool", "color-palette-generator"
  ],
  calculators: [
    "loan-emi-calculator", "age-calculator", "percentage-calculator", "discount-calculator", "salary-calculator",
    "date-difference-calculator", "date-calculator", "unit-converter", "random-number-generator"
  ],
  "security-network-tools": [
    "password-generator", "password-strength-checker", "ip-address-finder", "dns-lookup-tool", "ssl-checker",
    "http-header-checker", "website-uptime-checker", "bcrypt-generator", "sha256-hash-generator", "md5-hash-generator"
  ],
  "text-tools": [
    "word-counter", "character-counter", "text-case-converter", "duplicate-line-remover", "text-diff-checker", "grammar-checker", "paraphrasing-tool", "article-rewriter", "plagiarism-checker",
    "text-to-speech", "lorem-ipsum-generator", "seo-title-generator", "meta-tag-generator", "meta-tag-analyzer",
    "keyword-density-checker", "xml-sitemap-generator"
  ],
  converters: [
    "pdf-to-word-converter", "word-to-pdf-converter", "pdf-to-jpg-converter", "jpg-to-pdf-converter", "excel-to-pdf-converter",
    "powerpoint-to-pdf-converter", "jpg-to-png-converter", "png-to-jpg-converter", "webp-to-jpg-converter",
    "json-to-csv-converter", "markdown-to-html-converter", "image-to-base64-converter", "base64-to-image-converter",
    "text-case-converter", "text-to-speech", "unit-converter", "pdf-to-png-converter", "png-to-pdf-converter"
  ],
  "productivity-tools": ["invoice-generator", "resume-builder", "qr-code-generator", "password-generator"]
};

const categoriesByTool = new Map<string, ToolCategoryKey[]>();
for (const [category, slugs] of Object.entries(toolSlugsByCategory) as Array<[ToolCategoryKey, string[]]>) {
  for (const slug of slugs) categoriesByTool.set(slug, [...(categoriesByTool.get(slug) || []), category]);
}

export function getCategories() {
  return categoryDefinitions;
}

export function getCategoryBySlug(slug: string) {
  return categoryDefinitions.find((category) => category.slug === slug);
}

export function getToolSlugsByCategory(slug: string): string[] {
  return toolSlugsByCategory[slug as ToolCategoryKey] || [];
}

export function isToolInCategory(tool: { slug: string }, category: string) {
  return getToolSlugsByCategory(category).includes(tool.slug);
}

export function getPrimaryCategoryForTool(tool: { slug: string }): ToolCategoryKey {
  return categoriesByTool.get(tool.slug)?.[0] || "text-tools";
}

export function getAudienceCategory(tool: { slug: string }) {
  return getCategoryBySlug(getPrimaryCategoryForTool(tool))?.title || "Tools";
}
