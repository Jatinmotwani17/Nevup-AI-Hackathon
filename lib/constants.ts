export const APP_NAME = "NevUp Trader Dashboard";
const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_URL;
export const API_BASE_URL = configuredApiBaseUrl && !configuredApiBaseUrl.includes("localhost:4010")
  ? configuredApiBaseUrl
  : "/api";
export const JWT_SECRET =
  process.env.NEVUP_JWT_SECRET ||
  "97791d4db2aa5f689c3cc39356ce35762f0a73aa70923039d8ef72a2840a1b02";

export const API_RETRY_DELAYS_MS = [600, 1200, 2400] as const;
export const SSE_RETRY_DELAYS_MS = [1000, 2000, 4000, 8000, 16000] as const;

export const HEATMAP_COLORS = {
  empty: "#d7dee3",
  veryLow: "#b7d7ca",
  low: "#8ec6af",
  medium: "#53a383",
  high: "#1f7a57",
} as const;
