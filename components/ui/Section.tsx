import type { ReactNode } from "react";

const tones = {
  cream: "bg-white text-ink",
  white: "bg-white text-ink",
  ink: "bg-ink text-cream",
} as const;

export function Section({
  id,
  tone = "cream",
  className = "",
  children,
  labelledBy,
}: {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-16 md:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "leaf" }: { children: ReactNode; tone?: "leaf" | "slate" | "light" }) {
  const color = { leaf: "text-leaf", slate: "text-slate-blue", light: "text-leaf-light" }[tone];
  return <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.14em] ${color}`}>{children}</p>;
}

export function H2({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[52px] ${className}`}>
      {children}
    </h2>
  );
}
