import { readFile } from "node:fs/promises";
import path from "node:path";
import type { SeedDataset, SeedTrader, SessionSummary } from "@/types/api";

const SEED_RELATIVE_PATH = ["public", "data", "nevup_seed_dataset.json"];

async function loadSeedDataset(): Promise<SeedDataset> {
  const filePath = path.join(process.cwd(), ...SEED_RELATIVE_PATH);
  const raw = await readFile(filePath, "utf8");
  return JSON.parse(raw) as SeedDataset;
}

export async function getSeedTraders(): Promise<SeedTrader[]> {
  const dataset = await loadSeedDataset();
  return dataset.traders;
}

export async function getSeedTrader(userId: string): Promise<SeedTrader | null> {
  const traders = await getSeedTraders();
  return traders.find((trader) => trader.userId === userId) || null;
}

export async function getSeedSession(sessionId: string): Promise<SessionSummary | null> {
  const traders = await getSeedTraders();
  for (const trader of traders) {
    const session = trader.sessions.find((item) => item.sessionId === sessionId);
    if (session) {
      return session;
    }
  }
  return null;
}
