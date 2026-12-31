"use client";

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
import FeaturedVideo from "@/components/featured-video";
import { CommercialVideoTeaser } from "@/components/commercial-video";
import { ClientTestimonialTeaser } from "@/components/client-testimonials";
import LeadCaptureForm from "@/components/lead-capture-form";
import Footer from "@/components/footer";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLocalizedHref } from "@/hooks/use-localized-href";

function TrustSummary() {
  const { t } = useLanguage();
  return (
    <section id="trust-summary" aria-label={t("品牌信任与服务理念","Reviews and our service values")} className="border-y border-[#C5A36A]/45 bg-[#F9F6F0] px-5 py-6 text-[#211D1B] sm:px-8 sm:py-7">
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-[0.8fr_1.6fr] md:items-center">
        <div className="min-w-0">
          <a href="https://www.google.com/maps/search/?api=1&query=Qimen+Strategy+Feng+Shui+210+New+Upper+Changi+Road+Singapore" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-[#571C24] underline-offset-4 hover:underline">
            <span className="text-2xl leading-tight">Google 5.0 <span aria-hidden="true" className="whitespace-nowrap text-lg text-[#9A7638]">★★★★★</span></span><span className="text-sm">{t("查看 Google 客户评价","Read Google reviews")} ↗</span>
          </a>
          <p className="mt-1 text-xs leading-5 text-[#55534F]">{t("最新评分以 Google 为准。","See Google for the latest rating.")}</p>
        </div>
        <div className="border-t border-[#C5A36A]/45 pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <h2 className="font-serif text-xl font-semibold leading-snug text-[#571C24] sm:text-2xl">{t("您身边的奇门遁甲决策与风水专家","Your trusted specialist in Qimen decision-making and Feng Shui")}</h2>
          <p className="mt-2 text-sm leading-relaxed">{t("不贩卖焦虑，不夸大事实，不以销售吉祥物为核心。","No fear-based selling. No exaggerated claims. Not focused on selling auspicious objects.")}</p>
          <p className="mt-1 text-xs font-semibold text-[#571C24]">{t("正心正念 · 智慧破局 · 真诚利他","Integrity in purpose · Wisdom in action · Service to others")}</p>
        </div>
      </div>
    </section>
  );
}

function ProfessionalValues() {
  const { t } = useLanguage();
  const href = useLocalizedHref();
  return (
    <section id="professional-values" className="scroll-mt-24 bg-[#211D1B] px-5 py-12 text-[#F4EFE5] sm:px-8 md:py-16">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-serif text-3xl leading-tight text-[#E5D1A4] sm:text-4xl">{t("奇门识局，风水调局，智慧破局", "Qimen for insight. Feng Shui for alignment. Wisdom for action.")}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8">{t("以奇门遁甲分析时机与局势，结合实地风水勘察与八字命理，因人、因地、因时制定调整建议。这是启明遁甲决策风水实战方法。", "Our Qimen Strategy Feng Shui approach combines Qimen Dunjia analysis, on-site Feng Shui assessment and BaZi to develop recommendations suited to the person, place and time.")}</p>
        <Link href={href("/founder#founder-message")} className="mt-5 inline-flex min-h-11 items-center border-b border-[#E5D1A4] text-sm font-semibold text-[#E5D1A4]">{t("阅读创始人寄语", "Read the founder’s message")} →</Link>
        <Link href={href("/feng-shui-lab")} className="ml-5 mt-5 inline-flex min-h-11 items-center border-b border-[#E5D1A4] text-sm font-semibold text-[#E5D1A4]">{t("互动体验风水空间规划", "Try the interactive Feng Shui space planner")} →</Link>
      </div>
    </section>
  );
}

function ExploreMethods() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const reveal = () => {
      const hash = window.location.hash;
      if ((hash === "#approach" || hash === "#decision-models") && ref.current) {
        ref.current.open = true;
        requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      }
    };
    reveal();
    const openLinked = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link || !ref.current) return;
      const url = new URL(link.getAttribute("href") || "", window.location.href);
      if (url.origin === location.origin && url.pathname === location.pathname && ["#approach", "#decision-models"].includes(url.hash)) ref.current.open = true;
    };
    window.addEventListener("hashchange", reveal);
    document.addEventListener("click", openLinked, true);
    return () => { window.removeEventListener("hashchange", reveal); document.removeEventListener("click", openLinked, true); };
  }, []);
  return <section aria-labelledby="method-summary-heading" className="border-y border-[#C5A36A]/45 bg-[#F3E8D4]">
    <div className="mx-auto max-w-6xl px-6 pt-10 pb-6 sm:px-8">
      <h2 id="method-summary-heading" className="font-serif text-2xl font-semibold text-[#244536] sm:text-3xl">{t("启明遁甲决策方法：识局、察势、破局", "Our decision method: understand, explore, act")}</h2>
      <div className="mt-5 grid gap-5 text-sm leading-7 text-[#45483F] sm:grid-cols-3">
        <article><h3 className="font-semibold text-[#244536]">{t("识局 · 察势 · 破局", "Understand · Explore · Act")}</h3><p>{t("梳理现实条件，结合天时、地利、人和、神助四个传统视角，看清问题、阻力与下一步行动。", "Review real-world conditions through four traditional lenses—timing, setting, people and subtle influences—to clarify the issue, constraints and next steps.")}</p></article>
        <article><h3 className="font-semibold text-[#244536]">{t("靶心理论", "Target theory")}</h3><p>{t("筛选复杂信息，找出决定全局的关键问题，", "Filter complex information to identify the pivotal issue and set priorities.")}<span className="whitespace-nowrap">{t("明确优先级。", "")}</span></p></article>
        <article><h3 className="font-semibold text-[#244536]">{t("陀螺仪理论", "Gyroscope theory")}</h3><p>{t("围绕核心目标持续校准行动，在变化中保持战略方向。", "Continually adjust actions around a central objective and retain strategic direction as circumstances change.")}</p></article>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#244536]">
        <a href="#approach" className="inline-flex min-h-11 items-center underline underline-offset-4">{t("体验识局、察势、破局", "Explore the decision process")} →</a>
        <a href="#decision-models" className="inline-flex min-h-11 items-center underline underline-offset-4">{t("体验靶心与陀螺仪模型", "Explore the target and gyroscope models")} →</a>
      </div>
    </div>
    <details id="interactive-methods" ref={ref} className="group border-t border-[#C5A36A]/45">
    <summary className="mx-auto flex min-h-16 max-w-6xl cursor-pointer items-center justify-between gap-5 px-6 py-5 font-serif text-xl font-semibold text-[#244536] sm:text-2xl">
      {t("互动体验决策模型", "Interactive decision models")}
      <span aria-hidden="true" className="text-2xl group-open:rotate-45">+</span>
    </summary>
    <RealityQimenSection />
    <DecisionModelsSection />
    </details>
  </section>;
}

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F4EFE5]">
        <Navbar />
        <main id="main-content">
          <HeroSimple />
          <TrustSummary />
          <ServiceCards />
          <ProfessionalValues />
          <ExploreMethods />
          <CasesSection />
          <ClientTestimonialTeaser />
          <FounderIntro />
          <FeaturedVideo />
          <CommercialVideoTeaser />
          <AnnualBaziBanner />
          <FoundationOverview />
          <LeadCaptureForm />
          <GoogleMapSection showRating={false} />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
