interface EmptyStateProps {
  title?: string;
  message: string;
}

export function EmptyState({ title = "No data yet", message }: EmptyStateProps) {
  return (
    <section className="card p-6 text-center" role="status" aria-live="polite">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-slate-600">{message}</p>
    </section>
  );
}
