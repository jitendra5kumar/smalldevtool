import Link from "next/link";
import dynamic from "next/dynamic";
import { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
  TrendingUp
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ToolGrid from "@/components/ToolGrid";
import { buildPageMetadata, organizationSchema, websiteSchema } from "@/lib/seo";
import { getCategories, getCategoryStats, getPopularTools, getTrendingTools, tools } from "@/lib/tools";

const ToolsGallery = dynamic(() => import("@/components/ToolsGallery"), {
  loading: () => (
    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <span className="loading-orbital" aria-hidden="true">
          <span className="loading-orbital-core" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">Loading tools gallery</p>
          <p className="text-xs text-slate-500">Curating trending and category-wise tools</p>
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
    "Use 70+ free online tools for PDF, images, AI writing, text, SEO and developer tasks. No sign-up, fast results and secure handling on any device.",
  path: "/",
  imageAlt: "SmallDevTool - free online tools"
});

export const revalidate = 300;

// Frequently searched tasks, linked with plain descriptive anchor text.
const popularSearches: Array<{ label: string; slug: string }> = [
  { label: "Compress PDF", slug: "pdf-compressor" },
  { label: "PDF to Word", slug: "pdf-to-word-converter" },
  { label: "Merge PDF", slug: "merge-pdf" },
  { label: "JPG to PDF", slug: "jpg-to-pdf-converter" },
  { label: "Remove image background", slug: "image-background-remover" },
  { label: "Compress image", slug: "image-compressor" },
  { label: "Resize image", slug: "image-resizer" },
  { label: "JPG to PNG", slug: "jpg-to-png-converter" },
  { label: "PNG to JPG", slug: "png-to-jpg-converter" },
  { label: "QR code generator", slug: "qr-code-generator" },
  { label: "EMI calculator", slug: "loan-emi-calculator" },
  { label: "Age calculator", slug: "age-calculator" },
  { label: "JSON formatter", slug: "json-formatter" },
  { label: "Password generator", slug: "password-generator" },
  { label: "Word counter", slug: "word-counter" },
  { label: "Text case converter", slug: "text-case-converter" },
  { label: "What is my IP address", slug: "ip-address-finder" },
  { label: "YouTube title generator", slug: "youtube-title-generator" }
];

export default function HomePage() {
  const categories = getCategories();
  const trendingTools = getTrendingTools();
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
              Professional Utility Stack
            </p>

            <div>
              <h1 className="text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Free online tools that feel like products, not templates.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Access refined workflows for PDF, image, AI, and developer tasks with cleaner interaction patterns,
                reliable outputs, and production-ready speed.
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
                {tools.length}+ tools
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Platform Snapshot</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
                <p className="text-xs text-slate-500">Total Tools</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{tools.length}</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
                <p className="text-xs text-slate-500">Trending Now</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{trendingTools.length}</p>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Secure processing pipeline
              </p>
              <p className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-secondary" />
                Fast response on desktop and mobile
              </p>
              <p className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-accent" />
                Popular tools updated continuously
              </p>
            </div>
          </aside>
        </div>
      </section>

    

      <section id="popular-tools" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="kicker">Top Picks</p>
            <h2 className="mt-3 text-3xl text-slate-900 sm:text-4xl">Most popular tools</h2>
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
          <p className="kicker">Most Searched</p>
          <h2 id="popular-searches" className="mt-3 text-3xl text-slate-900 sm:text-4xl">
            Popular tools people use every day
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
              Generate on-brand name options from your niche, tone, and keywords in a clean one-step workflow.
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
        <ToolsGallery tools={tools} categories={categories} trendingTools={trendingTools} />
      </section>
  <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-soft">
          <TrendingUp className="h-6 w-6 text-primary" />
          <h2 className="mt-3 text-2xl text-slate-900">Fast Processing</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Optimized workflows keep tool runs smooth even with larger files and repeat usage.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-soft">
          <CheckCircle2 className="h-6 w-6 text-secondary" />
          <h2 className="mt-3 text-2xl text-slate-900">Reliable Output</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Consistent result views, clear download states, and focused recovery paths if a run fails.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-soft">
          <Sparkles className="h-6 w-6 text-accent" />
          <h2 className="mt-3 text-2xl text-slate-900">Premium Feel</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Purposeful typography, refined spacing, and stronger hierarchy that reads like a real product.
          </p>
        </article>
      </section>
      
      <section className="rounded-3xl border border-slate-200/80 bg-white/85 px-8 py-10 text-center shadow-soft sm:px-12">
        <p className="kicker">Ready to Explore</p>
        <h2 className="mt-4 text-4xl text-slate-900">Find the right tool in seconds</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Jump into category-level tool stacks designed for faster discovery and practical execution.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href={`/category/${categories[0]?.slug || "pdf-tools"}`} className="btn-primary">
            Open a Category
          </Link>
        </div>
      </section>
    </main>
  );
}
