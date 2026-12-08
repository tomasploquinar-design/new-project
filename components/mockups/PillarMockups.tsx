/** Mini mockups for the two pillar cards. */

export function StorefrontMini() {
  return (
    <div
      role="img"
      aria-label="Online storefront with categories and a pickup order button"
      className="overflow-hidden rounded-xl border border-ink/10 bg-white"
    >
      <div className="flex items-center justify-between bg-leaf px-3 py-2 text-xs font-semibold text-white">
        <span>Hilltop Market</span>
        <span className="rounded-full bg-white/20 px-2 py-0.5">Order pickup</span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[
          ["Produce", "#CFE6D3"],
          ["Bakery", "#EBD8B4"],
          ["Dairy", "#E3ECF7"],
        ].map(([n, c]) => (
          <div key={n} className="text-center text-[11px] font-medium">
            <div className="mb-1 aspect-square rounded-lg" style={{ background: c }} />
            {n}
          </div>
        ))}
      </div>
      <div className="mx-3 mb-3 rounded-lg bg-cream px-3 py-2 text-[11px] font-semibold">
        Weekly special · Peaches $1.49/lb
      </div>
    </div>
  );
}

export function PriceTableMini() {
  const rows = [
    ["Large Eggs 15dz", "$46.50", "$41.85"],
    ["Whole Milk 4ct", "$14.96", "$13.72"],
    ["Canola Oil 35lb", "$48.75", "$43.20"],
  ];
  return (
    <div
      role="img"
      aria-label="Price comparison table showing a lower best price for eggs, milk and canola oil"
      className="overflow-hidden rounded-xl border border-ink/10 bg-white text-[11px]"
    >
      <div className="grid grid-cols-[1.6fr_1fr_1fr] bg-slate-blue px-3 py-2 font-semibold text-white">
        <span>Item</span>
        <span className="text-right">Current</span>
        <span className="text-right">Best</span>
      </div>
      {rows.map(([n, a, b]) => (
        <div key={n} className="grid grid-cols-[1.6fr_1fr_1fr] border-t border-ink/10 px-3 py-2">
          <span className="font-medium">{n}</span>
          <span className="text-right text-ink/60 line-through">{a}</span>
          <span className="text-right">
            <span className="rounded bg-leaf/15 px-1.5 py-0.5 font-semibold text-leaf-dark">{b}</span>
          </span>
        </div>
      ))}
      <div className="border-t border-ink/10 bg-cream px-3 py-2 font-semibold">Saves $212/week</div>
    </div>
  );
}
