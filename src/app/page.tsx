import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { Solution } from "@/components/landing/Solution";
import { FeatureCreate } from "@/components/landing/FeatureCreate";
import { FeatureHistory } from "@/components/landing/FeatureHistory";
import { Transformation } from "@/components/landing/Transformation";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { BrandMemory } from "@/components/landing/BrandMemory";
import { ContentTypes } from "@/components/landing/ContentTypes";
import { ContentRescue } from "@/components/landing/ContentRescue";
import { Showcase } from "@/components/landing/Showcase";
import { Businesses } from "@/components/landing/Businesses";
import { WhyNara } from "@/components/landing/WhyNara";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <FeatureCreate />
        <BrandMemory />
        <ContentRescue />
        <Showcase />
        <FeatureHistory />
        <Transformation />
        <ContentTypes />
        <Businesses />
        <WhyNara />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
