import { create } from "zustand";
import type { Answer, Decision, ScopeDocument, ScopeLanguage } from "@/lib/types";

export type QuestionSnapshot = {
  current: Decision;
  remaining: Decision[];
  answers: Answer[];
  completedCount: number;
};

type ScopeState = {
  step: "intake" | "questions" | "result";
  language: ScopeLanguage;
  idea: string;
  extracted: string[];
  remaining: Decision[];
  current: Decision | null;
  answers: Answer[];
  scope: ScopeDocument | null;
  loading: boolean;
  error: string | null;
  notice: string | null;
  history: QuestionSnapshot[];
  totalQuestions: number;
  totalImpactWeight: number;
  completedCount: number;
  set: (patch: Partial<ScopeState>) => void;
};

export const useScope = create<ScopeState>((set) => ({
  step: "intake",
  language: "en",
  idea: "",
  extracted: [],
  remaining: [],
  current: null,
  answers: [],
  scope: null,
  loading: false,
  error: null,
  notice: null,
  history: [],
  totalQuestions: 0,
  totalImpactWeight: 0,
  completedCount: 0,
  set: (patch) => set(patch),
}));
