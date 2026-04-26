"use client";

import { useCallback, useMemo, useState } from "react";
import { decodeJwtPayload, isTenantAllowed, isTokenActive } from "@/lib/auth";

const TOKEN_KEY = "nevup.auth.token";

interface LoginInput {
  userId: string;
  name: string;
}

export function useAuth(userId?: string) {
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }

    const saved = window.localStorage.getItem(TOKEN_KEY);
    if (!saved || !isTokenActive(saved)) {
      window.localStorage.removeItem(TOKEN_KEY);
      return null;
    }

    return saved;
  });
  const [loading, setLoading] = useState(false);

  const login = useCallback(async ({ userId: sub, name }: LoginInput) => {
    setLoading(true);
    try {
      const response = await fetch("/api/auth/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: sub, name }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate auth token.");
      }

      const data = (await response.json()) as { token: string };
      window.localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      return data.token;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }, []);

  const tenantToken = useMemo(() => {
    if (!token) {
      return null;
    }

    if (userId && !isTenantAllowed(token, userId)) {
      return null;
    }

    return token;
  }, [token, userId]);

  const claims = useMemo(() => (tenantToken ? decodeJwtPayload(tenantToken) : null), [tenantToken]);

  return {
    token: tenantToken,
    claims,
    loading,
    isAuthenticated: Boolean(tenantToken),
    login,
    logout,
  };
}
