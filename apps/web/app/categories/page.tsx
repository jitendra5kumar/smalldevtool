import Link from "next/link";
import { Metadata } from "next";
import ToolCategoryGrid from "@/components/ToolCategoryGrid";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { getCategories, getToolsByCategory } from "@/lib/tools";

export const metadata: Metadata = buildPageMetadata({
  title: "All Tool Categories - PDF, Image, AI & More | SmallDevTool",
  description:
    "Browse every SmallDevTool category: PDF, image, AI, converters, text, developer and video tools. Pick a category and find the right free tool fast.",
  path: "/categories",
  imageAlt: "SmallDevTool tool categories"
});

export default function CategoriesPage() {
  const categories = getCategories();

  return (
    <main className="space-y-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" }
        ])}
      />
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

      <section aria-labelledby="all-tools-directory" className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        <div>
          <h2 id="all-tools-directory" className="text-2xl font-semibold text-slate-900">
            Complete Directory of Free Online Tools
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Direct links to every free utility available on SmallDevTool, organized by category.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const categoryTools = getToolsByCategory(category.slug);
            return (
              <div key={category.slug} className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                <h3 className="text-base font-semibold text-slate-900">
                  <Link href={`/category/${category.slug}`} className="hover:text-primary">
                    {category.title} ({categoryTools.length})
                  </Link>
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                  {categoryTools.map((tool) => (
                    <li key={tool.slug}>
                      <Link href={`/tools/${tool.slug}`} className="hover:text-primary hover:underline">
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
