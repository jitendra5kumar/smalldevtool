import contentDates from "./contentDates.json";
import { getBlogPosts, type BlogPost } from "./blog";
import { getCategories, tools } from "./tools";
import { getToolSlugsForPost } from "./guideLinks";
import { languageAlternates, translatedPages } from "./i18n";
import { SITE_URL } from "./site";
import { splitEntries, type SitemapEntry } from "./sitemapXml";

/**
 * Sitemaps, built from the same data as the pages. A new tool, category or published post is
 * listed without any further step, and a removed one disappears.
 *
 * Only indexable pages belong here: /categories/find is noindex and is left out on purpose.
 * lastmod comes from contentDates.json or from the post and is left out when it is not known.
 */

const dates = contentDates as Record<string, { lastmod: string } | undefined>;
const fromPath = (path: string): SitemapEntry => ({ path, lastmod: dates[path]?.lastmod });
const newest = (values: Array<string | undefined>) => values.filter(Boolean).sort().pop();

function postDate(post: BlogPost) {
  const date = new Date(post.updatedAt || post.date);
  // A date in the future is a mistake, not a change.
  return Number.isNaN(date.getTime()) || date.getTime() > Date.now() ? undefined : date.toISOString().slice(0, 10);
}
const fromPost = (post: BlogPost): SitemapEntry => ({ path: `/blog/${post.slug}`, lastmod: postDate(post) });

const builders: Record<string, (posts: BlogPost[]) => SitemapEntry[]> = {
  pages: (posts) => [
    { path: "/" },
    { path: "/categories", lastmod: newest(tools.map((tool) => dates[`/tools/${tool.slug}`]?.lastmod)) },
    { path: "/blog", lastmod: newest(posts.map(postDate)) },
    ...["/about", "/contact", "/pricing", "/privacy", "/terms", "/disclaimer"].map(fromPath)
  ],
  tools: () => tools.map((tool) => fromPath(`/tools/${tool.slug}`)),
  categories: () => getCategories().map((category) => fromPath(`/category/${category.slug}`)),
  // Guides explain how to do something with our tools. All other posts are articles.
  guides: (posts) => posts.filter((post) => getToolSlugsForPost(post).length).map(fromPost),
  articles: (posts) => posts.filter((post) => !getToolSlugsForPost(post).length).map(fromPost),
  images: (posts) => posts.filter((post) => /^https:\/\//.test(post.image)).map((post) => ({ ...fromPost(post), images: [post.image] })),
  languages: () =>
    Object.entries(translatedPages).flatMap(([english, versions]) =>
      [english, ...Object.values(versions)].map((path) => ({ path: path as string, languages: languageAlternates(path as string) }))
    )
};

/** Name of a file: tools.xml, or tools-2.xml when one file is not enough. */
const fileName = (section: string, index: number) => `${section}${index ? `-${index + 1}` : ""}.xml`;

/** XML of one file, or undefined when it does not exist or would be empty. */
export async function sitemapFile(name: string) {
  const match = /^([a-z]+)(?:-([2-9]|[1-9]\d+))?\.xml$/.exec(name);
  if (!match || !Object.hasOwn(builders, match[1])) return undefined;
  return splitEntries(builders[match[1]](await getBlogPosts()))[match[2] ? Number(match[2]) - 1 : 0]?.xml;
}

/** The index lists only files that have content. */
export async function sitemapIndex() {
  const posts = await getBlogPosts();
  const rows = Object.entries(builders).flatMap(([section, build]) =>
    splitEntries(build(posts)).map((file, index) => {
      const lastmod = newest(file.entries.map((entry) => entry.lastmod));
      return [
        "  <sitemap>",
        `    <loc>${SITE_URL}/sitemaps/${fileName(section, index)}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        "  </sitemap>"
      ].join("\n");
    })
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</sitemapindex>\n`;
}

export const sitemapHeaders = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
};
export const sitemapSections = Object.keys(builders);
