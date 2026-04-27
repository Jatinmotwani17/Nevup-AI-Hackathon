import { NextResponse } from "next/server";
import { getSeedTrader } from "@/lib/seedServer";
import type { BehavioralProfile, DominantPathology } from "@/types/api";

export const runtime = "nodejs";

function buildDominantPathologies(labels: string[]): DominantPathology[] {
  return labels.map((label) => ({
    pathology: label as DominantPathology["pathology"],
    confidence: 0.9,
    evidenceSessions: [],
    evidenceTrades: [],
  }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ userId: string }> },
) {
  const { userId } = await context.params;
  const trader = await getSeedTrader(userId);

  if (!trader) {
    return NextResponse.json({ message: "Trader not found." }, { status: 404 });
  }

  const profile: BehavioralProfile = {
    userId: trader.userId,
    generatedAt: new Date().toISOString(),
    dominantPathologies: buildDominantPathologies(trader.groundTruthPathologies),
    strengths: trader.groundTruthPathologies.length ? [] : ["disciplined entries"],
    peakPerformanceWindow: null,
  };

  return NextResponse.json(profile);
}
