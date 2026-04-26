import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@/lib/constants";
import type { JwtClaims } from "@/types/api";

function toBase64(input: string): string {
  const encoded =
    typeof window === "undefined"
      ? Buffer.from(input, "utf8").toString("base64")
      : window.btoa(unescape(encodeURIComponent(input)));

  return encoded
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function fromBase64(input: string): string {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4 || 4)) % 4);

  if (typeof window === "undefined") {
    return Buffer.from(padded, "base64").toString("utf8");
  }

  return decodeURIComponent(escape(window.atob(padded)));
}

export function createJwtToken(
  claims: Omit<JwtClaims, "iat" | "exp"> & Partial<Pick<JwtClaims, "iat" | "exp">>,
  secret = JWT_SECRET,
): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: JwtClaims = {
    iat: claims.iat ?? now,
    exp: claims.exp ?? now + 60 * 60 * 24,
    sub: claims.sub,
    role: claims.role,
    name: claims.name,
  };

  return jwt.sign(payload, secret, { algorithm: "HS256" });
}

export function decodeJwtPayload(token: string): JwtClaims | null {
  const parts = token.split(".");
  if (parts.length !== 3) {
    return null;
  }

  try {
    const decoded = fromBase64(parts[1]);
    return JSON.parse(decoded) as JwtClaims;
  } catch {
    return null;
  }
}

export function isTokenActive(token: string): boolean {
  const payload = decodeJwtPayload(token);
  if (!payload?.exp) {
    return false;
  }

  return payload.exp > Math.floor(Date.now() / 1000);
}

export function isTenantAllowed(token: string, userId: string): boolean {
  const payload = decodeJwtPayload(token);
  return payload?.sub === userId;
}

export function buildUnsignedToken(claims: JwtClaims): string {
  const header = toBase64(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = toBase64(JSON.stringify(claims));
  return `${header}.${payload}`;
}
