"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronDown, Menu, Search, Sparkles, X } from "lucide-react";
import type { ToolCategoryKey } from "@/lib/categories";
import ToolGlyph from "./ToolGlyph";

const ToolSearchDialog = dynamic(() => import("./ToolSearchDialog"), { ssr: false });

type NavTool = { slug: string; name: string; description: string };
type NavSection = { label: string; href: string; category: ToolCategoryKey; tools: NavTool[] };
type NavCategory = { slug: string; title: string; description: string };

function shortDescription(text: string, max = 70) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1)}...`;
}

export default function Header({ sections, categories }: { sections: NavSection[]; categories: NavCategory[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  // Press "/" anywhere outside a text field to search.
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target?.closest?.("input, textarea, select, [contenteditable='true'], dialog");
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || typing) return;
      event.preventDefault();
      setSearchOpen(true);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const mainSections = sections.filter((section) => section.label !== "Converters");
  const quickToolLinks = [
    { label: "DNS Lookup Tool", href: "/tools/dns-lookup-tool" },
    { label: "IP Address Finder", href: "/tools/ip-address-finder" }
  ];

  return (
    <header className="sticky top-4 z-50 mb-10">
      <div className="glass-card rounded-2xl border border-white/80 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-5">
          <Link prefetch={false} href="/" className="inline-flex items-center gap-3 text-base font-semibold text-slate-900">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-950 to-slate-700 text-white shadow-soft">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>
              SmallDevTool
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">AI TOOLS</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex">
            {mainSections.map((section) => (
              <div key={section.label} className="group relative">
                <Link
                  prefetch={false}
                  href={section.href}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-slate-950"
                >
                  {section.label}
                  <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
                </Link>
                <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-1 group-hover:opacity-100">
                  <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-panel backdrop-blur">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{section.label}</p>
                      <Link prefetch={false} href={section.href} className="text-xs font-semibold text-primary hover:text-teal-700">
                        View all
                      </Link>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {section.tools.map((tool) => (
                        <Link
                          prefetch={false}
                          key={tool.slug}
                          href={`/tools/${tool.slug}`}
                          className="group/item flex items-start gap-3 rounded-xl border border-transparent bg-slate-50/75 p-3 transition hover:-translate-y-0.5 hover:border-slate-200 hover:bg-white hover:shadow-md"
                        >
                          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-sm transition group-hover/item:scale-105">
                            <ToolGlyph slug={tool.slug} category={section.category} />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-slate-900">{tool.name}</span>
                            <span className="mt-0.5 block text-xs text-slate-500">{shortDescription(tool.description, 58)}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="group relative">
              <Link
                prefetch={false}
                href="/categories"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-slate-950"
              >
                Categories
                <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
              </Link>
              <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-1 group-hover:opacity-100">
                <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-panel backdrop-blur">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">All Categories</p>
                    <Link prefetch={false} href="/categories" className="text-xs font-semibold text-primary hover:text-teal-700">
                      View all
                    </Link>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {categories.map((category) => (
                      <Link
                        prefetch={false}
                        key={category.slug}
                        href={`/category/${category.slug}`}
                        className="rounded-xl border border-transparent bg-slate-50 px-3 py-2 transition hover:-translate-y-0.5 hover:border-slate-200 hover:bg-white hover:shadow-md"
                      >
                        <p className="text-sm font-semibold text-slate-900">{category.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{shortDescription(category.description, 58)}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {quickToolLinks.map((tool) => (
              <Link
                prefetch={false}
                key={tool.href}
                href={tool.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-slate-950"
              >
                {tool.label}
              </Link>
            ))}

            <Link
              prefetch={false}
              href="/blog"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-slate-950"
            >
              Blog
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            {/* A real link, so search also works before JavaScript has loaded. */}
            <Link
              prefetch={false}
              href="/categories/find"
              aria-label="Search tools"
              title="Search tools (press /)"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white/85 px-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-white"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </Link>
            <button
              type="button"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((state) => !state)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/85 text-slate-700 transition hover:border-slate-300 hover:bg-white lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav aria-label="Mobile" className="mt-4 space-y-3 border-t border-slate-200/80 pt-4 lg:hidden">
            {mainSections.map((section) => (
              <details key={section.label} className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2">
                <summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">{section.label}</summary>
                <div className="mt-3 space-y-2">
                  {section.tools.slice(0, 6).map((tool) => (
                    <Link
                      prefetch={false}
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-700"
                      onClick={() => setMobileOpen(false)}
                    >
                      <ToolGlyph slug={tool.slug} category={section.category} />
                      {tool.name}
                    </Link>
                  ))}
                  <Link
                    prefetch={false}
                    href={section.href}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-primary"
                    onClick={() => setMobileOpen(false)}
                  >
                    View all {section.label}
                  </Link>
                </div>
              </details>
            ))}

            <details className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2">
              <summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">Categories</summary>
              <div className="mt-3 space-y-2">
                {categories.map((category) => (
                  <Link
                    prefetch={false}
                    key={category.slug}
                    href={`/category/${category.slug}`}
                    className="block rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-700"
                    onClick={() => setMobileOpen(false)}
                  >
                    {category.title}
                  </Link>
                ))}
              </div>
            </details>

            <div className="space-y-2">
              {quickToolLinks.map((tool) => (
                <Link
                  prefetch={false}
                  key={tool.href}
                  href={tool.href}
                  className="block rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
                  onClick={() => setMobileOpen(false)}
                >
                  {tool.label}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Link
                prefetch={false}
                href="/"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center text-sm font-semibold text-slate-700"
                onClick={() => setMobileOpen(false)}
              >
                All Tools
              </Link>
              <Link
                prefetch={false}
                href="/categories/find"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center text-sm font-semibold text-slate-700"
                onClick={() => setMobileOpen(false)}
              >
                Find Tool
              </Link>
              <Link
                prefetch={false}
                href="/blog"
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center text-sm font-semibold text-slate-700"
                onClick={() => setMobileOpen(false)}
              >
                Blog
              </Link>
            </div>
          </nav>
        )}
      </div>
      {searchOpen && <ToolSearchDialog onClose={closeSearch} />}
    </header>
  );
}
