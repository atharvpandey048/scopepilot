import { NextResponse } from "next/server";
import { analyze, nextQuestion, finalize, type AIResult } from "@/lib/ai";
import type { ScopeLanguage } from "@/lib/types";

function apiResponse<T extends object>(result: AIResult<T>) {
  return NextResponse.json({
    ...result.data,
    ...(result.fallbackMessage ? { fallbackMessage: result.fallbackMessage } : {}),
  });
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const MAX_TRACKED_CLIENTS = 5000;
const rateLimitEntries = new Map<string, { count: number; resetAt: number }>();
let lastRateLimitCleanup = 0;

function getRateLimitRetryAfter(request: Request): number | null {
  const now = Date.now();
  if (now - lastRateLimitCleanup >= 60_000) {
    for (const [clientId, entry] of rateLimitEntries) {
      if (entry.resetAt <= now) rateLimitEntries.delete(clientId);
    }
    lastRateLimitCleanup = now;
  }

  const forwardedIp = request.headers.get("x-real-ip")
    ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  const clientId = forwardedIp || "unknown";
  const entry = rateLimitEntries.get(clientId);

  if (!entry || entry.resetAt <= now) {
    if (rateLimitEntries.size >= MAX_TRACKED_CLIENTS) return 60;
    rateLimitEntries.set(clientId, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return null;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
  }

  entry.count += 1;
  return null;
}

export async function POST(req: Request) {
  const retryAfter = getRateLimitRetryAfter(req);
  if (retryAfter !== null) {
    return NextResponse.json(
      { error: "Too many requests. Please wait before trying again." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  const b = await req.json();
  const language: ScopeLanguage = b.language === "hi" ? "hi" : "en";
  try {
    if (b.stage === "analyze")  return apiResponse(await analyze(b.idea, language));
    if (b.stage === "next")     return apiResponse(await nextQuestion(b.idea, b.answers, b.remaining, language));
    if (b.stage === "finalize") return apiResponse(await finalize(b.idea, b.extracted, b.answers, b.remaining, language));
    return NextResponse.json({ error: "bad stage" }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
