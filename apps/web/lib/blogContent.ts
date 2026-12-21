import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

const HTML_BLOCK = /<(p|h[1-6]|ul|ol|li|div|table|blockquote|pre|br)\b/i;

/**
 * Converts blog content (Markdown for built-in posts, HTML for posts written in the admin
 * editor) into sanitised HTML on the server, so the article body is present in the initial
 * HTML that search engines crawl (it used to be injected client-side after hydration).
 */
export function renderBlogHtml(content: string): string {
  const raw = HTML_BLOCK.test(content) ? content : (marked.parse(content, { gfm: true, async: false }) as string);

  return sanitizeHtml(raw, {
    allowedTags: [
      "h2", "h3", "h4", "h5", "h6",
      "p", "br", "strong", "b", "em", "i", "u",
      "ol", "ul", "li", "blockquote", "pre", "code",
      "a", "img", "table", "thead", "tbody", "tr", "th", "td",
      "div", "span", "hr", "sub", "sup"
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"]
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      // The page already has exactly one <h1> (the post title).
      h1: "h2",
      a: (tagName, attribs) => {
        const href = attribs.href || "";
        const external = /^https?:\/\//i.test(href);
        return {
          tagName,
          attribs: external ? { ...attribs, rel: "noopener noreferrer", target: "_blank" } : attribs
        };
      },
      img: (tagName, attribs) => ({
        tagName,
        attribs: { ...attribs, loading: "lazy", decoding: "async", alt: attribs.alt || "" }
      })
    }
  });
}
