/** Favourites and recently used tools. Kept only in the visitor's own browser. */
export type SavedTool = { slug: string; name: string };

const FAVORITES = "sdt:favorites";
const RECENT = "sdt:recent";
const CHANGED = "sdt:changed";

function read(key: string): SavedTool[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item) => typeof item?.slug === "string" && typeof item?.name === "string");
  } catch {
    return [];
  }
}

function write(key: string, items: SavedTool[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
    window.dispatchEvent(new Event(CHANGED));
  } catch {
    // Storage is full or blocked. These lists are a convenience, so the page works without them.
  }
}

export const getFavorites = () => read(FAVORITES);
export const getRecent = () => read(RECENT);
export const isFavorite = (slug: string) => read(FAVORITES).some((item) => item.slug === slug);

export function toggleFavorite(tool: SavedTool) {
  const others = read(FAVORITES).filter((item) => item.slug !== tool.slug);
  const added = !isFavorite(tool.slug);
  write(FAVORITES, added ? [tool, ...others].slice(0, 24) : others);
  return added;
}

export function rememberVisit(tool: SavedTool) {
  write(RECENT, [tool, ...read(RECENT).filter((item) => item.slug !== tool.slug)].slice(0, 8));
}

export function onSavedToolsChange(listener: () => void) {
  window.addEventListener(CHANGED, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(CHANGED, listener);
    window.removeEventListener("storage", listener);
  };
}
