import { market } from "@/content/home";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function MarketStats() {
  return (
    <Section tone="ink" labelledBy="market-title">
      <h2 id="market-title" className="sr-only">
        The online grocery gap
      </h2>
      <dl className="grid gap-10 md:grid-cols-3 md:gap-8">
        {market.stats.map((s, i) => (
          <Reveal key={s.value} delay={i * 0.08} className="border-t border-cream/15 pt-6">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <p className="font-display text-[64px] font-semibold leading-none tracking-[-0.04em] text-white md:text-[76px]">{s.value}</p>
              <p className="mt-3 text-lg text-cream/90">
                {s.label}
                <sup className="ml-0.5 text-xs text-cream/70">{i + 1}</sup>
              </p>
            </dd>
          </Reveal>
        ))}
      </dl>
      <p className="mt-14 font-display text-2xl font-semibold md:text-3xl">{market.closing}</p>
      <ol className="mt-8 space-y-1 text-xs text-cream/70">
        {market.stats.map((s, i) => (
          <li key={s.source}>
            <sup>{i + 1}</sup> Source: {s.source}
          </li>
        ))}
      </ol>
    </Section>
  );
}
