import assert from "node:assert/strict";
import { test } from "node:test";
import { articleText, checkDraft, isAllowedByRobots, matchingTools, overlap, parseFeed, sensitiveTopics, titleSimilarity, type Draft } from "../content/checks";
import { withRetry } from "../content/retry";

const tools = ["json-validator", "json-formatter", "css-minifier"].map((slug) => ({ slug, name: slug }));
const sourceText = "JSON modules are supported in all major browsers since 2025. The import statement needs a type attribute.";
const filler = (count: number) => Array.from({ length: count }, (_, index) => `word${index}`).join(" ");
const good: Draft = {
  slug: "json-modules-in-browsers",
  title: "How to import a JSON file in the browser",
  description: "Import JSON without fetch.",
  excerpt: "Import JSON without fetch.",
  seoTitle: "Import a JSON file in the browser",
  seoDescription: "Load a JSON file with one import line, see which browsers support it, and check the file for mistakes before you use it.",
  category: "Developer Tools",
  keywords: ["json modules"],
  toolSlugs: ["json-validator"],
  content: `Use an import. See [the announcement](https://example.org/json).\n\n## One\n\n${filler(300)}\n\n## Two\n\n1. Check the file with the [JSON validator](/tools/json-validator).\n\n## Three\n\nBrowsers support it since 2025. ${filler(260)}`
};
const context = {
  tools,
  posts: [{ slug: "old", title: "Fix a JSON parse error", content: "Something different about commas and quotes in a file" }],
  sources: [{ link: "https://example.org/json", text: sourceText }],
  knownPaths: new Set(["/tools/json-validator"])
};
const blocks = (change: Partial<Draft>, other = {}) =>
  checkDraft({ ...good, ...change }, { ...context, ...other }).filter((finding) => finding.level === "block").map((finding) => finding.text).join(" ");

test("a sound draft passes without a remark", () => assert.deepEqual(checkDraft(good, context), []));

test("weak or unsafe drafts are blocked", () => {
  assert.match(blocks({ content: "Too short" }), /only 2 words/);
  assert.match(blocks({ content: `# Title\n${good.content}` }), /level 1/);
  assert.match(blocks({ content: `${good.content}\n<script>alert(1)</script>` }), /HTML/);
  assert.match(blocks({ content: `${good.content} [x](/tools/none)` }), /do not exist: \/tools\/none/);
  assert.match(blocks({ content: `${good.content} [x](https://spam.example/)` }), /not in the list of sources/);
  assert.match(blocks({ content: `${good.content} This is guaranteed to work.` }), /guaranteed/);
  assert.match(blocks({ slug: "old" }), /slug is taken/);
  assert.match(blocks({ slug: "../x" }), /not valid/);
  assert.match(blocks({ title: "How to fix a JSON parse error quickly" }), /Too close/);
  assert.match(blocks({}, { sources: [{ link: "https://example.org/json", text: good.content }] }), /Copies text/);
  assert.match(blocks({}, { posts: [{ slug: "b", title: "Other subject entirely", content: good.content }] }), /Repeats text/);
  assert.match(blocks({ toolSlugs: ["none"] }), /Unknown/);
});

test("numbers without a source and sensitive topics need a person", () => {
  const notes = (content: string) => checkDraft({ ...good, content: good.content + content }, context).map((finding) => `${finding.level}: ${finding.text}`).join(" ");
  assert.match(notes(" It is 45% faster."), /review: Numbers.*45%/);
  assert.match(notes(" Ask your doctor first."), /review: Touches medical/);
  assert.deepEqual(sensitiveTopics("How loans and passports work"), ["financial", "government"]);
});

test("feeds in RSS and Atom are read", () => {
  const rss = parseFeed('<rss><item><title><![CDATA[A &amp; B]]></title><link>https://e.org/a</link><description>&lt;p&gt;Text&lt;/p&gt;</description><pubDate>Mon, 14 Dec 2026 08:00:00 GMT</pubDate></item></rss>');
  assert.equal(rss[0].title, "A & B");
  assert.equal(rss[0].summary, "Text");
  assert.equal(rss[0].date?.getUTCFullYear(), 2026);
  assert.equal(parseFeed('<feed><entry><title>T</title><link href="https://e.org/b"/><updated>2026-01-01</updated></entry></feed>')[0].link, "https://e.org/b");
  assert.equal(parseFeed("<item><title>T</title><link>javascript:x</link></item>").length, 0);
});

test("robots.txt is respected", () => {
  const robots = "User-agent: Bot\nDisallow: /\n\nUser-agent: *\nDisallow: /private\nAllow: /private/open\nDisallow: /*.pdf";
  assert.equal(isAllowedByRobots(robots, "/blog/a"), true);
  assert.equal(isAllowedByRobots(robots, "/private/a"), false);
  assert.equal(isAllowedByRobots(robots, "/private/open/a"), true);
  assert.equal(isAllowedByRobots(robots, "/a.pdf"), false);
  assert.equal(isAllowedByRobots("User-agent: *\nDisallow: /", "/x"), false);
  assert.equal(isAllowedByRobots("", "/x"), true);
});

test("topics, similarity and articles", () => {
  assert.deepEqual(matchingTools("Better JSON errors", "", tools).map((tool) => tool.slug), ["json-validator", "json-formatter"]);
  assert.equal(matchingTools("Happy holidays", "The date and name of the event", tools).length, 0);
  assert.equal(overlap("a b c d e f", "a b c d e f", 5), 1);
  assert.equal(titleSimilarity("Merge PDF files", "Remove a background"), 0);
  assert.equal(articleText("<nav>x</nav><article><h1>Hi</h1><nav>y</nav><p>There</p></article>"), "Hi There");
});

test("failed jobs are repeated, but not hopeless ones", async () => {
  let calls = 0;
  assert.equal(await withRetry("t", async () => { calls += 1; if (calls < 3) throw new Error("later"); return "ok"; }, { pauseMs: 1 }), "ok");
  calls = 0;
  await assert.rejects(withRetry("t", async () => { calls += 1; throw Object.assign(new Error("no"), { permanent: true }); }, { pauseMs: 1 }));
  assert.equal(calls, 1);
});
