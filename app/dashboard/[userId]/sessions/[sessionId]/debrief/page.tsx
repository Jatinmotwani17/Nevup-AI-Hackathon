"use client";

import { use, useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { DebriefWizard } from "@/components/debrief/DebriefWizard";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { useAuth } from "@/hooks/useAuth";
import { useSessionData } from "@/hooks/useSessionData";
import { getSeedSession } from "@/lib/seed";
import type { SessionSummary } from "@/types/api";

export default function DebriefPage({
  params,
}: {
  params: Promise<{ userId: string; sessionId: string }>;
}) {
  const { userId, sessionId } = use(params);
  const { token, login } = useAuth(userId);
  const { data, loading, error, retry } = useSessionData(sessionId, token);
  const [fallbackSession, setFallbackSession] = useState<SessionSummary | null>(null);

  useEffect(() => {
    getSeedSession(userId, sessionId)
      .then((session) => {
        setFallbackSession(session);
      })
      .catch(() => {
        setFallbackSession(null);
      });
  }, [sessionId, userId]);

  const session = data || fallbackSession;

  return (
    <main className="min-h-screen pb-10">
      <Header userId={userId} />
      <section className="shell mt-6 grid gap-4 lg:grid-cols-[220px_1fr]">
        <Sidebar userId={userId} />
        <div className="space-y-4">
          {!token ? (
            <section className="card p-4 fade-up">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Access</p>
              <p className="mt-2 text-sm text-slate-700">Generate JWT before debrief submission and coaching stream.</p>
              <button
                type="button"
                onClick={() => login({ userId, name: "Trader" })}
                className="btn btn-primary mt-3"
              >
                Generate JWT
              </button>
            </section>
          ) : null}

          {loading ? <LoadingState label="Loading session details..." /> : null}
          {error ? <ErrorState message={error} onRetry={retry} /> : null}

          {session && token ? <DebriefWizard userId={userId} session={session} token={token} /> : null}
        </div>
      </section>
    </main>
  );
}
