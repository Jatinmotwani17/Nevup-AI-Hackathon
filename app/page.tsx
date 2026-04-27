"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { useAuth } from "@/hooks/useAuth";
import { getSeedTraders } from "@/lib/seed";
import type { SeedTrader } from "@/types/api";

export default function HomePage() {
  const [traders, setTraders] = useState<SeedTrader[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
  const { login, loading: authLoading } = useAuth();

  useEffect(() => {
    async function load() {
      setLoadingData(true);
      setDataError(null);
      try {
        const result = await getSeedTraders();
        setTraders(result);
      } catch (error) {
        setDataError(error instanceof Error ? error.message : "Failed to load trader list.");
      } finally {
        setLoadingData(false);
      }
    }

    load();
  }, []);

  return (
    <main className="min-h-screen pb-10">
      <Header />
      <section className="shell mt-8">
        <div className="card card-strong p-6 fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Starter Kit</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Select Trader</h1>
          <p className="mt-2 text-sm text-slate-600">
            Seed dataset loaded from file. Generate a JWT and open the dashboard.
          </p>
        </div>

        {loadingData ? <LoadingState label="Loading traders from seed dataset..." /> : null}

        {dataError ? (
          <div className="mt-6">
            <ErrorState message={dataError} />
          </div>
        ) : null}

        {!loadingData && !dataError && traders.length === 0 ? (
          <div className="mt-6">
            <EmptyState message="No traders found in seed dataset." />
          </div>
        ) : null}

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {traders.map((trader) => (
            <li key={trader.userId} className="card p-5 fade-up">
              <h2 className="text-lg font-semibold text-slate-900">{trader.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{trader.description}</p>
              <p className="mt-3 text-xs text-slate-500">
                Sessions: {trader.stats.totalSessions} · Trades: {trader.stats.totalTrades}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => login({ userId: trader.userId, name: trader.name })}
                  className="btn btn-outline"
                >
                  Generate JWT
                </button>
                <Link
                  href={`/dashboard/${trader.userId}`}
                  className="btn btn-primary"
                >
                  Open Dashboard
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
