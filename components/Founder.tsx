import { founder } from "@/content/home";
import { site } from "@/content/site";
import { H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Founder() {
  return (
    <Section tone="white" labelledBy="beliefs-title">
      <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          {/* TODO: photo of the founder (portrait, ~4:5). Gradient block is a placeholder. */}
          <div
            role="img"
            aria-label={`Portrait of ${site.founderName} (photo coming soon)`}
            className="aspect-[4/5] w-full max-w-[380px] rounded-2xl bg-gradient-to-b from-cream to-brand/10"
          />
          <p className="mt-4 font-semibold">
            {site.founderName}, {site.founderTitle}
          </p>
        </div>
        <div>
          <H2 id="beliefs-title">{founder.title}</H2>
          <ul className="mt-10 space-y-9">
            {founder.beliefs.map((b, i) => (
              <li key={b.title}>
                <Reveal delay={i * 0.08} className="border-l-4 border-brand pl-5">
                  <h3 className="font-display text-xl font-semibold leading-snug md:text-2xl">{b.title}</h3>
                  <p className="mt-2 text-ink/80">{b.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
