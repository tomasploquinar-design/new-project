import { Gift } from "lucide-react";
import { cta, finalCta } from "@/content/home";
import { DemoButton } from "@/components/demo/DemoButton";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { btn } from "@/components/ui/styles";

export function FinalCta() {
  const l = finalCta.loyalty;
  return (
    <section aria-labelledby="final-title" className="bg-brand py-16 text-white md:py-24">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 id="final-title" className="font-display text-[40px] font-semibold leading-[1.05] tracking-tight md:text-6xl">
            {finalCta.title}
          </h2>
          <p className="mt-5 max-w-lg text-lg text-white/90">{finalCta.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <DemoButton className={`${btn.light} ${btn.large}`} />
            <a href="#store-report" className={`${btn.outlineLight} ${btn.large}`}>
              {cta.report}
            </a>
          </div>
        </div>
        <PhoneFrame label={`Loyalty card showing ${l.points}: ${l.message}`} className="max-w-[270px]">
          <div className="flex flex-1 flex-col px-4 pt-4">
            <p className="font-display text-lg font-semibold">{l.store}</p>
            <p className="text-xs text-ink/65">Rewards</p>
            <div className="mt-4 rounded-2xl bg-ink p-4 text-cream">
              <p className="text-xs uppercase tracking-wider text-cream/70">Your progress</p>
              <p className="mt-1 font-display text-2xl font-semibold">{l.points}</p>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-cream/15">
                <div className="h-full w-4/5 rounded-full bg-citrus" />
              </div>
              <div className="mt-3 grid grid-cols-10 gap-1">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className={`aspect-square rounded-full ${i < 8 ? "bg-brand-light" : "border border-cream/30"}`} />
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white p-3 text-ink shadow-soft">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-citrus/15">
                <Gift className="h-4 w-4" />
              </span>
              <p className="text-sm font-semibold leading-snug">{l.message}</p>
            </div>
            <div className="mt-3 rounded-2xl bg-white p-3 text-xs text-ink/70 shadow-soft">Member price: Rotisserie chicken $6.99</div>
            <div className="mt-3 rounded-2xl bg-white p-3 text-xs font-semibold text-ink">This week&apos;s ad is live · 24 new deals</div>
          </div>
        </PhoneFrame>
      </div>
    </section>
  );
}
