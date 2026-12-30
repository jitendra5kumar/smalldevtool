import type { ToolSummary } from "@/lib/categories";
import ToolCard from "./ToolCard";

export default function ToolGrid({ tools }: { tools: ToolSummary[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((tool) => (
        <li key={tool.slug}>
          <ToolCard tool={tool} />
        </li>
      ))}
    </ul>
  );
}
