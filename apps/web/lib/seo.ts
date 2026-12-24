import type { Metadata } from "next";
import type { ToolConfig } from "./types";
import { getCategoryBySlug, getPrimaryCategoryForTool, type ToolCategoryKey } from "./tools";
import { toolSeoOverrides } from "./toolSeoOverrides";

/* -------------------------------------------------------------------------- */
/*  Site constants                                                            */
/* -------------------------------------------------------------------------- */

export const SITE_NAME = "SmallDevTool";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.smalldevtool.com").replace(/\/$/, "");
export const SITE_LOGO_PATH = "/logo.png";
export const DEFAULT_OG_IMAGE_PATH = "/opengraph-image";
export const SITE_TAGLINE = "Free online PDF, image, AI & developer tools";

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
    alternates: { canonical: url },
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
/*  Tool pages: title / description                                           */
/* -------------------------------------------------------------------------- */

/** Applies hand-written SEO copy (if any) to a tool. Server-side only - do not pass the result to client components. */
export function withSeoOverrides(tool: ToolConfig): ToolConfig {
  const override = toolSeoOverrides[tool.slug];
  if (!override || tool.seo) return tool;
  return { ...tool, seo: override };
}

export function getToolMetaTitle(tool: ToolConfig) {
  const manual = tool.seo?.metaTitle ? cleanWhitespace(tool.seo.metaTitle) : "";
  if (manual && manual.length >= 50 && manual.length <= 60) return manual;

  const name = tool.name;
  return pickTitle([
    `Free ${name} Online - Fast, Secure & No Signup | ${SITE_NAME}`,
    `Free ${name} Online - Fast & Secure | ${SITE_NAME}`,
    `${name} - Free Online Tool, No Signup | ${SITE_NAME}`,
    `${name} - Free Online Tool | ${SITE_NAME}`,
    `${name} Online - Free | ${SITE_NAME}`,
    `Free ${name} Online | ${SITE_NAME}`,
    `${name} Online | ${SITE_NAME}`
  ]);
}

export function getToolMetaDescription(tool: ToolConfig) {
  const name = tool.name;
  const lower = name.toLowerCase();
  const manual = tool.seo?.metaDescription ? ensureSentence(tool.seo.metaDescription) : "";
  const fillers = [
    `Use the free online ${lower} - no sign-up needed.`,
    "Fast, secure and works on any device.",
    "Get instant results in your browser.",
    "Free to use, with no registration or watermark.",
    "Results appear in seconds.",
    "Nothing to install - open the page and start.",
    "Try it now."
  ];

  if (manual) {
    if (manual.length >= 140 && manual.length <= 160) return manual;
    return fitDescription([manual, ...fillers]);
  }

  return fitDescription([tool.description, ...fillers]);
}

/* -------------------------------------------------------------------------- */
/*  Tool pages: on-page SEO content                                           */
/* -------------------------------------------------------------------------- */

export type ToolSeoContent = {
  about?: { title: string; paragraphs: string[] };
  howTo: NonNullable<NonNullable<ToolConfig["seo"]>["howTo"]>;
  features?: NonNullable<ToolConfig["seo"]>["features"];
  useCases?: NonNullable<ToolConfig["seo"]>["useCases"];
  comparison?: NonNullable<ToolConfig["seo"]>["comparison"];
  faqs: NonNullable<NonNullable<ToolConfig["seo"]>["faqs"]>;
  closing?: NonNullable<ToolConfig["seo"]>["closing"];
};

type Bucket = ToolCategoryKey | "calculator" | "security" | "network";

function getBucket(tool: ToolConfig): Bucket {
  const source = `${tool.slug} ${tool.name}`.toLowerCase();
  if (/calculator/.test(source)) return "calculator";
  if (tool.category === "security" && !/dns|ssl/.test(source)) return "security";
  if (/dns|ssl|ip-address|http-header|uptime/.test(source)) return "network";
  return getPrimaryCategoryForTool(tool);
}

const bucketIntro: Record<Bucket, string> = {
  "pdf-tools":
    "PDF is the standard format for contracts, invoices, study material and forms, yet reshaping a PDF usually needs paid desktop software. This tool does the job online, so you can finish the task from any device without installing anything.",
  "image-tools":
    "Images drive websites, social posts, documents and online stores, and they often need to be resized, converted or cleaned up before they can be used. This tool handles that step in your browser so you can move on quickly.",
  "ai-tools":
    "Starting from a blank page is slow. This tool gives you a set of ready-to-use ideas based on your input, which you can use as they are or edit to match your own voice.",
  "developer-tools":
    "Small coding chores such as formatting, encoding or testing add up over a day. This tool keeps them one click away so you can stay focused on the actual project.",
  converters:
    "Different apps and platforms expect different formats, and converting between them by hand is tedious and error-prone. This tool converts your content directly in the browser and returns a clean result.",
  "text-tools":
    "Writers, marketers and students regularly need to check, clean up or reshape text. This tool takes care of that routine work so you can spend your time on the content itself.",
  "video-tools":
    "Creators spend a lot of time on titles, tags and metadata around each video. This tool speeds up that part of the workflow so more of your time goes into making content.",
  calculator:
    "Everyday maths such as dates, percentages and repayments is easy to get wrong when done by hand. This calculator gives you a quick, clear answer you can double-check at a glance.",
  security:
    "Good security habits start with strong, correctly generated values. This tool produces or checks them in your browser session so you can apply them in your own accounts and projects.",
  network:
    "When a website or server misbehaves, the first step is to look at what is publicly visible. This tool fetches that information for you and presents it in a readable way."
};

