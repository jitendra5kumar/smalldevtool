"use client";

import { useEffect, useMemo, useState } from "react";
import { ToolCategory, ToolSummary, isToolInCategory } from "@/lib/categories";
import { searchTools } from "@/lib/toolSearch";
import ToolGrid from "./ToolGrid";

type Props = {
  tools: ToolSummary[];
  categories: ToolCategory[];
};

export default function CategoryToolFinder({ tools, categories }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const initialQuery = new URLSearchParams(window.location.search).get("q");
    if (initialQuery) setQuery(initialQuery);
  }, []);

  const { results: filteredTools, exact } = useMemo(
    () =>
      searchTools(
        tools.filter((tool) => selectedCategory === "all" || isToolInCategory(tool, selectedCategory)),
        query
      ),
    [query, selectedCategory, tools]
  );

  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[1fr_16rem]">
        <label className="tool-label">
          What do you want to do?
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="For example: make a PDF smaller"
            className="tool-input"
          />
        </label>
        <label className="tool-label">
          Category
          <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)} className="tool-select">
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <h2 className="text-xl font-semibold text-ink" aria-live="polite">
        {filteredTools.length} {filteredTools.length === 1 ? "tool" : "tools"}
      </h2>
      {!exact && filteredTools.length > 0 && <p className="text-slate-600">No tool matches every word. These are the closest ones.</p>}

      {filteredTools.length ? (
        <ToolGrid tools={filteredTools} />
      ) : (
        <div className="space-y-4">
          <p className="text-slate-700">No tool matches this search. Try another word or look in all categories.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
          >
            Show all tools
          </button>
        </div>
      )}
    </section>
  );
}
