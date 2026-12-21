"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function AnnualBaziBanner() {
  const { lang, t } = useLanguage();
  const localizeHref = useLocalizedHref();
  const href = "/liunian?src=web&lang=" + lang;
  return (
    <section aria-label={t("一对一咨询服务","One-to-one consultations")} className="bg-[#F5F2EC] px-6 py-10 sm:px-8 md:py-14">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-6">
        <article id="qimen-consultation" aria-labelledby="qimen-consultation-heading" className="flex scroll-mt-28 flex-col border border-[#B9975B] bg-[#17372B] p-6 text-[#FFF9EF] sm:p-8">
          <p className="text-xs font-semibold tracking-[.13em] text-[#D9BD83]">{t("针对当下具体问题","FOR A SPECIFIC QUESTION")}</p>
          <h2 id="qimen-consultation-heading" className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{t("奇门遁甲咨询","Qimen Dunjia Consultation")}</h2>
          <p className="mt-3 text-base leading-7 text-[#F4EBD9]">{t("事业 · 商业 · 感情 · 合作 · 重大选择","Career · Business · Relationships · Partnerships · Important decisions")}</p>
          <p className="mt-2 flex-1 text-sm leading-6 text-[#E6DED0]">{t("黄启明老师亲自分析具体问题，结合现实情况探讨局势、时机与行动方向。","Discuss specific questions with Huang Qiming, considering timing, circumstances and possible next steps.")}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#B9975B]/40 pt-4">
            <div><p className="text-xs text-[#D9BD83]">{t("个人咨询起价","PERSONAL CONSULTATION FROM")}</p><p className="mt-1 font-serif text-4xl font-semibold text-[#E6C58D]">S$398</p></div>
            <Link href={localizeHref("/personal-advisory")} className="inline-flex min-h-12 items-center gap-2 bg-[#D9AF63] px-4 text-sm font-semibold text-[#171B18] hover:bg-[#E6DED0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C58D]">{t("了解并预约","Explore & enquire")}<ArrowUpRight size={16} aria-hidden="true"/></Link>
          </div>
        </article>
        <article id="annual-bazi" aria-labelledby="annual-bazi-heading" className="flex scroll-mt-28 flex-col border border-[#B9975B] bg-[#202124] p-6 text-[#FFF9EF] sm:p-8">
          <p className="text-xs font-semibold tracking-[.13em] text-[#D9BD83]">{t("2027 丁未年 · 年度专题","2027 · ANNUAL CONSULTATION")}</p>
          <h2 id="annual-bazi-heading" className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{t("八字命理流年咨询","Annual BaZi Consultation")}</h2>
          <p className="mt-3 text-base leading-7 text-[#E6DED0]">{t("事业 · 财运 · 感情 · 健康 · 人际","Career · Wealth · Relationships · Well-being · Personal connections")}</p>
          <p className="mt-2 flex-1 text-sm leading-6 text-[#E6DED0]">{t("黄启明老师亲自咨询，中英文服务。传统八字命理参考，不替代医疗或专业财务意见。","Personal Four Pillars (BaZi) consultation with Huang Qiming in English or Mandarin. Traditional guidance is not a substitute for medical or professional financial advice.")}</p>
          <Link href={localizeHref("/zodiac-2027")} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#E6C58D] underline underline-offset-4">{t("阅读2027十二生肖专题", "Explore the 2027 Chinese zodiac")} →</Link>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#B9975B]/40 pt-4">
            <div><p className="text-xs tracking-widest text-[#D9BD83]">ONLY</p><p className="mt-1 font-serif text-4xl font-semibold text-[#E6C58D]">S$168</p></div>
            <a href={href} data-conversion="annual_bazi_enquiry" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 bg-[#D9AF63] px-4 text-sm font-semibold text-[#171B18] hover:bg-[#E6DED0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C58D]">{t("WhatsApp 预约咨询","Book on WhatsApp")}<ArrowUpRight size={16} aria-hidden="true"/></a>
          </div>
        </article>
      </div>
    </section>
  );
}
