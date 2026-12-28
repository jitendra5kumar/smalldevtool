import Link from "next/link";
import dynamic from "next/dynamic";
import { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ToolGrid from "@/components/ToolGrid";
import { getBlogPosts } from "@/lib/blog";
import { buildPageMetadata, organizationSchema, websiteSchema } from "@/lib/seo";
import { getCategories, getCategoryStats, getPopularTools, getToolSummaries, tools } from "@/lib/tools";

const ToolsGallery = dynamic(() => import("@/components/ToolsGallery"), {
  loading: () => (
    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <span className="loading-orbital" aria-hidden="true">
          <span className="loading-orbital-core" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">Loading tools gallery</p>
          <p className="text-xs text-slate-500">Preparing search and categories</p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="loading-skeleton h-28 rounded-xl" />
        <div className="loading-skeleton h-28 rounded-xl" />
        <div className="loading-skeleton h-28 rounded-xl" />
      </div>
    </div>
  )
});

export const metadata: Metadata = buildPageMetadata({
  title: "Free Online PDF, Image, AI & Developer Tools | SmallDevTool",
  description:
    "Use 70+ free online tools for PDF, images, AI writing, text, SEO and developer tasks. No sign-up, clear limits, and many run fully in your browser.",
  path: "/",
  imageAlt: "SmallDevTool - free online tools"
});

export const revalidate = 3600;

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
  { label: "Fake email generator", slug: "fake-email-generator" }
];

export default async function HomePage() {
  const latestPosts = (await getBlogPosts()).slice(0, 6);
  const categories = getCategories();
  const popularTools = getPopularTools(6);
  const categoryStats = getCategoryStats();

  return (
    <main className="space-y-16 pb-12 sm:space-y-20">
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 px-6 py-12 shadow-panel backdrop-blur sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -left-14 top-8 h-44 w-44 rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-8 h-44 w-44 rounded-full bg-secondary/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 soft-grid opacity-70" />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <p className="kicker">
              <Sparkles className="h-3.5 w-3.5" />
              Free online tools
            </p>

            <div>
              <h1 className="text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Free online PDF, image, AI and developer tools
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Merge or split a PDF, shrink a photo to 50 KB, format JSON or work out an EMI. Open a tool, do the job
                and download the result.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="#popular-tools" className="btn-primary">
                Explore Popular Tools
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/category/pdf-tools" className="btn-secondary">
                Start with PDF Tools
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              <p className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700">
                {tools.length} tools
              </p>
              <p className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700">
                {categories.length} categories
              </p>
              <p className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700">
                No signup required
              </p>
            </div>
          </div>

          <aside className="rounded-2xl hidden md:block border border-slate-200/80 bg-white/90 p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">At a glance</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
                <p className="text-xs text-slate-500">Total Tools</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{tools.length}</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
                <p className="text-xs text-slate-500">Categories</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{categories.length}</p>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Every tool says where your data is processed
              </p>
              <p className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-secondary" />
                Works on phones, tablets and computers
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                No watermark on your files
              </p>
            </div>
          </aside>
        </div>
      </section>

    

      <section id="popular-tools" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="kicker">Top Picks</p>
            <h2 className="mt-3 text-3xl text-slate-900 sm:text-4xl">Good places to start</h2>
          </div>
          <Link href="#all-tools" className="text-sm font-semibold text-primary hover:text-teal-700">
            View all tools
          </Link>
        </div>
        <ToolGrid tools={popularTools} />
      </section>

      <section aria-labelledby="browse-categories" className="space-y-6">
        <div>
          <p className="kicker">Browse by Type</p>
          <h2 id="browse-categories" className="mt-3 text-3xl text-slate-900 sm:text-4xl">
            Explore tool categories
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categoryStats.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/category/${category.slug}`}
                className="block h-full rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary"
              >
                <span className="text-lg font-semibold text-slate-900">{category.title}</span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-wide text-primary">
                  {category.count} tools
                </span>
                <span className="mt-2 block text-sm leading-6 text-slate-600">{category.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="popular-searches" className="space-y-5">
        <div>
          <p className="kicker">Quick Links</p>
          <h2 id="popular-searches" className="mt-3 text-3xl text-slate-900 sm:text-4xl">
            Go straight to a common task
          </h2>
        </div>
        <ul className="flex flex-wrap gap-2.5">
          {popularSearches.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-primary hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-8 text-slate-100 shadow-panel sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-secondary/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-14 bottom-0 h-44 w-44 rounded-full bg-primary/30 blur-3xl" />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Featured Tool</p>
            <h2 className="mt-2 text-4xl text-white">Business Name Generator</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Describe your business and get a list of short, made-up names to check for a free domain and trademark.
            </p>
          </div>

          <Link
            href="/tools/business-name-generator"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/20"
          >
            Open Business Name Tool
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="all-tools">
        <ToolsGallery tools={getToolSummaries()} categories={categories} />
      </section>

      {!!latestPosts.length && (
        <section aria-labelledby="latest-guides" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="latest-guides" className="text-3xl text-slate-900 sm:text-4xl">
              Latest guides
            </h2>
            <Link href="/blog" className="text-sm font-semibold text-primary hover:text-teal-700">
              View all guides
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block h-full rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-soft transition hover:border-primary"
                >
                  <span className="text-xs font-semibold text-slate-500">{post.category}</span>
                  <span className="mt-1 block font-semibold text-slate-900">{post.title}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600 line-clamp-2">{post.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-soft">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <h2 className="mt-3 text-2xl text-slate-900">Private where possible</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Tools such as Split PDF, Compress Image to KB and JSON Formatter run in your browser and upload nothing.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-soft">
          <CheckCircle2 className="h-6 w-6 text-secondary" />
          <h2 className="mt-3 text-2xl text-slate-900">Clear limits</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Each page states file size limits, what the tool cannot do and how to fix common problems.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-soft">
          <Sparkles className="h-6 w-6 text-accent" />
          <h2 className="mt-3 text-2xl text-slate-900">No account</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Open a page and use it. There is no sign-up form between you and your result.
          </p>
        </article>
      </section>
      
      <section className="rounded-3xl border border-slate-200/80 bg-white/85 px-8 py-10 text-center shadow-soft sm:px-12">
        <p className="kicker">Ready to Explore</p>
        <h2 className="mt-4 text-4xl text-slate-900">Find the right tool in seconds</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Search by task or file type, or browse a category to see everything it contains.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href="/categories/find" className="btn-primary">
            Find a Tool
          </Link>
        </div>
      </section>
    </main>
  );
}
