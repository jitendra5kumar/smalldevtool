"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import ToolGlyph from "./ToolGlyph";

type NavSection = { label: string; href: string; tools: Array<{ slug: string; name: string }> };

const plainLinks = [
  { label: "All tools", href: "/categories" },
  { label: "Guides", href: "/blog" }
];

export default function Header({ sections }: { sections: NavSection[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="site-width flex h-16 items-center justify-between gap-4">
        <Link prefetch={false} href="/" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden h-full items-center lg:flex">
          {sections.map((section, position) => (
            <div key={section.href} className="group relative flex h-full items-center">
              <Link
                prefetch={false}
                href={section.href}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[0.9375rem] font-medium text-ink group-hover:text-primary"
              >
                {section.label}
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <div
                className={`invisible absolute top-full w-[30rem] rounded-b-xl border border-t-0 border-slate-200 bg-white p-3 opacity-0 shadow-panel transition-opacity duration-100 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
                  position < 3 ? "left-0" : "right-0"
                }`}
              >
                <ul className="grid grid-cols-2 gap-x-2">
                  {section.tools.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        prefetch={false}
                        href={`/tools/${tool.slug}`}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-ink hover:bg-brand-soft"
                      >
                        <ToolGlyph slug={tool.slug} className="h-4 w-4 shrink-0 text-primary" />
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  prefetch={false}
                  href={section.href}
                  className="mt-2 block border-t border-slate-200 px-2.5 pb-1 pt-3 text-sm font-semibold text-primary hover:underline"
                >
                  All {section.label} tools
                </Link>
              </div>
            </div>
          ))}
          {plainLinks.map((link) => (
            <Link
              key={link.href}
              prefetch={false}
              href={link.href}
              className="rounded-lg px-3 py-2 text-[0.9375rem] font-medium text-ink hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((state) => !state)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 text-ink lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="site-width max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 pb-6 lg:hidden"
        >
          {sections.map((section) => (
            <details key={section.href} className="group border-b border-slate-200">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {section.label}
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="pb-3">
                {section.tools.map((tool) => (
                  <li key={tool.slug}>
                    <Link prefetch={false} href={`/tools/${tool.slug}`} className="flex min-h-11 items-center gap-3 text-slate-700">
                      <ToolGlyph slug={tool.slug} className="h-4 w-4 text-primary" />
                      {tool.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link prefetch={false} href={section.href} className="flex min-h-11 items-center font-semibold text-primary">
                    All {section.label} tools
                  </Link>
                </li>
              </ul>
            </details>
          ))}
          {plainLinks.map((link) => (
            <Link
              key={link.href}
              prefetch={false}
              href={link.href}
              className="flex min-h-12 items-center border-b border-slate-200 font-semibold text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
