import { ToolSummary } from "@/lib/categories";
import ToolCard from "./ToolCard";

type Props = {
  tools: ToolSummary[];
};

export default function ToolGrid({ tools }: Props) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {tools.map((tool) => (
        <ToolCard key={tool.slug} tool={tool} />
      ))}
    </div>
  );
}
