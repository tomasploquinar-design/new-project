import { Check } from "lucide-react";
import { pillars, pricing } from "@/content/home";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { btn } from "@/components/ui/styles";

export function PricingTeaser() {
  const cols = [
    { name: pillars.grow.name, bullets: pricing.growBullets, color: "text-leaf-dark", check: "text-leaf" },
    { name: pillars.operate.name, bullets: pricing.operateBullets, color: "text-slate-blue", check: "text-slate-blue" },
  ];
  return (
    <Section id="pricing" tone="cream" labelledBy="pricing-title">
      <div className="mx-auto max-w-3xl rounded-2xl border border-ink/10 bg-white p-8 text-center shadow-lift md:p-12">
        <h2 id="pricing-title" className="font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          {pricing.title}
        </h2>
        <p className="mt-6">
          <span className="font-display text-[60px] font-semibold leading-none tracking-tight">{site.price}</span>
          <span className="ml-1 text-ink/70">{pricing.priceSuffix}</span>
        </p>
        <div className="mt-8 grid gap-6 text-left sm:grid-cols-2">
          {cols.map((c) => (
            <div key={c.name}>
              <p className={`text-sm font-bold uppercase tracking-[0.14em] ${c.color}`}>{c.name}</p>
              <ul className="mt-3 space-y-2">
                {c.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <Check className={`mt-0.5 h-5 w-5 shrink-0 ${c.check}`} aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a href={pricing.href} className={`${btn.outline} mt-10`}>
          {pricing.button}
        </a>
      </div>
    </Section>
  );
}
