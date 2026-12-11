import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { IndustryShowcase } from "@/components/landing/IndustryShowcase";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { BeforeAfter } from "@/components/landing/BeforeAfter";
import { Features } from "@/components/landing/Features";
import { StoryBand } from "@/components/landing/StoryBand";
import { Platforms } from "@/components/landing/Platforms";
import { Comparison } from "@/components/landing/Comparison";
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
        <IndustryShowcase />
        <HowItWorks />
        <BeforeAfter />
        <Features />
        <StoryBand />
        <Platforms />
        <Comparison />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
