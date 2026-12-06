import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  FileCheck2,
  Layers3,
  MessageCircleMore,
  Sparkles,
  Target,
} from "lucide-react";

const steps = [
  { icon: MessageCircleMore, title: "Share the rough idea", detail: "Start with a sentence, a sketch, or the thing you can’t stop thinking about." },
  { icon: Sparkles, title: "Find the signal", detail: "ScopePilot pulls out what’s already clear and spots the gaps that matter." },
  { icon: Target, title: "Focus on the big calls", detail: "Answer a few thoughtful questions, ordered by their impact on your project." },
  { icon: Layers3, title: "Shape the right features", detail: "Turn decisions into a useful, prioritized feature set." },
  { icon: Compass, title: "Make trade-offs visible", detail: "See the assumptions, risks, and boundaries before they become surprises." },
  { icon: FileCheck2, title: "Get a plan you can share", detail: "Walk away with a clear scope document and sensible phases." },
  { icon: Check, title: "Move forward with confidence", detail: "Align your team and start building with fewer unknowns." },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-glow absolute -top-56 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full" />
        <div className="absolute inset-0 bg-grid opacity-30" />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-500/20"><Sparkles size={18} /></span>
          <span className="text-[17px] font-semibold tracking-tight">scope<span className="text-violet-300">pilot</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/scope" className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-violet-300/30 hover:bg-white/[0.08] sm:inline-flex">
            Open the workspace <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      <section className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24 lg:pt-28">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-3.5 py-1.5 text-xs font-medium tracking-wide text-violet-200">
          <span className="size-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(103,232,249,0.5)]" />
          A clearer way to start building
        </div>
        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-[76px]">
          From Unclear Ideas to{" "}
          <span className="gradient-text">Clear Project Requirements</span>
        </h1>
        <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
          Every great product starts as a “what if.” Turn yours into a focused,
          actionable scope—without the blank-page panic.
        </p>
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link href="/scope" className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-6 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(124,58,237,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(124,58,237,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto">
            Turn my idea into a scope <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <a href="#how-it-works" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-5 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 sm:w-auto">
            See how it works <ArrowDown size={15} />
          </a>
        </div>

        <div className="mt-16 grid w-full max-w-3xl grid-cols-3 divide-x divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.025] px-3 py-5 backdrop-blur-xl sm:mt-20 sm:px-8 sm:py-6">
          <div className="px-2"><p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">One idea</p><p className="mt-1 text-[11px] text-slate-500 sm:text-xs">is all you need to start</p></div>
          <div className="px-2"><p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">Better questions</p><p className="mt-1 text-[11px] text-slate-500 sm:text-xs">not another long form</p></div>
          <div className="px-2"><p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">A real plan</p><p className="mt-1 text-[11px] text-slate-500 sm:text-xs">ready to share and refine</p></div>
        </div>
      </section>

      <section id="how-it-works" className="relative mx-auto max-w-6xl scroll-mt-8 px-6 pb-24 pt-10 lg:px-10 lg:pb-32">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">The process</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Seven steps from “maybe” to “let’s go.”</h2>
          <p className="mt-4 text-sm leading-6 text-slate-400 sm:text-base">A guided path that turns uncertainty into shared understanding.</p>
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
            Start with your idea <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <footer className="relative border-t border-white/[0.06] px-6 py-6 text-center text-xs text-slate-600">
        Make the next step the clear one.
      </footer>
    </main>
  );
}
