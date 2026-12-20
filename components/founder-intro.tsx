"use client";
import FounderCredentials from "@/components/founder-credentials";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function FounderIntro(){
 const {t}=useLanguage(), href=useLocalizedHref();
 return <section id="founder" aria-labelledby="founder-heading" className="bg-[#E9E5DD] px-6 py-20 text-[#202124] md:py-28">
  <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[.75fr_1.25fr] md:items-center md:gap-16">
   <figure><div className="relative aspect-[4/5] overflow-hidden bg-[#DAD6CE]"><Image src="/master-qiming-about.jpg" alt={t("启明遁甲创始人黄启明","Huang Qiming, founder of Qiming Dunjia")} fill sizes="(max-width: 767px) 100vw, 38vw" className="object-cover object-center"/></div><figcaption className="mt-3 flex justify-between gap-4 text-xs text-[#6B5A40]"><span>{t("黄启明 · 创始人","Huang Qiming · Founder")}</span><span>SINGAPORE</span></figcaption></figure>
   <div><p className="text-xs font-semibold tracking-[.2em] text-[#6B5A40]">{t("启明遁甲创始人","FOUNDER OF QIMEN STRATEGY")}</p><h2 id="founder-heading" className="mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">{t("黄启明","Huang Qiming")}</h2><p className="mt-4 text-xl font-semibold text-[#6B5A40]">{t("奇门遁甲实战派导师、风水与决策顾问","Qimen Dunjia Instructor, Feng Shui & Decision Consultant")}</p>
   <p className="mt-6 max-w-xl text-base leading-8 text-[#55534F]">{t("换工作，什么时候适合行动？谈合作，双方的顾虑在哪里？黄启明老师将真实案例带进课堂，带着学员从排盘、读盘到分析时机，练习提出自己的判断。","When is it time to change jobs? What might hold a partnership back? Huang Qiming uses real cases to teach students how to draw a Qimen chart, read it and explain their own assessment of timing.")}</p>
   <div className="mt-8"><FounderCredentials /></div>
   <Link href={href("/founder")} className="mt-7 inline-flex min-h-11 items-center gap-3 border-b border-[#6B5A40] text-sm font-semibold">{t("了解黄老师的教学与实践","Meet your instructor")}<ArrowUpRight size={16}/></Link>
   </div>
  </div>
 </section>;
}
