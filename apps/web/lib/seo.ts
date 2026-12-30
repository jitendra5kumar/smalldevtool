import type { Metadata } from "next";
import type { ToolConfig } from "./types";
import { getCategoryBySlug, getPrimaryCategoryForTool, type ToolCategoryKey } from "./tools";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "./site";
import { toolSeoOverrides } from "./toolSeoOverrides";
import { languageAlternates } from "./i18n";

export { SITE_NAME, SITE_TAGLINE, SITE_URL };

/* -------------------------------------------------------------------------- */
/*  Site constants                                                            */
/* -------------------------------------------------------------------------- */

export const SITE_LOGO_PATH = "/logo.png";
export const DEFAULT_OG_IMAGE_PATH = "/opengraph-image";

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/* -------------------------------------------------------------------------- */
/*  Text fitting helpers (title 50-60 chars, description 140-160 chars)       */
/* -------------------------------------------------------------------------- */

function cleanWhitespace(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function ensureSentence(text: string) {
  const value = cleanWhitespace(text);
  if (!value) return value;
  return /[.!?]$/.test(value) ? value : `${value}.`;
}

function truncateAtWord(text: string, max: number) {
  const value = cleanWhitespace(text);
  if (value.length <= max) return value;
  const slice = value.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${base.replace(/[\s,;:–—-]+$/, "")}…`;
}

/**
 * Returns the longest candidate that fits in `max` characters.
 * Candidates should be ordered from richest to leanest.
 */
export function pickTitle(candidates: string[], max = 60) {
  const fitting = candidates.map(cleanWhitespace).filter((candidate) => candidate.length <= max);
  if (!fitting.length) return truncateAtWord(candidates[candidates.length - 1], max);
  return fitting.sort((a, b) => b.length - a.length)[0];
}

/**
 * Builds a meta description between `min` and `max` characters by appending
 * natural sentences (in order) while they still fit.
 */
export function fitDescription(parts: string[], min = 140, max = 160) {
  const sentences = parts.map(ensureSentence).filter(Boolean);
  if (!sentences.length) return "";

  let result = sentences[0];
  if (result.length > max) {
    // Prefer ending on a full sentence boundary before the limit.
    const upToLimit = result.slice(0, max);
    const lastStop = Math.max(upToLimit.lastIndexOf(". "), upToLimit.lastIndexOf("! "), upToLimit.lastIndexOf("? "));
    if (lastStop >= min - 1) return upToLimit.slice(0, lastStop + 1);
    return truncateAtWord(result, max);
  }

  for (const sentence of sentences.slice(1)) {
    if (result.length >= min) break;
    const next = `${result} ${sentence}`;
    if (next.length <= max) result = next;
  }
  return result;
}

/* -------------------------------------------------------------------------- */
/*  Generic page metadata builder                                             */
/* -------------------------------------------------------------------------- */

type PageMetaInput = {
  /** Full <title> (already contains brand if wanted). Rendered with `absolute`. */
  title: string;
  description: string;
  /** Path such as `/tools/merge-pdf` (used for canonical + og:url). */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  noindex?: boolean;
};

export function buildPageMetadata(input: PageMetaInput): Metadata {
  const image = input.image || DEFAULT_OG_IMAGE_PATH;
  const imageUrl = absoluteUrl(image);
  const url = absoluteUrl(input.path);
  const ogTitle = input.title.replace(new RegExp(`\\s*[|\\-–]\\s*${SITE_NAME}$`), "") || input.title;

  return {
    title: { absolute: input.title },
    description: input.description,
    alternates: { canonical: url, languages: languageAlternates(input.path) },
    robots: input.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: ogTitle,
      description: input.description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: input.type || "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: input.imageAlt || ogTitle }],
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: input.authors,
            section: input.section,
            tags: input.tags
          }
        : {})
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: input.description,
      images: [imageUrl]
    }
  };
}

/* -------------------------------------------------------------------------- */
/*  Tool pages: copy, title and description                                   */
/* -------------------------------------------------------------------------- */

/** Applies hand-written SEO copy (if any) to a tool. Server-side only - do not pass the result to client components. */
export function withSeoOverrides(tool: ToolConfig): ToolConfig {
  const override = toolSeoOverrides[tool.slug];
  if (!override || tool.seo) return tool;
  return { ...tool, seo: override };
}

export function getToolMetaTitle(tool: ToolConfig) {
  const manual = tool.seo?.metaTitle ? cleanWhitespace(tool.seo.metaTitle) : "";
  if (manual && manual.length <= 60) return manual;

  return pickTitle([`${tool.name} - Free Online Tool | ${SITE_NAME}`, `${tool.name} Online | ${SITE_NAME}`, `${tool.name} | ${SITE_NAME}`]);
}

export function getToolMetaDescription(tool: ToolConfig) {
  return fitDescription([tool.seo?.metaDescription || tool.description, tool.description], 110);
}

export function getToolCategoryLabel(tool: ToolConfig) {
  return getCategoryBySlug(getPrimaryCategoryForTool(tool))?.title || "Tools";
}

/* -------------------------------------------------------------------------- */
/*  JSON-LD builders                                                          */
/* -------------------------------------------------------------------------- */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    slogan: SITE_TAGLINE,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE_LOGO_PATH),
      width: 512,
      height: 512
    },
    email: "hello@smalldevtool.com"
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: "Free online tools for PDF, image, AI, text and developer tasks.",
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/categories/find?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };
}

const applicationCategories: Record<ToolCategoryKey, string> = {
  "pdf-tools": "BusinessApplication",
  "image-tools": "MultimediaApplication",
  "ai-tools": "UtilitiesApplication",
  "developer-tools": "DeveloperApplication",
  calculators: "UtilitiesApplication",
  "security-network-tools": "SecurityApplication",
  converters: "UtilitiesApplication",
  "text-tools": "UtilitiesApplication",
  "video-tools": "MultimediaApplication",
  "productivity-tools": "BusinessApplication"
};

export function toolSchema(tool: ToolConfig, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${absoluteUrl(`/tools/${tool.slug}`)}#webapp`,
    name: tool.name,
    url: absoluteUrl(`/tools/${tool.slug}`),
    description,
    applicationCategory: applicationCategories[getPrimaryCategoryForTool(tool)],
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript. Works in all modern browsers.",
    isAccessibleForFree: true,
    inLanguage: "en",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: tool.seo?.schemaFeatures,
    publisher: { "@id": `${SITE_URL}/#organization` }
  };
}

/** Serialises JSON-LD safely for use inside a <script> tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function countWords(text: string) {
  return cleanWhitespace(text).split(" ").filter(Boolean).length;
}
