import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import { API_BASE_URL, API_RETRY_DELAYS_MS } from "@/lib/constants";
import type {
  BehavioralMetrics,
  BehavioralProfile,
  DebriefInput,
  DebriefResponse,
  ErrorResponse,
  Granularity,
  SessionSummary,
} from "@/types/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export class ApiRequestError extends Error {
  readonly status?: number;
  readonly traceId?: string;

  constructor(message: string, status?: number, traceId?: string) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.traceId = traceId;
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function shouldRetry(error: AxiosError): boolean {
  if (!error.response) {
    return true;
  }

  const status = error.response.status;
  return status >= 500 || status === 429;
}

function toApiError(error: unknown): ApiRequestError {
  if (!axios.isAxiosError(error)) {
    return new ApiRequestError("Unexpected API error.");
  }

  const responseData = error.response?.data as ErrorResponse | undefined;
  const message = responseData?.message || error.message || "Request failed.";
  return new ApiRequestError(message, error.response?.status, responseData?.traceId);
}

export async function requestWithRetry<T>(
  config: AxiosRequestConfig,
  token?: string,
  retries = API_RETRY_DELAYS_MS.length,
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await api.request<T>({
        ...config,
        headers: {
          ...(config.headers || {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });

      return response.data;
    } catch (error) {
      lastError = error;
      if (!axios.isAxiosError(error) || !shouldRetry(error) || attempt === retries) {
        throw toApiError(error);
      }

      await wait(API_RETRY_DELAYS_MS[Math.min(attempt, API_RETRY_DELAYS_MS.length - 1)]);
    }
  }

  throw toApiError(lastError);
}

export async function getSession(sessionId: string, token: string): Promise<SessionSummary> {
  return requestWithRetry<SessionSummary>({
    method: "GET",
    url: `/sessions/${sessionId}`,
  }, token);
}

export async function submitDebrief(
  sessionId: string,
  payload: DebriefInput,
  token: string,
): Promise<DebriefResponse> {
  return requestWithRetry<DebriefResponse>(
    {
      method: "POST",
      url: `/sessions/${sessionId}/debrief`,
      data: payload,
    },
    token,
  );
}

export async function getUserMetrics(
  userId: string,
  token: string,
  from: string,
  to: string,
  granularity: Granularity,
): Promise<BehavioralMetrics> {
  return requestWithRetry<BehavioralMetrics>(
    {
      method: "GET",
      url: `/users/${userId}/metrics`,
      params: { from, to, granularity },
    },
    token,
  );
}

export async function getUserProfile(userId: string, token: string): Promise<BehavioralProfile> {
  return requestWithRetry<BehavioralProfile>(
    {
      method: "GET",
      url: `/users/${userId}/profile`,
    },
    token,
  );
}
