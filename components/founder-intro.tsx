"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function FounderIntro(){
  const {t}=useLanguage(), href=useLocalizedHref();
  return <section id="founder" aria-labelledby="founder-heading" className="scroll-mt-24 bg-[#E9E5DD] px-6 py-10 text-[#202124] md:py-14">
    <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[1fr_1.2fr]">
      <div><h2 id="founder-heading" className="font-serif text-3xl leading-tight text-balance md:text-4xl">{t("十八年实战，始终以利他为","Eighteen years of practice, grounded in service to others.")}<span className="whitespace-nowrap">{t("初心。","")}</span></h2>
      <p className="mt-3 text-sm font-semibold text-[#6B5A40]">{t("黄启明 · 启明遁甲创始人","Huang Qiming · Founder, Qimen Strategy Feng Shui")}</p></div>
      <div><p className="text-base leading-8 text-[#55534F]">{t("十八年奇门遁甲实战与企业运营管理经验，结合积极心理学学习与逾十二年禅修经历。了解黄老师的专业背景、真实实践与创始人寄语。","Eighteen years of Qimen Dunjia practice and business management experience, alongside positive psychology training and over twelve years of Zen practice. Discover his professional background, work and founder’s message.")}</p>
      <Link href={href("/founder")} className="mt-4 inline-flex min-h-11 items-center gap-3 border-b border-[#6B5A40] text-sm font-semibold">{t("关于黄启明","About Huang Qiming")}<ArrowUpRight size={16}/></Link></div>
    </div>
  </section>;
}
