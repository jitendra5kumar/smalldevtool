import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCategoryStats } from "@/lib/tools";

export default function ToolCategoryGrid() {
  const stats = getCategoryStats();

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Tool Categories</h2>
          <p className="mt-1 text-sm text-slate-600">Open a category to see its tools with a short description of each.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((category) => (
          <article
            key={category.slug}
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{category.shortTitle}</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">{category.title}</h3>
            <p className="mt-2 min-h-12 text-sm text-slate-600">{category.description}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">{category.count} tools</p>
            <Link
              href={`/category/${category.slug}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition group-hover:text-primary"
            >
              Browse category
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
