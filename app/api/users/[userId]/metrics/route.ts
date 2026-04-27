import { NextResponse } from "next/server";
import { getSeedTrader } from "@/lib/seedServer";
import type { BehavioralMetricPoint, BehavioralMetrics, Granularity } from "@/types/api";

export const runtime = "nodejs";

function toDateOnly(date: string): string {
  return new Date(date).toISOString().slice(0, 10);
}

function summarizeTrade(trade: { outcome: string | null; pnl: number | null; planAdherence: number | null }) {
  const win = trade.outcome === "win" ? 1 : 0;
  return {
    win,
    loss: trade.outcome === "loss" ? 1 : 0,
    pnl: trade.pnl ?? 0,
    adherence: trade.planAdherence ?? 0,
  };
}

export async function GET(
  request: Request,
  context: { params: Promise<{ userId: string }> },
) {
  const { userId } = await context.params;
  const trader = await getSeedTrader(userId);

  if (!trader) {
    return NextResponse.json({ message: "Trader not found." }, { status: 404 });
  }

  const url = new URL(request.url);
  const from = url.searchParams.get("from") || trader.sessions[0]?.date || new Date().toISOString();
  const to = url.searchParams.get("to") || new Date().toISOString();
  const granularity = (url.searchParams.get("granularity") || "daily") as Granularity;

  const points: BehavioralMetricPoint[] = trader.sessions.map((session) => {
    const totals = session.trades.reduce(
      (acc, trade) => {
        const summary = summarizeTrade(trade);
        acc.wins += summary.win;
        acc.losses += summary.loss;
        acc.pnl += summary.pnl;
        acc.adherenceSum += summary.adherence;
        acc.count += 1;
        return acc;
      },
      { wins: 0, losses: 0, pnl: 0, adherenceSum: 0, count: 0 },
    );

    const winRate = totals.count ? totals.wins / totals.count : 0;
    const avgPlanAdherence = totals.count ? totals.adherenceSum / totals.count : 0;

    return {
      bucket: toDateOnly(session.date),
      tradeCount: session.tradeCount,
      winRate,
      pnl: totals.pnl,
      avgPlanAdherence,
    };
  });

  const planAdherenceScore = points.length
    ? points.reduce((sum, item) => sum + item.avgPlanAdherence, 0) / points.length
    : 0;

  const metrics: BehavioralMetrics = {
    userId: trader.userId,
    granularity,
    from,
    to,
    planAdherenceScore,
    sessionTiltIndex: 0.2,
    winRateByEmotionalState: {
      calm: { wins: 0, losses: 0, winRate: 0 },
      anxious: { wins: 0, losses: 0, winRate: 0 },
      greedy: { wins: 0, losses: 0, winRate: 0 },
      fearful: { wins: 0, losses: 0, winRate: 0 },
      neutral: { wins: 0, losses: 0, winRate: 0 },
    },
    revengeTrades: 0,
    overtradingEvents: 0,
    timeseries: points,
  };

  return NextResponse.json(metrics);
}
