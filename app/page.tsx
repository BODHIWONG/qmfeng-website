"use client";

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
    { number: "01", title: t("精准识局", "Identify the real issue"), description: t("发现问题，找准关键。", "Identify the problem and focus on what matters.") },
    { number: "02", title: t("深入察势", "Understand the situation"), description: t("洞察根源，审时度势。", "Examine underlying factors, timing and circumstances.") },
    { number: "03", title: t("针对谋局", "Develop a tailored plan"), description: t("因人、因事、因地制定方案。", "Shape recommendations around the person, situation and place.") },
    { number: "04", title: t("实战破局", "Find a practical way forward"), description: t("不止于预测，更着眼于解决问题。", "Go beyond prediction and focus on practical solutions.") },
  ];
  const enquiry = t("您好黄老师，我想咨询奇门遁甲决策或风水服务。", "Hello Master Qiming, I would like to enquire about Qimen decision advisory or Feng Shui services.");

  return (
    <section id="professional-values" aria-labelledby="professional-values-heading" className="scroll-mt-24 border-y border-[var(--brand-champagne)] bg-[var(--brand-forest)] px-5 py-12 text-[var(--brand-warm-white)] sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[.18em] text-[var(--brand-gold)]">QIMEN STRATEGY · 启明遁甲</p>
          <h2 id="professional-values-heading" className="mt-4 font-serif text-3xl font-semibold leading-tight text-[var(--brand-gold-light)] sm:text-4xl lg:text-5xl">{t("正心正念 · 精准破局", "Integrity in purpose. Precision in practice.")}</h2>
          <p className="mt-3 text-base font-medium leading-7 text-[var(--brand-warm-white)] sm:text-lg">{t("启明遁甲四大专业价值", "The four professional values of Qimen Strategy")}</p>
        </header>
        <ol className="mt-9 grid list-none grid-cols-1 gap-x-8 gap-y-6 border-y border-[#75684B] py-7 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li key={value.number} className="flex min-w-0 items-start gap-4 lg:flex-col lg:gap-3">
              <span aria-hidden="true" className="shrink-0 font-serif text-3xl leading-none text-[var(--brand-champagne)]">{value.number}</span>
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-semibold leading-snug text-[var(--brand-gold-light)] sm:text-2xl">{value.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--brand-warm-white)] sm:text-base">{value.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-base leading-8 text-[var(--brand-gold-light)] sm:text-lg">{t("不贩卖焦虑，不依赖法器销售。", "No fear-based selling. No reliance on selling talismans or auspicious objects.")}</p>
          <p className="mt-1 text-base leading-8 text-[var(--brand-warm-white)] sm:text-lg">{t("用真实案例说话，用专业服务赢得信任。", "Let real cases speak, and earn trust through professional service.")}</p>
          <p className="mt-5 font-serif text-xl font-semibold leading-8 text-[var(--brand-gold)] sm:text-2xl">{t("正心正念，用心服务，诚信待人。", "Act with integrity, serve with care, and treat people sincerely.")}</p>
          <div className="mx-auto mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
            <a href={"https://wa.me/6589418791?text=" + encodeURIComponent(enquiry)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center bg-[var(--brand-gold)] px-4 py-3 text-center text-sm font-semibold text-[var(--brand-forest)] hover:bg-[var(--brand-gold-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-gold-light)]">{t("预约决策或风水咨询", "Enquire about a consultation")} <span aria-hidden="true" className="ml-2">→</span></a>
            <a href={t("/insights/singapore-qimen-feng-shui-hidden-water-leak-case-zh", "/insights/singapore-qimen-feng-shui-hidden-water-leak-case")} className="inline-flex min-h-12 items-center justify-center border border-[var(--brand-champagne)] px-4 py-3 text-center text-sm font-semibold text-[var(--brand-gold-light)] hover:bg-[var(--brand-forest-panel)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-gold-light)]">{t("阅读奇门风水真实案例", "Read a real Feng Shui case")} <span aria-hidden="true" className="ml-2">→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[var(--brand-paper)]">
        <Navbar />
        <main id="main-content">
        <HeroSimple />
        <ServiceCards />
        <AnnualBaziBanner />
        <ProfessionalValues />
        <CasesSection />
        <FounderIntro />
        <RealityQimenSection />
        <DecisionModelsSection />
        <LeadCaptureForm />
        <FoundationOverview />
        <FinalCTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
