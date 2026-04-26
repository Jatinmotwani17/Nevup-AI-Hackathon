"use client";

import { useSSE } from "@/hooks/useSSE";
import { ErrorState } from "@/components/ui/ErrorState";

interface CoachingPanelProps {
  sessionId: string;
  token: string;
}

export function CoachingPanel({ sessionId, token }: CoachingPanelProps) {
  const { message, isStreaming, isReconnecting, error, retryNow } = useSSE({
    sessionId,
    token,
    autoStart: true,
  });

  if (error) {
    return (
      <ErrorState
        title="Coaching stream unavailable"
        message={error}
        onRetry={retryNow}
      />
    );
  }

  return (
    <section className="card p-5" aria-live="polite">
      <h3 className="text-lg font-bold text-slate-900">AI Coaching</h3>
      {isReconnecting ? (
        <p className="mt-2 text-sm font-semibold text-amber-700">Reconnecting to stream...</p>
      ) : null}
      <p className="mt-3 min-h-[96px] rounded-lg bg-slate-50 p-4 leading-7 text-slate-800">
        {message || (isStreaming ? "Loading coaching message..." : "No coaching stream yet.")}
      </p>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={retryNow}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
        >
          Retry Stream
        </button>
        <span className="text-xs text-slate-500">Stream events: token and done</span>
      </div>
    </section>
  );
}
