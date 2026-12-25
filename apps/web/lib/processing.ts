/** Tools that always run in the browser: nothing the visitor enters is sent to a server. */
const BROWSER_ONLY_SLUGS = new Set([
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
  "split-pdf"
]);

/** Tools that normally run on the server and switch to the browser when the upload is too large for it. */
const CLIENT_CAPABLE_SLUGS = new Set([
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
  "merge-pdf"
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
  "pdf-to-jpg-converter",
  "pdf-compressor",
  "online-pdf-editor",
  "excel-to-pdf-converter",
  "powerpoint-to-pdf-converter",
  "image-background-remover"
]);

export function isBrowserOnly(slug: string) {
  return BROWSER_ONLY_SLUGS.has(slug);
}

export function canRunClientSide(slug: string) {
  return CLIENT_CAPABLE_SLUGS.has(slug);
}

/** Plain statement of where the visitor's input goes, shown under every tool. */
export function getProcessingNote(slug: string): { inBrowser: boolean; text: string } {
  if (isBrowserOnly(slug)) {
    return { inBrowser: true, text: "Runs in your browser. What you enter or upload here is not sent to our server." };
  }
  if (canRunClientSide(slug)) {
    return {
      inBrowser: false,
      text: "Small files are sent to our server over HTTPS, processed in memory and not saved. Larger files are processed in your browser instead."
    };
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
