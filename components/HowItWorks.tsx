import { howItWorks } from "@/content/home";
import { DemoButton } from "@/components/demo/DemoButton";
import { Eyebrow, H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { btn } from "@/components/ui/styles";

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="cream" labelledBy="how-title">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
        <H2 id="how-title">{howItWorks.title}</H2>
      </div>
      <div className="relative mt-14">
        {/* dashed connector: vertical on mobile, horizontal on desktop */}
        <span
          aria-hidden="true"
          className="absolute bottom-8 left-7 top-8 border-l-2 border-dashed border-brand/40 md:bottom-auto md:left-[16.66%] md:right-[16.66%] md:top-7 md:border-l-0 md:border-t-2"
        />
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
        {howItWorks.steps.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.1} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand font-display text-2xl font-semibold text-white ring-8 ring-white">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold leading-snug md:mt-5">{s.title}</h3>
                <p className="mt-2 text-ink/75">{s.body}</p>
              </div>
            </Reveal>
          </li>
        ))}
        </ol>
      </div>
      <div className="mt-14 text-center">
        <DemoButton className={`${btn.primary} ${btn.large}`} />
      </div>
    </Section>
  );
}
