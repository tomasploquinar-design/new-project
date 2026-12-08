import type { PlaceSignals } from "@/app/api/places/details/route";
import type { ReportData } from "@/components/hero/ReportCard";

/** Stable 0..n-1 number from a string, so the same store always gets the same estimate. */
function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

/**
 * Online Visibility Score from real Google Business Profile signals.
 * Capped at 85: no store has online ordering through us yet, so there's always room to grow.
 * The dollar figures stay rough estimates (we can't see the store's sales or invoices).
 */
export function reportFromPlace(p: PlaceSignals, liveLabel: string): ReportData {
  const reviews = Math.min(p.reviewCount / 250, 1) * 25;
  const rating = p.rating ? Math.max(0, Math.min((p.rating - 3.5) / 1.3, 1)) * 15 : 0;
  const raw =
    (p.hasWebsite ? 20 : 0) +
    reviews +
    rating +
    (p.hasHours ? 8 : 0) +
    (p.hasPhotos ? 7 : 0) +
    (p.delivery ? 5 : 0) +
    (p.takeout ? 5 : 0);
  const score = Math.max(12, Math.min(85, Math.round(raw)));

  const fixes: string[] = [];
  if (!p.hasWebsite) fixes.push("Get a website customers can order from");
  if (p.reviewCount < 100) fixes.push(`Grow your Google reviews (${p.reviewCount} today)`);
  if (!p.hasHours || !p.hasPhotos) fixes.push("Complete your Google Business Profile");
  if (!p.delivery) fixes.push("Turn on pickup & delivery ordering");
  fixes.push("Move 4 items to lower-cost suppliers");

  const h = hash(p.placeId);
  // Lower visibility → more online sales left on the table.
  const missingSales = Math.round((8000 + (100 - score) * 220 + (h % 40) * 100) / 100) * 100;
  const supplierSavings = 1800 + (h % 40) * 100;

  return { storeName: p.name, score, missingSales, supplierSavings, fixes: fixes.slice(0, 3), label: liveLabel };
}
