"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { getCategoryBySlug, getPrimaryCategoryForTool } from "@/lib/categories";
import ToolGlyph from "./ToolGlyph";

type SearchModule = typeof import("@/lib/searchIndex");

/** Marks the words of the query where they start a word of the name. */
function Highlight({ text, query }: { text: string; query: string }) {
  const words = query.trim().split(/\s+/).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`\\b(${words.join("|")})`, "gi"));
  return (
    <>
      {parts.map((part, position) =>
        position % 2 ? (
          <mark key={position} className="rounded-sm bg-brand-line text-ink">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
}

/** Universal search. It is a normal form, so it also works before JavaScript has loaded. */
export default function HeroSearch({ total }: { total: number }) {
  const router = useRouter();
  const boxRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [index, setIndex] = useState<SearchModule | null>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  function load() {
    if (!index) void import("@/lib/searchIndex").then(setIndex);
  }

  const found = index && query.trim() ? index.findTools(query, 8) : null;
  const shown = found?.shown || [];
  const visible = open && Boolean(found);

  const activeSlug = visible ? shown[active]?.slug : undefined;
  useEffect(() => {
    // Scrolls only the list, so that the page stays where it is.
    const item = activeSlug ? document.getElementById(`hero-${activeSlug}`) : null;
    const list = item?.parentElement;
    if (!item || !list) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 8;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight + 8;
  }, [activeSlug]);

  // On a phone the keyboard covers the results unless the box moves to the top.
  function makeRoom() {
    if (window.matchMedia("(max-width: 639px)").matches) boxRef.current?.scrollIntoView({ block: "start" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") setOpen(false);
    if (!visible || !shown.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => (value + (event.key === "ArrowDown" ? 1 : shown.length - 1)) % shown.length);
    } else if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      router.push(`/tools/${shown[active].slug}`);
    }
  }

  return (
    <form
      ref={boxRef}
      action="/categories/find"
      method="get"
      role="search"
      className="relative"
      onBlur={(event) => {
        if (!boxRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <div className="flex items-center gap-2 rounded-2xl border-2 border-gray-300 bg-white p-1.5 pl-4 transition-shadow focus-within:border-brand focus-within:ring-4 focus-within:ring-brand-line/60 sm:p-2 sm:pl-5">
        <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          name="q"
          role="combobox"
          aria-label={`Search ${total} tools`}
          aria-expanded={visible}
          aria-controls="hero-search-results"
          aria-autocomplete="list"
          aria-activedescendant={visible && shown[active] ? `hero-${shown[active].slug}` : undefined}
          autoComplete="off"
          spellCheck={false}
          value={query}
          onFocus={() => {
            load();
            setOpen(true);
          }}
          onChange={(event) => {
            load();
            if (!query) makeRoom();
            setQuery(event.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          placeholder="What do you need?"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-ink !outline-none [&::-webkit-search-cancel-button]:hidden placeholder:text-slate-500 sm:text-lg"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="inline-flex h-11 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        <button type="submit" className="btn-primary shrink-0">
          Search
        </button>
      </div>

      {visible && (
        <div
          // Keeps the focus in the field. Otherwise Safari closes the list before the click arrives.
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-30 mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-panel"
        >
          <p role="status" className="border-b border-slate-200 px-5 py-2.5 text-sm text-slate-600">
            {!shown.length
              ? `No tool found for "${query.trim()}". Try a simpler word, such as pdf or photo.`
              : found?.exact
                ? `${found.total} ${found.total === 1 ? "tool" : "tools"} found`
                : "No exact match. These are the closest tools."}
          </p>
          <ul
            id="hero-search-results"
            role="listbox"
            aria-label="Tools"
            className={`relative max-h-[45dvh] sm:max-h-[clamp(13rem,calc(100dvh-36rem),26rem)] overflow-y-auto overscroll-contain ${shown.length ? "p-2" : ""}`}
          >
            {shown.map((tool, position) => (
              <li key={tool.slug} id={`hero-${tool.slug}`} role="option" aria-selected={position === active}>
                <Link
                  prefetch={false}
                  href={`/tools/${tool.slug}`}
                  tabIndex={-1}
                  onMouseMove={() => setActive(position)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${position === active ? "bg-brand-soft" : ""}`}
                >
                  <ToolGlyph slug={tool.slug} className="h-5 w-5 shrink-0 text-primary" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink">
                      <Highlight text={tool.name} query={query} />
                    </span>
                    <span className="block truncate text-sm text-slate-600">{tool.description}</span>
                  </span>
                  <span className="hidden shrink-0 text-sm text-slate-600 sm:block">
                    {getCategoryBySlug(getPrimaryCategoryForTool(tool))?.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {(!shown.length || (found && found.total > shown.length)) && (
            <Link
              prefetch={false}
              href={shown.length ? `/categories/find?q=${encodeURIComponent(query.trim())}` : "/categories"}
              className="flex min-h-12 items-center gap-1.5 border-t border-slate-200 px-5 text-sm font-semibold text-primary hover:underline"
            >
              {shown.length ? `See all ${found?.total} tools` : `Browse all ${total} tools`}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </form>
  );
}
