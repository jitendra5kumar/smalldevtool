import { API_URL } from "./site";
import { toolsFromSlugs } from "./tools";

/** The tools visitors run most on our server, from real usage counts. Empty when the API does not answer. */
export async function getTrendingTools(limit = 6) {
  try {
    const response = await fetch(`${API_URL}/api/tools/analytics/trending`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) return [];
    const { data } = (await response.json()) as { data?: Array<{ slug?: unknown }> };
    if (!Array.isArray(data)) return [];
    return toolsFromSlugs(data.map((item) => String(item?.slug || ""))).slice(0, limit);
  } catch {
    return [];
  }
}
