import Link from "next/link";
import { Metadata } from "next";
import ToolCategoryGrid from "@/components/ToolCategoryGrid";

export const metadata: Metadata = {
  title: "Tool Categories | SmallDevTool - Browse by Type",
  description: "Browse all tool categories including PDF tools, image editors, AI tools, converters, text utilities, and developer tools. Find exactly what you need.",
  alternates: {
    canonical: "/categories"
  },
  keywords: ["tool categories", "pdf tools", "image tools", "AI tools", "converter tools", "text tools"],
  openGraph: {
    title: "Tool Categories | SmallDevTool",
    description: "Browse tools by category- PDF, Image, AI, Converter, Text, Developer",
    type: "website",
    url: "https://smalldevtool.com/categories",
    images: [
      {
        url: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Tool Categories"
      }
    ]
  }
};

export default function CategoriesPage() {
  return (
    <main className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-hero-gradient p-8 shadow-md">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Categories</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Browse All Tool Categories</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Har category ke tools ko ek jagah se explore karein aur specific category ke andar se tool jaldi find karein.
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
