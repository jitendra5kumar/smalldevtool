"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MoonStar, Sparkles, SunMedium } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Developer", href: "/category/developer" },
  { label: "Social", href: "/category/social" },
  { label: "Utilities", href: "/category/utility" }
];

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const persisted = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const activeDark = persisted ? persisted === "dark" : prefersDark;

    if (activeDark) root.classList.add("dark");
    setIsDark(activeDark);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = !isDark;
    root.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  }

  return (
    <header className="sticky top-3 z-40 mb-8">
      <div className="glass-card rounded-xl border border-white/40 px-4 py-3 dark:border-slate-800/80">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-soft">
              <Sparkles className="h-4 w-4" />
            </span>
            ToolOrbit
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:scale-105 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
        </div>

        <nav className="mt-3 flex flex-wrap items-center gap-2 md:hidden">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="btn-secondary">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}