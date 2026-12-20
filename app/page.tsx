"use client";

import { LanguageProvider } from "@/contexts/language-context";
import Navbar from "@/components/navbar";
import HeroSimple from "@/components/hero-simple";
import FoundationOverview from "@/components/foundation-overview";
import ServiceCards from "@/components/service-cards";
import AnnualBaziBanner from "@/components/annual-bazi-banner";
import RealityQimenSection from "@/components/reality-qimen-section";
import DecisionModelsSection from "@/components/decision-models-section";
import CasesSection from "@/components/cases-section";
import FounderIntro from "@/components/founder-intro";
import LeadCaptureForm from "@/components/lead-capture-form";
import FinalCTA from "@/components/final-cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F5F2EC]">
        <Navbar />
        <main id="main-content">
        <HeroSimple />
        <ServiceCards />
        <FoundationOverview />
        <AnnualBaziBanner />
        <RealityQimenSection />
        <DecisionModelsSection />
        <CasesSection />
        <FounderIntro />
        <LeadCaptureForm />
        <FinalCTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
