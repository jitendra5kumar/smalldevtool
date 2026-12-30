import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import HeroSearch from "@/components/HeroSearch";
import JsonLd from "@/components/JsonLd";
import QuickTools from "@/components/QuickTools";
import ToolGlyph from "@/components/ToolGlyph";
import ToolGrid from "@/components/ToolGrid";
import { getBlogPosts } from "@/lib/blog";
import type { ToolCategoryKey } from "@/lib/categories";
import { buildPageMetadata, organizationSchema, SITE_TAGLINE, websiteSchema } from "@/lib/seo";
import {
  getCategories,
  getCategoryBySlug,
  getPopularTools,
  getRecentlyAddedTools,
  getToolsByCategory,
  tools
} from "@/lib/tools";
import { getTrendingTools } from "@/lib/trending";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Online PDF, Image, AI & Developer Tools | SmallDevTool",
  description: `Use ${tools.length} free online tools for PDF, images, code, text and calculations. No sign-up, clear limits, and most run fully in your browser.`,
  path: "/",
  imageAlt: "SmallDevTool - free online tools"
});

export const revalidate = 3600;

const quickSlugs = ["pdf-compressor", "compress-image-to-kb", "json-formatter", "loan-emi-calculator", "qr-code-generator"];
const categorySections: ToolCategoryKey[] = [
  "pdf-tools",
  "image-tools",
  "developer-tools",
  "text-tools",
  "calculators",
  "ai-tools"
];

// Frequently searched tasks, linked with plain descriptive anchor text.
const popularSearches: Array<{ label: string; slug: string }> = [
  { label: "Compress PDF", slug: "pdf-compressor" },
  { label: "PDF to Word", slug: "pdf-to-word-converter" },
  { label: "Merge PDF", slug: "merge-pdf" },
  { label: "JPG to PDF", slug: "jpg-to-pdf-converter" },
  { label: "Remove image background", slug: "image-background-remover" },
  { label: "Compress image to 50 KB", slug: "compress-image-to-kb" },
  { label: "Photo and signature resizer", slug: "photo-signature-resizer" },
  { label: "Split PDF", slug: "split-pdf" },
  { label: "Free online PDF editor", slug: "online-pdf-editor" },
  { label: "Compress image", slug: "image-compressor" },
  { label: "Resize image", slug: "image-resizer" },
  { label: "JPG to PNG", slug: "jpg-to-png-converter" },
  { label: "PNG to JPG", slug: "png-to-jpg-converter" },
  { label: "WebP to JPG", slug: "webp-to-jpg-converter" },
  { label: "QR code generator", slug: "qr-code-generator" },
  { label: "EMI calculator", slug: "loan-emi-calculator" },
  { label: "Age calculator", slug: "age-calculator" },
  { label: "JSON formatter", slug: "json-formatter" },
  { label: "JSON to CSV", slug: "json-to-csv-converter" },
  { label: "Password generator", slug: "password-generator" },
  { label: "Word counter", slug: "word-counter" },
  { label: "Text case converter", slug: "text-case-converter" },
  { label: "What is my IP address", slug: "ip-address-finder" },
  { label: "YouTube title generator", slug: "youtube-title-generator" },
  { label: "Instagram bio generator", slug: "instagram-bio-generator" },
  { label: "Username generator", slug: "username-generator" },
  { label: "Compare two texts", slug: "text-diff-checker" },
  { label: "Make an invoice", slug: "invoice-generator" },
  { label: "Convert units", slug: "unit-converter" }
];

const textLink = "inline-flex items-center gap-1.5 font-semibold text-primary hover:underline";

