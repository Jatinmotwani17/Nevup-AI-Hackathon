interface EmptyStateProps {
  title?: string;
  message: string;
}

export function EmptyState({ title = "No data yet", message }: EmptyStateProps) {
  return (
    <section className="card p-6 text-center fade-up" role="status" aria-live="polite">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Status</p>
      <h2 className="mt-2 text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">{message}</p>
    </section>
  );
}
