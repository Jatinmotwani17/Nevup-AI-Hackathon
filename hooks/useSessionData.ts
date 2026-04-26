"use client";

import { useCallback, useEffect, useState } from "react";
import { getSession } from "@/lib/api";
import type { SessionSummary } from "@/types/api";

export function useSessionData(sessionId: string, token?: string | null) {
  const [data, setData] = useState<SessionSummary | null>(null);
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
      const response = await getSession(sessionId, token);
      setData(response);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load session.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [sessionId, token]);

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
