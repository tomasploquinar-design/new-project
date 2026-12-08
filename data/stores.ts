/** Fictional stores for the hero "Free Store Report" typeahead demo. */
export interface MockStore {
  id: string;
  name: string;
  city: string;
  score: number; // Online Visibility Score, 0–100
  missingSales: number; // est. $/mo online sales missed
  supplierSavings: number; // est. $/mo supplier savings
}

export const sampleReport: Omit<MockStore, "id" | "name" | "city"> = {
  score: 41,
  missingSales: 18400,
  supplierSavings: 3150,
};

export const stores: MockStore[] = [
  { id: "s1", name: "Hilltop Market", city: "Asheville, NC", score: 38, missingSales: 21300, supplierSavings: 3400 },
  { id: "s2", name: "Riverbend Foods", city: "Dubuque, IA", score: 52, missingSales: 14800, supplierSavings: 4200 },
  { id: "s3", name: "Corner Basket Grocers", city: "Worcester, MA", score: 29, missingSales: 26100, supplierSavings: 2900 },
  { id: "s4", name: "Valley Fresh", city: "Yakima, WA", score: 47, missingSales: 16900, supplierSavings: 3750 },
  { id: "s5", name: "Maple & Main Market", city: "Burlington, VT", score: 61, missingSales: 9800, supplierSavings: 2100 },
  { id: "s6", name: "Sunrise Family Markets", city: "El Paso, TX", score: 44, missingSales: 48200, supplierSavings: 11600 },
  { id: "s7", name: "Lakeside Grocery Co.", city: "Duluth, MN", score: 35, missingSales: 12700, supplierSavings: 1900 },
  { id: "s8", name: "Old Town Provisions", city: "Albuquerque, NM", score: 57, missingSales: 11400, supplierSavings: 5100 },
  { id: "s9", name: "Plaza Fresh Market", city: "Santa Fe, NM", score: 33, missingSales: 17600, supplierSavings: 2650 },
  { id: "s10", name: "Greenleaf Grocery", city: "Eugene, OR", score: 66, missingSales: 8300, supplierSavings: 1750 },
  { id: "s11", name: "Harbor Street Foods", city: "Portland, ME", score: 42, missingSales: 15200, supplierSavings: 3300 },
  { id: "s12", name: "Prairie Pantry", city: "Lincoln, NE", score: 24, missingSales: 19900, supplierSavings: 2450 },
  { id: "s13", name: "Mesa Mercado", city: "Tucson, AZ", score: 39, missingSales: 22800, supplierSavings: 4600 },
  { id: "s14", name: "Bluebird Market", city: "Chattanooga, TN", score: 50, missingSales: 13500, supplierSavings: 2800 },
  { id: "s15", name: "Twin Oaks Grocery", city: "Lansing, MI", score: 31, missingSales: 24300, supplierSavings: 6900 },
];
