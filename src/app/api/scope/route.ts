import { NextResponse } from "next/server";
import { analyze, nextQuestion, finalize, type AIResult } from "@/lib/ai";

function apiResponse<T extends object>(result: AIResult<T>) {
  return NextResponse.json({
    ...result.data,
    ...(result.fallbackMessage ? { fallbackMessage: result.fallbackMessage } : {}),
  });
}

export async function POST(req: Request) {
  const b = await req.json();
  try {
    if (b.stage === "analyze")  return apiResponse(await analyze(b.idea));
    if (b.stage === "next")     return apiResponse(await nextQuestion(b.idea, b.answers, b.remaining));
    if (b.stage === "finalize") return apiResponse(await finalize(b.idea, b.extracted, b.answers, b.remaining));
    return NextResponse.json({ error: "bad stage" }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
