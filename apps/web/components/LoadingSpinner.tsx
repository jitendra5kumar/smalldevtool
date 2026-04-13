export default function LoadingSpinner() {
  return (
    <div
      className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex items-center gap-3">
        <span className="loading-orbital" aria-hidden="true">
          <span className="loading-orbital-core" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-800">Generating your result</p>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="loading-dot" />
            <span className="loading-dot" />
            <span className="loading-dot" />
            <span className="text-xs text-slate-500">Almost there</span>
          </div>
        </div>
      </div>
    </div>
  );
}
