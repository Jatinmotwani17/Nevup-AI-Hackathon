export type Mood = "calm" | "anxious" | "greedy" | "fearful" | "neutral";
export type AssetClass = "equity" | "crypto" | "forex";
export type Direction = "long" | "short";
export type TradeStatus = "open" | "closed" | "cancelled";
export type TradeOutcome = "win" | "loss";
export type Granularity = "hourly" | "daily" | "rolling30d";

export interface TradeInput {
  tradeId: string;
  userId: string;
  sessionId: string;
  asset: string;
  assetClass: AssetClass;
  direction: Direction;
  entryPrice: number;
  exitPrice: number | null;
  quantity: number;
  entryAt: string;
  exitAt: string | null;
  status: TradeStatus;
  planAdherence: number | null;
  emotionalState: Mood | null;
  entryRationale: string | null;
}

export interface Trade extends TradeInput {
  outcome: TradeOutcome | null;
  pnl: number | null;
  revengeFlag: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SessionSummary {
  sessionId: string;
  userId: string;
  date: string;
  notes: string | null;
  tradeCount: number;
  winRate: number;
  totalPnl: number;
  trades: Trade[];
}

export interface DebriefInput {
  overallMood: Mood;
  keyMistake: string | null;
  keyLesson: string | null;
  planAdherenceRating: number;
  willReviewTomorrow: boolean;
}

export interface DebriefResponse {
  debriefId: string;
  sessionId: string;
  savedAt: string;
}

export interface BehavioralMetricPoint {
  bucket: string;
  tradeCount: number;
  winRate: number;
  pnl: number;
  avgPlanAdherence: number;
}

export interface BehavioralMetrics {
  userId: string;
  granularity: Granularity;
  from: string;
  to: string;
  planAdherenceScore: number;
  sessionTiltIndex: number;
  winRateByEmotionalState: Record<
    string,
    {
      wins: number;
      losses: number;
      winRate: number;
    }
  >;
  revengeTrades: number;
  overtradingEvents: number;
  timeseries: BehavioralMetricPoint[];
}

export interface DominantPathology {
  pathology:
    | "revenge_trading"
    | "overtrading"
    | "fomo_entries"
    | "plan_non_adherence"
    | "premature_exit"
    | "loss_running"
    | "session_tilt"
    | "time_of_day_bias"
    | "position_sizing_inconsistency";
  confidence: number;
  evidenceSessions: string[];
  evidenceTrades: string[];
}

export interface BehavioralProfile {
  userId: string;
  generatedAt: string;
  dominantPathologies: DominantPathology[];
  strengths: string[];
  peakPerformanceWindow: {
    startHour: number;
    endHour: number;
    winRate: number;
  } | null;
}

export interface ErrorResponse {
  error: string;
  message: string;
  traceId: string;
}

export interface JwtClaims {
  sub: string;
  iat: number;
  exp: number;
  role?: string;
  name?: string;
}

export interface SeedTrader {
  userId: string;
  name: string;
  profile: {
    riskTolerance: string;
    preferredAssets: string[];
    averageSessionDuration: string;
  };
  groundTruthPathologies: string[];
  description: string;
  stats: {
    totalSessions: number;
    totalTrades: number;
    avgPlanAdherence: number;
  };
  sessions: SessionSummary[];
}

export interface SeedDataset {
  meta: {
    version: string;
    generated: string;
    traderCount: number;
    totalSessions: number;
    totalTrades: number;
  };
  traders: SeedTrader[];
}