const bucketUseCases: Record<Bucket, Array<{ title: string; description: string }>> = {
  "pdf-tools": [
    { title: "Work and business documents", description: "Prepare reports, invoices and contracts so they can be shared or submitted without format issues." },
    { title: "Students and teachers", description: "Handle assignments, notes and study material when a portal asks for a specific file type or size." },
    { title: "Online forms and applications", description: "Get documents ready for job, visa or college applications that enforce strict upload requirements." }
  ],
  "image-tools": [
    { title: "Websites and blogs", description: "Prepare lighter, correctly sized images that help pages load faster." },
    { title: "Social media and marketing", description: "Adjust pictures to the dimensions and formats that each platform expects." },
    { title: "Online stores", description: "Keep product photos consistent and tidy before uploading them to a catalogue." }
  ],
  "ai-tools": [
    { title: "Content creators", description: "Get fresh angles and wording when you are short on ideas for a new post or video." },
    { title: "Small businesses and freelancers", description: "Draft names, bios and short copy quickly, then refine the best options." },
    { title: "Marketers", description: "Generate several variations to test, instead of writing each one from scratch." }
  ],
  "developer-tools": [
    { title: "Debugging and testing", description: "Check a value or snippet quickly without opening a full editor or writing a script." },
    { title: "Code reviews and documentation", description: "Clean up data and markup before pasting it into pull requests or docs." },
    { title: "Learning and teaching", description: "See how a format or encoding behaves by trying small examples in real time." }
  ],
  converters: [
    { title: "Sharing across platforms", description: "Convert content into the format a colleague, client or website actually accepts." },
    { title: "Web projects", description: "Prepare assets and snippets in the form your site or app needs." },
    { title: "One-off tasks", description: "Finish a quick conversion without installing software you will rarely use." }
  ],
  "text-tools": [
    { title: "Blogging and SEO", description: "Review and polish copy so titles, descriptions and body text read well and stay within limits." },
    { title: "Academic and professional writing", description: "Check drafts and tidy up text before you submit or publish it." },
    { title: "Social and marketing copy", description: "Adjust wording and formatting to suit different channels and audiences." }
  ],
  "video-tools": [
    { title: "YouTube creators", description: "Prepare titles and tags that describe each upload clearly and match what viewers search for." },
    { title: "Social video teams", description: "Keep metadata consistent across many videos and channels." },
    { title: "Agencies and freelancers", description: "Speed up repeat work for clients who publish video regularly." }
  ],
  calculator: [
    { title: "Personal planning", description: "Check dates, discounts or repayments before making a decision." },
    { title: "Work and study", description: "Get a fast answer for reports, assignments or quick estimates." },
    { title: "Double-checking figures", description: "Confirm a number you calculated elsewhere without opening a spreadsheet." }
  ],
  security: [
    { title: "Account setup", description: "Create or check values before using them for a new account or service." },
    { title: "Development and testing", description: "Generate sample hashes or credentials for staging environments and demos." },
    { title: "Security awareness", description: "See how strong or weak a value is so you can improve your habits." }
  ],
  network: [
    { title: "Website owners", description: "Verify that a domain, certificate or server responds the way you expect." },
    { title: "Developers and sysadmins", description: "Troubleshoot configuration issues without opening a terminal." },
    { title: "SEO and marketing teams", description: "Check technical basics that can affect crawling, speed and trust." }
  ]
};

const fileBuckets = new Set<Bucket>(["pdf-tools", "image-tools"]);

function describeFields(tool: ToolConfig) {
  const labels = tool.inputFields
    .filter((field) => field.type !== "file")
    .map((field) => field.label.replace(/\s*\(.*?\)\s*/g, " ").trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 3);
  if (!labels.length) return "";
  if (labels.length === 1) return labels[0];
  return `${labels.slice(0, -1).join(", ")} and ${labels[labels.length - 1]}`;
}

function acceptsFiles(tool: ToolConfig) {
  return tool.inputFields.some((field) => field.type === "file");
}

