import Link from "next/link";
import type { ToolSummary } from "@/lib/categories";
import ToolGlyph from "./ToolGlyph";

export default function ToolCard({ tool }: { tool: ToolSummary }) {
  return (
    <Link
      prefetch={false}
      href={`/tools/${tool.slug}`}
      className="group flex h-full items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand"
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-primary transition-colors group-hover:bg-brand group-hover:text-ink">
        <ToolGlyph slug={tool.slug} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-ink">{tool.name}</span>
        <span className="mt-1 block text-sm leading-6 text-slate-600">{tool.description}</span>
      </span>
    </Link>
  );
}
