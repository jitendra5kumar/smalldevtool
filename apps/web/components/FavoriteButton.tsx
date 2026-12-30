"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { isFavorite, rememberVisit, toggleFavorite } from "@/lib/userTools";

/** Also records the visit for the "Your tools" row on the homepage. */
export default function FavoriteButton({ slug, name }: { slug: string; name: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    rememberVisit({ slug, name });
    setSaved(isFavorite(slug));
  }, [slug, name]);

  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => setSaved(toggleFavorite({ slug, name }))}
      title="Saved in this browser only"
      className="btn-secondary min-w-[8.5rem]"
    >
      <Star className={`h-4 w-4 ${saved ? "fill-brand text-brand" : ""}`} aria-hidden="true" />
      {saved ? "Saved" : "Save tool"}
    </button>
  );
}
