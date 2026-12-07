"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CornerDownLeft, SkipForward, Sparkles } from "lucide-react";
import type { Decision, ScopeLanguage } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

type QuestionCardProps = {
  decision: Decision;
  index: number;
  completed: number;
  total: number;
  language: ScopeLanguage;
  canGoBack: boolean;
  loading: boolean;
  onAnswer: (answer: string) => void;
  onSkip: () => void;
  onBack: () => void;
};

const impactStyle = {
  high: "border-rose-400/20 bg-rose-400/10 text-rose-300",
  medium: "border-amber-300/20 bg-amber-300/10 text-amber-200",
  low: "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
};

export function QuestionCard({
  decision,
  index,
  completed,
  total,
  language,
  canGoBack,
  loading,
  onAnswer,
  onSkip,
  onBack,
}: QuestionCardProps) {
  const [selected, setSelected] = useState("");
  const [customAnswer, setCustomAnswer] = useState("");
  const answer = customAnswer.trim() || selected;
  const progress = total > 0 ? Math.min((completed / total) * 100, 100) : 0;
  const copy = language === "hi"
    ? {
        decision: "निर्णय",
        highImpact: "उच्च प्रभाव",
        mediumImpact: "मध्यम प्रभाव",
        lowImpact: "कम प्रभाव",
        prompt: "आइए इसे स्पष्ट करें",
        why: "यह क्यों ज़रूरी है: ",
        choose: "सबसे उपयुक्त विकल्प चुनें",
        customSeparator: "या अपना जवाब लिखें",
        customPlaceholder: "अपना अलग जवाब लिखें…",
        back: "वापस",
        skip: "छोड़ें",
        continue: "आगे बढ़ें",
        finish: "आपका स्कोप तैयार है।",
        thinking: "सबसे ज़रूरी फैसले खोज रहे हैं…",
        progress: "प्रश्नों की प्रगति",
        completed: "पूरे हुए",
      }
    : {
        decision: "Decision",
        highImpact: "high impact",
        mediumImpact: "medium impact",
        lowImpact: "low impact",
        prompt: "Let’s get specific",
        why: "Why this matters: ",
        choose: "Choose the closest fit",
        customSeparator: "or add your own",
        customPlaceholder: "Type a different answer…",
        back: "Back",
        skip: "Skip",
        continue: "Continue",
        finish: "Your scope is ready.",
        thinking: "Finding the decision that matters most...",
        progress: "Question progress",
        completed: "completed",
      };
  const impactLabel = {
    high: copy.highImpact,
    medium: copy.mediumImpact,
    low: copy.lowImpact,
  }[decision.impact];

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (answer && !loading) onAnswer(answer);
  }

  return (
    <motion.div
      key={decision.id}
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.25 }}
      className="w-full"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">{copy.decision} {String(index).padStart(2, "0")}</p>
          <p className="mt-1 text-sm font-medium text-slate-300">{decision.topic}</p>
        </div>
        <Badge variant="outline" className={`h-7 rounded-full px-3 text-xs capitalize ${impactStyle[decision.impact] ?? impactStyle.medium}`}>
          {impactLabel}
        </Badge>
      </div>

      <Card className="glass-panel overflow-visible rounded-2xl p-5 sm:p-8">
        <div className="mb-7 flex items-start gap-3">
          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400/15 to-cyan-300/10 text-violet-200"><Sparkles size={16} /></span>
          <div>
            <p className="text-xs font-medium text-cyan-200">{copy.prompt}</p>
            <h1 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">{decision.question}</h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              <span className="font-medium text-slate-300">{copy.why}</span>
              {decision.why}
            </p>
          </div>
        </div>

        <form onSubmit={submit}>
          <fieldset disabled={loading}>
            <legend className="mb-3 text-xs font-medium text-slate-400">{copy.choose}</legend>
            <div className="flex flex-wrap gap-2.5">
              {decision.options.map((option) => (
                <button
                  type="button"
                  key={option}
                  aria-pressed={selected === option && !customAnswer}
                  onClick={() => { setSelected(option); setCustomAnswer(""); }}
                  className={`min-h-10 rounded-xl border px-3.5 py-2 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${selected === option && !customAnswer ? "border-violet-300/50 bg-violet-300/[0.12] text-violet-100 shadow-[0_0_20px_rgba(139,92,246,0.08)]" : "border-white/[0.09] bg-white/[0.025] text-slate-300 hover:border-white/20 hover:bg-white/[0.055]"}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="my-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.12em] text-slate-600">
            <span className="h-px flex-1 bg-white/[0.07]" /> {copy.customSeparator} <span className="h-px flex-1 bg-white/[0.07]" />
          </div>

          <label htmlFor="custom-answer" className="sr-only">{language === "hi" ? "आपका जवाब" : "Your own answer"}</label>
          <Input
            id="custom-answer"
            value={customAnswer}
            onChange={(event) => { setCustomAnswer(event.target.value); setSelected(""); }}
            placeholder={copy.customPlaceholder}
            disabled={loading}
            lang={language}
            className="h-11 rounded-xl border-white/[0.09] bg-background/60 px-4 text-sm text-slate-100 placeholder:text-slate-600 focus-visible:border-violet-400/50 focus-visible:ring-violet-400/20"
          />

          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-2 sm:justify-start">
              <Button type="button" variant="ghost" onClick={onBack} disabled={!canGoBack || loading} className="h-10 rounded-lg px-3 text-slate-400 hover:bg-white/[0.05] hover:text-white">
                <ArrowLeft /> {copy.back}
              </Button>
              <Button type="button" variant="ghost" onClick={onSkip} disabled={loading} className="h-10 rounded-lg px-3 text-slate-400 hover:bg-white/[0.05] hover:text-white">
                {copy.skip} <SkipForward />
              </Button>
            </div>
            <Button type="submit" disabled={!answer || loading} className="h-11 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 font-semibold text-white hover:from-violet-400 hover:to-indigo-400">
              {loading ? copy.thinking : index >= total ? copy.finish : copy.continue}
              {!loading && <ArrowRight />}
              {!loading && <CornerDownLeft className="hidden opacity-50 sm:block" size={14} />}
            </Button>
          </div>
        </form>

        <div className="mt-5 space-y-2" aria-label={copy.progress}>
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>{copy.progress}</span><span>{Math.min(completed, total)} / {total} {copy.completed}</span>
          </div>
          <Progress value={progress} aria-label={`${copy.progress}: ${Math.round(progress)}%`} className="h-1.5 bg-white/[0.07] [&_[data-slot=progress-indicator]]:bg-gradient-to-r [&_[data-slot=progress-indicator]]:from-violet-400 [&_[data-slot=progress-indicator]]:to-cyan-300" />
        </div>
      </Card>
    </motion.div>
  );
}
