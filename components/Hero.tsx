import { Star } from "lucide-react";
import { hero } from "@/content/home";
import { IllustrativeLabel } from "@/components/ui/Badges";
import { StoreReport } from "./hero/StoreReport";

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
      <h1 className="mt-6 font-display text-[42px] font-semibold leading-[1.02] tracking-[-0.045em] text-ink sm:text-[56px] lg:text-[76px] xl:text-[84px]">
        {hero.title}
      </h1>
      <p className="mx-auto mt-6 max-w-[620px] text-lg text-ink/70 md:text-xl">{hero.sub}</p>
    </div>
  );

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden bg-white pt-14 md:pt-24">
      <div className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <StoreReport intro={intro} />
      </div>
    </section>
  );
}
