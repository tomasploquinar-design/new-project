import { ArrowRight } from "lucide-react";
import { pillars } from "@/content/home";
import { NewBadge } from "@/components/ui/Badges";
import { Eyebrow, H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PriceTableMini, StorefrontMini } from "@/components/mockups/PillarMockups";

const accents = {
  grow: { bar: "bg-leaf", chip: "bg-leaf/10 text-leaf-dark", link: "text-leaf-dark", soft: "bg-leaf/5" },
  operate: { bar: "bg-slate-blue", chip: "bg-slate-blue/10 text-slate-blue", link: "text-slate-blue", soft: "bg-slate-blue/5" },
};

export function Pillars() {
  const cards = [
    { key: "grow" as const, data: pillars.grow, mockup: <StorefrontMini />, isNew: false },
    { key: "operate" as const, data: pillars.operate, mockup: <PriceTableMini />, isNew: true },
  ];
  return (
    <Section tone="white" labelledBy="pillars-title">
      <div className="max-w-2xl">
        <Eyebrow>{pillars.eyebrow}</Eyebrow>
        <H2 id="pillars-title">{pillars.title}</H2>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {cards.map(({ key, data, mockup, isNew }, i) => {
          const a = accents[key];
          return (
            <Reveal key={key} delay={i * 0.1}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-cream shadow-soft">
                <div className={`h-1.5 ${a.bar}`} />
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-bold uppercase tracking-[0.14em] ${a.link}`}>{data.name}</p>
                    {isNew && <NewBadge />}
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight">{data.title}</h3>
                  <p className="mt-3 text-ink/80">{data.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {data.chips.map((c) => (
                      <li key={c} className={`rounded-full px-3 py-1 text-sm font-medium ${a.chip}`}>
                        {c}
                      </li>
                    ))}
                  </ul>
                  <div className={`mt-6 rounded-2xl p-4 ${a.soft}`}>
                    <div className="mx-auto max-w-[420px]">{mockup}</div>
                  </div>
                  <a href={data.href} className={`mt-6 inline-flex items-center gap-1 font-semibold hover:underline ${a.link}`}>
                    Explore {data.name}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
