import { Star } from "lucide-react";
import type { ReactNode } from "react";
import { hero } from "@/content/home";
import { IllustrativeLabel } from "@/components/ui/Badges";
import { StoreReport } from "./hero/StoreReport";
import { Typewriter } from "./hero/Typewriter";

/** Wraps each phrase in a marker-style highlight. */
function highlight(text: string, phrases: string[]): ReactNode[] {
  const pattern = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "i");
  return text.split(pattern).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded-[4px] bg-transparent bg-[linear-gradient(transparent_58%,#D6E0FF_58%)] px-0.5 font-semibold text-brand-dark">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function Hero() {
  const { rating } = hero;
  const intro = (
    <div className="mx-auto max-w-[1040px] text-center">
      <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[15px] font-medium text-ink/75">
        <span className="font-semibold text-ink">{rating.score}</span>
        <span className="flex" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="h-4 w-4 fill-ink text-ink" />
          ))}
        </span>
        <span>{rating.label}</span>
        {rating.placeholder && <IllustrativeLabel />}
      </p>
      <h1 className="mt-6 font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-[56px] lg:text-[76px] xl:text-[88px]">
        {hero.titleLead}
        {/* Fixed-height line so the changing word never shifts the layout. */}
        <span className="block min-h-[2.2em] text-brand-dark sm:min-h-[1.1em] sm:whitespace-nowrap">
          <Typewriter words={hero.storeTypes} />
        </span>
        <span className="sr-only"> independent food retailers: {hero.storeTypes.join(", ")}.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-[620px] text-lg text-ink/70 md:text-xl">{highlight(hero.sub, hero.subHighlights)}</p>
    </div>
  );

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden bg-white pb-16 pt-14 md:pb-28 md:pt-24">
      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <StoreReport intro={intro} />
      </div>
    </section>
  );
}
