/** Mock supplier price lists for the Supplier Price Compare demo. All prices are per case. */
export type SupplierId = "current" | "wholesalerB" | "coop" | "dsd";

export const suppliers: { id: SupplierId; label: string; short: string }[] = [
  { id: "current", label: "Your current supplier", short: "Current" },
  { id: "wholesalerB", label: "Wholesaler B", short: "Wholesaler B" },
  { id: "coop", label: "Local Farm Co-op", short: "Co-op" },
  { id: "dsd", label: "DSD Vendor", short: "DSD" },
];

export const categories = ["All", "Produce", "Dairy", "Dry Grocery", "Meat", "Frozen"] as const;
export type Category = (typeof categories)[number];

export interface SkuPrice {
  id: string;
  name: string;
  upc: string;
  category: Exclude<Category, "All">;
  casesPerWeek: number;
  /** null = supplier doesn't carry this item */
  prices: Record<SupplierId, number | null>;
  /** Sources that would push you under a committed volume with your primary wholesaler. */
  offContract: SupplierId[];
}

export const skus: SkuPrice[] = [
  { id: "p1", name: "Organic Bananas (40 lb case)", upc: "0 33383 00004 2", category: "Produce", casesPerWeek: 18, prices: { current: 31.4, wholesalerB: 29.95, coop: 28.6, dsd: null }, offContract: [] },
  { id: "p2", name: "Romaine Hearts (12 × 3ct)", upc: "0 71430 01033 6", category: "Produce", casesPerWeek: 9, prices: { current: 34.2, wholesalerB: 35.1, coop: 30.75, dsd: null }, offContract: [] },
  { id: "p3", name: "Gala Apples (40 lb case)", upc: "0 33383 04133 5", category: "Produce", casesPerWeek: 7, prices: { current: 42.8, wholesalerB: 39.9, coop: 41.25, dsd: null }, offContract: ["wholesalerB"] },
  { id: "d1", name: "Whole Milk Gallon (4ct)", upc: "0 41900 07612 9", category: "Dairy", casesPerWeek: 42, prices: { current: 14.96, wholesalerB: 14.4, coop: null, dsd: 13.72 }, offContract: [] },
  { id: "d2", name: "Large Eggs 15dz", upc: "0 72745 00121 4", category: "Dairy", casesPerWeek: 14, prices: { current: 46.5, wholesalerB: 44.1, coop: 41.85, dsd: 45.2 }, offContract: [] },
  { id: "d3", name: "Salted Butter 1 lb (36ct)", upc: "0 72830 00511 7", category: "Dairy", casesPerWeek: 3, prices: { current: 128.4, wholesalerB: 121.9, coop: null, dsd: 124.0 }, offContract: ["wholesalerB"] },
  { id: "g1", name: "Canola Oil 35lb", upc: "0 74865 35000 1", category: "Dry Grocery", casesPerWeek: 4, prices: { current: 48.75, wholesalerB: 43.2, coop: null, dsd: null }, offContract: ["wholesalerB"] },
  { id: "g2", name: "Long Grain Rice 25 lb", upc: "0 17400 11825 0", category: "Dry Grocery", casesPerWeek: 5, prices: { current: 21.9, wholesalerB: 20.35, coop: null, dsd: null }, offContract: [] },
  { id: "g3", name: "Tortilla Chips 12 × 13oz", upc: "0 28400 59900 8", category: "Dry Grocery", casesPerWeek: 11, prices: { current: 33.6, wholesalerB: 34.2, coop: null, dsd: 30.9 }, offContract: [] },
  { id: "m1", name: "Ground Beef 80/20 (4 × 10 lb)", upc: "0 20700 00000 3", category: "Meat", casesPerWeek: 6, prices: { current: 168.0, wholesalerB: 159.6, coop: 171.4, dsd: null }, offContract: ["wholesalerB"] },
  { id: "m2", name: "Whole Chickens (12ct)", upc: "0 75141 01212 8", category: "Meat", casesPerWeek: 8, prices: { current: 62.4, wholesalerB: 63.1, coop: 58.8, dsd: null }, offContract: [] },
  { id: "f1", name: "Frozen Peas 12 × 16oz", upc: "0 14500 01062 3", category: "Frozen", casesPerWeek: 5, prices: { current: 19.8, wholesalerB: 18.45, coop: null, dsd: 19.1 }, offContract: [] },
];
