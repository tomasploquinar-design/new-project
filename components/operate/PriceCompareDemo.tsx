"use client";

import { BarChart3, Bot, Boxes, LayoutGrid, RefreshCw, Search, Store, Truck } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { operate } from "@/content/home";
import { categories, skus, suppliers, type Category, type SkuPrice, type SupplierId } from "@/data/supplier-prices";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const money0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function bestFor(sku: SkuPrice, respectContract: boolean) {
  let best: { id: SupplierId; price: number } = { id: "current", price: sku.prices.current ?? Infinity };
  for (const s of suppliers) {
    const p = sku.prices[s.id];
    if (p == null) continue;
    if (respectContract && sku.offContract.includes(s.id)) continue;
    if (p < best.price) best = { id: s.id, price: p };
  }
  const savings = Math.max(0, (sku.prices.current ?? 0) - best.price);
  return { ...best, savings };
}

export function PriceCompareDemo() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [respect, setRespect] = useState(false);
  const [excluded, setExcluded] = useState<Set<string>>(new Set());
  const uid = useId();

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skus
      .filter((s) => category === "All" || s.category === category)
      .filter((s) => !q || s.name.toLowerCase().includes(q))
      .map((s) => ({ sku: s, best: bestFor(s, respect) }));
  }, [category, query, respect]);

  const weekly = rows.reduce(
    (sum, { sku, best }) => (excluded.has(sku.id) || best.id === "current" ? sum : sum + best.savings * sku.casesPerWeek),
    0,
  );

  // The agent's draft: one order per supplier, using the chosen source for each item.
  const orders = suppliers
    .map((s) => {
      const lines = rows.filter(({ sku, best }) => {
        const chosen = best.id !== "current" && !excluded.has(sku.id) ? best.id : "current";
        return chosen === s.id;
      });
      const total = lines.reduce((sum, { sku, best }) => {
        const chosen = best.id !== "current" && !excluded.has(sku.id) ? best.price : (sku.prices.current ?? 0);
        return sum + chosen * sku.casesPerWeek;
      }, 0);
      return { supplier: s, items: lines.length, total };
    })
    .filter((o) => o.items > 0);

  // Any change to the inputs clears the drafted orders.
  const inputsKey = JSON.stringify([category, query, respect, [...excluded].sort()]);
  const [sentKey, setSentKey] = useState<string | null>(null);
  const sent = sentKey === inputsKey;

  const toggleRow = (id: string) =>
    setExcluded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="overflow-hidden rounded-2xl border border-cream/15 bg-[#F7F8FA] text-ink shadow-lift">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-ink/10 bg-white px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#F87171]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#FBBF24]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#34D399]" aria-hidden="true" />
        <span className="ml-3 text-xs font-medium text-ink/70">Retailer.com · Sourcing Agent</span>
        <span className="ml-auto rounded-full bg-cream px-2 py-0.5 text-[11px] font-semibold">{operate.demo.label}</span>
      </div>

      <div className="flex">
        {/* sidebar stub */}
        <aside aria-hidden="true" className="hidden w-48 shrink-0 border-r border-ink/10 bg-white p-3 text-sm lg:block">
          {[
            { icon: LayoutGrid, label: "Overview" },
            { icon: BarChart3, label: "Price compare", active: true },
            { icon: Bot, label: "Sourcing Agent" },
            { icon: RefreshCw, label: "Orders" },
            { icon: Boxes, label: "Inventory" },
            { icon: Truck, label: "Suppliers" },
            { icon: Store, label: "Stores" },
          ].map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className={`mb-1 flex items-center gap-2 rounded-lg px-2.5 py-2 ${active ? "bg-slate-blue text-white" : "text-ink/70"}`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </div>
          ))}
        </aside>

        <div className="min-w-0 flex-1 p-4 md:p-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[200px] flex-1">
              <label htmlFor={`${uid}-search`} className="sr-only">
                Search items
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50" aria-hidden="true" />
              <input
                id={`${uid}-search`}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items or UPC"
                className="h-10 w-full rounded-lg border border-ink/15 bg-white pl-9 pr-3 text-sm placeholder:text-ink/50"
              />
            </div>
            <p className="flex items-center gap-1.5 text-xs text-ink/65">
              <span className="h-2 w-2 rounded-full bg-leaf animate-pulse-dot" aria-hidden="true" />
              {operate.demo.lastSynced}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    category === c ? "bg-slate-blue text-white" : "border border-ink/15 bg-white text-ink/80 hover:border-slate-blue"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
              <span className="relative inline-flex">
                <input
                  type="checkbox"
                  role="switch"
                  checked={respect}
                  onChange={(e) => setRespect(e.target.checked)}
                  aria-describedby={`${uid}-hint`}
                  className="peer sr-only"
                />
                <span className="h-5 w-9 rounded-full bg-ink/25 transition-colors peer-checked:bg-leaf peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-citrus" />
                <span className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
              </span>
              {operate.demo.contractToggle}
            </label>
          </div>
          <p id={`${uid}-hint`} className={`mt-2 text-xs text-ink/65 ${respect ? "" : "sr-only"}`}>
            {operate.demo.contractHint}
          </p>

          <div className="relative mt-4 overflow-x-auto rounded-xl border border-ink/10 bg-white">
            <table className="w-full min-w-[820px] text-left text-sm">
              <caption className="sr-only">
                Supplier price comparison per case. Best available price is highlighted. Use the Switch checkbox to include an item in the savings total.
              </caption>
              <thead className="bg-ink/[0.03] text-xs uppercase tracking-wider text-ink/65">
                <tr>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Switch</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Item</th>
                  {suppliers.map((s) => (
                    <th key={s.id} scope="col" className="px-3 py-2.5 text-right font-semibold">
                      {s.label}
                    </th>
                  ))}
                  <th scope="col" className="px-3 py-2.5 text-right font-semibold">Best price</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-semibold">Savings/case</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ sku, best }) => {
                  const isOff = excluded.has(sku.id);
                  const canSwitch = best.id !== "current";
                  return (
                    <tr key={sku.id} className={`border-t border-ink/10 ${isOff ? "opacity-55" : ""}`}>
                      <td className="px-3 py-2.5">
                        <input
                          type="checkbox"
                          checked={canSwitch && !isOff}
                          disabled={!canSwitch}
                          onChange={() => toggleRow(sku.id)}
                          aria-label={`Switch ${sku.name} to the best price`}
                          className="h-4 w-4 accent-[#2F7D4F]"
                        />
                      </td>
                      <th scope="row" className="px-3 py-2.5 font-medium">
                        {sku.name}
                        <span className="block text-[11px] font-normal text-ink/70">
                          {sku.category} · {sku.casesPerWeek} cs/wk
                        </span>
                      </th>
                      {suppliers.map((s) => {
                        const p = sku.prices[s.id];
                        const blocked = respect && sku.offContract.includes(s.id);
                        const isBest = best.id === s.id && canSwitch;
                        return (
                          <td key={s.id} className="px-3 py-2.5 text-right tabular-nums">
                            {p == null ? (
                              <>
                                <span className="text-ink/35" aria-hidden="true">—</span>
                                <span className="sr-only">Not carried</span>
                              </>
                            ) : (
                              <span
                                className={`rounded px-1.5 py-0.5 ${
                                  blocked
                                    ? "text-ink/55 line-through"
                                    : isBest
                                      ? "bg-leaf/15 font-semibold text-leaf-dark"
                                      : ""
                                }`}
                                title={blocked ? "Would break supply agreement minimums" : undefined}
                              >
                                {money.format(p)}
                                {blocked && <span className="sr-only"> (off-contract)</span>}
                              </span>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-3 py-2.5 text-right font-semibold tabular-nums">
                        <span className={canSwitch ? "rounded bg-citrus/20 px-1.5 py-0.5" : ""}>{money.format(best.price)}</span>
                      </td>
                      <td className={`px-3 py-2.5 text-right tabular-nums ${canSwitch ? "font-semibold text-leaf-dark" : "text-ink/70"}`}>
                        {canSwitch ? money.format(best.savings) : "Best already"}
                      </td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-3 py-8 text-center text-ink/70">
                      No items match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-blue px-4 py-3 text-white"
            aria-live="polite"
          >
            <p className="text-sm md:text-base">
              Switching saves{" "}
              <strong className="font-display text-xl md:text-2xl">{money0.format(weekly)}/week</strong>
              <span className="mx-1.5 opacity-70">·</span>
              <strong className="font-display text-xl md:text-2xl">{money0.format(weekly * 52)}/year</strong>
            </p>
            <button
              type="button"
              onClick={() => setSentKey(inputsKey)}
              disabled={rows.length === 0}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-blue hover:bg-cream disabled:opacity-60"
            >
              <Bot className="h-4 w-4" aria-hidden="true" />
              {operate.demo.agentButton}
            </button>
          </div>

          {sent && (
            <div className="mt-3 rounded-xl border border-ink/10 bg-white p-4" role="status">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Bot className="h-4 w-4 text-slate-blue" aria-hidden="true" />
                {operate.demo.agentDone}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {orders.map((o) => (
                  <li key={o.supplier.id} className="rounded-lg bg-cream px-3 py-2 text-sm">
                    <span className="block font-semibold">{o.supplier.label}</span>
                    <span className="text-ink/70">
                      {o.items} {o.items === 1 ? "item" : "items"} · {money0.format(o.total)}/wk
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-ink/65">{operate.demo.agentNote}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
