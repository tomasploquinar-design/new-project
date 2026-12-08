"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { faq } from "@/content/home";
import { H2 } from "@/components/ui/Section";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
        <H2 id="faq-title">{faq.title}</H2>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${uid}-q${i}`;
            const panelId = `${uid}-a${i}`;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-semibold md:text-xl"
                  >
                    {item.q}
                    <Plus
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="pb-5 pr-8 text-ink/80">
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
