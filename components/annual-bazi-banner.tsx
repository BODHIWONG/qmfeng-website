"use client";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
export default function AnnualBaziBanner() {
  const { lang, t } = useLanguage();
  const message = lang === "zh" ? "您好，我想咨询。" : "Hello, I’d like to make an enquiry.";
  const href = "https://wa.me/6589418791?text=" + encodeURIComponent(message);
  return (
    <section id="annual-bazi" aria-labelledby="annual-bazi-heading" className="scroll-mt-24 bg-[#F5F2EC] px-6 py-10 sm:px-8 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-6 border border-[#B9975B] bg-[#202124] p-6 text-[#FFF9EF] sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[.16em] text-[#D9BD83]">{t("2027 丁未年 · 年度专题", "2027 · ANNUAL CONSULTATION")}</p>
          <h2 id="annual-bazi-heading" className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{t("八字流年咨询", "Annual BaZi Consultation")}</h2>
          <p className="mt-3 text-base leading-7 text-[#E6DED0]">{t("事业 · 财运 · 感情 · 健康 · 人际", "Career · Wealth · Love & relationships · Well-being · Personal connections")}</p>
          <p className="mt-2 text-sm leading-6 text-[#E6DED0]">{t("黄启明老师亲自咨询，中英文服务。传统命理参考，不替代医疗或专业财务意见。", "Personal consultation with Huang Qiming in English or Mandarin. Traditional BaZi guidance is not a substitute for medical or professional financial advice.")}</p>
        </div>
        <div className="md:border-l md:border-[#B9975B]/40 md:pl-8">
          <p className="text-xs tracking-widest text-[#D9BD83]">ONLY</p>
          <p className="mt-1 font-serif text-5xl font-semibold text-[#E6C58D]">S$168</p>
          <a href={href} data-conversion="annual_bazi_enquiry" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center gap-3 bg-[#D9AF63] px-5 text-sm font-semibold text-[#171B18] hover:bg-[#E6DED0]">{t("WhatsApp 预约咨询", "Book on WhatsApp")}<ArrowUpRight size={16}/></a>
        </div>
      </div>
    </section>
  );
}
