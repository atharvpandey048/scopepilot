"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { getDemoIdea } from "@/lib/demo";
import type { ScopeLanguage } from "@/lib/types";

const examples = {
  en: ["Online food delivery platform", "E-commerce website"],
  hi: ["ऑनलाइन भोजन डिलीवरी प्लेटफ़ॉर्म", "ई-कॉमर्स वेबसाइट"],
};

type IntakeProps = {
  initialIdea: string;
  language: ScopeLanguage;
  loading: boolean;
  onAnalyze: (idea: string) => void;
  onLanguageChange: (language: ScopeLanguage) => void;
  onTryDemo: (idea: string) => void;
};

export function Intake({ initialIdea, language, loading, onAnalyze, onLanguageChange, onTryDemo }: IntakeProps) {
  const [idea, setIdea] = useState(initialIdea);
  const [demoLoading, setDemoLoading] = useState(false);
  const copy = language === "hi"
    ? {
        eyebrow: "आइए विचार को स्पष्ट करें",
        title: "आप क्या बनाना चाहते हैं?",
        intro: "शुरुआत में विचार पूरी तरह स्पष्ट होना ज़रूरी नहीं। हम उसे एक उपयोगी योजना में बदलने में मदद करेंगे।",
        ideaLabel: "आपका प्रोजेक्ट विचार",
        placeholder: "आप किस समस्या का समाधान कर रहे हैं और यह किन लोगों के लिए है?",
        languageLabel: "जवाब की भाषा",
        examplesLabel: "उदाहरण चुनें",
        duration: "आमतौर पर लगभग 3 मिनट",
        demo: "डेमो देखें",
        preparing: "डेमो तैयार हो रहा है…",
        analyzing: "आपके विचार को समझ रहे हैं…",
        analyze: "मेरे विचार का विश्लेषण करें",
        analyzingStatus: "आपके विचार का विश्लेषण हो रहा है",
      }
    : {
        eyebrow: "Let’s make it make sense",
        title: "What are you thinking of building?",
        intro: "Start messy. We’ll help you turn the idea into a plan that feels clear and doable.",
        ideaLabel: "Your project idea",
        placeholder: "A short brief is perfect. What problem are you solving, and who is it for?",
        languageLabel: "Response language",
        examplesLabel: "Try an example",
        duration: "Usually takes about 3 minutes",
        demo: "Try demo",
        preparing: "Preparing the demo…",
        analyzing: "Finding the shape of your idea…",
        analyze: "Analyze my idea",
        analyzingStatus: "Analyzing your idea",
      };

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (idea.trim() && !loading) onAnalyze(idea.trim());
  }

  return (
    <motion.div
      key="intake"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28 }}
      className="mx-auto w-full max-w-3xl"
    >
      <div className="mb-9 text-center">
        <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-2xl border border-violet-300/15 bg-violet-300/[0.08] text-violet-200 shadow-[0_0_40px_rgba(139,92,246,0.12)]">
          <Sparkles size={21} />
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">{copy.eyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{copy.title}</h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-400 sm:text-base">{copy.intro}</p>
      </div>

      <Card className="glass-panel rounded-2xl p-4 sm:p-6">
        <form onSubmit={submit} className="space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <label htmlFor="project-idea" className="block text-sm font-medium text-slate-200">{copy.ideaLabel}</label>
            <label htmlFor="response-language" className="flex items-center gap-2 text-xs font-medium text-slate-400">
              {copy.languageLabel}
              <select
                id="response-language"
                value={language}
                onChange={(event) => onLanguageChange(event.target.value === "hi" ? "hi" : "en")}
                disabled={loading}
                className="h-9 rounded-lg border border-white/10 bg-background px-3 text-sm text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी (Hindi)</option>
              </select>
            </label>
          </div>
          <Textarea
            id="project-idea"
            value={idea}
            onChange={(event) => setIdea(event.target.value)}
            placeholder={copy.placeholder}
            className="min-h-48 resize-y rounded-xl border-white/10 bg-background/70 p-4 text-sm leading-6 text-slate-100 placeholder:text-slate-600 focus-visible:border-violet-400/50 focus-visible:ring-violet-400/20"
            required
            maxLength={5000}
            disabled={loading}
            lang={language}
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs text-slate-500">{copy.examplesLabel}</span>
              {examples[language].map((example) => (
                <button
                  type="button"
                  key={example}
                  onClick={() => setIdea(example)}
                  disabled={loading}
                  className="rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-xs text-slate-300 transition hover:border-violet-300/25 hover:bg-violet-300/[0.07] hover:text-violet-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 disabled:opacity-50"
                >
                  {example}
                </button>
              ))}
            </div>
            <span className="text-right text-[11px] text-slate-600">{idea.length}/5000</span>
          </div>
          <div className="flex flex-col items-stretch gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">{copy.duration}</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={() => {
                  const demoIdea = getDemoIdea(language);
                  setIdea(demoIdea);
                  setDemoLoading(true);
                  onTryDemo(demoIdea);
                }}
                className="h-11 rounded-xl border-white/10 px-4 text-sm text-slate-300"
              >
                {copy.demo}
              </Button>
              <Button type="submit" disabled={!idea.trim() || loading} className="h-11 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 hover:from-violet-400 hover:to-indigo-400">
                {loading ? <><LoaderCircle className="animate-spin" /> {demoLoading ? copy.preparing : copy.analyzing}</> : <>{copy.analyze} <ArrowRight /></>}
              </Button>
            </div>
          </div>
        </form>
      </Card>

      {loading && (
        <div className="mt-5 space-y-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-5" role="status" aria-live="polite">
          <div className="flex items-center gap-3"><Skeleton className="size-8 rounded-lg bg-white/10" /><Skeleton className="h-4 w-40 bg-white/10" /></div>
          <Skeleton className="h-3 w-full bg-white/[0.07]" />
          <Skeleton className="h-3 w-4/5 bg-white/[0.07]" />
          <span className="sr-only">{copy.analyzingStatus}</span>
        </div>
      )}
    </motion.div>
  );
}
