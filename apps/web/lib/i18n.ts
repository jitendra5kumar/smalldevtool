import { SITE_URL } from "./site";

/** Languages the site is prepared for. English is the primary language and has no path prefix. */
export const LOCALES = ["en", "hi", "es", "fr", "de", "pt"] as const;
export type Locale = (typeof LOCALES)[number];
export type Translations = Record<string, Partial<Record<Exclude<Locale, "en">, string>>>;

/**
 * Pages that exist in more than one language: English path -> path of each translation.
 *
 * Add an entry only after a person has translated and checked the page and the route is live, e.g.
 *   "/tools/merge-pdf": { es: "/es/tools/unir-pdf" }
 * The hreflang tags of every version and /sitemaps/languages.xml then follow automatically.
 * While this is empty, no hreflang is sent, which is correct for a site in one language.
 */
export const translatedPages: Translations = {};

/** All language versions of a page, whichever version is asked for. Undefined when there is only one. */
export function languageAlternates(path: string, pages: Translations = translatedPages): Record<string, string> | undefined {
  const entry = Object.entries(pages).find(
    ([english, versions]) => english === path || Object.values(versions).includes(path)
  );
  if (!entry || !Object.keys(entry[1]).length) return undefined;

  const [english, versions] = entry;
  const url = (value: string) => `${SITE_URL}${value === "/" ? "" : value}`;
  return {
    en: url(english),
    ...Object.fromEntries(Object.entries(versions).map(([locale, value]) => [locale, url(value as string)])),
    "x-default": url(english)
  };
}
