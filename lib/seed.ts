import type { SeedDataset, SeedTrader, SessionSummary } from "@/types/api";

const SEED_URL = "/data/nevup_seed_dataset.json";

export async function loadSeedDataset(): Promise<SeedDataset> {
  const response = await fetch(SEED_URL, { cache: "force-cache" });
  if (!response.ok) {
    throw new Error("Failed to load seed dataset.");
  }

  return (await response.json()) as SeedDataset;
}

export async function getSeedTraders(): Promise<SeedTrader[]> {
  const dataset = await loadSeedDataset();
  return dataset.traders;
}

export async function getSeedTrader(userId: string): Promise<SeedTrader | null> {
  const traders = await getSeedTraders();
  return traders.find((trader) => trader.userId === userId) || null;
}

export async function getSeedSession(
  userId: string,
  sessionId: string,
): Promise<SessionSummary | null> {
  const trader = await getSeedTrader(userId);
  if (!trader) {
    return null;
  }

  return trader.sessions.find((session) => session.sessionId === sessionId) || null;
}
