interface LoadingStateProps {
  label?: string;
  fullScreen?: boolean;
}

export function LoadingState({ label = "Loading...", fullScreen = false }: LoadingStateProps) {
  return (
    <div
      className={fullScreen ? "grid min-h-screen place-items-center" : "grid min-h-[200px] place-items-center"}
      role="status"
      aria-live="polite"
    >
      <div className="card flex items-center gap-3 px-5 py-3">
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-600 border-r-transparent"
          aria-hidden
        />
        <p className="text-sm font-semibold text-slate-700">{label}</p>
      </div>
    </div>
  );
}
