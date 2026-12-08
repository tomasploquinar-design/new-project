import { site } from "@/content/site";

/** The cart mark. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path d="M5 14h22l-2.6 11.2A3 3 0 0 1 21.5 27.5h-11a3 3 0 0 1-2.9-2.3L5 14Z" fill="#2F7D4F" />
      <path d="M11 18v5M16 18v5M21 18v5" stroke="#FBF7EE" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 14l3.5-7M22 14l-3.5-7" stroke="#2F7D4F" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark />
      <span
        className={`font-display text-[22px] font-semibold tracking-[-0.03em] ${tone === "light" ? "text-cream" : "text-ink"}`}
      >
        {site.wordmark}
        <span className="text-[15px] text-citrus">.com</span>
      </span>
    </span>
  );
}
