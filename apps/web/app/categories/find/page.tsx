import { Metadata } from "next";
import CategoryToolFinder from "@/components/CategoryToolFinder";
import { getCategories, tools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Find Tools by Category | SmallDevTool",
  description: "Find the right tool by selecting a category and searching by keywords. Quickly locate the tool you need from our comprehensive collection.",
  alternates: {
    canonical: "/categories/find"
  },
  keywords: ["find tools", "tool finder", "search tools", "tool categories", "tool discovery"],
  openGraph: {
    title: "Find Tools by Category | SmallDevTool",
    description: "Search and find tools by category and keywords",
    type: "website",
    url: "https://smalldevtool.com/categories/find",
    images: [
      {
        url: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Find Tools by Category"
      }
    ]
  }
};

export default function CategoryFinderPage() {
  const categories = getCategories();

  return (
    <main className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-hero-gradient p-8 shadow-md">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Find Tool</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Find Tools by Particular Category</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Category select karo, keyword type karo, aur directly required tool tak pahuncho.
        </p>
      </section>

      <CategoryToolFinder tools={tools} categories={categories} />
    </main>
  );
}