function CategorySection({ slug }: { slug: ToolCategoryKey }) {
  const category = getCategoryBySlug(slug)!;
  const categoryTools = getToolsByCategory(slug);

  return (
    <section aria-labelledby={`home-${slug}`} className="grid gap-5 border-t border-slate-200 py-10 lg:grid-cols-[17rem_1fr] lg:gap-10">
      <div>
        <h2 id={`home-${slug}`} className="text-2xl font-bold text-ink">
          <Link href={`/category/${slug}`} className="hover:text-primary">
            {category.title}
          </Link>
        </h2>
        <p className="mt-2 leading-7 text-slate-600">{category.description}</p>
        <Link href={`/category/${slug}`} className={`${textLink} mt-3`}>
          All {categoryTools.length} {category.title}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <ul className="grid content-start gap-x-4 sm:grid-cols-2 xl:grid-cols-3">
        {categoryTools.slice(0, 12).map((tool) => (
          <li key={tool.slug}>
            <Link
              prefetch={false}
              href={`/tools/${tool.slug}`}
              className="flex min-h-11 items-center gap-3 rounded-lg px-2 font-medium text-ink hover:bg-brand-soft"
            >
              <ToolGlyph slug={tool.slug} className="h-5 w-5 shrink-0 text-primary" />
              {tool.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function HomePage() {
  const [posts, trending] = await Promise.all([getBlogPosts(), getTrendingTools(6)]);
  const recent = getRecentlyAddedTools(9);
  const quick = popularSearches
    .filter((item) => quickSlugs.includes(item.slug))
    .map((item) => ({ slug: item.slug, name: item.label }));

  return (
    <main>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />

      <section className="max-w-4xl pb-14 pt-12 sm:pt-20">
        <h1 className="text-4xl font-extrabold leading-[1.08] text-ink sm:text-6xl">
          {SITE_TAGLINE.split(/(?<=\.) /).map((sentence) => (
            <span key={sentence} className="block">
              {sentence}{" "}
            </span>
          ))}
        </h1>
        <p className="mb-8 mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          {tools.length} free online tools for PDF, images, code, text and calculations. Open one, do the job and download
          the result. No account needed.
        </p>
        <HeroSearch total={tools.length} />
        <QuickTools popular={quick} />
      </section>

      <section aria-labelledby="popular-tools" className="pb-14">
        <h2 id="popular-tools" className="mb-5 text-2xl font-bold text-ink">
          Popular tools
        </h2>
        <ToolGrid tools={getPopularTools(9)} />
      </section>

      {categorySections.map((slug) => (
        <CategorySection key={slug} slug={slug} />
      ))}

      {!!trending.length && (
        <section aria-labelledby="trending" className="border-t border-slate-200 py-12">
          <h2 id="trending" className="text-2xl font-bold text-ink">
            Trending solutions
          </h2>
          <p className="mt-2 text-slate-600">Ranked by how often visitors run them on our server.</p>
          <ol className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {trending.map((tool, index) => (
              <li key={tool.slug} className="flex gap-4 border-b border-slate-200 py-4">
                <span className="w-7 shrink-0 text-2xl font-bold tabular-nums text-primary">{index + 1}</span>
                <span>
                  <Link prefetch={false} href={`/tools/${tool.slug}`} className="font-semibold text-ink hover:text-primary hover:underline">
                    {tool.name}
                  </Link>
                  <span className="mt-0.5 block text-sm leading-6 text-slate-600">{tool.description}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {!!posts.length && (
        <section aria-labelledby="guides" className="border-t border-slate-200 py-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="guides" className="text-2xl font-bold text-ink">
              Useful guides
            </h2>
            <Link href="/blog" className={textLink}>
              All {posts.length} guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 6).map((post) => (
              <li key={post.slug}>
                <h3 className="text-lg font-semibold leading-snug">
                  <Link prefetch={false} href={`/blog/${post.slug}`} className="text-ink hover:text-primary hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-2 leading-7 text-slate-600">{post.excerpt}</p>
                <p className="mt-2 text-sm text-slate-600">
                  {post.category}, {post.readTime}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="new-tools" className="border-t border-slate-200 py-12">
        <h2 id="new-tools" className="mb-5 text-2xl font-bold text-ink">
          Recently added
        </h2>
        <ToolGrid tools={recent} />
      </section>

      <section aria-labelledby="popular-searches" className="border-t border-slate-200 py-12">
        <h2 id="popular-searches" className="text-2xl font-bold text-ink">
          Popular tasks
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {popularSearches.map((item) => (
            <li key={item.slug}>
              <Link
                prefetch={false}
                href={`/tools/${item.slug}`}
                className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 px-4 text-[0.9375rem] font-medium text-ink hover:border-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-slate-600">
          Looking for something else? See the{" "}
          <Link href="/categories" className="font-semibold text-primary hover:underline">
            full directory of {tools.length} tools in {getCategories().length} categories
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
