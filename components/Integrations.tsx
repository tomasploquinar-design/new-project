import { Plug } from "lucide-react";
import { integrations } from "@/content/home";

export function Integrations() {
  return (
    <section aria-labelledby="integrations-title" className="border-y border-ink/10 bg-white py-14">
      <div className="mx-auto w-full max-w-[1200px] px-5 text-center md:px-8">
        <h2 id="integrations-title" className="font-display text-2xl font-semibold md:text-3xl">
          {integrations.title}
        </h2>
        {/* TODO: replace text pills with partner logos once partnerships are confirmed. */}
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {integrations.items.map((i) => (
            <li key={i} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-[15px] font-medium">
              <Plug className="h-4 w-4 text-brand" aria-hidden="true" />
              {i}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
