import { NextResponse } from "next/server";
import { getSeedSession } from "@/lib/seedServer";

export const runtime = "nodejs";

export async function POST(
  _request: Request,
  context: { params: Promise<{ sessionId: string }> },
) {
  const { sessionId } = await context.params;
  const session = await getSeedSession(sessionId);

  if (!session) {
    return NextResponse.json({ message: "Session not found." }, { status: 404 });
  }

  return NextResponse.json({
    debriefId: `debrief-${sessionId}`,
    sessionId,
    savedAt: new Date().toISOString(),
  });
}
