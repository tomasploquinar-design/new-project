import { Check } from "lucide-react";
import { grow } from "@/content/home";
import { Eyebrow, H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { GrowMockup } from "@/components/mockups/GrowMockups";

export function GrowDeepDive() {
  return (
    <Section id="grow" tone="white" labelledBy="grow-title">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>{grow.eyebrow}</Eyebrow>
        <H2 id="grow-title">{grow.title}</H2>
        <p className="mt-4 text-lg text-ink/80">{grow.sub}</p>
      </div>

      <div className="mt-16 space-y-20 md:space-y-28">
        {grow.rows.map((row, i) => (
          <div key={row.id} id={row.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className={`max-w-xl ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <p className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 font-display text-lg font-semibold text-brand-dark">
                {i + 1}
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{row.title}</h3>
              <p className="mt-4 text-lg text-ink/80">{row.body}</p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-dark">
                <Check className="h-4 w-4" aria-hidden="true" /> Set up and managed by our team
              </p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[28px] bg-cream p-6 md:p-10">
              <GrowMockup kind={row.mockup} label={row.mockupLabel} />
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  );
}
