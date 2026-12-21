import type { Metadata } from "next";
import Link from "next/link";
import { getCategories } from "@/lib/tools";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | SmallDevTool" },
  description: "The page you are looking for does not exist. Browse our free online tools instead.",
  robots: { index: false, follow: true }
};

export default function NotFound() {
  const categories = getCategories();

  return (
    <main className="space-y-8 pb-12">
      <section className="rounded-2xl border border-slate-200 bg-hero-gradient p-8 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Error 404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Page not found</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          The page you are looking for may have moved or no longer exists. Try one of the links below to find the tool
          you need.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Go to homepage
          </Link>
          <Link href="/categories/find" className="btn-secondary">
            Find a tool
          </Link>
          <Link href="/blog" className="btn-secondary">
            Read the blog
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-900">Browse tool categories</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/category/${category.slug}`}
                className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-primary"
              >
                <span className="font-semibold text-slate-900">{category.title}</span>
                <span className="mt-1 block text-sm text-slate-600">{category.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
