import { Sparkles } from "lucide-react";

/** Same mark as the favicon and /logo.png. */
export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-lg font-bold tracking-tight ${inverted ? "text-white" : "text-ink"}`}>
      <span
        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${inverted ? "bg-brand text-ink" : "bg-ink text-white"}`}
      >
        <Sparkles className="h-5 w-5" aria-hidden="true" />
      </span>
      SmallDevTool
    </span>
  );
}
