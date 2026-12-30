/**
 * Keeps the sitemap's lastmod dates honest.
 *
 * Every tool, category and fixed page has a fingerprint of its visible content in
 * lib/contentDates.json. A date moves only when that fingerprint changes.
 *
 *   npm run lastmod            update the dates of pages whose content changed
 *   npm run lastmod -- --check fail when the file is out of date (used by the tests)
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { categoryContent } from "../lib/categoryContent";
import { toolSeoOverrides } from "../lib/toolSeoOverrides";
import { getCategories, getToolsByCategory, tools } from "../lib/tools";

type Entry = { hash: string; lastmod: string };

const file = fileURLToPath(new URL("../lib/contentDates.json", import.meta.url));
const appFile = (path: string) => fileURLToPath(new URL(`../app/${path}`, import.meta.url));
const args = process.argv.slice(2);
const today = args.find((arg) => /^\d{4}-\d{2}-\d{2}$/.test(arg)) || new Date().toISOString().slice(0, 10);

const hash = (value: unknown) =>
  createHash("sha256").update(typeof value === "string" ? value : JSON.stringify(value)).digest("hex").slice(0, 16);

const content = new Map<string, unknown>();
for (const tool of tools) {
  content.set(`/tools/${tool.slug}`, [tool.name, tool.description, tool.inputFields, toolSeoOverrides[tool.slug]]);
}
for (const category of getCategories()) {
  content.set(`/category/${category.slug}`, [
    category,
    categoryContent[category.slug],
    getToolsByCategory(category.slug).map((tool) => [tool.slug, tool.name, tool.description])
  ]);
}
for (const page of ["about", "contact", "pricing", "privacy", "terms", "disclaimer"]) {
  // Styling is not content, so class names do not count.
  content.set(`/${page}`, readFileSync(appFile(`${page}/page.tsx`), "utf8").replace(/\s*className="[^"]*"/g, ""));
}

const known: Record<string, Entry> = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
const next: Record<string, Entry> = {};
const changed: string[] = [];
for (const [path, value] of Array.from(content).sort(([a], [b]) => a.localeCompare(b))) {
  const fingerprint = hash(value);
  if (known[path]?.hash === fingerprint) {
    next[path] = known[path];
  } else {
    next[path] = { hash: fingerprint, lastmod: today };
    changed.push(path);
  }
}
const removed = Object.keys(known).filter((path) => !next[path]);

if (args.includes("--check")) {
  if (changed.length || removed.length) {
    console.error(`contentDates.json is out of date. Run "npm run lastmod -w @tools/web".\n${[...changed, ...removed].join("\n")}`);
    process.exit(1);
  }
  console.log(`Content dates are current for ${content.size} pages.`);
} else {
  writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`${changed.length} changed, ${removed.length} removed, ${content.size} pages in total.`);
}
