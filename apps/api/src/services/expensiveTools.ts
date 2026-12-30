/** Tools that run LibreOffice, Ghostscript or an AI model on every request. */
export const expensiveTools = new Set([
  "pdf-to-word-converter", "word-to-pdf-converter", "pdf-to-jpg-converter", "pdf-compressor", "excel-to-pdf-converter",
  "powerpoint-to-pdf-converter", "image-background-remover", "text-to-speech",
  "generate-title", "youtube-title-generator", "youtube-tag-generator", "hashtag-generator", "business-name-generator", "article-rewriter",
  "grammar-checker", "paraphrasing-tool", "seo-title-generator", "username-generator", "instagram-caption-generator",
  "instagram-hashtag-generator", "instagram-bio-generator"
]);
