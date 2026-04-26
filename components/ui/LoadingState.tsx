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
      <div className="card flex items-center gap-3 px-4 py-3">
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-teal-700 border-r-transparent"
          aria-hidden
        />
        <p className="font-medium text-slate-700">{label}</p>
      </div>
    </div>
  );
}
