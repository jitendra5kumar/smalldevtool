import Link from "next/link";
import { getCategories, getPopularTools } from "@/lib/tools";

export default function Footer() {
  const categories = getCategories();
  const popularTools = getPopularTools(6);

  return (
    <footer className="mt-20 rounded-3xl border border-slate-200/80 bg-white/75 p-8 shadow-soft backdrop-blur sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
        <div className="max-w-sm">
          <p className="kicker">SmallDevTool AI TOOLS</p>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Free online tools for documents, images, text and code. Many of them run entirely in your browser.
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-900">
            <a href="mailto:hello@smalldevtool.com">hello@smalldevtool.com</a>
          </p>
        </div>

        <nav aria-label="Company">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Company</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <Link prefetch={false} href="/about" className="hover:text-primary">About</Link>
            </li>
            <li>
              <Link prefetch={false} href="/contact" className="hover:text-primary">Contact</Link>
            </li>
            <li>
              <Link prefetch={false} href="/blog" className="hover:text-primary">Blog</Link>
            </li>
            <li>
              <Link prefetch={false} href="/pricing" className="hover:text-primary">Pricing</Link>
            </li>
            <li>
              <Link prefetch={false} href="/categories" className="hover:text-primary">All Tools Directory</Link>
            </li>
            <li>
              <Link prefetch={false} href="/categories/find" className="hover:text-primary">Find a Tool</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Tool categories">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Top Categories</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link prefetch={false} href={`/category/${category.slug}`} className="hover:text-primary">
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Popular tools">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Popular Tools</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {popularTools.map((tool) => (
              <li key={tool.slug}>
                <Link prefetch={false} href={`/tools/${tool.slug}`} className="hover:text-primary">
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Legal</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <Link prefetch={false} href="/privacy" className="hover:text-primary">Privacy Policy</Link>
            </li>
            <li>
              <Link prefetch={false} href="/privacy#files" className="hover:text-primary">How files are handled</Link>
            </li>
            <li>
              <Link prefetch={false} href="/terms" className="hover:text-primary">Terms of Use</Link>
            </li>
            <li>
              <Link prefetch={false} href="/disclaimer" className="hover:text-primary">Disclaimer</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mt-8 border-t border-slate-200/80 pt-5 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} SmallDevTool. All rights reserved.</p>
      </div>
    </footer>
  );
}
