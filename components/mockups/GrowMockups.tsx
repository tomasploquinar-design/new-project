import { MapPin, Search, ShoppingCart, Star, Tag, Repeat2, Newspaper } from "lucide-react";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import type { FeatureRow } from "@/content/home";

/** Mockups for the GROW deep-dive. Each is a single labelled image for assistive tech. */
export function GrowMockup({ kind, label }: { kind: FeatureRow["mockup"]; label: string }) {
  switch (kind) {
    case "serp":
      return <SerpMockup label={label} />;
    case "cart":
      return <CartMockup label={label} />;
    case "app":
      return <AppMockup label={label} />;
    case "sms":
      return <SmsMockup label={label} />;
    case "roas":
      return <RoasMockup label={label} />;
  }
}

const panel = "rounded-2xl border border-ink/10 bg-white shadow-lift";

function SerpMockup({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className={`${panel} mx-auto w-full max-w-[460px] p-4`}>
      <div className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm text-ink/80">
        <Search className="h-4 w-4" aria-hidden="true" /> grocery store near me
      </div>
      <div className="relative mt-4 h-32 overflow-hidden rounded-xl bg-[#E8EFE6]">
        <svg viewBox="0 0 400 128" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M0 90 C80 70 140 110 220 80 S340 40 400 60" stroke="#fff" strokeWidth="10" fill="none" />
          <path d="M120 0 L150 128" stroke="#fff" strokeWidth="7" />
          <path d="M290 0 L270 128" stroke="#fff" strokeWidth="5" />
        </svg>
        <span className="absolute left-[44%] top-[22%] flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-white shadow-soft">
          <MapPin className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="absolute left-[18%] top-[58%] h-3 w-3 rounded-full bg-ink/30" />
        <span className="absolute left-[74%] top-[48%] h-3 w-3 rounded-full bg-ink/30" />
      </div>
      <ul className="mt-3 divide-y divide-ink/10 text-sm">
        <li className="flex items-start justify-between gap-3 rounded-lg bg-leaf/10 px-2 py-2.5">
          <div>
            <p className="font-semibold">Hilltop Market</p>
            <p className="flex items-center gap-1 text-ink/70">
              4.8 <Star className="h-3 w-3 fill-citrus text-citrus" aria-hidden="true" /> · Grocery · 0.4 mi
            </p>
            <p className="text-leaf">Open · Order pickup & delivery</p>
          </div>
          <span className="rounded-full bg-leaf px-2 py-0.5 text-xs font-semibold text-white">#1</span>
        </li>
        {["Other grocery · 1.8 mi", "Supercenter · 3.2 mi"].map((t) => (
          <li key={t} className="px-2 py-2.5 text-ink/55">
            <div className="h-2.5 w-32 rounded bg-ink/15" />
            <p className="mt-1.5 text-xs">{t}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CartMockup({ label }: { label: string }) {
  const items = [
    { n: "Strawberries 1 lb", p: "$2.99", was: "$4.49", c: "#F6C9C0" },
    { n: "Sourdough loaf", p: "$4.50", c: "#EBD8B4" },
    { n: "Local honey 12oz", p: "$7.99", was: "$9.49", c: "#F3DFA0" },
  ];
  return (
    <div role="img" aria-label={label} className={`${panel} mx-auto w-full max-w-[460px] overflow-hidden`}>
      <div className="flex items-center justify-between bg-leaf px-4 py-3 text-white">
        <span className="font-display text-lg font-semibold">Hilltop Market</span>
        <span className="flex items-center gap-1 text-sm"><ShoppingCart className="h-4 w-4" aria-hidden="true" /> 3</span>
      </div>
      <div className="p-4">
        <p className="inline-flex items-center gap-1 rounded-full bg-citrus/15 px-2.5 py-1 text-xs font-semibold">
          <Tag className="h-3 w-3" aria-hidden="true" /> This week&apos;s specials
        </p>
        <ul className="mt-3 space-y-2.5">
          {items.map((i) => (
            <li key={i.n} className="flex items-center gap-3">
              <span className="h-11 w-11 shrink-0 rounded-lg" style={{ background: i.c }} />
              <span className="flex-1 text-sm font-medium">{i.n}</span>
              <span className="text-right text-sm">
                <span className="font-semibold">{i.p}</span>
                {i.was && <span className="ml-1 text-xs text-ink/50 line-through">{i.was}</span>}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs font-semibold">
          <span className="rounded-lg border-2 border-leaf bg-leaf/5 py-2 text-leaf">Pickup · 4–5 PM</span>
          <span className="rounded-lg border border-ink/15 py-2 text-ink/70">Delivery · flat fee</span>
        </div>
        <div className="mt-3 rounded-full bg-citrus py-2.5 text-center text-sm font-semibold text-ink">Checkout · $15.48</div>
      </div>
    </div>
  );
}

function AppMockup({ label }: { label: string }) {
  return (
    <PhoneFrame label={label} className="max-w-[260px]">
      <div className="flex items-center justify-between px-4 pt-3">
        <span className="font-display text-base font-semibold">Hilltop</span>
        <span className="h-7 w-7 rounded-full bg-leaf/15" />
      </div>
      <div className="mx-3 mt-3 rounded-2xl bg-leaf p-3 text-white">
        <p className="text-[11px] uppercase tracking-wider opacity-80">Digital coupon</p>
        <p className="font-display text-xl font-semibold">$2 off produce</p>
        <p className="mt-1 text-[11px] opacity-90">Clipped · use at register or online</p>
      </div>
      <div className="mx-3 mt-3 grid grid-cols-2 gap-2 text-[11px] font-semibold">
        <div className="flex flex-col gap-1 rounded-xl bg-white p-2.5 shadow-soft">
          <Newspaper className="h-4 w-4 text-slate-blue" aria-hidden="true" /> Weekly ad
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-white p-2.5 shadow-soft">
          <Repeat2 className="h-4 w-4 text-citrus-dark" aria-hidden="true" /> Reorder last
        </div>
      </div>
      <p className="mx-4 mt-3 text-[11px] font-semibold text-ink/70">Your usuals</p>
      <div className="mx-3 mt-1.5 space-y-1.5">
        {["#EBD8B4", "#CFE6D3", "#F6C9C0"].map((c, i) => (
          <div key={c} className="flex items-center gap-2 rounded-xl bg-white p-2 shadow-soft">
            <span className="h-8 w-8 rounded-lg" style={{ background: c }} />
            <span className="h-2 flex-1 rounded bg-ink/15" style={{ maxWidth: `${70 - i * 12}%` }} />
            <span className="rounded-full bg-citrus px-2 text-[11px] font-bold text-ink">+</span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}

function SmsMockup({ label }: { label: string }) {
  return (
    <PhoneFrame label={label} className="max-w-[260px]">
      <p className="mt-3 text-center text-[11px] font-semibold text-ink/70">Hilltop Market</p>
      <p className="text-center text-[10px] text-ink/50">Today 9:41 AM</p>
      <div className="mx-3 mt-4 max-w-[85%] rounded-2xl rounded-bl-sm bg-white p-3 text-[13px] leading-snug shadow-soft">
        Your favorite sourdough is back — 20% off today 🥖 Tap to add it to your pickup order.
      </div>
      <div className="mx-3 mt-2 max-w-[70%] rounded-2xl rounded-bl-sm bg-white p-3 text-[12px] text-ink/70 shadow-soft">
        You have 240 points · 60 more for $5 off
      </div>
      <div className="ml-auto mr-3 mt-3 max-w-[60%] rounded-2xl rounded-br-sm bg-leaf p-3 text-[13px] text-white">
        Add 2 please!
      </div>
      <div className="mx-3 mt-2 max-w-[80%] rounded-2xl rounded-bl-sm bg-white p-3 text-[13px] shadow-soft">
        Done ✓ Ready for pickup after 4 PM.
      </div>
    </PhoneFrame>
  );
}

function RoasMockup({ label }: { label: string }) {
  const bars = [1.8, 2.4, 3.1, 3.6, 4.2, 4.9];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  return (
    <div role="img" aria-label={label} className={`${panel} mx-auto w-full max-w-[460px] p-5`}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">Return on ad spend</p>
          <p className="font-display text-4xl font-semibold">4.9×</p>
        </div>
        <div className="flex gap-1.5 text-[11px] font-semibold">
          <span className="rounded-full bg-slate-blue/10 px-2 py-1 text-slate-blue">Google</span>
          <span className="rounded-full bg-leaf/10 px-2 py-1 text-leaf">Meta</span>
        </div>
      </div>
      <div className="mt-5 flex h-36 items-end gap-3 border-b border-ink/15 pb-1">
        {bars.map((b, i) => (
          <div key={months[i]} className="flex flex-1 flex-col items-center gap-1">
            <div
              className={`w-full rounded-t-md ${i === bars.length - 1 ? "bg-leaf" : "bg-leaf/35"}`}
              style={{ height: `${(b / 5) * 128}px` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-3 text-center text-[11px] text-ink/60">
        {months.map((m) => (
          <span key={m} className="flex-1">{m}</span>
        ))}
      </div>
      <p className="mt-4 rounded-lg bg-cream px-3 py-2 text-xs">Delivery radius: 5 mi · 1,284 new shoppers reached this month</p>
    </div>
  );
}
