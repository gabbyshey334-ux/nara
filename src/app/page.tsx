import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { AudienceStrip } from "@/components/landing/AudienceStrip";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Features } from "@/components/landing/Features";
import { Steps } from "@/components/landing/Steps";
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
        <AudienceStrip />
        <HowItWorks />
        <Features />
        <Steps />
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
