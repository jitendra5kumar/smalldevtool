"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, ChevronDown } from "lucide-react";
import { ToolConfig } from "@/lib/types";
import { ToolCategory, getPrimaryCategoryForTool } from "@/lib/tools";
import ToolGrid from "./ToolGrid";

type Props = {
  tools: ToolConfig[];
  categories: ToolCategory[];
};

function normalize(value: string) {
  return value.toLowerCase().trim().replace(/\s+/g, " ");
}

export default function CategoryToolFinder({ tools, categories }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const initialQuery = new URLSearchParams(window.location.search).get("q");
    if (initialQuery) setQuery(initialQuery);
  }, []);

  const filteredTools = useMemo(() => {
    const normalizedQuery = normalize(query);

    return tools.filter((tool) => {
      const toolCategory = getPrimaryCategoryForTool(tool);
      const matchesCategory = selectedCategory === "all" || toolCategory === selectedCategory;
      const searchableText = normalize(`${tool.name} ${tool.description} ${tool.slug}`);
      const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory, tools]);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
        <div className="grid gap-3 md:grid-cols-[220px_1fr]">
          <label className="text-sm font-semibold text-slate-700">
            Select Category
            <div className="relative mt-2">
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="relative w-full appearance-none rounded-lg border-2 border-slate-200 bg-white px-4 py-3 pr-10 text-sm font-medium text-slate-700 transition duration-200 hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              >
                <option value="all">All Categories</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.title}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            </div>
          </label>

          <label className="relative text-sm font-semibold text-slate-700">
            Find Tool
            <div className="relative mt-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Type tool name, keyword, or use-case"
                className="w-full rounded-lg border-2 border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 transition duration-200 placeholder:text-slate-400 hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setSelectedCategory(category.slug)}
              className={`rounded-full border-2 px-4 py-2 text-xs font-semibold transition duration-200 ${
                selectedCategory === category.slug
                  ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-primary hover:bg-slate-50 hover:text-primary"
              }`}
            >
              {category.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
            className="rounded-full border-2 border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition duration-200 hover:border-primary hover:bg-slate-50 hover:text-primary"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold text-slate-900">{filteredTools.length} Tools Found</h2>
        {selectedCategory !== "all" ? (
          <Link href={`/category/${selectedCategory}`} className="text-sm font-semibold text-primary hover:text-indigo-700">
            Open selected category
          </Link>
        ) : null}
      </div>

      {filteredTools.length ? (
        <ToolGrid tools={filteredTools} />
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-800">No tools matched your filters.</p>
          <p className="mt-1 text-sm text-slate-500">Try another keyword or change category.</p>
        </div>
      )}
    </section>
  );
}
