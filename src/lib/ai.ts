import { GoogleGenAI } from "@google/genai";
import type { Answer, Decision, ScopeDocument, ScopeLanguage } from "@/lib/types";
import {
  createDemoScope,
  getDemoAnalysis,
  getDemoNextQuestion,
  getAIFallbackNotice,
} from "@/lib/demo";

const MODEL = "gemini-3.5-flash-lite";
const MAX_ATTEMPTS = 2;
const RETRY_DELAY_MS = 1000;

export type AIResult<T> = {
  data: T;
  fallbackMessage?: string;
};

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing. Add it to .env.local and restart the server.");
  }
  return new GoogleGenAI({ apiKey });
}

function languageInstruction(language: ScopeLanguage) {
  return language === "hi"
    ? "Write all user-facing text in clear, natural Hindi using Devanagari script, including questions, explanations, options, extracted details, and scope content. Keep impact values as high, medium, or low."
    : "Write all user-facing text in clear English, including questions, explanations, options, extracted details, and scope content.";
}

async function json<T>(
  system: string,
  user: string,
  language: ScopeLanguage,
  fallback: () => T,
): Promise<AIResult<T>> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await getClient().models.generateContent({
        model: MODEL,
        contents: user,
        config: {
          systemInstruction: `${system}\n${languageInstruction(language)}\nReply with valid JSON only.`,
          responseMimeType: "application/json",
        },
      });
      const text = response.text?.trim();
      if (!text) {
        throw new Error("Gemini returned an empty response.");
      }

      try {
        return { data: JSON.parse(text) as T };
      } catch (error) {
        throw new Error("Gemini returned invalid JSON.", { cause: error });
      }
    } catch (error) {
      lastError = error;
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      }
    }
  }

  console.error("Gemini request failed after two attempts; using prepared fallback data.", lastError);
  return { data: fallback(), fallbackMessage: getAIFallbackNotice(language) };
}

export const analyze = (idea: string, language: ScopeLanguage) => json(
  "You are a requirements engineer. Return {extracted:string[], missing:[{id,topic,question,why,impact:'high|medium|low',options:string[]}]}. For each decision, write a concise why string explaining why the answer matters to the project. Sort missing by impact, highest first.",
  idea,
  language,
  () => getDemoAnalysis(language));

export const nextQuestion = (idea: string, answers: Answer[], remaining: Decision[], language: ScopeLanguage) => json(
  "Given the idea, the answers so far and the remaining decisions, choose the single most valuable next question, and drop any decision already answered or made irrelevant. Return {next: Decision|null, remaining: Decision[]}; every Decision must include id, topic, question, why, impact ('high'|'medium'|'low'), and options. Preserve each decision's why string, and provide a concise why explaining why the answer matters if one is missing.",
  JSON.stringify({ idea, answers, remaining }),
  language,
  () => getDemoNextQuestion(answers, remaining));

export const finalize = (
  idea: string,
  extracted: string[],
  answers: Answer[],
  remaining: Decision[],
  language: ScopeLanguage,
) => json<ScopeDocument>(
  "Produce a project scope as {summary, goals[], features:[{name,description,priority}], outOfScope[], assumptions[], risks[], deliverables[], suggestedPhases[]}.",
  JSON.stringify({ idea, extracted, answers, remaining }),
  language,
  () => createDemoScope(idea, answers, language));
