/** Rules of the content engine that need no network, so that every one of them can be tested. */

export type FeedItem = { title: string; link: string; summary: string; date: Date | null };
export type Tool = { slug: string; name: string };
export type Draft = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  keywords: string[];
  toolSlugs: string[];
  content: string;
};
export type Finding = { level: "block" | "review"; text: string };

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (value: string) =>
  value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, dec, hex, name) =>
      dec ? String.fromCodePoint(Number(dec)) : hex ? String.fromCodePoint(parseInt(hex, 16)) : (entities[name] ?? all)
    );
const plain = (html: string) => decode(decode(html).replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/** Reads RSS 2.0 and Atom. */
export function parseFeed(xml: string): FeedItem[] {
  return Array.from(xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/g)).flatMap(([, , body]) => {
    const tag = (name: string) => new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)</${name}>`).exec(body)?.[1] || "";
    const link = plain(tag("link")) || /<link\b[^>]*href="([^"]+)"/.exec(body)?.[1] || "";
    const title = plain(tag("title"));
    if (!title || !/^https:\/\//.test(link)) return [];
    const summary = [tag("content:encoded"), tag("content"), tag("description"), tag("summary")].map(plain).sort((a, b) => b.length - a.length)[0];
    const date = new Date(plain(tag("pubDate") || tag("published") || tag("updated")));
    return [{ title, link: decode(link), summary, date: Number.isNaN(date.getTime()) ? null : date }];
  });
}

/** Main text of an article page. */
export function articleText(html: string) {
  const body = /<article\b[\s\S]*<\/article>/i.exec(html)?.[0] || /<main\b[\s\S]*<\/main>/i.exec(html)?.[0] || "";
  return plain(body.replace(/<(nav|aside|footer|header)\b[\s\S]*?<\/\1>/gi, " "));
}

/** Rules for all robots. The longest matching rule wins, as in the standard. */
export function isAllowedByRobots(robots: string, path: string) {
  let applies = false;
  let inAgents = false;
  let best = { length: -1, allow: true };
  for (const line of robots.split(/\r?\n/)) {
    const [, field = "", value = ""] = /^\s*([a-z-]+)\s*:\s*([^#]*)/i.exec(line) || [];
    const name = field.toLowerCase();
    if (name === "user-agent") {
      if (!inAgents) applies = false;
      inAgents = true;
      if (value.trim() === "*") applies = true;
    } else if (name === "allow" || name === "disallow") {
      inAgents = false;
      const rule = value.trim();
      if (!applies || !rule) continue;
      const pattern = new RegExp(`^${rule.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}`);
      if (pattern.test(path) && (rule.length > best.length || (rule.length === best.length && name === "allow"))) best = { length: rule.length, allow: name === "allow" };
    }
  }
  return best.allow;
}

const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
const common = new Set(
  "a an and are as at be best by can do for free from get how in into is it its more new of on online or our out the this to tool tools use using what when which with you your generator converter checker calculator maker create make file files text web release update version".split(" ")
);
const keyWords = (text: string) => new Set(words(text).filter((word) => word.length > 2 && !common.has(word)));

/** Subjects our tools can say something useful about. Shared everyday words such as "date" or "name" are no evidence. */
const SUBJECTS: Array<[RegExp, string[]]> = [
  [/\bjson\b/i, ["json-validator", "json-formatter", "json-to-csv-converter"]],
  [/\bcss\b|\bstylesheets?\b/i, ["css-minifier"]],
  [/\bcolou?rs?\b|\boklch\b|\bgradients?\b/i, ["color-picker-tool", "color-palette-generator"]],
  [/\bjavascript\b|\bminif\w+|\bbundle size\b/i, ["javascript-minifier"]],
  [/\bregex\w*|\bregular expressions?\b/i, ["regex-tester"]],
  [/\buuids?\b/i, ["uuid-generator"]],
  [/\bmarkdown\b/i, ["markdown-to-html-converter"]],
  [/\bbase64\b|\bdata ur[il]s?\b/i, ["base64-encoder-decoder", "image-to-base64-converter"]],
  [/\bwebp\b|\bavif\b|\bjpe?g\b|\bpngs?\b|\bimage (?:size|compression|optimi[sz]ation|formats?)\b|\blcp\b/i, ["image-compressor", "image-resizer", "webp-to-jpg-converter"]],
  [/\bfavicons?\b/i, ["favicon-generator"]],
  [/\bpdfs?\b/i, ["pdf-compressor", "merge-pdf", "pdf-to-word-converter"]],
  [/\bpasswords?\b|\bpasskeys?\b/i, ["password-generator", "password-strength-checker"]],
  [/\bbcrypt\b|\bsha-?256\b|\bhash(?:es|ing)\b/i, ["sha256-hash-generator", "bcrypt-generator"]],
  [/\btls\b|\bssl\b|\bhttps certificates?\b/i, ["ssl-checker"]],
  [/\bdns\b/i, ["dns-lookup-tool"]],
  [/\bcache-control\b|\b(?:security|http|response) headers?\b|\bcontent security policy\b/i, ["http-header-checker"]],
  [/\bsitemaps?\b/i, ["xml-sitemap-generator"]],
  [/\btitle (?:tags?|links?)\b|\bmeta descriptions?\b|\bsnippets?\b/i, ["seo-title-generator", "meta-tag-generator", "meta-tag-analyzer"]],
  [/\bqr codes?\b/i, ["qr-code-generator"]],
  [/\bhashtags?\b/i, ["hashtag-generator"]]
];

/** Tools for the subject of a topic. The subject must be in the title or come up at least three times in the text. */
export function matchingTools(title: string, text: string, tools: Tool[]) {
  const slugs = SUBJECTS.flatMap(([pattern, list]) =>
    pattern.test(title) || (text.match(new RegExp(pattern.source, "gi")) || []).length >= 3 ? list : []
  );
  return [...new Set(slugs)].flatMap((slug) => tools.find((tool) => tool.slug === slug) || []);
}

const SENSITIVE: Array<[string, RegExp]> = [
  ["medical", /\b(health|medical|medicine|disease|symptoms?|diagnos\w+|vaccin\w+|drugs?|doctors?|patients?|cancer|diabet\w+|pregnan\w+|mental)\b/i],
  ["financial", /\b(invest\w*|stocks?|shares?|crypto\w*|bitcoin|loans?|mortgages?|insurance|tax(?:es)?|credit score|interest rates?|bank\w*|pension|gst|vat)\b/i],
  ["legal", /\b(legal\w*|lawyers?|lawsuits?|courts?|copyright|gdpr|contracts?|visas?|immigration|divorce)\b/i],
  ["government", /\b(government|elections?|passports?|aadhaar|ministry|parliament|police|military|recruitment|admit card|pan card|exam results?)\b/i]
];
export const sensitiveTopics = (text: string) => SENSITIVE.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);

const shingles = (text: string, size: number) => {
  const list = words(text);
  return new Set(list.slice(0, Math.max(0, list.length - size + 1)).map((_, index) => list.slice(index, index + size).join(" ")));
};
/** Share of the word sequences of `text` that also appear in `other`, from 0 to 1. */
export function overlap(text: string, other: string, size = 5) {
  const own = shingles(text, size);
  if (!own.size) return 0;
  const others = shingles(other, size);
  return [...own].filter((item) => others.has(item)).length / own.size;
}
/** How alike two titles are, from 0 to 1. */
export function titleSimilarity(a: string, b: string) {
  const first = keyWords(a);
  const second = keyWords(b);
  const shared = [...first].filter((word) => second.has(word)).length;
  return shared / Math.max(1, Math.min(first.size, second.size));
}

const FILLER = /\b(in today's (?:digital|fast-paced)|in conclusion|delve|game[- ]changer|unlock the power|look no further|ever-evolving|revolutioni[sz]e|as an ai)\b/i;
const PROMISES = /\b(guaranteed?|100% (?:safe|secure|accurate)|rank (?:#?1|first)|never fails?)\b/i;

/** "block" can never be published. "review" has to be checked by a person first. */
export function checkDraft(
  draft: Draft,
  context: {
    tools: Tool[];
    posts: Array<{ slug: string; title: string; content: string }>;
    sources: Array<{ link: string; text: string }>;
    knownPaths: Set<string>;
  }
): Finding[] {
  const findings: Finding[] = [];
  const block = (text: string) => findings.push({ level: "block", text });
  const review = (text: string) => findings.push({ level: "review", text });
  const { content } = draft;
  const prose = content.replace(/```[\s\S]*?```/g, " ").replace(/\]\([^)]*\)/g, "] ");
  const count = words(prose).length;

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.slug) || draft.slug.length > 80) block("The slug is not valid.");
  if (draft.title.length < 20 || draft.title.length > 100) block("The title must have 20 to 100 characters.");
  if (draft.seoTitle.length > 60) block("The SEO title is longer than 60 characters.");
  if (draft.seoDescription.length < 70 || draft.seoDescription.length > 160) block("The SEO description must have 70 to 160 characters.");
  if (count < 500) block(`The text has only ${count} words.`);
  if ((content.match(/^## /gm) || []).length < 3) block("The text needs at least three sections.");
  if (/^# /m.test(content)) block("The title must not be repeated as a level 1 heading.");
  if (/<\/?[a-z][^>]*>/i.test(content.replace(/```[\s\S]*?```|`[^`]*`/g, ""))) block("HTML is not allowed in the text.");
  if (!/```|^\s*(?:\d+\.|[-*]) /m.test(content)) block("The text has no example, list or steps.");
  if (!context.sources.length) block("There is no source.");
  const filler = FILLER.exec(prose) || PROMISES.exec(prose);
  if (filler) block(`Empty or untrue wording: "${filler[0]}".`);

  const links = Array.from(content.matchAll(/\]\(([^)\s]+)[^)]*\)/g), (match) => match[1]);
  const internal = links.filter((link) => link.startsWith("/"));
  const missing = internal.filter((link) => !context.knownPaths.has(link.replace(/[#?].*$/, "")));
  if (missing.length) block(`Links to pages that do not exist: ${missing.join(", ")}.`);
  if (new Set(internal.filter((link) => link.startsWith("/tools/"))).size < 1) block("The text does not link to any of our tools.");
  const sourceLinks = new Set(context.sources.map((source) => source.link));
  const external = links.filter((link) => !link.startsWith("/") && !link.startsWith("#"));
  const unknown = external.filter((link) => !sourceLinks.has(link));
  if (unknown.length) block(`Links that are not in the list of sources: ${unknown.join(", ")}.`);
  if (!links.some((link) => sourceLinks.has(link))) block("The text does not link to its source.");
  const wrongTools = draft.toolSlugs.filter((slug) => !context.tools.some((tool) => tool.slug === slug));
  if (wrongTools.length || !draft.toolSlugs.length) block(`Unknown or missing tools: ${wrongTools.join(", ") || "none given"}.`);

  for (const post of context.posts) {
    if (post.slug === draft.slug) block(`The slug is taken by "${post.title}".`);
    else if (titleSimilarity(draft.title, post.title) >= 0.75) block(`Too close to our post "${post.title}".`);
    else if (overlap(prose, post.content) > 0.08) block(`Repeats text of our post "${post.title}".`);
  }
  for (const source of context.sources) {
    if (overlap(prose, source.text, 7) > 0.03) block(`Copies text from ${source.link}.`);
  }

  // Facts with a number are the ones that are most often wrong.
  const sourceText = context.sources.map((source) => source.text).join(" ");
  const claims = Array.from(prose.matchAll(/[^.!?\n]*(?:\b(?:19|20)\d{2}\b|\d+(?:[.,]\d+)?\s?(?:%|percent|million|billion|times)|[$€£₹]\s?\d)[^.!?\n]*/gi), (match) => match[0].trim());
  const unproven = claims.filter((claim) => (claim.match(/\d+(?:[.,]\d+)*/g) || []).some((number) => !sourceText.includes(number)));
  if (unproven.length) review(`Numbers that are not in the sources: ${unproven.slice(0, 5).join(" | ")}`);
  const topics = sensitiveTopics(`${draft.title} ${draft.description} ${prose}`);
  if (topics.length) review(`Touches ${topics.join(", ")} topics. A person has to verify every statement.`);
  return findings;
}
