import { NextResponse } from "next/server";
import { analyze, nextQuestion, finalize } from "@/lib/ai";

export async function POST(req: Request) {
  const b = await req.json();
  try {
    if (b.stage === "analyze")  return NextResponse.json(await analyze(b.idea));
    if (b.stage === "next")     return NextResponse.json(await nextQuestion(b.idea, b.answers, b.remaining));
    if (b.stage === "finalize") return NextResponse.json(await finalize(b.idea, b.extracted, b.answers, b.remaining));
    return NextResponse.json({ error: "bad stage" }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
