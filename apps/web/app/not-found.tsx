import type { Metadata } from "next";
import Link from "next/link";
import { getCategories } from "@/lib/tools";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | SmallDevTool" },
  description: "The page you are looking for does not exist. Browse our free online tools instead.",
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <main className="space-y-10 pt-12">
      <div>
        <h1 className="text-3xl font-bold text-ink sm:text-4xl">Page not found</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">This page has moved or no longer exists. Search for a tool or choose a category.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/categories/find" className="btn-primary">
            Search tools
          </Link>
          <Link href="/" className="btn-secondary">
            Homepage
          </Link>
        </div>
      </div>
      <ul className="grid gap-x-8 md:grid-cols-2">
        {getCategories().map((category) => (
          <li key={category.slug} className="border-t border-slate-200">
            <Link href={`/category/${category.slug}`} className="group block py-4">
              <span className="font-semibold text-ink group-hover:text-primary">{category.title}</span>
              <span className="mt-0.5 block text-slate-600">{category.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
