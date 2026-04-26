import type { SessionSummary } from "@/types/api";

interface Step1TradeReplayProps {
  session: SessionSummary;
}

export function Step1TradeReplay({ session }: Step1TradeReplayProps) {
  return (
    <section>
      <h2 className="text-xl font-bold">Step 1: Trade Replay</h2>
      <p className="mt-2 text-sm text-slate-600">Review what happened in this session before debriefing.</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <article className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Trades</p>
          <p className="text-lg font-semibold">{session.tradeCount}</p>
        </article>
        <article className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Win Rate</p>
          <p className="text-lg font-semibold">{(session.winRate * 100).toFixed(0)}%</p>
        </article>
        <article className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Total PnL</p>
          <p className="text-lg font-semibold">${session.totalPnl.toFixed(2)}</p>
        </article>
      </div>

      <ul className="mt-4 max-h-64 space-y-2 overflow-y-auto rounded-lg border border-slate-200 p-3">
        {session.trades.map((trade) => (
          <li key={trade.tradeId} className="rounded-md bg-white p-3 text-sm">
            <p className="font-semibold">
              {trade.asset} · {trade.direction.toUpperCase()} · {trade.status}
            </p>
            <p className="text-slate-600">
              Emotion: {trade.emotionalState || "n/a"} | Plan: {trade.planAdherence || "n/a"}/5 | PnL:
              {" "}${trade.pnl?.toFixed(2) || "0.00"}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
