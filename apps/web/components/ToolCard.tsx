import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ToolSummary, getAudienceCategory } from "@/lib/categories";
import ToolGlyph from "./ToolGlyph";

export default function ToolCard({ tool }: { tool: ToolSummary }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-panel sm:p-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/80 via-secondary/80 to-accent/80 opacity-70" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-3xl transition duration-500 group-hover:scale-110" />

      <div className="relative mb-4 flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
          <ToolGlyph slug={tool.slug} className="h-3.5 w-3.5 text-primary" />
          {getAudienceCategory(tool)}
        </p>
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Tool</span>
      </div>

      <h3 className="relative text-2xl leading-tight text-slate-900">{tool.name}</h3>
      <p className="relative mt-3 min-h-16 text-sm leading-6 text-slate-600">{tool.description}</p>

      <Link
        prefetch={false}
        href={`/tools/${tool.slug}`}
        className="relative mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-900 hover:text-white"
      >
        Open Tool
        <span className="sr-only">: {tool.name}</span>
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </article>
  );
}
