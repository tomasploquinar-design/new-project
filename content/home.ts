/**
 * All homepage copy lives here so it can be edited without touching JSX.
 *
 * PROOF CONTENT RULE: every rating, testimonial and customer result below is
 * fictional until real ones are supplied. Entries with `placeholder: true`
 * render with an "Illustrative example" label. To publish a real entry, add it
 * with `placeholder: false` — no component changes needed.
 */

export type Pillar = "grow" | "operate";

export interface ProofEntry {
  /** true = fictional/illustrative. Renders the "Illustrative example" label. */
  placeholder: boolean;
}

export interface Rating extends ProofEntry {
  score: string;
  label: string;
}

export interface CaseStudy extends ProofEntry {
  id: string;
  metric: string;
  detail: string;
  store: string;
  city: string;
  owner: string;
  pillar: Pillar;
  storyHref?: string;
}

export interface Testimonial extends ProofEntry {
  id: string;
  headline: string;
  quote: string;
  name: string;
  store: string;
  city: string;
}

export interface MarketStat {
  value: string;
  label: string;
  source: string;
}

export interface FeatureRow {
  id: string;
  title: string;
  body: string;
  mockup: "serp" | "cart" | "app" | "sms" | "roas";
  mockupLabel: string;
}

export interface Faq {
  q: string;
  a: string;
}

export const announcement = {
  text: "New: the Sourcing Agent — compare every supplier and place all your orders in one place",
  href: "#operate",
};

