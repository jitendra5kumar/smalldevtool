export default function LoadingSpinner() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-4" role="status">
      <span className="loading-ring" aria-hidden="true" />
      <p className="text-sm font-semibold text-ink">Working on it…</p>
    </div>
  );
}
