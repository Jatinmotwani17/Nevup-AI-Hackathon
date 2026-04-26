"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { DebriefWizard } from "@/components/debrief/DebriefWizard";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { useAuth } from "@/hooks/useAuth";
import { useSessionData } from "@/hooks/useSessionData";
import { getSeedSession } from "@/lib/seed";
import type { SessionSummary } from "@/types/api";

export default function DebriefPage() {
  const params = useParams();
  const userId = params?.userId as string;
  const sessionId = params?.sessionId as string;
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
            <section className="card p-4">
              <p className="text-sm text-slate-700">Generate JWT before debrief submission and coaching stream.</p>
              <button
                type="button"
                onClick={() => login({ userId, name: "Trader" })}
                className="mt-3 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white"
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
