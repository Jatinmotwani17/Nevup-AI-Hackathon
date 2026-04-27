interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <section
      className="card border border-red-200 bg-gradient-to-br from-red-50 to-white p-5"
      role="alert"
      aria-live="assertive"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-400">Alert</p>
      <h2 className="mt-2 text-lg font-semibold text-red-900">{title}</h2>
      <p className="mt-2 text-sm text-red-700">{message}</p>
      {onRetry ? (
        <button
          onClick={onRetry}
          className="btn mt-4 bg-red-600 text-white shadow-[0_12px_24px_rgba(185,28,28,0.25)]"
        >
          Retry
        </button>
      ) : null}
    </section>
  );
}
