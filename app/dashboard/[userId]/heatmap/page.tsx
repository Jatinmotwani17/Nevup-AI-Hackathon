"use client";

import { use, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { BehavioralHeatmap } from "@/components/heatmap/BehavioralHeatmap";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { useAuth } from "@/hooks/useAuth";
import { useMetrics } from "@/hooks/useMetrics";
import { getSeedTrader } from "@/lib/seed";
import { useEffect, useState } from "react";
import type { SeedTrader } from "@/types/api";

export default function HeatmapPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const { token, login } = useAuth(userId);
  const [trader, setTrader] = useState<SeedTrader | null>(null);
  const [seedError, setSeedError] = useState<string | null>(null);

  const dateRange = useMemo(() => {
    const to = new Date();
    const from = new Date();
    from.setUTCDate(to.getUTCDate() - 90);
    return {
      from: from.toISOString(),
      to: to.toISOString(),
    };
  }, []);

  const { data, loading, error, retry } = useMetrics(userId, token, dateRange.from, dateRange.to, "daily");

  useEffect(() => {
    getSeedTrader(userId)
      .then((result) => {
        setTrader(result);
      })
      .catch((fetchError) => {
        setSeedError(fetchError instanceof Error ? fetchError.message : "Failed to load seed trader data.");
      });
  }, [userId]);

  const sessionIdByDate = useMemo(() => {
    const byDate: Record<string, string> = {};
    for (const session of trader?.sessions || []) {
      byDate[new Date(session.date).toISOString().slice(0, 10)] = session.sessionId;
    }
    return byDate;
  }, [trader]);

  return (
    <main className="min-h-screen pb-10">
      <Header userId={userId} />
      <section className="shell mt-6 grid gap-4 lg:grid-cols-[220px_1fr]">
        <Sidebar userId={userId} />
        <div>
          {!token ? (
            <section className="card mb-4 p-4 fade-up">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Access</p>
              <p className="mt-2 text-sm text-slate-700">Generate a JWT token before fetching metrics.</p>
              <button
                type="button"
                onClick={() => login({ userId, name: trader?.name || "Trader" })}
                className="btn btn-primary mt-3"
              >
                Generate JWT
              </button>
            </section>
          ) : null}

          {seedError ? <ErrorState message={seedError} /> : null}
          {error ? <ErrorState message={error} onRetry={retry} /> : null}
          {loading ? <LoadingState label="Loading behavioral metrics..." /> : null}

          {data && !loading ? (
            <BehavioralHeatmap userId={userId} points={data.timeseries} sessionIdByDate={sessionIdByDate} />
          ) : null}
        </div>
      </section>
    </main>
  );
}
