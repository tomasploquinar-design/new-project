import {
  BadgePercent,
  Boxes,
  Megaphone,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { heroPlatform } from "@/content/home";
import { NewBadge } from "@/components/ui/Badges";

const panels: { key: "grow" | "operate"; icons: LucideIcon[]; tile: string; label: string; isNew: boolean }[] = [
  { key: "grow", icons: [Smartphone, Search, Megaphone, MessageCircle], tile: "bg-brand", label: "text-brand-dark", isNew: false },
  { key: "operate", icons: [BadgePercent, ShoppingCart, Boxes, ShieldCheck], tile: "bg-navy", label: "text-navy", isNew: true },
];

/** Hero "what the platform does" panels: Grow (we build your online presence) and Operate (your sourcing agent). */
export function PlatformPanels() {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
      {panels.map(({ key, icons, tile, label, isNew }) => {
        const p = heroPlatform[key];
        return (
          <article key={key} className="flex flex-col rounded-3xl bg-white p-6 text-left shadow-lift md:p-8">
            <div className="flex items-center gap-2">
              <p className={`text-sm font-bold uppercase tracking-[0.14em] ${label}`}>{p.name}</p>
              {isNew && <NewBadge />}
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight md:text-[28px]">{p.title}</h2>
            <p className="mt-2 text-ink/70">{p.body}</p>
            <ul className="mt-7 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {p.items.map((item, i) => {
                const Icon = icons[i];
                return (
                  <li key={item.title} className="flex gap-3">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white ${tile}`}>
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold leading-snug">{item.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink/65">{item.body}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
