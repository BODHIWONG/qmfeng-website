"use client";

import MasterPhotos from '@/components/master-photos';
import CaseTrust from '@/components/case-trust';
import GoogleMapSection from '@/components/google-map-section';

import { LanguageProvider, useLanguage } from "@/contexts/language-context";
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

function ProfessionalValues() {
  const { t } = useLanguage();
  const values = [
    { number: "01", title: t("系统识局", "Identify the real issue"), description: t("发现问题，找准关键。", "Identify the problem and focus on what matters.") },
    { number: "02", title: t("深入察势", "Understand the situation"), description: t("洞察根源，审时度势。", "Examine underlying factors, timing and circumstances.") },
    { number: "03", title: t("针对谋局", "Develop a tailored plan"), description: t("因人、因事、因地制定方案。", "Shape recommendations around the person, situation and place.") },
    { number: "04", title: t("实战破局", "Find a practical way forward"), description: t("不止于预测，更着眼于解决问题。", "Go beyond prediction and focus on practical solutions.") },
  ];
  const enquiry = t("您好黄老师，我想咨询奇门遁甲决策或风水服务。", "Hello Master Qiming, I would like to enquire about Qimen decision advisory or Feng Shui services.");

  return (
    <section id="professional-values" aria-labelledby="professional-values-heading" className="scroll-mt-24 border-y border-[#B9A37A] bg-[#172C24] px-5 py-12 text-[#F5EBDD] sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[.18em] text-[#D5BC88]">QIMEN STRATEGY · 启明遁甲</p>
          <h2 id="professional-values-heading" className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#E5D1A4] sm:text-4xl lg:text-5xl">{t("正心正念 · 智慧破局 · 真诚利他", "Integrity in purpose. Wisdom in action. Service to others.")}</h2>
          <p className="mt-3 text-base font-medium leading-7 text-[#F5EBDD] sm:text-lg">{t("以东方智慧助力人生与商业决策", "Eastern wisdom for life and business decisions")}</p>
        </header>
        <ol className="mt-9 grid list-none grid-cols-1 gap-x-8 gap-y-6 border-y border-[#75684B] py-7 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li key={value.number} className="flex min-w-0 items-start gap-4 lg:flex-col lg:gap-3">
              <span aria-hidden="true" className="shrink-0 font-serif text-3xl leading-none text-[#B9A37A]">{value.number}</span>
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-semibold leading-snug text-[#E5D1A4] sm:text-2xl">{value.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#F5EBDD] sm:text-base">{value.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-base leading-8 text-[#E5D1A4] sm:text-lg">{t("术数是工具，智慧是根本，利他是初心。", "Classical metaphysics is our tool; wisdom is our foundation; serving others is our purpose.")}</p>
          <p className="mt-1 text-base leading-8 text-[#F5EBDD] sm:text-lg">{t("以专业找准问题，以实战探索破局之道，以真实案例赢得信任。", "Identify the real issues, explore practical solutions and earn trust through real cases.")}</p>
          <p className="mt-5 font-serif text-xl font-semibold leading-8 text-[#D5BC88] sm:text-2xl">{t("正心正念，用心服务，诚信待人。", "Act with integrity, serve with care, and treat people sincerely.")}</p>
          <div className="mx-auto mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
            <a href={"https://wa.me/6589418791?text=" + encodeURIComponent(enquiry)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center bg-[#D5BC88] px-4 py-3 text-center text-sm font-semibold text-[#172C24] hover:bg-[#E5D1A4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5D1A4]">{t("预约决策或风水咨询", "Enquire about a consultation")} <span aria-hidden="true" className="ml-2">→</span></a>
            <a href={t("/insights/singapore-qimen-feng-shui-hidden-water-leak-case-zh", "/insights/singapore-qimen-feng-shui-hidden-water-leak-case")} className="inline-flex min-h-12 items-center justify-center border border-[#B9A37A] px-4 py-3 text-center text-sm font-semibold text-[#E5D1A4] hover:bg-[#29463A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5D1A4]">{t("阅读奇门风水真实案例", "Read a real Feng Shui case")} <span aria-hidden="true" className="ml-2">→</span></a>
          </div>
          <a href={t("/zh/feng-shui-lab","/en/feng-shui-lab")} className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded border border-[#D5BC88] px-5 py-3 text-sm font-semibold text-[#F5EBDD] hover:bg-[#29463A]">{t("免费体验风水空间探索","Try the free Feng Shui Space Explorer")} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F5F2EC]">
        <Navbar />
        <main id="main-content">
        <HeroSimple />
        <ServiceCards />
        <CasesSection />
        <LeadCaptureForm />
        <ProfessionalValues />
        <FounderIntro />
        <AnnualBaziBanner />
        <RealityQimenSection />
        <DecisionModelsSection />
        <FoundationOverview />
        <FinalCTA />
        <MasterPhotos /><CaseTrust /><GoogleMapSection /></main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
