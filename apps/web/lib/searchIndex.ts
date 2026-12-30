import toolConfigJson from "@tools/shared/toolsConfig.json";
import type { ToolSummary } from "./categories";
import { searchTools } from "./toolSearch";

/** Load this file on demand: it brings the whole tool list into the browser. */
export const searchableTools: ToolSummary[] = toolConfigJson.map(({ slug, name, description }) => ({ slug, name, description }));

export function findTools(query: string, limit = 8) {
  const { results, exact } = searchTools(searchableTools, query);
  return { shown: results.slice(0, limit), total: results.length, exact };
}
