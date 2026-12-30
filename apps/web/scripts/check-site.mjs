/**
 * Health check of sitemaps, robots.txt and every page that they list. Reads only, needs no login.
 *
 *   node scripts/check-site.mjs                          the live website
 *   node scripts/check-site.mjs http://localhost:3000    another server with the same content
 */
const PRODUCTION = "https://www.smalldevtool.com";
const base = (process.argv[2] || PRODUCTION).replace(/\/$/, "");
const problems = [];
const problem = (where, text) => problems.push(`${where}: ${text}`);
const local = (url) => url.replace(PRODUCTION, base);

async function get(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20_000), headers: { "User-Agent": "SmallDevTool-HealthCheck" } });
      if (response.status < 500 || attempt === 3) return { status: response.status, headers: response.headers, text: await response.text() };
    } catch (error) {
      if (attempt === 3) return { status: 0, headers: new Headers(), text: String(error) };
    }
    await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
  }
}
async function each(items, job, size = 10) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await job(queue.shift()); }));
}
const unescape = (value) => value.replace(/&(amp|lt|gt|quot|apos|#x27|#39);/g, (_, name) => ({ amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#x27": "'", "#39": "'" })[name]);
const all = (text, pattern) => Array.from(text.matchAll(pattern), (match) => unescape(match[1]));

/** Tags must be closed in the right order and there may be no loose & characters. */
function xmlError(xml) {
  if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) return "no XML declaration";
  if (/&(?!(amp|lt|gt|quot|apos);)/.test(xml)) return "an & is not escaped";
  const open = [];
  for (const [, close, name, self] of xml.matchAll(/<(\/?)([a-z][\w:.-]*)(?:\s+[\w:.-]+="[^"<]*")*\s*(\/?)>/gi)) {
    if (self) continue;
    if (!close) open.push(name);
    else if (open.pop() !== name) return `</${name}> closes the wrong tag`;
  }
  return open.length ? `<${open.pop()}> is not closed` : "";
}

async function sitemap(url, root) {
  const { status, headers, text } = await get(local(url));
  if (status !== 200) return problem(url, `status ${status}`), "";
  if (!/xml/.test(headers.get("content-type") || "")) problem(url, "not served as XML");
  if (!text.includes(`<${root} `)) problem(url, `not a ${root}`);
  const error = xmlError(text);
  if (error) problem(url, error);
  if (Buffer.byteLength(text) > 50 * 1024 * 1024) problem(url, "larger than 50 MB");
  const future = all(text, /<lastmod>([^<]+)</g).filter((date) => !(new Date(date).getTime() <= Date.now()));
  if (future.length) problem(url, `invalid or future lastmod ${future[0]}`);
  return text;
}

const robots = await get(`${base}/robots.txt`);
if (robots.status !== 200) problem("/robots.txt", `status ${robots.status}`);
if (!robots.text.includes(`Sitemap: ${PRODUCTION}/sitemap.xml`)) problem("/robots.txt", "does not name the sitemap");
if (/^Disallow:\s*\/(_next|\s*$)/im.test(robots.text)) problem("/robots.txt", "blocks pages, CSS or JavaScript");

const files = all(await sitemap(`${PRODUCTION}/sitemap.xml`, "sitemapindex"), /<loc>([^<]+)</g);
if (!files.length) problem("/sitemap.xml", "lists no files");
const pages = new Map();
const images = new Set();
await each(files, async (file) => {
  const text = await sitemap(file, "urlset");
  const urls = all(text, /<loc>([^<]+)</g);
  if (!urls.length) problem(file, "is empty");
  if (urls.length > 50_000) problem(file, "has more than 50,000 URLs");
  if (new Set(urls).size !== urls.length) problem(file, "lists a page twice");
  // The image and language files repeat pages on purpose.
  const repeats = /\/(images|languages)(-\d+)?\.xml$/.test(file);
  for (const url of urls) {
    if (!repeats && pages.has(url)) problem(url, `is in ${pages.get(url)} and in ${file}`);
    if (!repeats || !pages.has(url)) pages.set(url, file);
  }
  all(text, /<image:loc>([^<]+)</g).forEach((image) => images.add(image));
});

const titles = new Map();
const descriptions = new Map();
const links = new Set();
await each(pages.keys(), async (url) => {
  if (!url.startsWith(PRODUCTION)) return problem(url, "is not on the main address");
  const { status, headers, text } = await get(local(url));
  if (status !== 200) return problem(url, `status ${status}`);
  const meta = (name) => unescape(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`).exec(text)?.[1] || "");
  if (/noindex/i.test(meta("robots") + (headers.get("x-robots-tag") || ""))) problem(url, "is noindex");
  const canonical = all(text, /<link rel="canonical" href="([^"]+)"/g);
  if (canonical.length !== 1 || canonical[0].replace(/\/$/, "") !== url.replace(/\/$/, "")) problem(url, `canonical is ${canonical.join(", ") || "missing"}`);
  const title = unescape(/<title>([^<]*)</.exec(text)?.[1] || "");
  const description = meta("description");
  if (!title || !description) problem(url, "title or description is missing");
  if (titles.has(title)) problem(url, `same title as ${titles.get(title)}`);
  if (descriptions.has(description)) problem(url, `same description as ${descriptions.get(description)}`);
  titles.set(title, url);
  descriptions.set(description, url);
  for (const name of ["og:title", "og:description", "og:image", "og:url", "twitter:card"]) if (!meta(name)) problem(url, `${name} is missing`);
  const h1 = (text.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problem(url, `${h1} h1 headings`);
  if (/hreflang=/i.test(text) && !files.some((file) => file.includes("languages"))) problem(url, "has hreflang without translations");

  const types = [];
  for (const [, json] of text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      types.push(...(data["@graph"] || [data]).map((item) => item["@type"]).flat());
      if (/aggregateRating|"review"/i.test(json)) problem(url, "structured data claims ratings");
    } catch {
      problem(url, "structured data is not valid JSON");
    }
  }
  const path = url.slice(PRODUCTION.length) || "/";
  const expected = path === "/" ? ["WebSite", "Organization"] : path.startsWith("/tools/") ? ["BreadcrumbList", "SoftwareApplication|WebApplication"] : path.startsWith("/blog/") ? ["Article", "BreadcrumbList"] : ["BreadcrumbList"];
  for (const type of expected) if (!type.split("|").some((name) => types.includes(name))) problem(url, `no ${type} structured data`);
  for (const href of all(text, /<a [^>]*href="(\/[^"#?]*)/g)) links.add(href);
});

// Links to pages outside the sitemap must work too, and must not be redirects.
await each([...links].filter((path) => !pages.has(PRODUCTION + (path === "/" ? "/" : path))), async (path) => {
  const { status } = await get(base + path);
  if (status !== 200) problem(path, `is linked, but answers ${status}`);
});
await each(images, async (image) => {
  const { status } = await get(image);
  if (status !== 200) problem(image, `image answers ${status}`);
});
await each(["/admin", "/admin/blogs", "/dashboard", "/no-such-page", "/tools/no-such-tool", "/blog/no-such-post", "/sitemaps/no-such-file.xml"], async (path) => {
  const { status } = await get(base + path);
  if (status !== 404) problem(path, `should be 404, but answers ${status}`);
});

console.log(`${base}: ${files.length} sitemap files, ${pages.size} pages, ${links.size} internal links, ${images.size} images checked.`);
if (problems.length) {
  console.error(`${problems.length} problems:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log("No problems found.");
