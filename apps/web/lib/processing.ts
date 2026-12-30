/** Tools handled by browserTools.ts and their own components. */
const BROWSER_TOOL_SLUGS = new Set([
  "password-generator",
  "color-picker-tool",
  "password-strength-checker",
  "json-formatter",
  "json-to-csv-converter",
  "base64-encoder-decoder",
  "url-encoder",
  "url-decoder",
  "sha256-hash-generator",
  "compress-image-to-kb",
  "photo-signature-resizer",
  "webp-to-jpg-converter",
  "split-pdf",
  "online-pdf-editor",
  "merge-pdf",
  "pdf-to-jpg-converter",
  "pdf-to-png-converter",
  "javascript-minifier",
  "css-minifier",
  "html-minifier",
  "html-formatter",
  "json-validator",
  "regex-tester",
  "uuid-generator",
  "bcrypt-generator",
  "md5-hash-generator",
  "markdown-to-html-converter",
  "qr-code-generator",
  "word-counter",
  "character-counter",
  "text-case-converter",
  "duplicate-line-remover",
  "text-diff-checker",
  "plagiarism-checker",
  "lorem-ipsum-generator",
  "keyword-density-checker",
  "meta-tag-generator",
  "meta-tag-analyzer",
  "xml-sitemap-generator",
  "age-calculator",
  "percentage-calculator",
  "discount-calculator",
  "loan-emi-calculator",
  "salary-calculator",
  "date-difference-calculator",
  "date-calculator",
  "unit-converter",
  "random-number-generator",
  "invoice-generator",
  "resume-builder"
]);

/** Image and PDF tools handled by clientFileTools.ts, so they cost no server CPU. */
const CLIENT_FILE_SLUGS = new Set([
  "image-compressor",
  "image-resizer",
  "image-cropper",
  "jpg-to-png-converter",
  "png-to-jpg-converter",
  "image-to-base64-converter",
  "base64-to-image-converter",
  "favicon-generator",
  "image-color-picker",
  "jpg-to-pdf-converter",
  "png-to-pdf-converter"
]);

const AI_TEXT_SLUGS = new Set([
  "youtube-title-generator",
  "youtube-tag-generator",
  "hashtag-generator",
  "business-name-generator",
  "article-rewriter",
  "grammar-checker",
  "paraphrasing-tool",
  "seo-title-generator",
  "username-generator",
  "instagram-caption-generator",
  "instagram-hashtag-generator",
  "instagram-bio-generator"
]);

const FILE_CONVERSION_SLUGS = new Set([
  "pdf-to-word-converter",
  "word-to-pdf-converter",
  "pdf-compressor",
  "excel-to-pdf-converter",
  "powerpoint-to-pdf-converter",
  "image-background-remover"
]);

/** Cheap tools that update the result while the visitor types. */
const LIVE_SLUGS = new Set([
  "word-counter", "character-counter", "text-case-converter", "duplicate-line-remover", "text-diff-checker", "json-validator",
  "age-calculator", "percentage-calculator", "discount-calculator", "loan-emi-calculator", "salary-calculator",
  "date-difference-calculator", "date-calculator", "unit-converter", "url-encoder", "url-decoder"
]);

export function isLive(slug: string) {
  return LIVE_SLUGS.has(slug);
}

export function isClientFileTool(slug: string) {
  return CLIENT_FILE_SLUGS.has(slug);
}

/** Tools that always run in the browser: nothing the visitor enters is sent to a server. */
export function isBrowserOnly(slug: string) {
  return BROWSER_TOOL_SLUGS.has(slug) || isClientFileTool(slug);
}

/** Plain statement of where the visitor's input goes, shown under every tool. */
export function getProcessingNote(slug: string): { inBrowser: boolean; text: string } {
  if (isBrowserOnly(slug)) {
    return { inBrowser: true, text: "Runs in your browser. What you enter or upload here is not sent to our server." };
  }
  if (FILE_CONVERSION_SLUGS.has(slug)) {
    return {
      inBrowser: false,
      text: "Your file is sent to our server over HTTPS. The temporary copy is deleted as soon as the run finishes."
    };
  }
  if (AI_TEXT_SLUGS.has(slug)) {
    return {
      inBrowser: false,
      text: "Your text is sent to our server and may be passed to OpenAI to write the result. Leave out confidential details."
    };
  }
  if (slug === "text-to-speech") {
    return {
      inBrowser: false,
      text: "Your text is sent to our server and on to OpenAI or Google to create the audio. Leave out confidential details."
    };
  }
  if (slug === "ip-address-finder") {
    return { inBrowser: false, text: "The IP address is looked up by our server through ip-api.com." };
  }
  return { inBrowser: false, text: "Your input is sent to our server over HTTPS to calculate the result." };
}
