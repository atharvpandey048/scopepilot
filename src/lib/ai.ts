import { GoogleGenAI } from "@google/genai";

const MODEL = "gemini-3.5-flash-lite";

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing. Add it to .env.local and restart the server.");
  }
  return new GoogleGenAI({ apiKey });
}

async function json<T>(system: string, user: string): Promise<T> {
  const response = await getClient().models.generateContent({
    model: MODEL,
    contents: user,
    config: {
      systemInstruction: system + "\nReply with valid JSON only.",
      responseMimeType: "application/json",
    },
  });
  const text = response.text?.trim();
  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  try {
    return JSON.parse(text) as T;
  } catch (error) {
    throw new Error("Gemini returned invalid JSON.", { cause: error });
  }
}

export const analyze = (idea: string) => json(
  "You are a requirements engineer. Return {extracted:string[], missing:[{id,topic,question,why,impact:'high|medium|low',options:string[]}]}. For each decision, write a concise why string explaining why the answer matters to the project. Sort missing by impact, highest first.",
  idea);

export const nextQuestion = (idea: string, answers: unknown[], remaining: unknown[]) => json(
  "Given the idea, the answers so far and the remaining decisions, choose the single most valuable next question, and drop any decision already answered or made irrelevant. Return {next: Decision|null, remaining: Decision[]}; every Decision must include id, topic, question, why, impact ('high'|'medium'|'low'), and options. Preserve each decision's why string, and provide a concise why explaining why the answer matters if one is missing.",
  JSON.stringify({ idea, answers, remaining }));

export const finalize = (idea: string, extracted: string[], answers: unknown[], remaining: unknown[]) => json(
  "Produce a project scope as {summary, goals[], features:[{name,description,priority}], outOfScope[], assumptions[], risks[], deliverables[], suggestedPhases[]}.",
  JSON.stringify({ idea, extracted, answers, remaining }));
