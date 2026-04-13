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
import ToolGrid from "@/components/ToolGrid";
import { getCategories, getPopularTools, getTrendingTools, tools } from "@/lib/tools";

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

export const metadata: Metadata = {
  title: "Free Online Tools | SmallDevTool - PDF, Image, AI & More",
  description:
    "Discover 100+ free online tools for PDF conversion, image editing, AI writing, text processing, and more. No sign-up required. Premium features with fast processing and secure handling.",
  keywords: ["online tools", "free tools", "pdf tools", "image tools", "converter", "AI tools"],
  openGraph: {
    title: "SmallDevTool - Free Online Tools for Everyone",
    description: "Access 100+ free online tools for productivity, creativity, and development",
    type: "website",
    url: "https://smalldevtool.com",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "SmallDevTool - Free Online Tools"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "SmallDevTool - Free Online Tools",
    description: "100+ free online tools for PDF, images, AI, and more",
    images: ["https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop"]
  }
};

export const revalidate = 300;

export default function HomePage() {
  const categories = getCategories();
  const trendingTools = getTrendingTools();
  const popularTools = getPopularTools(6);

  return (
    <main className="space-y-16 pb-12 sm:space-y-20">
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
                Premium online tools that feel like products, not templates.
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
          <Link href="/" className="text-sm font-semibold text-primary hover:text-teal-700">
            View all tools
          </Link>
        </div>
        <ToolGrid tools={popularTools} />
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
