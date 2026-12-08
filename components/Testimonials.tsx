import { testimonials } from "@/content/home";
import { IllustrativeLabel } from "@/components/ui/Badges";
import { Eyebrow, H2, Section } from "@/components/ui/Section";

const avatarTones = ["bg-leaf text-white", "bg-slate-blue text-white", "bg-wheat text-ink", "bg-citrus text-ink"];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .replace(/[^A-Za-z]/g, "")
    .slice(0, 2)
    .toUpperCase();
}

export function Testimonials() {
  return (
    <Section tone="white" labelledBy="reviews-title">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>{testimonials.eyebrow}</Eyebrow>
        <H2 id="reviews-title">{testimonials.title}</H2>
      </div>

      {/* TODO: real G2/Capterra badges once earned — do not add badges before then. */}
      <div className="mt-8 flex min-h-0 flex-wrap justify-center gap-4" aria-hidden="true" />

      <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {testimonials.items.map((t, i) => (
          <figure key={t.id} className="mb-5 break-inside-avoid rounded-2xl border border-ink/10 bg-cream p-6 shadow-soft">
            {t.placeholder && <IllustrativeLabel className="mb-3" />}
            <blockquote>
              <p className="font-display text-xl font-semibold leading-snug">“{t.headline}”</p>
              <p className="mt-3 text-ink/80">{t.quote}</p>
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${avatarTones[i % avatarTones.length]}`}
              >
                {initials(t.name)}
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-sm text-ink/70">
                  {t.store}, {t.city}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
