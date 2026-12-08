"use client";

import { ArrowUpRight, Loader2, MapPin, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { cta, hero } from "@/content/home";
import { stores } from "@/data/stores";
import { btn } from "@/components/ui/styles";
import { reportFromPlace } from "@/lib/report-score";
import type { PlaceSuggestion } from "@/app/api/places/autocomplete/route";
import type { PlaceSignals } from "@/app/api/places/details/route";
import { PlatformPanels } from "./PlatformPanels";
import { ReportCard, type ReportData } from "./ReportCard";

type Phase = "idle" | "loading" | "done";
/** "google" = live Places lookups; "mock" = no API key configured, use the fictional demo stores. */
type Source = "google" | "mock";
const STEP_MS = 700;
const DEBOUNCE_MS = 250;

interface Option {
  id: string;
  name: string;
  sub: string;
  placeId?: string;
  report?: ReportData;
}

/** Deterministic pseudo-estimate for store names we can't look up. */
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

const mockOptions: Option[] = stores.map((s) => ({
  id: s.id,
  name: s.name,
  sub: s.city,
  report: { storeName: s.name, score: s.score, missingSales: s.missingSales, supplierSavings: s.supplierSavings },
}));

async function postJson<T>(url: string, body: unknown, signal?: AbortSignal): Promise<{ status: number; data: T | null }> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal });
  return { status: res.status, data: (await res.json().catch(() => null)) as T | null };
}

export function StoreReport({ intro }: { intro: ReactNode }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [selected, setSelected] = useState<Option | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [report, setReport] = useState<ReportData | null>(null);
  const [source, setSource] = useState<Source>("google");
  const [remote, setRemote] = useState<{ q: string; options: Option[] }>({ q: "", options: [] });
  const [searching, setSearching] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const sessionToken = useRef<string | null>(null);
  const uid = useId();
  const listId = `${uid}-list`;
  const optId = (i: number) => `${uid}-opt-${i}`;

  const mockMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return mockOptions.slice(0, 6);
    return mockOptions.filter((o) => o.name.toLowerCase().includes(q) || o.sub.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  const trimmed = query.trim();
  const wantsLookup = source === "google" && trimmed.length >= 2 && !(selected && selected.name === trimmed);
  // Only show Google results that belong to what's currently typed.
  const matches = source === "mock" ? mockMatches : wantsLookup && remote.q === trimmed ? remote.options : [];
  const isSearching = searching && wantsLookup;

  // Live Google Places lookups, debounced. Falls back to demo stores if the server has no API key.
  useEffect(() => {
    if (!wantsLookup) return;
    const q = trimmed;
    const ctrl = new AbortController();
    const id = window.setTimeout(async () => {
      sessionToken.current ??= crypto.randomUUID();
      setSearching(true);
      try {
        const { status, data } = await postJson<{ suggestions?: PlaceSuggestion[] }>(
          "/api/places/autocomplete",
          { input: q, sessionToken: sessionToken.current },
          ctrl.signal,
        );
        if (status === 503) {
          setSource("mock");
          return;
        }
        setRemote({
          q,
          options: (data?.suggestions ?? []).map((sg) => ({ id: sg.placeId, placeId: sg.placeId, name: sg.name, sub: sg.address })),
        });
      } catch (err) {
        if ((err as Error).name !== "AbortError") setRemote({ q, options: [] });
      } finally {
        if (!ctrl.signal.aborted) setSearching(false);
      }
    }, DEBOUNCE_MS);
    return () => {
      ctrl.abort();
      window.clearTimeout(id);
    };
  }, [trimmed, wantsLookup]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function choose(o: Option) {
    setSelected(o);
    setQuery(o.name);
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

  /** Resolve the report for whatever is in the box: a Google place, a demo store, or a name-only estimate. */
  async function buildReport(name: string): Promise<ReportData> {
    const pick =
      selected && selected.name === name
        ? selected
        : matches.find((o) => o.name.toLowerCase() === name.toLowerCase()) ?? (source === "google" ? matches[0] : undefined);

    if (pick?.report) return pick.report;
    if (pick?.placeId) {
      try {
        const { data } = await postJson<{ place?: PlaceSignals }>("/api/places/details", {
          placeId: pick.placeId,
          sessionToken: sessionToken.current,
        });
        // A details call closes the billing session; the next search starts a new one.
        sessionToken.current = null;
        if (data?.place) return reportFromPlace(data.place, hero.report.liveLabel);
      } catch {
        /* fall through to the name-only estimate */
      }
    }
    return estimateFor(pick?.name ?? name);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const name = query.trim();
    if (!name) {
      setError("Type your store name to get your report.");
      inputRef.current?.focus();
      return;
    }
    setOpen(false);

    timers.current.forEach(clearTimeout);
    setPhase("loading");
    setStep(0);
    timers.current = [window.setTimeout(() => setStep(1), STEP_MS), window.setTimeout(() => setStep(2), STEP_MS * 2)];

    // Run the lookup alongside the loading animation; show the result once both are done.
    const [data] = await Promise.all([buildReport(name), new Promise((r) => setTimeout(r, STEP_MS * 3))]);
    setReport(data);
    setPhase("done");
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
              {isSearching ? (
                <Loader2 className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin text-ink/45" aria-hidden="true" />
              ) : (
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/45" aria-hidden="true" />
              )}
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
            {matches.map((o, i) => (
              <li
                key={o.id}
                id={optId(i)}
                role="option"
                aria-selected={i === active}
                // mousedown (not click) so it fires before the input's blur closes the list
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(o);
                }}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl px-3 py-2 ${i === active ? "bg-cream" : ""}`}
              >
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-ink/45" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block truncate font-medium">{o.name}</span>
                  <span className="block truncate text-sm text-ink/65">{o.sub}</span>
                </span>
              </li>
            ))}
            {source === "google" && (
              <li role="presentation" className="px-3 pb-1 pt-2 text-right text-[11px] text-ink/50">
                Results from Google
              </li>
            )}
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

      <ReportCard phase={phase} step={step} report={report} />

      {/* What the platform does, on the brand-blue stage. */}
      <div className="mt-14 rounded-[32px] bg-gradient-to-br from-brand-dark via-brand to-[#C9D6FF] p-3 sm:p-4 md:mt-20 md:p-6">
        <PlatformPanels />
      </div>
    </div>
  );
}
