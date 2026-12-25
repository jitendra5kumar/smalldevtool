"use client";

import { useState } from "react";
import { ToolCategory, ToolSummary, getAudienceCategory, isToolInCategory } from "@/lib/categories";
import SearchBar from "./SearchBar";
import ToolGrid from "./ToolGrid";

export default function ToolsGallery({
  tools,
  categories
}: {
  tools: ToolSummary[];
  categories: ToolCategory[];
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  function normalize(value: string) {
    return value.toLowerCase().trim().replace(/\s+/g, " ");
  }

  const query = normalize(search);
  const filteredTools = tools.filter((tool) => {
    const searchable = normalize([tool.name, tool.description, tool.slug, getAudienceCategory(tool)].join(" "));
    const matchesSearch = query.split(" ").every((word) => searchable.includes(word));
    return matchesSearch && (selectedCategory === "all" || isToolInCategory(tool, selectedCategory));
  });

  return (
    <div className="space-y-10">
      <section className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-secondary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-primary/20 blur-3xl" />

        <div className="relative space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="kicker">Tool Explorer</p>
              <h2 className="mt-3 text-3xl text-slate-900">Search and filter all tools</h2>
            </div>
          </div>

          <SearchBar value={search} onChange={setSearch} />

          {query && (
            <p className="text-sm font-medium text-slate-500">
              Showing results for <span className="font-semibold text-primary">{search}</span>
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            {[{ slug: "all", title: "All Tools" }, ...categories].map((cat) => (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={selectedCategory === cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  selectedCategory === cat.slug
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-7 flex items-center gap-3">
          <div className="h-6 w-1 rounded-full bg-gradient-to-b from-primary to-secondary" />
          <h2 className="text-3xl text-slate-900 sm:text-4xl" aria-live="polite">
            {filteredTools.length} {filteredTools.length === 1 ? "Tool" : "Tools"} Available
          </h2>
        </div>

        {filteredTools.length > 0 ? (
          <ToolGrid tools={filteredTools} />
        ) : (
          <div className="glass-card flex flex-col items-center justify-center rounded-2xl border border-dashed p-16 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 shadow-inner">
              <svg className="h-10 w-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="mb-3 text-2xl text-slate-900">No matching tools</h3>
            <p className="max-w-md text-base leading-relaxed text-slate-500">
              No tools match the current search and category filters. Clear filters and try a broader term.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("all");
              }}
              className="mt-8 text-base font-semibold text-primary hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
