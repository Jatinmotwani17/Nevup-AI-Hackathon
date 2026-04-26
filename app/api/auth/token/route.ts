import { NextRequest, NextResponse } from "next/server";
import { createJwtToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      userId?: string;
      name?: string;
      role?: string;
      expHours?: number;
    };

    if (!body.userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const now = Math.floor(Date.now() / 1000);
    const exp = now + 60 * 60 * (body.expHours ?? 24);
    const token = createJwtToken({
      sub: body.userId,
      name: body.name || "Trader",
      role: body.role || "trader",
      iat: now,
      exp,
    });

    return NextResponse.json({ token, expiresAt: exp });
  } catch {
    return NextResponse.json({ error: "Failed to generate token" }, { status: 500 });
  }
}
