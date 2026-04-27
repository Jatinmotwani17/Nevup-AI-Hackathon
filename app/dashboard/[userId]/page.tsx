"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { useAuth } from "@/hooks/useAuth";
import { getUserProfile } from "@/lib/api";
import { getSeedTrader } from "@/lib/seed";
import type { BehavioralProfile, SeedTrader } from "@/types/api";

export default function DashboardPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const [trader, setTrader] = useState<SeedTrader | null>(null);
  const [profile, setProfile] = useState<BehavioralProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { token, isAuthenticated, login } = useAuth(userId);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const seeded = await getSeedTrader(userId);
        setTrader(seeded);

        if (!seeded) {
          setError("Trader not found in seed dataset.");
          return;
        }

        if (!token) {
          return;
        }

        const apiProfile = await getUserProfile(userId, token);
        setProfile(apiProfile);
      } catch (fetchError) {
        setError(fetchError instanceof Error ? fetchError.message : "Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [token, userId]);

  if (loading) {
    return <LoadingState label="Loading trader dashboard..." fullScreen />;
  }

  return (
    <main className="min-h-screen pb-10">
      <Header userId={userId} />
      <section className="shell mt-6 grid gap-4 lg:grid-cols-[220px_1fr]">
        <Sidebar userId={userId} />

        <div className="space-y-4">
          {!isAuthenticated ? (
            <section className="card p-5 fade-up">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Access</p>
              <h2 className="mt-2 text-lg font-semibold text-slate-900">Authentication required</h2>
              <p className="mt-2 text-sm text-slate-600">
                Generate a JWT for this trader to call protected endpoints.
              </p>
              <button
                type="button"
                onClick={() =>
                  login({ userId, name: trader?.name || "Trader" }).catch(() => {
                    setError("Failed to generate token.");
                  })
                }
                className="btn btn-primary mt-4"
              >
                Generate JWT
              </button>
            </section>
          ) : null}

          {error ? <ErrorState message={error} /> : null}

          {trader ? (
            <section className="card card-strong p-5 fade-up">
              <h1 className="text-2xl font-semibold text-slate-900">{trader.name}</h1>
              <p className="mt-2 text-sm text-slate-600">{trader.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {trader.groundTruthPathologies.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <article className="stat-card">
                  <p className="text-xs text-slate-500">Sessions</p>
                  <p className="text-xl font-semibold">{trader.stats.totalSessions}</p>
                </article>
                <article className="stat-card">
                  <p className="text-xs text-slate-500">Trades</p>
                  <p className="text-xl font-semibold">{trader.stats.totalTrades}</p>
                </article>
                <article className="stat-card">
                  <p className="text-xs text-slate-500">Avg Adherence</p>
                  <p className="text-xl font-semibold">{trader.stats.avgPlanAdherence.toFixed(1)}/5</p>
                </article>
              </div>

              {profile ? (
                <div className="mt-4 rounded-lg border border-slate-200 bg-white/70 p-3">
                  <h2 className="text-sm font-semibold text-slate-900">API Behavioral Profile</h2>
                  <p className="mt-1 text-sm text-slate-600">Strengths: {profile.strengths.join(", ") || "N/A"}</p>
                </div>
              ) : null}
            </section>
          ) : (
            <EmptyState message="No trader details available." />
          )}

          {trader ? (
            <section className="card p-5 fade-up">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Recent Sessions</h2>
                <Link
                  href={`/dashboard/${userId}/heatmap`}
                  className="btn btn-outline"
                >
                  Open Heatmap
                </Link>
              </div>

              <ul className="mt-4 space-y-3">
                {trader.sessions.slice(0, 8).map((session) => (
                  <li key={session.sessionId} className="rounded-lg border border-slate-200 bg-white/70 p-4">
                    <p className="font-semibold text-slate-900">{new Date(session.date).toLocaleString()}</p>
                    <p className="mt-1 text-sm text-slate-600">
                      Trades: {session.tradeCount} · Win Rate: {(session.winRate * 100).toFixed(0)}% · PnL: ${session.totalPnl.toFixed(2)}
                    </p>
                    <Link
                      href={`/dashboard/${userId}/sessions/${session.sessionId}/debrief`}
                      className="btn btn-primary mt-3"
                    >
                      Start Debrief
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </section>
    </main>
  );
}