export function getToolSeoContent(tool: ToolConfig): ToolSeoContent {
  const seo = tool.seo;
  const bucket = getBucket(tool);
  const name = tool.name;
  const lower = name.toLowerCase();
  const fileTool = acceptsFiles(tool) || fileBuckets.has(bucket);
  const fields = describeFields(tool);
  const category = getCategoryBySlug(getPrimaryCategoryForTool(tool));

  const generatedHowTo = {
    title: `How to use the ${name}`,
    steps: [
      fileTool
        ? {
            title: "Add your file",
            description: "Upload the file you want to work with by selecting it or dragging it into the upload box. Check the accepted formats shown on the form."
          }
        : {
            title: "Enter your details",
            description: fields
              ? `Fill in the form - for example ${fields}. Only the fields marked as required must be completed.`
              : "Fill in the form with your input. Only the fields marked as required must be completed."
          },
      {
        title: "Run the tool",
        description: `Click the run button. The ${lower} processes your request and shows its progress, which usually takes just a few seconds.`
      },
      {
        title: "Review and use the result",
        description: fileTool
          ? "Preview the output, then download it or share it. If it is not quite right, start over with different settings."
          : "Check the output, then copy it or download it. If you want a different outcome, adjust your input and run it again."
      }
    ]
  };

  const generatedFeatures = {
    title: `Why use this ${lower}`,
    items: [
      { title: "Free to use", description: "There is no payment step and no hidden limit on basic usage." },
      { title: "No account needed", description: "Open the page, use the tool and leave - there is nothing to register." },
      { title: "Works on any device", description: "The interface adapts to phones, tablets and desktops in any modern browser." },
      {
        title: "Handled with care",
        description: fileTool
          ? "Files are sent over HTTPS and temporary copies are removed automatically after processing."
          : "Your input is sent over HTTPS and used only to produce your result."
      }
    ]
  };

  const generatedFaqs = [
    {
      question: `How does the ${lower} work?`,
      answer: fileTool
        ? "Upload your file, start the tool and wait a few seconds. The processed result appears in the result panel, ready to preview or download."
        : "Fill in the form, start the tool and the result appears below the form within moments. You can copy it, download it or run it again with different input."
    },
    {
      question: `Is this ${lower} really free?`,
      answer: "Yes. You can use it as often as you need without paying or creating an account."
    },
    {
      question: "Do I need to sign up or install anything?",
      answer: "No. The tool runs in your browser, so there is no software to install and no registration step."
    },
    {
      question: fileTool ? "Is it safe to upload my files?" : "Is my input kept private?",
      answer: fileTool
        ? "Files are transferred over an encrypted HTTPS connection and temporary copies are deleted automatically after processing. As with any online tool, avoid uploading documents that contain highly sensitive information."
        : "Your input travels over an encrypted HTTPS connection and is used only to generate your result. As with any online tool, avoid entering passwords or other secrets you would not want to share."
    },
    {
      question: "Which devices and browsers are supported?",
      answer: "Any modern browser on desktop, tablet or mobile works, including current versions of Chrome, Edge, Firefox and Safari."
    }
  ];

  const generatedAbout = {
    title: `About the ${name}`,
    paragraphs: [
      `${ensureSentence(tool.description)} It runs in your browser through a simple form, so you can get a usable result in a few seconds without creating an account or installing software.`,
      bucketIntro[bucket]
    ]
  };

  const content: ToolSeoContent = {
    howTo: seo?.howTo || generatedHowTo,
    features: seo?.features || generatedFeatures,
    useCases: seo?.useCases || {
      title: `Common uses for the ${lower}`,
      items: bucketUseCases[bucket]
    },
    comparison: seo?.comparison,
    faqs: seo?.faqs?.length ? seo.faqs : generatedFaqs,
    closing: seo?.closing
  };

  // Hand-written SEO copy is used as-is. A short "About" section is only added when the page
  // would otherwise have fewer than ~300 words of supporting content.
  if (!seo || contentWordCount(content) < 300) content.about = generatedAbout;

  return content;
}

export function contentWordCount(content: ToolSeoContent) {
  const text = [
    ...(content.about?.paragraphs || []),
    content.howTo.title,
    ...content.howTo.steps.flatMap((step) => [step.title, step.description, ...(step.bullets || [])]),
    content.features?.title || "",
    ...(content.features?.items.flatMap((item) => [item.title, item.description]) || []),
    content.useCases?.title || "",
    ...(content.useCases?.items.flatMap((item) => [item.title, item.description, ...(item.bullets || [])]) || []),
    ...(content.comparison?.paragraphs || []),
    ...content.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ...(content.closing?.paragraphs || [])
  ].join(" ");
  return countWords(text);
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

const applicationCategoryByBucket: Record<Bucket, string> = {
  "pdf-tools": "BusinessApplication",
  "image-tools": "MultimediaApplication",
  "ai-tools": "UtilitiesApplication",
  "developer-tools": "DeveloperApplication",
  converters: "UtilitiesApplication",
  "text-tools": "UtilitiesApplication",
  "video-tools": "MultimediaApplication",
  calculator: "UtilitiesApplication",
  security: "SecurityApplication",
  network: "DeveloperApplication"
};

export function toolSchema(tool: ToolConfig, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${absoluteUrl(`/tools/${tool.slug}`)}#webapp`,
    name: tool.name,
    url: absoluteUrl(`/tools/${tool.slug}`),
    description,
    applicationCategory: applicationCategoryByBucket[getBucket(tool)],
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
