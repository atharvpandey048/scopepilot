import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bug,
  CircleDollarSign,
  ClipboardCheck,
  FileCheck2,
  Lightbulb,
  ListChecks,
  MessageCircleMore,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  Target,
  TriangleAlert,
} from "lucide-react";

const stats = [
  { icon: Lightbulb, headline: "1 vague idea", detail: "is all your client needs to bring" },
  { icon: ListChecks, headline: "7 smart steps", detail: "turn guesses into decisions" },
  { icon: ShieldCheck, headline: "0 surprises", detail: "before the first line of code" },
];

const problems = [
  {
    icon: Bug,
    title: "Assumptions become bugs",
    detail: "Unspoken requirements turn into wrong features and expensive rework.",
  },
  {
    icon: CircleDollarSign,
    title: "Scope creep kills budgets",
    detail: "When “just one more thing” appears mid-project, deadlines and trust slip.",
  },
  {
    icon: PanelsTopLeft,
    title: "Two people, two pictures",
    detail: "Client and developer imagine different products until it’s too late.",
  },
];

const steps = [
  { icon: MessageCircleMore, title: "Share the idea", detail: "Say it messy. We’ll handle it." },
  { icon: Lightbulb, title: "We read between the lines", detail: "Extract what’s already decided." },
  { icon: TriangleAlert, title: "We spot the gaps", detail: "Find the decisions nobody mentioned." },
  { icon: Target, title: "We rank the risks", detail: "Payments matter more than button colours." },
  { icon: Sparkles, title: "We ask smarter questions", detail: "Each answer shapes the next question." },
  { icon: ClipboardCheck, title: "We lock the decisions", detail: "Confirmed answers and honest assumptions." },
  { icon: FileCheck2, title: "You get a scope everyone signs off on", detail: "A clear document, before development starts." },
];

export default function Home() {
  return (
    <main className="marketing-page relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="marketing-hero-glow absolute -top-56 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full" />
        <div className="absolute inset-0 bg-grid opacity-30" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/20"><Sparkles size={18} /></span>
          <span className="text-[17px] font-semibold tracking-tight">scope<span className="text-violet-300">pilot</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/scope" className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-violet-300/30 hover:bg-white/[0.08] sm:inline-flex">
            Scope my project <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      <section className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24 lg:pt-28">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-3.5 py-1.5 text-xs font-medium tracking-wide text-violet-200">
          <span className="size-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(103,232,249,0.5)]" />
          Clear requirements. Less rework.
        </div>
        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-[76px]">
          Stop building what the client{" "}
          <span className="marketing-headline-accent">thought</span> they said.
        </h1>
        <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
          ScopePilot turns vague ideas into clear, confirmed project requirements, before a single line of code is written.
        </p>
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link href="/scope" className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-6 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(124,58,237,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(124,58,237,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto">
            Scope my project <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <a href="#how-it-works" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-5 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 sm:w-auto">
            See how it works <ArrowDown size={15} />
          </a>
        </div>

        <div className="mt-16 grid w-full max-w-5xl grid-cols-1 gap-3 sm:mt-20 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.headline} className="marketing-stat-card group flex items-start gap-4 rounded-2xl border border-white/[0.08] px-5 py-5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 sm:px-6 sm:py-6">
                <span className="marketing-stat-icon flex size-11 shrink-0 items-center justify-center rounded-xl"><Icon size={20} /></span>
                <div>
                  <p className="marketing-stat-value text-2xl font-bold tracking-tight sm:text-3xl">{stat.headline}</p>
                  <p className="marketing-stat-copy mt-1 text-sm leading-5">{stat.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="the-problem" className="relative mx-auto max-w-6xl scroll-mt-8 px-6 pb-24 pt-8 lg:px-10">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">The problem</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Vague briefs cost more than time.</h2>
          <p className="mt-4 text-sm leading-6 text-slate-400 sm:text-base">Unclear decisions become wrong features, missed deadlines and rework.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
              <article key={problem.title} className="marketing-problem-card group rounded-2xl border border-white/[0.08] p-6 transition duration-300 hover:-translate-y-1.5">
                <span className="marketing-problem-icon flex size-11 items-center justify-center rounded-xl"><Icon size={20} /></span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-100">{problem.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{problem.detail}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="how-it-works" className="relative mx-auto max-w-6xl scroll-mt-8 px-6 pb-24 pt-10 lg:px-10 lg:pb-32">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Seven steps to decisions you can build on.</h2>
          <p className="mt-4 text-sm leading-6 text-slate-400 sm:text-base">Turn a rough idea into a scope your client and team can agree on.</p>
        </div>
        <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute bottom-8 left-8 right-8 top-8 hidden bg-gradient-to-b from-violet-400/20 via-cyan-300/10 to-transparent lg:block" aria-hidden="true" />
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className={`group relative rounded-2xl border border-white/[0.075] bg-card/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-300/20 hover:bg-card ${index === 6 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-violet-300/10 bg-violet-400/[0.08] text-violet-200 transition group-hover:border-cyan-300/20 group-hover:text-cyan-200"><Icon size={18} /></span>
                  <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-sm font-semibold text-slate-100">{step.title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-400">{step.detail}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-12 flex justify-center">
          <Link href="/scope" className="group inline-flex items-center gap-2 rounded-xl border border-violet-300/20 bg-violet-300/[0.07] px-5 py-3 text-sm font-medium text-violet-100 transition hover:border-violet-300/40 hover:bg-violet-300/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300">
            Scope my project <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 lg:px-10 lg:pb-28">
        <div className="marketing-cta-panel relative overflow-hidden rounded-3xl border border-violet-300/20 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="marketing-cta-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Start with clarity</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">Clear scope today. Fewer arguments tomorrow.</h2>
            <Link href="/scope" className="group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-6 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(124,58,237,0.25)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300">
              Start scoping, it’s free <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/[0.06] px-6 py-6 text-center text-xs text-slate-600">
        Clear decisions before development starts.
      </footer>
    </main>
  );
}
