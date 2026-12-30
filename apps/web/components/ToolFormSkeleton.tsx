/** Placeholder with roughly the height of a tool form, so the page does not jump when the form loads. */
export default function ToolFormSkeleton() {
  return (
    <div className="space-y-4 rounded-xl border border-slate-200 p-5 sm:p-6" role="status" aria-label="Loading the tool">
      <div className="loading-skeleton h-4 w-32 rounded" />
      <div className="loading-skeleton h-40 rounded-lg" />
      <div className="loading-skeleton h-11 w-36 rounded-lg" />
    </div>
  );
}
