/**
 * Brand tokens — the single place to set business details.
 * Replace every remaining {{TOKEN}} before launch (see README checklist).
 */
export const site = {
  name: "Retailer.com",
  wordmark: "Retailer",
  url: "https://retailer.com", // TODO: confirm production domain for canonical + OG URLs
  founderName: "{{FOUNDER_NAME}}",
  founderTitle: "Co-founder & CEO",
  price: "$199",
  phone: "{{PHONE}}",
  email: "{{EMAIL}}",
  year: "{{YEAR}}",
  loginHref: "#", // TODO: link to the app login URL
  description:
    "Retailer.com is the AI platform for independent grocers: a website with local SEO, commission-free online ordering, a branded app, loyalty and marketing — plus a Sourcing Agent that compares every supplier and places all your orders from one screen.",
} as const;

export type Site = typeof site;
