"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SSE_RETRY_DELAYS_MS } from "@/lib/constants";

interface UseSSEOptions {
  sessionId: string;
  token?: string | null;
  autoStart?: boolean;
}

export function useSSE({ sessionId, token, autoStart = true }: UseSSEOptions) {
  const sourceRef = useRef<EventSource | null>(null);
  const connectRef = useRef<() => void>(() => undefined);
  const retriesRef = useRef(0);
  const [message, setMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearSource = useCallback(() => {
    if (sourceRef.current) {
      sourceRef.current.close();
      sourceRef.current = null;
    }
  }, []);

  const connect = useCallback(() => {
    if (!token) {
      setError("Missing auth token for coaching stream.");
      return;
    }

    clearSource();
    const streamUrl = `/api/sessions/${sessionId}/coaching?token=${encodeURIComponent(token)}`;
    const source = new EventSource(streamUrl);
    sourceRef.current = source;

    setIsStreaming(true);
    setError(null);

    source.addEventListener("token", (event) => {
      const parsed = JSON.parse((event as MessageEvent).data) as { token?: string };
      if (parsed.token) {
        setMessage((prev) => prev + parsed.token);
      }
    });

    source.addEventListener("done", () => {
      setIsStreaming(false);
      setIsReconnecting(false);
      retriesRef.current = 0;
      clearSource();
    });

    source.onerror = () => {
      clearSource();
      setIsStreaming(false);

      if (retriesRef.current >= SSE_RETRY_DELAYS_MS.length) {
        setError("Coaching stream disconnected after maximum retries.");
        setIsReconnecting(false);
        return;
      }

      const delay = SSE_RETRY_DELAYS_MS[retriesRef.current];
      retriesRef.current += 1;
      setIsReconnecting(true);
      window.setTimeout(() => {
        connectRef.current();
      }, delay);
    };
  }, [clearSource, sessionId, token]);

  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

  const retryNow = useCallback(() => {
    retriesRef.current = 0;
    setMessage("");
    setError(null);
    setIsReconnecting(false);
    connect();
  }, [connect]);

  useEffect(() => {
    if (!autoStart) {
      return;
    }

    const timer = window.setTimeout(() => {
      connect();
    }, 0);

    return () => {
      window.clearTimeout(timer);
      clearSource();
    };
  }, [autoStart, clearSource, connect]);

  return {
    message,
    isStreaming,
    isReconnecting,
    error,
    retryNow,
  };
}
