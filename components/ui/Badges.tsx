import { Info } from "lucide-react";

export function NewBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-citrus px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink ${className}`}
    >
      New
    </span>
  );
}

/** Shown on any proof entry flagged `placeholder: true` in content/home.ts. */
export function IllustrativeLabel({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
        tone === "light" ? "bg-cream/10 text-cream/80" : "bg-ink/5 text-ink/70"
      } ${className}`}
    >
      <Info className="h-3 w-3" aria-hidden="true" />
      Illustrative example
    </span>
  );
}
