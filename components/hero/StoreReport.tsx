"use client";

import { ArrowUpRight, Loader2, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { cta, hero } from "@/content/home";
import { sampleReport, stores, type MockStore } from "@/data/stores";
import { btn } from "@/components/ui/styles";
import { ReportPhone, type ReportData } from "./ReportPhone";

type Phase = "idle" | "loading" | "done";
const STEP_MS = 700;

/** Deterministic pseudo-estimate for store names that aren't in the mock list. */
function estimateFor(name: string): ReportData {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return {
    storeName: name,
    score: 25 + (h % 40),
    missingSales: 9000 + (h % 160) * 100,
    supplierSavings: 1800 + (h % 40) * 100,
  };
}

export function StoreReport({ intro }: { intro: ReactNode }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [selected, setSelected] = useState<MockStore | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [report, setReport] = useState<ReportData>({ storeName: null, ...sampleReport });

  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const uid = useId();
  const listId = `${uid}-list`;
  const optId = (i: number) => `${uid}-opt-${i}`;

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stores.slice(0, 6);
    return stores.filter((s) => s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function choose(s: MockStore) {
    setSelected(s);
    setQuery(s.name);
    setOpen(false);
    setActive(-1);
    setError("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, matches.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && open && active >= 0 && matches[active]) {
      e.preventDefault();
      choose(matches[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const name = query.trim();
    if (!name) {
      setError("Type your store name to get your report.");
      inputRef.current?.focus();
      return;
    }
    setOpen(false);
    const store = selected && selected.name === name ? selected : stores.find((s) => s.name.toLowerCase() === name.toLowerCase());
    const data: ReportData = store
      ? { storeName: store.name, score: store.score, missingSales: store.missingSales, supplierSavings: store.supplierSavings }
      : estimateFor(name);

    timers.current.forEach(clearTimeout);
    setPhase("loading");
    setStep(0);
    timers.current = [
      window.setTimeout(() => setStep(1), STEP_MS),
      window.setTimeout(() => setStep(2), STEP_MS * 2),
      window.setTimeout(() => {
        setReport(data);
        setPhase("done");
      }, STEP_MS * 3),
    ];
  }

  const showList = open && matches.length > 0;

  return (
    <div>
      {intro}

      <form id="store-report" onSubmit={onSubmit} className="mx-auto mt-10 max-w-[640px]" noValidate>
        <label htmlFor={`${uid}-input`} className="sr-only">
          {hero.searchLabel}
        </label>
        <div className="relative rounded-[28px] border border-ink/10 bg-white p-2 shadow-[0_2px_4px_rgb(15_26_20/0.04),0_16px_40px_-12px_rgb(43_89_255/0.25)] focus-within:border-brand/50 focus-within:ring-4 focus-within:ring-brand/15 sm:rounded-full">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/45" aria-hidden="true" />
              <input
                ref={inputRef}
                id={`${uid}-input`}
                type="text"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={showList}
                aria-controls={listId}
                aria-activedescendant={showList && active >= 0 ? optId(active) : undefined}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${uid}-err` : `${uid}-fine`}
                autoComplete="off"
                placeholder={hero.searchLabel}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelected(null);
                  setOpen(true);
                  setActive(-1);
                  if (error) setError("");
                }}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
                onKeyDown={onKeyDown}
                className="h-12 w-full rounded-full bg-transparent pl-12 pr-4 text-base outline-none placeholder:text-ink/45 focus-visible:outline-none sm:h-14"
              />
            </div>
            <button type="submit" disabled={phase === "loading"} className={`${btn.primary} h-12 !px-6 !text-base sm:h-14`}>
              {phase === "loading" ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : null}
              {cta.report}
              {phase !== "loading" && <ArrowUpRight className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
          <ul
            id={listId}
            role="listbox"
            aria-label="Matching stores"
            hidden={!showList}
            className="absolute left-0 right-0 top-full z-20 mt-2 max-h-72 overflow-auto rounded-2xl border border-ink/10 bg-white p-1.5 text-left shadow-lift"
          >
            {matches.map((s, i) => (
              <li
                key={s.id}
                id={optId(i)}
                role="option"
                aria-selected={i === active}
                // mousedown (not click) so it fires before the input's blur closes the list
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(s);
                }}
                onMouseEnter={() => setActive(i)}
                className={`cursor-pointer rounded-xl px-3 py-2 ${i === active ? "bg-cream" : ""}`}
              >
                <span className="font-medium">{s.name}</span>
                <span className="ml-2 text-sm text-ink/65">{s.city}</span>
              </li>
            ))}
          </ul>
        </div>
        {error ? (
          <p id={`${uid}-err`} className="mt-3 text-center text-sm text-red-700">
            {error}
          </p>
        ) : (
          <p id={`${uid}-fine`} className="mt-4 text-center text-sm text-ink/60">
            {hero.fine}
          </p>
        )}
      </form>

      {/* Phone sits on a soft green stage; floating chips echo the report on wide screens. */}
      <div className="relative mt-14 md:mt-20">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-[38%] rounded-t-[32px] bg-gradient-to-br from-brand-dark via-brand to-[#C9D6FF]"
        />
        <div
          aria-hidden="true"
          className="absolute left-[6%] top-[52%] hidden rounded-2xl bg-white/95 px-4 py-3 shadow-lift backdrop-blur lg:block"
        >
          <p className="text-xs font-medium text-ink/60">Online orders this week</p>
          <p className="font-display text-2xl font-semibold tracking-[-0.03em]">+142</p>
        </div>
        <div
          aria-hidden="true"
          className="absolute right-[6%] top-[66%] hidden rounded-2xl bg-white/95 px-4 py-3 shadow-lift backdrop-blur lg:block"
        >
          <p className="text-xs font-medium text-ink/60">Cheaper supplier found</p>
          <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-brand-dark">−11% on eggs</p>
        </div>
        <div className="relative pb-10 md:pb-14">
          <ReportPhone phase={phase} step={step} report={report} />
        </div>
      </div>
    </div>
  );
}
