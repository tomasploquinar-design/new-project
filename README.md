# Retailer.com — marketing landing page

The homepage for Retailer.com, the AI platform for independent grocers. Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion. No backend: every interactive demo runs on mock data in `/data`.

## Run locally

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (type-checks too)
npm run lint
npm start          # serve the production build
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo. The framework preset is detected as Next.js; no settings are needed. Add `GOOGLE_MAPS_API_KEY` for live store search (see below).
3. Add your domain under **Settings → Domains**, then set `site.url` in `content/site.ts` to match (used for canonical, Open Graph and JSON-LD URLs).

Or from the CLI: `npx vercel` (preview) and `npx vercel --prod`.

## Google Places (Free Store Report search)

The hero search box looks up real businesses with the **Google Places API (New)**. The key stays on the server: the browser calls `app/api/places/autocomplete` and `app/api/places/details`, which forward to Google.

1. In Google Cloud, enable **Places API (New)** and create an API key.
2. Restrict the key: *API restrictions* → Places API (New) only. Set a daily quota cap too.
3. Add it as `GOOGLE_MAPS_API_KEY`:
   - locally in `.env.local`
   - on Vercel: `vercel env add GOOGLE_MAPS_API_KEY production`, then redeploy

Without the key, the search box falls back to the fictional demo stores in `data/stores.ts`.

How the report uses it: the Online Visibility Score is computed from the store's real Google listing (website, reviews, rating, hours, photos, delivery/takeout) in `lib/report-score.ts`. The dollar figures are still rough estimates.

## Where to edit things

| What | Where |
| --- | --- |
| Brand tokens: name, founder, price, phone, email, year, domain, login URL | `content/site.ts` |
| All page copy, stats, case studies, testimonials, FAQ, nav and footer links | `content/home.ts` |
| Store list for the hero "Free Store Report" typeahead | `data/stores.ts` |
| SKUs, suppliers and prices for the Sourcing Agent / price compare demo | `data/supplier-prices.ts` |
| Colors, fonts, shadows (Tailwind theme tokens) | `app/globals.css` (`@theme`) |
| Page title, description, OG/Twitter tags | `app/layout.tsx` |
| OG share image | `app/opengraph-image.tsx` |
| Structured data (Organization, SoftwareApplication, FAQPage) | `components/JsonLd.tsx` |

### Component map

```
app/page.tsx                 assembles the sections below
components/
  AnnouncementBar.tsx        1  citrus bar → #operate
  Nav.tsx                    2  sticky nav, Product mega-menu, mobile drawer
  Hero.tsx                   3  headline + hero/StoreReport (typeahead, loading steps) + hero/ReportCard (inline result) + hero/PlatformPanels (Grow / Operate)
  MarketStats.tsx            4  3 sourced market stats (ink)
  Pillars.tsx                5  GROW / OPERATE cards
  ResultsCarousel.tsx        6  customer results, snap-scroll carousel
  GrowDeepDive.tsx           7  5 alternating feature rows + mockups/GrowMockups
  OperateDeepDive.tsx        8  operate/PriceCompareDemo + 3 feature cards (ink)
  HowItWorks.tsx             9  3 steps
  Testimonials.tsx           10 masonry wall
  Integrations.tsx           11 text pills
  Founder.tsx                12 beliefs
  PricingTeaser.tsx          13 single pricing card
  Faq.tsx                    14 accordion (FAQ JSON-LD in JsonLd.tsx)
  FinalCta.tsx               15 leaf gradient CTA + loyalty phone
  Footer.tsx                 16
  demo/                      shared "Get a free demo" modal (Providers, DemoButton, DemoModal)
  ui/                        Logo, Section, badges, PhoneFrame, Reveal (scroll animation), button styles
```

### Proof content (ratings, testimonials, case studies)

Every proof entry in `content/home.ts` has a `placeholder` flag. `placeholder: true` renders a small **"Illustrative example"** label. To publish a real entry, replace the placeholder (or add a new one) with `placeholder: false` — no component changes needed. The market stats in section 4 always render with their source footnotes.

## Pre-launch checklist

### Tokens (`content/site.ts`)
- [ ] `{{FOUNDER_NAME}}`
- [ ] `{{PHONE}}`
- [ ] `{{EMAIL}}`
- [ ] `{{YEAR}}`
- [ ] `site.url` — confirm production domain
- [ ] `site.loginHref` — app login URL

### Placeholder proof (`content/home.ts`) — all currently fictional
- [ ] `hero.rating` — "4.9 from independent grocers"
- [ ] `results.items` — 8 customer result cards (stores, owners, metrics)
- [ ] `testimonials.items` — 9 testimonials
- [ ] Review badges row in `components/Testimonials.tsx` — add real G2/Capterra badges once earned (never before)

### Market stats (`content/home.ts` → `market.stats`)
- [ ] Verify each figure and its source citation before launch

### Integrations & backend
- [ ] `components/demo/DemoModal.tsx` — demo form only `console.log`s; wire to a real endpoint (Vercel serverless function, CRM webhook, etc.)
- [ ] `components/Integrations.tsx` — swap text pills for partner logos once partnerships are confirmed
- [ ] FAQ answer on POS integrations — name the supported POS systems once confirmed

- [ ] `GOOGLE_MAPS_API_KEY` — add to Vercel (see "Google Places" above); show Google attribution per Places policy

### Links still pointing to `#`
- [ ] `pricing.href` ("See pricing")
- [ ] `results.items[].storyHref` ("Read the story")
- [ ] Footer: Blog, Grocer Playbook, Help Center, About, Careers, Press, Contact, Privacy, Terms, Accessibility

### Imagery
- [ ] `components/Founder.tsx` — founder portrait (gradient placeholder block)
- [ ] `app/favicon.ico` — still the Next.js default; replace with the basket mark

### SEO / structured data (`components/JsonLd.tsx`)
- [ ] Organization: add `logo`, `sameAs` and `contactPoint`
- [ ] SoftwareApplication: `offers` is set to $199/month — keep it in sync with `site.price`; add `aggregateRating` only when ratings are real

### Demo data (fine to keep, but review)
- [ ] `data/stores.ts` and `data/supplier-prices.ts` — fictional stores, suppliers and prices; labelled "Demo data" in the UI

## Notes

- **Accessibility:** one `h1`, labelled sections, keyboard-operable mega-menu, drawer, combobox, carousel, accordion and modal (native `<dialog>` for focus trapping), visible focus rings, reduced-motion support via `MotionConfig reducedMotion="user"` plus a CSS fallback. Primary CTAs are deep leaf green with white text; the nav CTA is a near-black pill; citrus is reserved for small accents (badges, the ".com").
- **Look & feel:** white page, neutral "mist" panels (`--color-cream` is now `#F5F6F4`), Geist for headings and Inter for body, centered hero with a single search pill and the report phone on a green stage.
- **Lighthouse** (local production build, Dec 2026): Performance 100 · Accessibility 97 · Best Practices 100 · SEO 100 on mobile and desktop. The one remaining contrast flag is the citrus ".com" in the logo — logotypes are exempt from WCAG contrast, and it follows the brand spec. Switch it to a darker orange in `components/ui/Logo.tsx` if you want a clean audit.
- This project uses Next.js 16 with Cache Components enabled; see `AGENTS.md` and `node_modules/next/dist/docs/` before upgrading or adding dynamic data.
