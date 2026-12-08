import { Handshake, Layers, LineChart, RefreshCcw } from "lucide-react";
import { operate } from "@/content/home";
import { NewBadge } from "@/components/ui/Badges";
import { Eyebrow, H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PriceCompareDemo } from "./operate/PriceCompareDemo";

const icons = [Layers, RefreshCcw, LineChart];

export function OperateDeepDive() {
  return (
    <Section id="operate" tone="ink" labelledBy="operate-title">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2">
          <Eyebrow tone="light">{operate.eyebrow}</Eyebrow>
          <NewBadge className="mb-3" />
        </div>
        <H2 id="operate-title">{operate.title}</H2>
        <p className="mt-4 text-lg text-cream/85">{operate.sub}</p>
      </div>

      <div className="mt-12">
        <PriceCompareDemo />
      </div>

      <div id="operate-features" className="mt-16 grid gap-5 md:grid-cols-3">
        {operate.features.map((f, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={f.title} delay={i * 0.08} className="rounded-2xl border border-cream/15 bg-cream/[0.04] p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-blue">
                <Icon className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-cream/80">{f.body}</p>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-8 flex items-center gap-2 text-sm text-cream/80">
        <Handshake className="h-4 w-4 text-slate-blue-light" aria-hidden="true" />
        {operate.note}
      </p>
    </Section>
  );
}
