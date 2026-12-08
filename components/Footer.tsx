import { Mail, Phone } from "lucide-react";
import { footer } from "@/content/home";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-16 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm text-cream/75">The AI platform for independent grocers.</p>
            <ul className="mt-6 space-y-2 text-sm">
              <li>
                <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 text-cream/85 hover:text-cream">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-cream/85 hover:text-cream">
                  <Mail className="h-4 w-4" aria-hidden="true" /> {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footer.columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-cream/70">{col.title}</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-cream/85 hover:text-cream hover:underline">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-cream/15 pt-6 text-sm text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.year} {site.name}
          </p>
          <ul className="flex gap-5">
            {footer.legal.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-cream hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
