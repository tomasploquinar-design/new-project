import { AnnouncementBar } from "@/components/AnnouncementBar";
import { FinalCta } from "@/components/FinalCta";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Founder } from "@/components/Founder";
import { GrowDeepDive } from "@/components/GrowDeepDive";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Integrations } from "@/components/Integrations";
import { JsonLd } from "@/components/JsonLd";
import { MarketStats } from "@/components/MarketStats";
import { Nav } from "@/components/Nav";
import { OperateDeepDive } from "@/components/OperateDeepDive";
import { Pillars } from "@/components/Pillars";
import { PricingTeaser } from "@/components/PricingTeaser";
import { ResultsCarousel } from "@/components/ResultsCarousel";
import { Testimonials } from "@/components/Testimonials";
import { Providers } from "@/components/demo/Providers";

export default function Home() {
  return (
    <Providers>
      <JsonLd />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Nav />
      <main id="main">
        <Hero />
        <MarketStats />
        <Pillars />
        <ResultsCarousel />
        <GrowDeepDive />
        <OperateDeepDive />
        <HowItWorks />
        <Testimonials />
        <Integrations />
        <Founder />
        <PricingTeaser />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </Providers>
  );
}
