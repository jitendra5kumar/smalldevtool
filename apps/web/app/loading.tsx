export default function Loading() {
  return (
    <div className="flex min-h-[44vh] items-center justify-center">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-md">
        <div className="mb-4 flex items-center gap-3">
          <span className="loading-orbital" aria-hidden="true">
            <span className="loading-orbital-core" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">Preparing your workspace</p>
            <p className="text-xs text-slate-500">Fetching tools and interface blocks</p>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="loading-skeleton h-3.5 w-2/3 rounded-full" />
          <div className="loading-skeleton h-3.5 w-full rounded-full" />
          <div className="loading-skeleton h-3.5 w-5/6 rounded-full" />
          <div className="loading-skeleton mt-4 h-28 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
