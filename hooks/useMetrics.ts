"use client";

import { useCallback, useEffect, useState } from "react";
import { getUserMetrics } from "@/lib/api";
import type { BehavioralMetrics, Granularity } from "@/types/api";

export function useMetrics(
  userId: string,
  token: string | null | undefined,
  from: string,
  to: string,
  granularity: Granularity = "daily",
) {
  const [data, setData] = useState<BehavioralMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) {
      setError("Missing auth token.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await getUserMetrics(userId, token, from, to, granularity);
      setData(response);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load metrics.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [from, granularity, to, token, userId]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [load]);

  return {
    data,
    loading,
    error,
    retry: load,
  };
}
