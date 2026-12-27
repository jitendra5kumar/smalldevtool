import { Metadata } from "next";
import CategoryToolFinder from "@/components/CategoryToolFinder";
import { buildPageMetadata } from "@/lib/seo";
import { getCategories, getToolSummaries } from "@/lib/tools";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Find the Right Online Tool by Category | SmallDevTool",
    description:
      "Pick a category, type a keyword and jump straight to the free online tool you need. Search PDF, image, AI, text, converter and developer tools in seconds.",
    path: "/categories/find",
    imageAlt: "Find tools by category"
  }),
  // Search UI that repeats the homepage tool list: keep it out of the index, but let crawlers follow its links.
  robots: { index: false, follow: true }
};

export default function CategoryFinderPage() {
  const categories = getCategories();

  return (
    <main className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-hero-gradient p-8 shadow-md">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Find Tool</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Find Online Tools by Category</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Select a category, type a keyword and go straight to the tool you need.
        </p>
      </section>

      <CategoryToolFinder tools={getToolSummaries()} categories={categories} />
    </main>
  );
}
