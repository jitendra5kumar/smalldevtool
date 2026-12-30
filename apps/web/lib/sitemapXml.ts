import { SITE_URL } from "./site";

export type SitemapEntry = { path: string; lastmod?: string; images?: string[]; languages?: Record<string, string> };

/** Limits of the sitemap protocol. */
export const MAX_URLS = 50_000;
export const MAX_BYTES = 50 * 1024 * 1024;

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[char]!);
const absolute = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;

function urlXml(entry: SitemapEntry) {
  return [
    "  <url>",
    `    <loc>${escapeXml(absolute(entry.path))}</loc>`,
    ...(entry.lastmod ? [`    <lastmod>${entry.lastmod}</lastmod>`] : []),
    ...Object.entries(entry.languages || {}).map(([locale, url]) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(url)}"/>`),
    ...(entry.images || []).map((image) => `    <image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`),
    "  </url>"
  ].join("\n");
}

const HEAD =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
const FOOT = "\n</urlset>\n";

/** Splits a list into files that respect both limits of the protocol, and drops repeated pages. */
export function splitEntries(entries: SitemapEntry[], maxUrls = MAX_URLS, maxBytes = MAX_BYTES) {
  const size = (text: string) => new TextEncoder().encode(text).length;
  const files: Array<{ entries: SitemapEntry[]; xml: string }> = [];
  const seen = new Set<string>();
  let current: SitemapEntry[] = [];
  let parts: string[] = [];
  let bytes = 0;
  const close = () => {
    if (current.length) files.push({ entries: current, xml: HEAD + parts.join("\n") + FOOT });
    current = [];
    parts = [];
    bytes = size(HEAD + FOOT);
  };
  close();
  for (const entry of entries) {
    if (seen.has(entry.path)) continue;
    seen.add(entry.path);
    const xml = urlXml(entry);
    const length = size(xml) + 1;
    if (current.length >= maxUrls || bytes + length > maxBytes) close();
    current.push(entry);
    parts.push(xml);
    bytes += length;
  }
  close();
  return files;
}
