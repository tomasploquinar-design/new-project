import type { ReactNode } from "react";

/** A phone drawn in CSS. Fixed aspect ratio avoids layout shift. */
export function PhoneFrame({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  /** If set, the phone is exposed to assistive tech as a single image with this label. */
  label?: string;
}) {
  const a11y = label ? { role: "img" as const, "aria-label": label } : {};
  return (
    <div
      {...a11y}
      className={`relative mx-auto aspect-[9/18.5] w-full max-w-[300px] rounded-[2.6rem] border border-ink/20 bg-ink p-2.5 shadow-lift ${className}`}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2.1rem] bg-cream text-ink">
        <div className="mx-auto mt-2 h-5 w-24 shrink-0 rounded-full bg-ink" aria-hidden="true" />
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}