export const nav = {
  grow: {
    title: "Grow your store",
    items: [
      { label: "Website & SEO", href: "#grow-website", desc: "Get found on Google" },
      { label: "Online Ordering", href: "#grow-ordering", desc: "Pickup & delivery, no commissions" },
      { label: "Mobile App", href: "#grow-app", desc: "Your brand on their home screen" },
      { label: "Loyalty", href: "#grow-loyalty", desc: "Points and personal offers" },
      { label: "Marketing Automation", href: "#grow-loyalty", desc: "Email & SMS on autopilot" },
      { label: "Local Ads", href: "#grow-ads", desc: "Google & Meta, managed for you" },
    ],
  },
  operate: {
    title: "Run your store",
    items: [
      { label: "Sourcing Agent", href: "#operate", desc: "Places all your orders for you", isNew: true },
      { label: "Supplier Price Compare", href: "#operate", desc: "Every source, side by side" },
      { label: "Central Ordering", href: "#operate-features", desc: "Every supplier, one screen" },
      { label: "Smart Reordering", href: "#operate-features", desc: "Right quantities, less shrink" },
    ],
  },
  links: [
    { label: "Pricing", href: "#pricing" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Customers", href: "#customers" },
    { label: "Resources", href: "#faq" },
  ],
};

export const cta = {
  demo: "Get a free demo",
  report: "Get my free store report",
};

export const hero = {
  rating: {
    score: "4.9",
    label: "from independent retailers",
    placeholder: true, // TODO: replace with a real, sourced rating
  } satisfies Rating,
  titleLead: "The AI platform for",
  /** Typewriter sequence — every type of independent food retailer we serve. */
  storeTypes: [
    "independent grocers",
    "supermarkets",
    "natural food stores",
    "specialty food shops",
    "bakeries",
    "butcher shops",
    "delis",
    "food co-ops",
    "corner markets",
    "farm stores",
  ],
  sub: "Sell more online and buy smarter from your suppliers — in one simple platform.",
  /** Phrases in `sub` that get the highlight treatment. */
  subHighlights: ["more online", "buy smarter"],
  searchLabel: "Search your store name",
  searchPlaceholder: "e.g. Hilltop Market",
  fine: "Free. Takes 30 seconds. No credit card.",
  loadingSteps: [
    "Checking Google ranking…",
    "Scanning online ordering…",
    "Estimating supplier savings…",
  ],
  report: {
    resultLabel: "Estimate · demo data",
    liveLabel: "From your Google listing",
    scoreTitle: "Online Visibility Score",
    missingLabel: "Est. online sales you're missing",
    savingsLabel: "Est. supplier savings found",
    button: "See full report",
    fixesTitle: "Top fixes",
    fixes: [
      "Complete your Google Business Profile",
      "Turn on pickup & delivery ordering",
      "Move 4 items to lower-cost suppliers",
    ],
  },
};

export const market = {
  stats: [
    {
      value: "20.9%",
      label: "of US grocery spending is now online",
      source: "Brick Meets Click, Q3 2026",
    },
    {
      value: "1.1%",
      label: "of independent grocers' revenue comes from online",
      source: "NGA/FMS Independent Grocers Financial Study, 2026",
    },
    {
      value: "5–8%",
      label: "marketplaces have historically taken per order — on a ~2% net margin",
      source: "Sacra, Instacart company report",
    },
  ] satisfies MarketStat[],
  closing: "The gap is your opportunity. Retailer.com closes it.",
};

/** The two hero panels under the search box: what we actually do for the store. */
export const heroPlatform = {
  grow: {
    name: "Grow",
    title: "We build and run your online store.",
    body: "Built, launched and managed for you.",
    items: [
      { title: "Website & app", body: "Your branded store with pickup and delivery. No marketplace fees." },
      { title: "Google & SEO", body: "Show up first when neighbors search nearby." },
      { title: "Smart marketing", body: "Emails, texts and Instagram posts, written for you." },
      { title: "24/7 chatbot", body: "Answers shopper questions, day and night." },
    ],
  },
  operate: {
    name: "Operate",
    title: "Your AI agent runs your buying.",
    body: "A Sourcing Agent that works on your inventory every day.",
    items: [
      { title: "Best prices", body: "Compares every supplier to find the best deal on each item." },
      { title: "Auto-ordering", body: "Places orders across all suppliers from one screen. You approve." },
      { title: "Inventory tracking", body: "Knows what's in stock, on the way and running low." },
      { title: "Claims handled", body: "Catches shorts, damages and price errors, then files credits." },
    ],
  },
};

export const pillars = {
  eyebrow: "The platform",
  title: "One platform. Two ways to win.",
  grow: {
    name: "Grow",
    title: "More shoppers, more baskets, more regulars.",
    body: "A website, ordering, app, loyalty and ads that work together to bring neighbors to your store — online and in the aisle.",
    chips: ["Google traffic", "Online orders", "App downloads", "Repeat visits"],
    href: "#grow",
  },
  operate: {
    name: "Operate",
    title: "One agent for all your ordering.",
    body: "Your Sourcing Agent compares every supplier and places all your orders — from one screen.",
    chips: ["Compare every source", "Agent-placed orders", "One central screen", "Better margins"],
    href: "#operate",
  },
};

export const results = {
  eyebrow: "Customers",
  title: "Grocers growing with Retailer.com",
  items: [
    { id: "r1", metric: "+38%", detail: "online sales in 60 days", store: "Hilltop Market", city: "Asheville, NC", owner: "Dana R.", pillar: "grow", storyHref: "#", placeholder: true },
    { id: "r2", metric: "$4,200/mo", detail: "saved on dairy & produce", store: "Riverbend Foods", city: "Dubuque, IA", owner: "Luis M.", pillar: "operate", placeholder: true },
    { id: "r3", metric: "12,000", detail: "app installs in year one", store: "Corner Basket Grocers", city: "Worcester, MA", owner: "Priya S.", pillar: "grow", storyHref: "#", placeholder: true },
    { id: "r4", metric: "-22%", detail: "produce shrink in one quarter", store: "Valley Fresh", city: "Yakima, WA", owner: "Tom K.", pillar: "operate", placeholder: true },
    { id: "r5", metric: "#1", detail: "in the map pack for 'grocery near me'", store: "Maple & Main Market", city: "Burlington, VT", owner: "Erin W.", pillar: "grow", placeholder: true },
    { id: "r6", metric: "+1.4 pts", detail: "gross margin across 6 stores", store: "Sunrise Family Markets", city: "El Paso, TX", owner: "Marco A.", pillar: "operate", storyHref: "#", placeholder: true },
    { id: "r7", metric: "31%", detail: "of online shoppers reorder weekly", store: "Lakeside Grocery Co.", city: "Duluth, MN", owner: "Jen P.", pillar: "grow", placeholder: true },
    { id: "r8", metric: "$61k/yr", detail: "found on dry grocery alone", store: "Old Town Provisions", city: "Albuquerque, NM", owner: "Sam O.", pillar: "operate", placeholder: true },
  ] satisfies CaseStudy[],
};

export const grow = {
  eyebrow: "Grow",
  title: "Give your store the same tech as the big chains",
  sub: "Everything you need to win shoppers online — built, launched and run with you.",
  rows: [
    {
      id: "grow-website",
      title: "AI website + local SEO",
      body: "Rank for 'grocery store near me' and own your neighborhood on Google.",
      mockup: "serp",
      mockupLabel: "Google search results with your store at the top of the map pack",
    },
    {
      id: "grow-ordering",
      title: "Commission-free online ordering",
      body: "Pickup and same-day delivery from your own site. No marketplace markups. Couriers on demand, flat fee per delivery.",
      mockup: "cart",
      mockupLabel: "Online cart featuring this week's specials",
    },
    {
      id: "grow-app",
      title: "Your own branded app",
      body: "Your logo on their home screen. Digital coupons, weekly ad, one-tap reorder.",
      mockup: "app",
      mockupLabel: "Branded grocery app with coupons and weekly ad",
    },
    {
      id: "grow-loyalty",
      title: "Loyalty & automated marketing",
      body: "Points, personalized offers, and SMS/email that bring shoppers back every week.",
      mockup: "sms",
      mockupLabel: "SMS message offering 20% off a favorite sourdough",
    },
    {
      id: "grow-ads",
      title: "Local ads, managed for you",
      body: "We run Google and Meta ads to your delivery radius and show you the ROI.",
      mockup: "roas",
      mockupLabel: "Chart showing return on ad spend rising month over month",
    },
  ] satisfies FeatureRow[],
};

export const operate = {
  eyebrow: "Operate",
  title: "Meet your Sourcing Agent.",
  sub: "It compares every source for every item, then places all your orders for you — from one central screen.",
  demo: {
    label: "Demo data",
    lastSynced: "Last synced today, 6:02 AM",
    contractToggle: "Respect my supply agreement minimums",
    contractHint: "Greyed-out prices would put you under a committed volume with your primary wholesaler.",
    agentButton: "Send orders with Sourcing Agent",
    agentDone: "Sourcing Agent drafted these orders for your approval",
    agentNote: "Demo — no orders are sent.",
  },
  features: [
    {
      title: "Compare every source",
      body: "Wholesaler, DSD vendors and local suppliers — matched item by item, so the best price is obvious.",
    },
    {
      title: "Order through the agent",
      body: "Approve once. The agent sends each supplier its order — no calls, portals or emails.",
    },
    {
      title: "One central screen",
      body: "Every order, delivery and invoice in one place, with reorder quantities suggested for you.",
    },
  ],
  note: "Works alongside your existing wholesaler relationship.",
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "Live in 14 days. Supported for good.",
  steps: [
    { title: "Get your free store report", body: "See how shoppers find you online and where your supplier spend is leaking." },
    { title: "We build and launch everything in 14 days", body: "Website, ordering, app and supplier catalogs — set up by our team, not yours." },
    { title: "Grow sales and margins — with a dedicated success manager", body: "One person who knows your store, checking in and tuning results every month." },
  ],
};

export const testimonials = {
  eyebrow: "Reviews",
  title: "Loved by independent grocers",
  items: [
    { id: "t1", headline: "Our regulars order from us now, not the app giants.", quote: "We used to watch our own customers buy our products through a marketplace at a markup. Now they order on our site and pick up at the front. The weekly reorder email alone pays for the platform.", name: "Dana R.", store: "Hilltop Market", city: "Asheville, NC", placeholder: true },
    { id: "t2", headline: "I found money I didn't know I was losing.", quote: "The price compare showed our eggs and oil were running well above what the co-op charges. We moved a handful of items and kept everything else with our wholesaler.", name: "Luis M.", store: "Riverbend Foods", city: "Dubuque, IA", placeholder: true },
    { id: "t3", headline: "Setup was genuinely done for us.", quote: "I gave them our logo and our POS login. Two weeks later we had a site, an app and online ordering. I didn't write a single product description.", name: "Priya S.", store: "Corner Basket Grocers", city: "Worcester, MA", placeholder: true },
    { id: "t4", headline: "Shrink finally went down.", quote: "Ordering used to be gut feel. The suggested quantities account for what actually sells on a rainy Tuesday versus a holiday weekend, and the dumpster shows it.", name: "Tom K.", store: "Valley Fresh", city: "Yakima, WA", placeholder: true },
    { id: "t5", headline: "We show up first on Google now.", quote: "Search 'grocery near me' in our part of town and it's us. New faces come in every week saying they found us online.", name: "Erin W.", store: "Maple & Main Market", city: "Burlington, VT", placeholder: true },
    { id: "t6", headline: "One dashboard across all six stores.", quote: "I can see which store is overpaying on which category without calling six managers. Margin conversations with our buyers are a lot shorter.", name: "Marco A.", store: "Sunrise Family Markets", city: "El Paso, TX", placeholder: true },
    { id: "t7", headline: "Our success manager actually knows our store.", quote: "She noticed our deli specials weren't in the app and fixed it before I asked. It feels like having a marketing team without hiring one.", name: "Jen P.", store: "Lakeside Grocery Co.", city: "Duluth, MN", placeholder: true },
    { id: "t8", headline: "Delivery without the headache.", quote: "Couriers show up when the order is packed and we pay a flat fee. No staff driving around town, no surprise commission.", name: "Ana G.", store: "Plaza Fresh Market", city: "Santa Fe, NM", placeholder: true },
    { id: "t9", headline: "It respects our wholesaler contract.", quote: "I was worried it would push us to break our minimums. It does the opposite — it shows what's safe to move and what isn't.", name: "Sam O.", store: "Old Town Provisions", city: "Albuquerque, NM", placeholder: true },
  ] satisfies Testimonial[],
};

export const integrations = {
  title: "Works with the systems you already use",
  items: [
    "Grocery POS systems",
    "Your wholesaler",
    "DSD vendors",
    "On-demand couriers",
    "Google Business Profile",
    "Meta Ads",
    "Stripe",
  ],
};

export const founder = {
  title: "What we believe",
  beliefs: [
    {
      title: "Independent grocers are the backbone of their communities — they deserve big-chain tech.",
      body: "The corner market knows its shoppers by name, but it's been left with software built for someone else. We build the tools the chains have, sized and priced for the store down the street.",
    },
    {
      title: "Margin is earned twice: once at the register, once at the loading dock.",
      body: "Growing sales only helps if you aren't overpaying for what's on the shelf. That's why we help you sell more and buy smarter in one place.",
    },
    {
      title: "Software should do the work, not create more of it.",
      body: "Grocers already work long days. Our platform and our team handle the setup, the matching and the marketing so you can run your store.",
    },
  ],
};

export const pricing = {
  title: "Simple monthly pricing. No commissions. No long-term contracts.",
  growBullets: ["Website, ordering, app and loyalty included", "Flat courier fee per delivery — no order commissions"],
  operateBullets: ["Sourcing Agent compares every supplier", "Place all your orders from one screen"],
  priceSuffix: "/month",
  button: "See pricing",
  href: "#", // TODO: link to the pricing page
};

export const faq = {
  title: "Questions grocers ask us",
  items: [
    {
      q: "Do I need to leave Instacart?",
      a: "No. Many grocers keep their marketplace listings while they build their own channel. Over time, most shift loyal shoppers to their own site and app, where there's no commission per order.",
    },
    {
      q: "Who picks and delivers online orders?",
      a: "Your team picks and packs orders using our picking screen, just like a phone order. For delivery we dispatch an on-demand courier for a flat fee, or you can use your own drivers.",
    },
    {
      q: "Will this conflict with my wholesaler agreement?",
      a: "It's designed not to. You can tell the platform about your volume commitments and it will only flag switches that keep you within them. You decide every change.",
    },
    {
      q: "How do you get supplier pricing?",
      a: "We import the price files and catalogs your suppliers already send you — EDI, spreadsheets, PDFs or portal exports — and match them by UPC and pack size. Your pricing stays private to your account.",
    },
    {
      q: "Does the Sourcing Agent order without asking me?",
      a: "No. The agent drafts each supplier's order and you approve it in one click. You can set items to auto-approve once you trust it.",
    },
    {
      q: "Which POS systems do you integrate with?",
      a: "We connect with the major grocery POS systems to sync products, prices and inventory. Tell us yours on a demo call and we'll confirm the integration before you sign up.",
    },
    {
      q: "How long does setup take?",
      a: "Most stores are live in 14 days. Our team builds your site, app and supplier catalog; you review and approve before anything goes public.",
    },
    {
      q: "Do I own my customer data?",
      a: "Yes. Your shopper list, order history and loyalty data belong to you, and you can export them anytime.",
    },
  ] satisfies Faq[],
};

export const finalCta = {
  title: "The easiest way to grow your grocery store.",
  sub: "See your free store report in 30 seconds, or talk to a grocery specialist.",
  loyalty: {
    store: "Hilltop Market",
    points: "8 of 10 visits",
    message: "2 more visits to a free rotisserie chicken",
  },
};

export const footer = {
  columns: [
    {
      title: "Grow",
      links: nav.grow.items.map(({ label, href }) => ({ label, href })),
    },
    {
      title: "Operate",
      links: nav.operate.items.map(({ label, href }) => ({ label, href })),
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "#" },
        { label: "Grocer Playbook", href: "#" },
        { label: "Store Report", href: "#top" },
        { label: "Help Center", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Press", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Accessibility", href: "#" },
  ],
};

export const demoForm = {
  title: "Get a free demo",
  sub: "A grocery specialist will walk you through Retailer.com using your store.",
  locations: ["1", "2–5", "6–15", "16+"],
  interests: ["Grow", "Operate", "Both"],
  success: "Thanks — we'll call you within one business day.",
};
