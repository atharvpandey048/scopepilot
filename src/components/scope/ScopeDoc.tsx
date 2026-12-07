"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Copy, Download, FileText, Flag, Layers3, ShieldAlert, Sparkles, Target } from "lucide-react";
import type { ScopeDocument, ScopeLanguage } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type ScopeDocProps = {
  scope: ScopeDocument;
  language: ScopeLanguage;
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

function asMarkdown(scope: ScopeDocument, language: ScopeLanguage) {
  const headings = language === "hi"
    ? {
        project: "परियोजना का स्कोप",
        overview: "परिचय",
        goals: "लक्ष्य",
        features: "मुख्य सुविधाएँ",
        assumptions: "मान्यताएँ",
        risks: "जोखिम",
        outOfScope: "इस स्कोप में शामिल नहीं",
        phases: "सुझाए गए चरण",
        deliverables: "प्राप्त होने वाले परिणाम",
      }
    : {
        project: "Project scope",
        overview: "Overview",
        goals: "Goals",
        features: "Features",
        assumptions: "Assumptions",
        risks: "Risks",
        outOfScope: "Out of scope",
        phases: "Suggested phases",
        deliverables: "Deliverables",
      };
  const phases = scope.suggestedPhases.map((phase) =>
    typeof phase === "string" ? `- ${phase}` : `- **${phase.name}**${phase.description ? ` — ${phase.description}` : ""}`,
  );
  return [
    `# ${headings.project}`,
    "",
    `## ${headings.overview}`,
    scope.summary,
    "",
    `## ${headings.goals}`,
    ...scope.goals.map((goal) => `- ${goal}`),
    "",
    `## ${headings.features}`,
    ...scope.features.map((feature) => `- **${feature.name}** (${feature.priority}): ${feature.description}`),
    "",
    `## ${headings.assumptions}`,
    ...scope.assumptions.map((item) => `- ${item}`),
    "",
    `## ${headings.risks}`,
    ...scope.risks.map((item) => `- ${item}`),
    "",
    `## ${headings.outOfScope}`,
    ...scope.outOfScope.map((item) => `- ${item}`),
    "",
    `## ${headings.phases}`,
    ...phases,
    "",
    `## ${headings.deliverables}`,
    ...scope.deliverables.map((item) => `- ${item}`),
  ].join("\n");
}

const priorityClasses: Record<string, string> = {
  high: "border-rose-300/20 bg-rose-300/10 text-rose-200",
  medium: "border-amber-300/20 bg-amber-300/10 text-amber-100",
  low: "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
  "उच्च": "border-rose-300/20 bg-rose-300/10 text-rose-200",
  "मध्यम": "border-amber-300/20 bg-amber-300/10 text-amber-100",
  "कम": "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
};

export function ScopeDoc({ scope, language, onStartNewIdea }: ScopeDocProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const priorityLabels: Record<string, string> = language === "hi"
    ? { high: "उच्च", medium: "मध्यम", low: "कम" }
    : {};
  const copy = language === "hi"
    ? {
      kicker: "आपका स्कोप तैयार है।",
      title: "आपका प्रोजेक्ट स्कोप",
      subtitle: "तय बातें, मान्यताएँ और बाकी जोखिम—सब एक जगह।",
        newIdea: "एक और विचार देखें",
        copied: "कॉपी हो गया",
        copy: "Markdown कॉपी करें",
        download: "PDF डाउनलोड करें",
        copyError: "कॉपी नहीं हो सका। ब्राउज़र की अनुमति जाँचें और फिर कोशिश करें।",
        sections: "स्कोप दस्तावेज़ के भाग",
        overview: "परिचय",
        features: "सुविधाएँ",
        assumptions: "मान्यताएँ",
        risks: "जोखिम",
        phases: "चरण",
        goals: "परियोजना के लक्ष्य",
        success: "सफलता कैसी दिखेगी",
        goalsEmpty: "परियोजना आगे बढ़ने पर लक्ष्य स्पष्ट होंगे।",
        deliverables: "प्राप्त होने वाले परिणाम",
        deliverablesHeading: "आपको क्या मिलेगा",
        deliverablesEmpty: "अभी परिणाम तय नहीं किए गए हैं।",
        outOfScopeHeading: "इस स्कोप में शामिल नहीं",
        outOfScope: "स्कोप से बाहर",
        outOfScopeEmpty: "स्कोप से बाहर की कोई बात नहीं मिली।",
        featuresEmpty: "अभी कोई सुविधा तय नहीं की गई है।",
        assumptionsHeading: "जाँचने योग्य मान्यताएँ",
        assumptionsList: "काम की मान्यताएँ",
        assumptionsEmpty: "कोई मान्यता दर्ज नहीं है।",
        risksHeading: "ध्यान देने योग्य जोखिम",
        risksList: "संभावित जोखिम",
        risksEmpty: "कोई जोखिम दर्ज नहीं है।",
        phasesHeading: "सुझाए गए चरण",
        phasesEmpty: "अभी चरण तय नहीं किए गए हैं।",
        footer: "यह शुरुआत के लिए है, अनुबंध नहीं। अपनी टीम के साथ इसे बेहतर बनाएँ।",
      }
    : {
      kicker: "Your scope is ready.",
      title: "Your Project Scope",
      subtitle: "Everything decided, assumed and still at risk, in one place.",
        newIdea: "Explore another idea",
        copied: "Copied",
        copy: "Copy as Markdown",
        download: "Download PDF",
        copyError: "Couldn’t copy to the clipboard. Check browser permissions and try again.",
        sections: "Scope document sections",
        overview: "Overview",
        features: "Features",
        assumptions: "Assumptions",
        risks: "Risks",
        phases: "Phases",
        goals: "Project goals",
        success: "What success looks like",
        goalsEmpty: "Goals will become clearer as the project takes shape.",
        deliverables: "Deliverables",
        deliverablesHeading: "What you’ll have",
        deliverablesEmpty: "Deliverables haven’t been specified yet.",
        outOfScopeHeading: "Not in this scope",
        outOfScope: "Out of scope",
        outOfScopeEmpty: "No out-of-scope items identified.",
        featuresEmpty: "No features were identified yet.",
        assumptionsHeading: "Assumptions to validate",
        assumptionsList: "Working assumptions",
        assumptionsEmpty: "No assumptions have been recorded.",
        risksHeading: "Risks to keep in view",
        risksList: "Potential risks",
        risksEmpty: "No risks have been recorded.",
        phasesHeading: "Suggested phases",
        phasesEmpty: "Suggested phases haven’t been defined.",
        footer: "A starting point, not a contract. Refine it with your team.",
      };

  async function copyMarkdown() {
    try {
      await navigator.clipboard.writeText(asMarkdown(scope, language));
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
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.17em] text-cyan-300"><Sparkles size={14} /> {copy.kicker}</div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{copy.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">{copy.subtitle}</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{scope.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button type="button" variant="outline" onClick={onStartNewIdea} className="h-10 rounded-xl border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]">
            <ArrowLeft /> {copy.newIdea}
          </Button>
          <Button type="button" variant="outline" onClick={copyMarkdown} className="h-10 rounded-xl border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]">
            {copied ? <Check className="text-emerald-300" /> : <Copy />} {copied ? copy.copied : copy.copy}
          </Button>
          <Button type="button" onClick={() => window.print()} className="h-10 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white hover:from-violet-400 hover:to-indigo-400">
            <Download /> {copy.download}
          </Button>
        </div>
      </div>
      {copyError && <p role="alert" className="mb-4 text-sm text-rose-300">{copy.copyError}</p>}

      <Tabs defaultValue="overview" className="gap-5">
        <TabsList aria-label={copy.sections} className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-white/[0.07] bg-white/[0.025] p-1.5">
          <TabsTrigger value="overview" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">{copy.overview}</TabsTrigger>
          <TabsTrigger value="features" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">{copy.features}</TabsTrigger>
          <TabsTrigger value="assumptions" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">{copy.assumptions}</TabsTrigger>
          <TabsTrigger value="risks" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">{copy.risks}</TabsTrigger>
          <TabsTrigger value="phases" className="h-9 flex-none rounded-lg px-3 text-xs data-active:bg-violet-300/[0.12] data-active:text-violet-100 sm:text-sm">{copy.phases}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-0">
          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <Card className="glass-panel rounded-2xl p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white"><Target size={17} className="text-violet-300" /> {copy.goals}</div>
              {listSection(copy.success, scope.goals, copy.goalsEmpty)}
            </Card>
            <Card className="glass-panel rounded-2xl p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white"><Layers3 size={17} className="text-cyan-300" /> {copy.deliverables}</div>
              {listSection(copy.deliverablesHeading, scope.deliverables, copy.deliverablesEmpty)}
            </Card>
            <Card className="glass-panel rounded-2xl p-5 sm:p-7 md:col-span-2">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white"><Flag size={17} className="text-amber-200" /> {copy.outOfScopeHeading}</div>
              {listSection(copy.outOfScope, scope.outOfScope, copy.outOfScopeEmpty)}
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
                    <Badge variant="outline" className={`shrink-0 rounded-full capitalize ${priorityClasses[priority] ?? priorityClasses.medium}`}>{priorityLabels[priority] ?? (feature.priority || (language === "hi" ? "मध्यम" : "Medium"))}</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{feature.description}</p>
                </Card>
              );
            })}
            {!scope.features.length && <Card className="glass-panel rounded-2xl p-6 text-sm text-slate-400 md:col-span-2">{copy.featuresEmpty}</Card>}
          </div>
        </TabsContent>

        <TabsContent value="assumptions" className="mt-0">
          <Card className="glass-panel rounded-2xl p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-white"><FileText size={17} className="text-violet-300" /> {copy.assumptionsHeading}</div>
            {listSection(copy.assumptionsList, scope.assumptions, copy.assumptionsEmpty)}
          </Card>
        </TabsContent>

        <TabsContent value="risks" className="mt-0">
          <Card className="glass-panel rounded-2xl p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-white"><ShieldAlert size={17} className="text-amber-200" /> {copy.risksHeading}</div>
            {listSection(copy.risksList, scope.risks, copy.risksEmpty)}
          </Card>
        </TabsContent>

        <TabsContent value="phases" className="mt-0">
          <Card className="glass-panel rounded-2xl p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-white"><Layers3 size={17} className="text-cyan-300" /> {copy.phasesHeading}</div>
            {scope.suggestedPhases.length ? (
              <ol className="space-y-4">
                {scope.suggestedPhases.map((phase, index) => {
                  const name = typeof phase === "string" ? phase : phase.name;
                  const description = typeof phase === "string" ? "" : phase.description;
                  return <li key={`${name}-${index}`} className="flex gap-4"><span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-violet-300/20 bg-violet-300/[0.08] font-mono text-xs text-violet-200">{String(index + 1).padStart(2, "0")}</span><div><h3 className="text-sm font-medium text-slate-100">{name}</h3>{description && <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>}</div></li>;
                })}
              </ol>
            ) : <p className="text-sm text-slate-500">{copy.phasesEmpty}</p>}
          </Card>
        </TabsContent>
      </Tabs>
      <p className="mt-5 text-center text-xs text-slate-600 print:hidden">{copy.footer}</p>
    </motion.div>
  );
}
