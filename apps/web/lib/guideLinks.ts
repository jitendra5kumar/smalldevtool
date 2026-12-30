/** Which tools each guide is about. Used to link guides and tools in both directions. */
const toolSlugsByPost: Record<string, string[]> = {
  "free-call-online": ["qr-code-generator", "password-generator"],
  "json-parse-error-fix-guide": ["json-validator", "json-formatter", "json-to-csv-converter"],
  "compress-photo-signature-ssc-upsc-ibps-form": ["photo-signature-resizer", "compress-image-to-kb", "image-cropper"],
  "youtube-title-generator-guide-2026": ["youtube-title-generator", "youtube-tag-generator", "seo-title-generator"],
  "free-ai-hashtag-generator-guide-2026": ["hashtag-generator", "instagram-hashtag-generator", "youtube-tag-generator"],
  "username-generator-guide-instagram-gaming-2026": ["username-generator", "instagram-bio-generator", "random-name-generator"],
  "seo-title-generator-guide-2026": ["seo-title-generator", "meta-tag-generator", "keyword-density-checker"],
  "instagram-bio-generator-guide-2026": ["instagram-bio-generator", "instagram-caption-generator", "username-generator"],
  "article-rewriter-guide-2026": ["article-rewriter", "paraphrasing-tool", "grammar-checker"],
  "qr-code-generator-uses-benefits": ["qr-code-generator", "url-encoder", "business-name-generator"],
  "best-free-pdf-tools-online": ["pdf-compressor", "merge-pdf", "split-pdf", "pdf-to-jpg-converter"],
  "document-converter-guide-all-formats": ["pdf-to-word-converter", "word-to-pdf-converter", "excel-to-pdf-converter"],
  "image-compression-guide-optimize-for-web": ["image-compressor", "image-resizer", "webp-to-jpg-converter"],
  "text-tools-productivity-hacks": ["word-counter", "text-case-converter", "duplicate-line-remover", "text-diff-checker"],
  "color-theory-web-design": ["color-picker-tool", "color-palette-generator", "image-color-picker"],
  "seo-tools-ranking-optimization": ["meta-tag-analyzer", "xml-sitemap-generator", "keyword-density-checker"],
  "password-generator-security-best-practices": ["password-generator", "password-strength-checker", "bcrypt-generator"],
  "video-compression-streaming-guide": ["youtube-title-generator", "youtube-tag-generator"]
};

type Post = { slug: string; toolSlugs?: string[] };

export function getToolSlugsForPost(post: Post) {
  return toolSlugsByPost[post.slug] || post.toolSlugs || [];
}

export function isGuideForTool(post: Post, toolSlug: string) {
  return getToolSlugsForPost(post).includes(toolSlug);
}
