"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, CircleHelp, FileText, Sparkles } from "lucide-react";
import { useScope, type QuestionSnapshot } from "@/store/useScope";
import type { Analysis, Answer, Decision, ScopeDocument, ScopeLanguage } from "@/lib/types";
import {
  createDemoScope,
  DEMO_QUESTION_DELAY_MS,
  getDemoAnswers,
  getDemoAnalysis,
  getDemoNotice,
} from "@/lib/demo";
import { Intake } from "@/components/scope/Intake";
import { QuestionCard } from "@/components/scope/QuestionCard";
import { ScopeDoc } from "@/components/scope/ScopeDoc";
import { Button } from "@/components/ui/button";

type NextQuestionResponse = { next: Decision | null; remaining: Decision[] };
type ScopePayload<T> = T & { fallbackMessage?: string };

const impactWeight: Record<Decision["impact"], number> = {
  high: 3,
  medium: 2,
  low: 1,
};

async function postScope<T>(body: Record<string, unknown>): Promise<ScopePayload<T>> {
  const response = await fetch("/api/scope", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(typeof payload.error === "string" ? payload.error : "The request could not be completed.");
  }
  return payload as ScopePayload<T>;
}

export default function ScopePage() {
  const {
    step, language, idea, extracted, remaining, current, answers, scope, loading,
    error, notice, history, totalQuestions, totalImpactWeight, completedCount, set,
  } = useScope();
  const answeredImpactWeight = answers.reduce((total, answer) => total + impactWeight[answer.impact], 0);
  const clarityScore = totalImpactWeight > 0
    ? Math.min(Math.round((answeredImpactWeight / totalImpactWeight) * 100), 100)
    : 0;

  async function finishScope(
    projectIdea: string,
    projectExtracted: string[],
    projectAnswers: Answer[],
    unresolved: Decision[],
  ) {
    const result = await postScope<ScopeDocument>({
      stage: "finalize",
      idea: projectIdea,
      language,
      extracted: projectExtracted,
      answers: projectAnswers,
      remaining: unresolved,
    });
    const { fallbackMessage, ...scopeResult } = result;
    set({
      scope: scopeResult,
      step: "result",
      current: null,
      loading: false,
      error: null,
      ...(fallbackMessage ? { notice: fallbackMessage } : {}),
    });
  }

  async function analyzeIdea(projectIdea: string) {
    set({ loading: true, error: null, notice: null, idea: projectIdea });
    try {
      const analysis = await postScope<Analysis>({ stage: "analyze", idea: projectIdea, language });
      if (analysis.fallbackMessage) set({ notice: analysis.fallbackMessage });
      const extractedItems = Array.isArray(analysis.extracted) ? analysis.extracted : [];
      const decisions = Array.isArray(analysis.missing) ? analysis.missing : [];
      set({
        extracted: extractedItems,
        remaining: decisions,
        answers: [],
        history: [],
        totalQuestions: decisions.length,
        totalImpactWeight: decisions.reduce((total, decision) => total + impactWeight[decision.impact], 0),
        completedCount: 0,
      });

      if (!decisions.length) {
        await finishScope(projectIdea, extractedItems, [], []);
        return;
      }

      const response = await postScope<NextQuestionResponse>({
        stage: "next",
        idea: projectIdea,
        language,
        answers: [],
        remaining: decisions,
      });
      if (response.fallbackMessage) set({ notice: response.fallbackMessage });
      if (!response.next) {
        await finishScope(projectIdea, extractedItems, [], response.remaining ?? []);
        return;
      }
      set({
        current: response.next,
        remaining: response.remaining ?? [],
        step: "questions",
        loading: false,
        error: null,
      });
    } catch (requestError) {
      set({ loading: false, error: requestError instanceof Error ? requestError.message : "Something went wrong while analyzing your idea." });
    }
  }

  async function advance(answerValue?: string) {
    if (!current || loading) return;
    const previous: QuestionSnapshot = { current, remaining, answers, completedCount };
    const nextAnswers = answerValue
      ? [...answers, { decisionId: current.id, topic: current.topic, impact: current.impact, value: answerValue }]
      : answers;
    set({ loading: true, error: null });
    try {
      const response = await postScope<NextQuestionResponse>({
        stage: "next",
        idea,
        language,
        answers: nextAnswers,
        remaining,
      });
      if (response.fallbackMessage) set({ notice: response.fallbackMessage });
      const nextHistory = [...history, previous];
      if (!response.next) {
        set({ history: nextHistory, answers: nextAnswers, remaining: response.remaining ?? [], completedCount: completedCount + 1 });
        await finishScope(idea, extracted, nextAnswers, response.remaining ?? []);
        return;
      }
      set({
        history: nextHistory,
        answers: nextAnswers,
        current: response.next,
        remaining: response.remaining ?? [],
        completedCount: completedCount + 1,
        loading: false,
        error: null,
      });
    } catch (requestError) {
      set({ loading: false, error: requestError instanceof Error ? requestError.message : "Couldn’t load the next question. Please try again." });
    }
  }

  function goBack() {
    const previous = history.at(-1);
    if (!previous || loading) return;
    set({
      current: previous.current,
      remaining: previous.remaining,
      answers: previous.answers,
      completedCount: previous.completedCount,
      history: history.slice(0, -1),
      error: null,
    });
  }

  function startNewIdea() {
    set({
      step: "intake",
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
    });
  }

  async function tryDemo(demoIdea: string) {
    if (loading) return;
    const analysis = getDemoAnalysis(language);
    const decisions = analysis.missing;

    set({
      loading: true,
      error: null,
      notice: getDemoNotice(language),
      idea: demoIdea,
      extracted: analysis.extracted,
      answers: [],
      history: [],
      remaining: decisions.slice(1),
      totalQuestions: decisions.length,
      totalImpactWeight: decisions.reduce((total, decision) => total + impactWeight[decision.impact], 0),
      completedCount: 0,
    });

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (!decisions.length) {
        set({
          scope: createDemoScope(demoIdea, [], language),
          step: "result",
          current: null,
          loading: false,
        });
        return;
      }

      set({ step: "questions", current: decisions[0], remaining: decisions.slice(1) });
      const preparedAnswers: Answer[] = [];
      const demoAnswers = getDemoAnswers(language);

      for (let index = 0; index < decisions.length; index += 1) {
        await new Promise((resolve) => setTimeout(resolve, DEMO_QUESTION_DELAY_MS));
        const answer = demoAnswers.find((item) => item.decisionId === decisions[index].id);
        if (!answer) {
          throw new Error(`Missing prepared demo answer for ${decisions[index].id}.`);
        }
        preparedAnswers.push(answer);

        const nextDecision = decisions[index + 1] ?? null;
        set({
          answers: [...preparedAnswers],
          completedCount: index + 1,
          current: nextDecision ?? decisions[index],
          remaining: nextDecision ? decisions.slice(index + 2) : [],
        });
      }

      await new Promise((resolve) => setTimeout(resolve, DEMO_QUESTION_DELAY_MS));
      set({
        scope: createDemoScope(demoIdea, preparedAnswers, language),
        step: "result",
        current: null,
        remaining: [],
        loading: false,
        error: null,
      });
    } catch (demoError) {
      set({
        loading: false,
        error: demoError instanceof Error ? demoError.message : "The demo could not be completed.",
      });
    }
  }

  const questionNumber = current ? Math.min(completedCount + 1, totalQuestions) : completedCount;
  const copy = language === "hi"
    ? {
        private: "आपके विचार निजी रहते हैं",
        workspace: "निजी कार्यक्षेत्र",
        snag: "एक समस्या आई",
        dismiss: "बंद करें",
        score: "स्कोप स्पष्टता स्कोर",
        answered: "में से निर्णयों के जवाब दिए",
        weighted: "प्रभाव के अनुसार भारित",
        understood: "अब तक समझा गया",
        extractedIntro: "आपके विचार से मिली जानकारी।",
        stillLearning: "हम अभी आपके प्रोजेक्ट को समझ रहे हैं।",
        decisions: "आपके निर्णय",
        guidance: "आपके जवाब स्कोप तय करेंगे। आप किसी भी जवाब को बदलने के लिए वापस जा सकते हैं।",
        buildBrief: "अपना प्रोजेक्ट विवरण बनाएँ",
        questionIntro: "कुछ ज़रूरी फैसले, फिर एक स्पष्ट योजना।",
        exit: "बाहर जाएँ",
        projectQuestions: "प्रोजेक्ट से जुड़े सवाल",
        buildingScope: "सबसे ज़रूरी फैसले खोज रहे हैं…",
      }
    : {
        private: "Your ideas stay yours",
        workspace: "Private workspace",
        snag: "We hit a snag",
        dismiss: "Dismiss",
        score: "Scope Clarity Score",
        answered: "decisions answered",
        weighted: "Weighted by impact",
        understood: "Understood so far",
        extractedIntro: "The details we’ve already gathered from your idea.",
        stillLearning: "We’re still learning about your project.",
        decisions: "Your decisions",
        guidance: "Your answers shape the scope. You can always go back and change one.",
        buildBrief: "Build your brief",
        questionIntro: "A couple of decisions, then a clear plan.",
        exit: "Exit",
        projectQuestions: "Project questions",
        buildingScope: "Finding the decision that matters most...",
      };

  return (
    <main lang={language} className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="hero-glow absolute -top-72 left-1/2 h-[620px] w-[820px] -translate-x-1/2 rounded-full opacity-50" />
        <div className="absolute inset-0 bg-grid opacity-20" />
      </div>
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400"><Sparkles size={17} /></span>
          <span className="text-[16px] font-semibold tracking-tight">scope<span className="text-violet-300">pilot</span></span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-slate-500"><span className="hidden sm:inline">{copy.private}</span><span className="size-1 rounded-full bg-emerald-300" /><span>{copy.workspace}</span></div>
      </header>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        {error && (
          <div role="alert" className="mx-auto mb-6 flex max-w-3xl items-start gap-3 rounded-xl border border-rose-300/20 bg-rose-300/[0.07] p-4 text-sm text-rose-200">
            <CircleHelp className="mt-0.5 size-4 shrink-0" />
            <div className="min-w-0 flex-1"><p className="font-medium">{copy.snag}</p><p className="mt-1 break-words text-rose-200/75">{error}</p></div>
            <Button type="button" variant="ghost" size="sm" onClick={() => set({ error: null })} className="text-rose-200 hover:bg-rose-200/10">{copy.dismiss}</Button>
          </div>
        )}
        {notice && (
          <div role="status" className="mx-auto mb-6 max-w-3xl rounded-xl border border-amber-300/20 bg-amber-300/[0.07] p-4 text-sm leading-6 text-amber-100">
            {notice}
          </div>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {step === "intake" && (
            <Intake
              key="intake"
              initialIdea={idea}
              language={language}
              loading={loading}
              onAnalyze={analyzeIdea}
              onLanguageChange={(nextLanguage: ScopeLanguage) => set({ language: nextLanguage })}
              onTryDemo={tryDemo}
            />
          )}

          {step === "questions" && current && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10"
            >
              <aside className="order-2 lg:order-1">
                <div className="glass-panel rounded-2xl p-5">
                  <div className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                    <div
                      role="progressbar"
                      aria-label="Scope Clarity Score"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={clarityScore}
                      className="relative size-24 shrink-0"
                    >
                      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="rgb(151 108 29 / 18%)" strokeWidth="7" />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="#b98a2e"
                          strokeWidth="7"
                          strokeLinecap="round"
                          pathLength={100}
                          strokeDasharray="100"
                          initial={{ strokeDashoffset: 100 }}
                          animate={{ strokeDashoffset: 100 - clarityScore }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-xl font-semibold text-slate-100">{clarityScore}%</span>
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-slate-100">{copy.score}</h2>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{answers.length} / {totalQuestions} {copy.answered}</p>
                      <p className="mt-1 text-[11px] text-slate-500">{copy.weighted}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-100">{copy.understood}</h2>
                    <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-300/[0.08] text-emerald-200"><Check size={14} /></span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{copy.extractedIntro}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {extracted.length ? extracted.map((item, index) => (
                      <span key={`${item}-${index}`} className="rounded-full border border-white/[0.08] bg-white/[0.035] px-2.5 py-1.5 text-xs leading-4 text-slate-300">{item}</span>
                    )) : <span className="text-xs text-slate-500">{copy.stillLearning}</span>}
                  </div>

                  {answers.length > 0 && (
                    <div className="mt-6 border-t border-white/[0.07] pt-5">
                      <h3 className="text-xs font-medium text-slate-400">{copy.decisions}</h3>
                      <ul className="mt-3 space-y-3">
                        {answers.map((answer) => <li key={answer.decisionId}><p className="text-[11px] text-slate-500">{answer.topic}</p><p className="mt-0.5 text-xs leading-5 text-slate-200">{answer.value}</p></li>)}
                      </ul>
                    </div>
                  )}
                  <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-cyan-300/10 bg-cyan-300/[0.035] p-3">
                    <FileText size={14} className="mt-0.5 shrink-0 text-cyan-200" />
                    <p className="text-[11px] leading-5 text-slate-400">{copy.guidance}</p>
                  </div>
                </div>
              </aside>
              <section className="order-1 min-w-0 lg:order-2" aria-label={copy.projectQuestions}>
                <div className="mb-6 flex items-center justify-between">
                  <div><p className="text-xs font-medium uppercase tracking-[0.17em] text-cyan-300">{copy.buildBrief}</p><p className="mt-1 text-sm text-slate-400">{copy.questionIntro}</p></div>
                  <Link href="/" className="hidden items-center gap-1 text-xs text-slate-500 transition hover:text-slate-200 sm:inline-flex"><ArrowLeft size={13} /> {copy.exit}</Link>
                </div>
                <AnimatePresence mode="wait">
                  <QuestionCard
                    key={current.id}
                    decision={current}
                    index={questionNumber}
                    completed={completedCount}
                    total={totalQuestions}
                    language={language}
                    canGoBack={history.length > 0}
                    loading={loading}
                    onAnswer={(value) => advance(value)}
                    onSkip={() => advance()}
                    onBack={goBack}
                  />
                </AnimatePresence>
              </section>
            </motion.div>
          )}

          {step === "result" && scope && (
            <ScopeDoc key="result" scope={scope} language={language} onStartNewIdea={startNewIdea} />
          )}
        </AnimatePresence>

        {loading && step !== "intake" && (
          <div className="sr-only" role="status" aria-live="polite">{copy.buildingScope}</div>
        )}
      </div>
    </main>
  );
}
