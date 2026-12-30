import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { blogPosts } from "../lib/blogPosts";
import { categoryContent } from "../lib/categoryContent";
import { getToolSlugsForPost } from "../lib/guideLinks";
import { languageAlternates } from "../lib/i18n";
import { isBrowserOnly } from "../lib/processing";
import { getToolMetaDescription, getToolMetaTitle, withSeoOverrides } from "../lib/seo";
import { splitEntries } from "../lib/sitemapXml";
import { searchTools } from "../lib/toolSearch";
import { toolSeoOverrides } from "../lib/toolSeoOverrides";
import { getCategories, getToolsByCategory, tools } from "../lib/tools";

const slugs = new Set(tools.map((tool) => tool.slug));

test("every tool has its own complete copy", () => {
  assert.equal(slugs.size, tools.length);
  assert.deepEqual(Object.keys(toolSeoOverrides).filter((slug) => !slugs.has(slug)), []);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const tool of tools) {
    const seo = toolSeoOverrides[tool.slug];
    assert.ok(seo?.howTo && seo.faqs?.length && seo.limits?.length, tool.slug);
    const full = withSeoOverrides(tool);
    const title = getToolMetaTitle(full);
    const description = getToolMetaDescription(full);
    assert.ok(title.length <= 60, `${tool.slug}: title ${title.length}`);
    assert.ok(description.length >= 70 && description.length <= 160, `${tool.slug}: description ${description.length}`);
    titles.add(title);
    descriptions.add(description);
    assert.deepEqual((seo.related || []).filter((slug) => !slugs.has(slug)), [], tool.slug);
    if (tool.processorKey === "browserOnly") assert.ok(isBrowserOnly(tool.slug), `${tool.slug} has no server version`);
  }
  assert.equal(titles.size, tools.length);
  assert.equal(descriptions.size, tools.length);
});

test("categories and guides only point to tools that exist", () => {
  const listed = new Set<string>();
  for (const category of getCategories()) {
    const inCategory = getToolsByCategory(category.slug);
    assert.ok(inCategory.length >= 2, category.slug);
    inCategory.forEach((tool) => listed.add(tool.slug));
    assert.ok(categoryContent[category.slug].description.length <= 160, category.slug);
    assert.deepEqual(categoryContent[category.slug].tasks.filter((task) => !slugs.has(task.slug)), []);
  }
  assert.deepEqual([...slugs].filter((slug) => !listed.has(slug)), []);
  for (const post of blogPosts) {
    assert.deepEqual(getToolSlugsForPost(post).filter((slug) => !slugs.has(slug)), []);
    const linked = Array.from(post.content.matchAll(/\]\(\/tools\/([a-z0-9-]+)/g), (match) => match[1]);
    assert.deepEqual(linked.filter((slug) => !slugs.has(slug)), [], post.slug);
  }
});

test("search finds the tool people mean", () => {
  const first = (query: string) => searchTools(tools, query).results[0]?.slug;
  const expected: Record<string, string> = {
    "make pdf smaller": "pdf-compressor", "cm to inches": "unit-converter", "kg to pounds": "unit-converter", "cv maker": "resume-builder",
    "gst bill": "invoice-generator", "guid": "uuid-generator", "compare two texts": "text-diff-checker", "pdf to png": "pdf-to-png-converter",
    "png to pdf": "png-to-pdf-converter", "json lint": "json-validator", "remove duplicates": "duplicate-line-remover", "hourly wage": "salary-calculator",
    "merge pdf": "merge-pdf", "photo 50kb": "compress-image-to-kb", "word count": "word-counter", "jpg to png": "jpg-to-png-converter"
  };
  assert.deepEqual(Object.fromEntries(Object.keys(expected).map((query) => [query, first(query)])), expected);
});

test("sitemap files are split at the limits and hold no page twice", () => {
  const entries = Array.from({ length: 7 }, (_, index) => ({ path: `/p${index}`, lastmod: "2026-01-01" }));
  assert.deepEqual(splitEntries(entries, 3).map((file) => file.entries.length), [3, 3, 1]);
  assert.equal(splitEntries([...entries, entries[0]])[0].entries.length, 7);
  const files = splitEntries(entries, 50_000, 700);
  assert.ok(files.length > 1 && files.every((file) => Buffer.byteLength(file.xml) <= 700));
  assert.match(splitEntries([{ path: "/a", images: ["https://x.org/?a=1&b=2"] }])[0].xml, /a=1&amp;b=2/);
  assert.deepEqual(splitEntries([]), []);
});

test("hreflang exists only for real translations", () => {
  assert.equal(languageAlternates("/tools/merge-pdf"), undefined);
  const pages = { "/tools/merge-pdf": { es: "/es/tools/unir-pdf" } };
  const expected = { en: "https://www.smalldevtool.com/tools/merge-pdf", es: "https://www.smalldevtool.com/es/tools/unir-pdf", "x-default": "https://www.smalldevtool.com/tools/merge-pdf" };
  assert.deepEqual(languageAlternates("/tools/merge-pdf", pages), expected);
  assert.deepEqual(languageAlternates("/es/tools/unir-pdf", pages), expected);
});

test("there is no admin area", () => {
  for (const path of ["../app/admin", "../app/dashboard", "../app/login"]) assert.equal(existsSync(new URL(path, import.meta.url)), false);
});
