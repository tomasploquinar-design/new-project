"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { hero } from "@/content/home";
import { useDemo } from "@/components/demo/Providers";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { btn } from "@/components/ui/styles";

export interface ReportData {
  storeName: string | null; // null = sample report
  score: number;
  missingSales: number;
  supplierSavings: number;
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
    <div className="relative mx-auto w-[140px] sm:w-[170px]">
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
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="font-display text-3xl font-semibold leading-none sm:text-4xl">
          {score}
          <span className="text-base text-ink/70">/100</span>
        </p>
      </div>
    </div>
  );
}

export function ReportPhone({ phase, step, report }: { phase: "idle" | "loading" | "done"; step: number; report: ReportData }) {
  const { openDemo } = useDemo();
  const g = grade(report.score);
  const r = hero.report;

  return (
    <div className="relative">
      <PhoneFrame className="max-w-[300px] sm:max-w-[320px]">
        <div className="flex flex-1 flex-col px-4 pb-4 pt-3" aria-live="polite" aria-busy={phase === "loading"}>
          <AnimatePresence mode="wait" initial={false}>
            {phase === "loading" ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-1 flex-col justify-center gap-4 px-2"
              >
                <p className="text-center font-display text-xl font-semibold">Building your report…</p>
                <ul className="space-y-3">
                  {hero.loadingSteps.map((s, i) => (
                    <li key={s} className={`flex items-center gap-2 text-sm ${i > step ? "text-ink/65" : "text-ink"}`}>
                      {i < step ? (
                        <Check className="h-4 w-4 text-brand" aria-hidden="true" />
                      ) : i === step ? (
                        <Loader2 className="h-4 w-4 animate-spin text-citrus-dark" aria-hidden="true" />
                      ) : (
                        <span className="h-4 w-4 rounded-full border border-ink/25" aria-hidden="true" />
                      )}
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : (
              <motion.div
                key={report.storeName ?? "sample"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-1 flex-col"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold">{report.storeName ?? "Your store"}</p>
                  <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold">
                    {report.storeName ? r.resultLabel : r.sampleLabel}
                  </span>
                </div>

                <div className="mt-3 rounded-2xl bg-white p-3 shadow-soft">
                  <p className="text-center text-xs font-semibold uppercase tracking-wider text-ink/65">{r.scoreTitle}</p>
                  <Gauge score={report.score} />
                  <p className="mt-1 text-center text-sm font-semibold" style={{ color: g.color }}>
                    {g.label}
                  </p>
                </div>

                <div className="mt-2 rounded-2xl bg-white px-3 py-2.5 shadow-soft">
                  <p className="text-xs text-ink/70">{r.missingLabel}</p>
                  <p className="font-display text-xl font-semibold text-[#C2410C] sm:text-2xl">{usd.format(report.missingSales)}/mo</p>
                </div>
                <div className="mt-2 rounded-2xl bg-white px-3 py-2.5 shadow-soft">
                  <p className="text-xs text-ink/70">{r.savingsLabel}</p>
                  <p className="font-display text-xl font-semibold text-brand sm:text-2xl">{usd.format(report.supplierSavings)}/mo</p>
                </div>

                <div className="mt-2 rounded-2xl bg-white px-3 py-2.5 shadow-soft">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink/65">{r.fixesTitle}</p>
                  <ol className="mt-1 space-y-0.5 text-[12px] leading-snug sm:text-[13px]">
                    {r.fixes.map((f, i) => (
                      <li key={f} className="flex gap-2">
                        <span className="font-semibold text-brand">{i + 1}.</span>
                        {f}
                      </li>
                    ))}
                  </ol>
                </div>

                <button type="button" onClick={openDemo} aria-haspopup="dialog" className={`${btn.primary} mt-auto w-full shrink-0  !py-2.5 !text-sm`}>
                  {r.button}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PhoneFrame>
    </div>
  );
}
