"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Copy, Download, FileText, Flag, Layers3, ShieldAlert, Sparkles, Target } from "lucide-react";
import type { ScopeDocument } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type ScopeDocProps = {
  scope: ScopeDocument;
  onStartNewIdea: () => void;
};

function listSection(title: string, items: string[], empty: string) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{title}</h3>
      {items.length ? (
        <ul className="space-y-2.5">
          {items.map((item, index) => <li key={`${item}-${index}`} className="flex gap-3 text-sm leading-6 text-slate-300"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-300/70" />{item}</li>)}
        </ul>
      ) : <p className="text-sm text-slate-500">{empty}</p>}
    </div>
  );
}

function asMarkdown(scope: ScopeDocument) {
  const phases = scope.suggestedPhases.map((phase) =>
    typeof phase === "string" ? `- ${phase}` : `- **${phase.name}**${phase.description ? ` — ${phase.description}` : ""}`,
  );
  return [
    "# Project scope",
    "",
    "## Overview",
    scope.summary,
    "",
    "## Goals",
    ...scope.goals.map((goal) => `- ${goal}`),
    "",
    "## Features",
    ...scope.features.map((feature) => `- **${feature.name}** (${feature.priority}): ${feature.description}`),
    "",
    "## Assumptions",
    ...scope.assumptions.map((item) => `- ${item}`),
    "",
    "## Risks",
    ...scope.risks.map((item) => `- ${item}`),
    "",
    "## Out of scope",
    ...scope.outOfScope.map((item) => `- ${item}`),
    "",
    "## Suggested phases",
    ...phases,
    "",
    "## Deliverables",
    ...scope.deliverables.map((item) => `- ${item}`),
  ].join("\n");
}

const priorityClasses: Record<string, string> = {
  high: "border-rose-300/20 bg-rose-300/10 text-rose-200",
  medium: "border-amber-300/20 bg-amber-300/10 text-amber-100",
  low: "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
};

export function ScopeDoc({ scope, onStartNewIdea }: ScopeDocProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyMarkdown() {
    try {
      await navigator.clipboard.writeText(asMarkdown(scope));
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  return (
    <motion.div
      key="result"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="mx-auto w-full max-w-5xl"
    >
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.17em] text-cyan-300"><Sparkles size={14} /> Your project, with direction</div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">A scope you can move forward with.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">{scope.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button type="button" variant="outline" onClick={onStartNewIdea} className="h-10 rounded-xl border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]">
            <ArrowLeft /> Explore another idea
          </Button>
          <Button type="button" variant="outline" onClick={copyMarkdown} className="h-10 rounded-xl border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]">
            {copied ? <Check className="text-emerald-300" /> : <Copy />} {copied ? "Copied" : "Copy as Markdown"}
          </Button>
          <Button type="button" onClick={() => window.print()} className="h-10 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white hover:from-violet-400 hover:to-indigo-400">
            <Download /> Download PDF
          </Button>
        </div>
      </div>
      {copyError && <p role="alert" className="mb-4 text-sm text-rose-300">Couldn’t copy to the clipboard. Check browser permissions and try again.</p>}

      <Tabs defaultValue="overview" className="gap-5">
        <TabsList aria-label="Scope document sections" className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-white/[0.07] bg-white/[0.025] p-1.5">
          <TabsTrigger value="overview" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">Overview</TabsTrigger>
          <TabsTrigger value="features" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">Features</TabsTrigger>
          <TabsTrigger value="assumptions" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">Assumptions</TabsTrigger>
          <TabsTrigger value="risks" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">Risks</TabsTrigger>
          <TabsTrigger value="phases" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">Phases</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-0">
          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <Card className="glass-panel rounded-2xl p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white"><Target size={17} className="text-violet-300" /> Project goals</div>
              {listSection("What success looks like", scope.goals, "Goals will become clearer as the project takes shape.")}
            </Card>
            <Card className="glass-panel rounded-2xl p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white"><Layers3 size={17} className="text-cyan-300" /> Deliverables</div>
              {listSection("What you’ll have", scope.deliverables, "Deliverables haven’t been specified yet.")}
            </Card>
            <Card className="glass-panel rounded-2xl p-5 sm:p-7 md:col-span-2">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white"><Flag size={17} className="text-amber-200" /> Not in this scope</div>
              {listSection("Out of scope", scope.outOfScope, "No out-of-scope items identified.")}
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="features" className="mt-0">
          <div className="grid gap-3 md:grid-cols-2">
            {scope.features.map((feature, index) => {
              const priority = feature.priority?.toLowerCase() || "medium";
              return (
                <Card key={`${feature.name}-${index}`} className="glass-panel rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-sm font-semibold leading-6 text-white">{feature.name}</h2>
                    <Badge variant="outline" className={`shrink-0 rounded-full capitalize ${priorityClasses[priority] ?? priorityClasses.medium}`}>{feature.priority || "Medium"}</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{feature.description}</p>
                </Card>
              );
            })}
            {!scope.features.length && <Card className="glass-panel rounded-2xl p-6 text-sm text-slate-400 md:col-span-2">No features were identified yet.</Card>}
          </div>
        </TabsContent>

        <TabsContent value="assumptions" className="mt-0">
          <Card className="glass-panel rounded-2xl p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-white"><FileText size={17} className="text-violet-300" /> Assumptions to validate</div>
            {listSection("Working assumptions", scope.assumptions, "No assumptions have been recorded.")}
          </Card>
        </TabsContent>

        <TabsContent value="risks" className="mt-0">
          <Card className="glass-panel rounded-2xl p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-white"><ShieldAlert size={17} className="text-amber-200" /> Risks to keep in view</div>
            {listSection("Potential risks", scope.risks, "No risks have been recorded.")}
          </Card>
        </TabsContent>

        <TabsContent value="phases" className="mt-0">
          <Card className="glass-panel rounded-2xl p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-white"><Layers3 size={17} className="text-cyan-300" /> Suggested phases</div>
            {scope.suggestedPhases.length ? (
              <ol className="space-y-4">
                {scope.suggestedPhases.map((phase, index) => {
                  const name = typeof phase === "string" ? phase : phase.name;
                  const description = typeof phase === "string" ? "" : phase.description;
                  return <li key={`${name}-${index}`} className="flex gap-4"><span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-violet-300/20 bg-violet-300/[0.08] font-mono text-xs text-violet-200">{String(index + 1).padStart(2, "0")}</span><div><h3 className="text-sm font-medium text-slate-100">{name}</h3>{description && <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>}</div></li>;
                })}
              </ol>
            ) : <p className="text-sm text-slate-500">Suggested phases haven’t been defined.</p>}
          </Card>
        </TabsContent>
      </Tabs>
      <p className="mt-5 text-center text-xs text-slate-600 print:hidden">A starting point, not a contract. Refine it with your team.</p>
    </motion.div>
  );
}
