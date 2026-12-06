"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { DEMO_IDEA } from "@/lib/demo";

const examples = ["Online food delivery platform", "E-commerce website"];

type IntakeProps = {
  initialIdea: string;
  loading: boolean;
  onAnalyze: (idea: string) => void;
  onTryDemo: () => void;
};

export function Intake({ initialIdea, loading, onAnalyze, onTryDemo }: IntakeProps) {
  const [idea, setIdea] = useState(initialIdea);
  const [demoLoading, setDemoLoading] = useState(false);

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
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">Let’s make it make sense</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">What are you thinking of building?</h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-400 sm:text-base">Start messy. We’ll help you turn the idea into a plan that feels clear and doable.</p>
      </div>

      <Card className="glass-panel rounded-2xl p-4 sm:p-6">
        <form onSubmit={submit} className="space-y-5">
          <label htmlFor="project-idea" className="block text-sm font-medium text-slate-200">Your project idea</label>
          <Textarea
            id="project-idea"
            value={idea}
            onChange={(event) => setIdea(event.target.value)}
            placeholder="A short brief is perfect. What problem are you solving, and who is it for?"
            className="min-h-48 resize-y rounded-xl border-white/10 bg-background/70 p-4 text-sm leading-6 text-slate-100 placeholder:text-slate-600 focus-visible:border-violet-400/50 focus-visible:ring-violet-400/20"
            required
            maxLength={5000}
            disabled={loading}
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs text-slate-500">Try an example</span>
              {examples.map((example) => (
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
            <p className="text-xs text-slate-500">Usually takes about 3 minutes</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={() => { setIdea(DEMO_IDEA); setDemoLoading(true); onTryDemo(); }}
                className="h-11 rounded-xl border-white/10 px-4 text-sm text-slate-300"
              >
                Try demo
              </Button>
              <Button type="submit" disabled={!idea.trim() || loading} className="h-11 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 hover:from-violet-400 hover:to-indigo-400">
                {loading ? <><LoaderCircle className="animate-spin" /> {demoLoading ? "Preparing the demo…" : "Finding the shape of your idea…"}</> : <>Analyze my idea <ArrowRight /></>}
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
          <span className="sr-only">Analyzing your idea</span>
        </div>
      )}
    </motion.div>
  );
}
