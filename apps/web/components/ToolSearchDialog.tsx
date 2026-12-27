"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Search, X } from "lucide-react";
import toolConfigJson from "@tools/shared/toolsConfig.json";
import { getAudienceCategory, getPrimaryCategoryForTool, type ToolSummary } from "@/lib/categories";
import { searchTools } from "@/lib/toolSearch";
import ToolGlyph from "./ToolGlyph";

// This file is loaded only when a visitor opens the search, so the tool list does not slow down page loads.
const tools: ToolSummary[] = toolConfigJson.map(({ slug, name, description }) => ({ slug, name, description }));
const suggestedSlugs = ["compress-image-to-kb", "online-pdf-editor", "merge-pdf", "pdf-to-word-converter", "image-background-remover", "qr-code-generator"];
const suggested = suggestedSlugs.flatMap((slug) => tools.filter((tool) => tool.slug === slug));

export default function ToolSearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // Escape and the Android back gesture close the dialog natively, so the parent has to be told.
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [onClose]);

  const hasQuery = Boolean(query.trim());
  const { results, exact } = searchTools(tools, query);
  const shown = hasQuery ? results.slice(0, 8) : suggested;

  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && shown.length) {
      event.preventDefault();
      setActive((index) => (index + (event.key === "ArrowDown" ? 1 : shown.length - 1)) % shown.length);
    } else if (event.key === "Enter" && !event.nativeEvent.isComposing && shown[active]) {
      event.preventDefault();
      router.push(`/tools/${shown[active].slug}`);
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search tools"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="mx-auto mb-auto mt-4 w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-slate-200 bg-white p-0 text-left shadow-2xl backdrop:bg-slate-900/50 sm:mt-20"
    >
      <div className="flex items-center gap-3 border-b border-slate-200 px-4">
        <Search className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-label="Search tools"
          aria-expanded={shown.length > 0}
          aria-controls="tool-search-results"
          aria-activedescendant={shown[active] ? `tool-search-${shown[active].slug}` : undefined}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="What do you want to do? e.g. compress photo"
          className="min-w-0 flex-1 bg-transparent py-4 text-base text-slate-900 outline-none placeholder:text-slate-400"
        />
        <button type="button" aria-label="Close search" onClick={onClose} className="-mr-2 rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-2">
        <p role="status" className="px-3 py-2 text-xs font-semibold text-slate-500">
          {!hasQuery ? "Popular tools" : !shown.length ? "No tool found. Try a simpler word, such as pdf or photo." : exact ? "Best matches" : "No exact match. Closest tools:"}
        </p>
        <ul id="tool-search-results" ref={listRef} role="listbox" aria-label="Tools">
          {shown.map((tool, index) => (
            <li key={tool.slug} id={`tool-search-${tool.slug}`} role="option" aria-selected={index === active}>
              <Link
                href={`/tools/${tool.slug}`}
                tabIndex={-1}
                onClick={onClose}
                onMouseMove={() => setActive(index)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${index === active ? "bg-slate-100" : ""}`}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-primary">
                  <ToolGlyph slug={tool.slug} category={getPrimaryCategoryForTool(tool)} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900">{tool.name}</span>
                  <span className="block truncate text-xs text-slate-500">{tool.description}</span>
                </span>
                <span className="hidden shrink-0 text-xs text-slate-400 sm:block">{getAudienceCategory(tool)}</span>
              </Link>
            </li>
          ))}
        </ul>
        {hasQuery && results.length > shown.length && (
          <a href={`/categories/find?q=${encodeURIComponent(query.trim())}`} className="block rounded-xl px-3 py-3 text-sm font-semibold text-primary hover:bg-slate-50">
            See all {results.length} results
          </a>
        )}
      </div>
    </dialog>
  );
}
