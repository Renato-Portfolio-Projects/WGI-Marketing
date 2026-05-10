import HeroSection from "@/components/HeroSection";
import WhatWeDo from "@/components/WhatWeDo";
import FreeOffers from "@/components/FreeOffers";
import WhyWGI from "@/components/WhyWGI";
import AboutSnippet from "@/components/AboutSnippet";
import CTABanner from "@/components/CTABanner";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <WhatWeDo />
      <FreeOffers />
      <WhyWGI />
      <AboutSnippet />
      <CTABanner />
    </div>
  );
}
