"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { results } from "@/content/home";
import { IllustrativeLabel } from "@/components/ui/Badges";
import { Eyebrow, H2 } from "@/components/ui/Section";

export function ResultsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="customers" aria-labelledby="results-title" className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>{results.eyebrow}</Eyebrow>
            <H2 id="results-title">{results.title}</H2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={!canPrev}
              aria-label="Previous results"
              aria-controls="results-track"
              className="rounded-full border border-ink/20 bg-white p-3 hover:bg-ink hover:text-cream disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-ink"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={!canNext}
              aria-label="Next results"
              aria-controls="results-track"
              className="rounded-full border border-ink/20 bg-white p-3 hover:bg-ink hover:text-cream disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-ink"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable region is focusable so keyboard users can scroll it with arrow keys. */}
      <ul
        id="results-track"
        ref={trackRef}
        tabIndex={0}
        aria-label="Customer results, scroll horizontally"
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 md:scroll-px-8 md:px-8 xl:scroll-px-[calc((100vw-1200px)/2+2rem)] xl:px-[calc((100vw-1200px)/2+2rem)]"
      >
        {results.items.map((r) => (
          <li
            key={r.id}
            className="relative flex w-[280px] shrink-0 snap-start flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:w-[320px]"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  r.pillar === "grow" ? "bg-leaf/10 text-leaf-dark" : "bg-slate-blue/10 text-slate-blue"
                }`}
              >
                {r.pillar === "grow" ? "Grow" : "Operate"}
              </span>
              {r.placeholder && <IllustrativeLabel />}
            </div>
            <p className="mt-5 font-display text-[44px] font-semibold leading-none tracking-tight md:text-[52px]">{r.metric}</p>
            <p className="mt-2 text-lg text-ink/85">{r.detail}</p>
            <div className="mt-auto pt-6">
              <p className="font-semibold">{r.store}</p>
              <p className="text-sm text-ink/70">
                {r.city} · {r.owner}
              </p>
              {r.storyHref && (
                <a href={r.storyHref} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-leaf-dark hover:underline">
                  Read the story <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">of {r.store}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
