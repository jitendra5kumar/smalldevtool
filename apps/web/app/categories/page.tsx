import Link from "next/link";
import { Metadata } from "next";
import ToolCategoryGrid from "@/components/ToolCategoryGrid";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "All Tool Categories - PDF, Image, AI & More | SmallDevTool",
  description:
    "Browse every SmallDevTool category: PDF, image, AI, converters, text, developer and video tools. Pick a category and find the right free tool fast.",
  path: "/categories",
  imageAlt: "SmallDevTool tool categories"
});

export default function CategoriesPage() {
  return (
    <main className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-hero-gradient p-8 shadow-md">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Categories</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Browse All Tool Categories</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Explore every tool category in one place, then open a category to quickly find the tool you need.
        </p>
        <div className="mt-5">
          <Link
            href="/categories/find"
            className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary"
          >
            Find Tool by Category
          </Link>
        </div>
      </section>

      <ToolCategoryGrid />
    </main>
  );
}
