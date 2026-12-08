"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { hero } from "@/content/home";
import { useDemo } from "@/components/demo/Providers";
import { btn } from "@/components/ui/styles";

export interface ReportData {
  storeName: string;
  score: number;
  missingSales: number;
  supplierSavings: number;
  /** Personalised fixes; falls back to the default list. */
  fixes?: string[];
  /** Badge text; falls back to the demo label. */
  label?: string;
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function grade(score: number) {
  if (score < 45) return { label: "Needs work", color: "#C2410C", track: "#FDE3D6" };
  if (score < 70) return { label: "Fair", color: "#B7791F", track: "#FBEFD3" };
  return { label: "Strong", color: "#1D3FCC", track: "#DCE4FF" };
}

function Gauge({ score }: { score: number }) {
  const g = grade(score);
  const r = 70;
  const len = Math.PI * r;
  return (
    <div className="relative mx-auto w-[150px]">
      <svg viewBox="0 0 180 100" className="w-full" aria-hidden="true">
        <path d="M20 90 A70 70 0 0 1 160 90" stroke={g.track} strokeWidth="16" fill="none" strokeLinecap="round" />
        <path
          d="M20 90 A70 70 0 0 1 160 90"
          stroke={g.color}
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - score / 100)}
          style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
        />
      </svg>
      <p className="absolute inset-x-0 bottom-0 text-center font-display text-3xl font-semibold leading-none">
        {score}
        <span className="text-base text-ink/70">/100</span>
      </p>
    </div>
  );
}

/** Inline result of the Free Store Report. Hidden until the visitor searches. */
export function ReportCard({ phase, step, report }: { phase: "idle" | "loading" | "done"; step: number; report: ReportData | null }) {
  const { openDemo } = useDemo();
  const r = hero.report;

  return (
    <div aria-live="polite" aria-busy={phase === "loading"} className="mx-auto max-w-[920px]">
      <AnimatePresence mode="wait" initial={false}>
        {phase === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 rounded-3xl border border-ink/10 bg-white p-6 text-left shadow-lift"
          >
            <p className="font-display text-xl font-semibold">Building your report…</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {hero.loadingSteps.map((s, i) => (
                <li key={s} className={`flex items-center gap-2 text-sm ${i > step ? "text-ink/60" : "text-ink"}`}>
                  {i < step ? (
                    <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  ) : i === step ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-brand" aria-hidden="true" />
                  ) : (
                    <span className="h-4 w-4 shrink-0 rounded-full border border-ink/25" aria-hidden="true" />
                  )}
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {phase === "done" && report && (
          <motion.div
            key={report.storeName}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 rounded-3xl border border-ink/10 bg-white p-5 text-left shadow-lift md:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-xl font-semibold">{report.storeName}</p>
              <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-ink/80">{report.label ?? r.resultLabel}</span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-[200px_1fr_1.3fr]">
              <div className="rounded-2xl bg-cream p-4 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/65">{r.scoreTitle}</p>
                <Gauge score={report.score} />
                <p className="mt-1 text-sm font-semibold" style={{ color: grade(report.score).color }}>
                  {grade(report.score).label}
                </p>
              </div>

              <div className="grid gap-3">
                <div className="rounded-2xl bg-cream px-4 py-3">
                  <p className="text-xs text-ink/70">{r.missingLabel}</p>
                  <p className="font-display text-2xl font-semibold text-[#C2410C]">{usd.format(report.missingSales)}/mo</p>
                </div>
                <div className="rounded-2xl bg-cream px-4 py-3">
                  <p className="text-xs text-ink/70">{r.savingsLabel}</p>
                  <p className="font-display text-2xl font-semibold text-brand-dark">{usd.format(report.supplierSavings)}/mo</p>
                </div>
              </div>

              <div className="flex flex-col rounded-2xl bg-cream px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/65">{r.fixesTitle}</p>
                <ol className="mt-2 space-y-1.5 text-sm leading-snug">
                  {(report.fixes ?? r.fixes).map((f, i) => (
                    <li key={f} className="flex gap-2">
                      <span className="font-semibold text-brand-dark">{i + 1}.</span>
                      {f}
                    </li>
                  ))}
                </ol>
                <button type="button" onClick={openDemo} aria-haspopup="dialog" className={`${btn.primary} ${btn.small} mt-4 self-start`}>
                  {r.button}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
