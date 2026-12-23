import { NextResponse } from "next/server";
import { pickSignUp, TRAINING_API_DEFAULT } from "@/lib/training";

// Passes Youth Training sign-ups to the NBBL back office, which holds the slots and enforces the limits.
export const dynamic = "force-dynamic";

const apiUrl = () => process.env.TRAINING_API_URL?.trim() || TRAINING_API_DEFAULT;
const UNAVAILABLE =
  "Sign-up isn't available right now. Please try again in a few minutes or email members@nobackboard.com.";

async function callBackOffice(init?: RequestInit) {
  try {
    const response = await fetch(apiUrl(), {
      ...init,
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(12_000),
    });
    const data = (await response.json()) as { error?: string };
    if (response.status >= 500) throw new Error(`Back office answered ${response.status}`);
    return NextResponse.json(data, { status: response.status, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    // Never log the request: it holds a child's details.
    console.error("[NBBL Training] Back office call failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: UNAVAILABLE }, { status: 503 });
  }
}

export async function GET() {
  return callBackOffice();
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const fields = body as Record<string, unknown>;
  if (fields.botCheck) return NextResponse.json({ error: UNAVAILABLE }, { status: 400 });
  if (fields.guardian !== true) {
    return NextResponse.json({ error: "Please confirm the waiver statement." }, { status: 422 });
  }
  return callBackOffice({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pickSignUp(fields)),
  });
}
