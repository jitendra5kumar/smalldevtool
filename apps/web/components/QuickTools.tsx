"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { getFavorites, getRecent, onSavedToolsChange, type SavedTool } from "@/lib/userTools";

/** Popular tasks for new visitors. Favourites and recent tools for people who come back. */
export default function QuickTools({ popular }: { popular: SavedTool[] }) {
  const [favorites, setFavorites] = useState<SavedTool[]>([]);
  const [recent, setRecent] = useState<SavedTool[]>([]);

  useEffect(() => {
    const load = () => {
      setFavorites(getFavorites());
      setRecent(getRecent());
    };
    load();
    return onSavedToolsChange(load);
  }, []);

  const favoriteSlugs = new Set(favorites.map((tool) => tool.slug));
  const own = [...favorites, ...recent.filter((tool) => !favoriteSlugs.has(tool.slug))].slice(0, 6);
  const shown = own.length ? own : popular;

  return (
    // The fixed height keeps the page still when the saved tools replace the popular ones.
    <div className="mt-5 h-[5.5rem] overflow-hidden sm:h-10">
      <ul aria-label={own.length ? "Your tools" : "Popular tasks"} className="flex flex-wrap items-center gap-2">
        <li className="mr-1 text-sm font-semibold text-slate-600">{own.length ? "Your tools" : "Popular"}</li>
        {shown.map((tool) => (
          <li key={tool.slug}>
            <Link
              prefetch={false}
              href={`/tools/${tool.slug}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-ink hover:border-brand"
            >
              {favoriteSlugs.has(tool.slug) && <Star className="h-3.5 w-3.5 fill-brand text-brand" aria-label="Favourite" />}
              {tool.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
