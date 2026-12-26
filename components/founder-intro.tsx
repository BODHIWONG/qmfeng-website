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
   <figure><div className="relative aspect-[4/5] overflow-hidden bg-[#DAD6CE]"><Image src="/images/master-study-luopan.jpg" alt={t("启明遁甲创始人黄启明","Huang Qiming, founder of Qimen Strategy Feng Shui")} fill sizes="(max-width: 767px) 100vw, 38vw" className="object-cover object-center"/></div><figcaption className="mt-3 flex justify-between gap-4 text-xs text-[#6B5A40]"><span>{t("黄启明 · 创始人","Huang Qiming · Founder")}</span><span>SINGAPORE</span></figcaption></figure>
   <div><p className="text-xs font-semibold tracking-[.2em] text-[#6B5A40]">{t("启明遁甲创始人","FOUNDER OF QIMEN STRATEGY")}</p><h2 id="founder-heading" className="mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">{t("黄启明","Huang Qiming")}</h2><p className="mt-4 text-xl font-semibold text-[#6B5A40]">{t("奇门遁甲实战派 · 风水与决策顾问","Qimen Dunjia Practitioner · Feng Shui & Decision Consultant")}</p>
   <p className="mt-6 max-w-xl text-base leading-8 text-[#55534F]">{t("十八年实战，正心正念，真诚利他。黄启明老师融合奇门遁甲、传统风水与八字命理，结合客户实际处境，分析关键问题，寻找破局方向。无论是企业经营、重要选择，还是家居与办公空间布局，始终以用心服务每一位客户为初心。","With 18 years of practice, Huang Qiming combines Qimen Dunjia, classical Feng Shui and BaZi to examine each client's circumstances, identify key concerns and explore a way forward. From business challenges and important decisions to residential and workplace Feng Shui, his practice is guided by integrity and a sincere commitment to serving others.")}</p>
   <div className="mt-8"><FounderCredentials /></div>
   <Link href={href("/founder")} className="mt-7 inline-flex min-h-11 items-center gap-3 border-b border-[#6B5A40] text-sm font-semibold">{t("了解黄老师的专业经历","Meet your consultant")}<ArrowUpRight size={16}/></Link>
   </div>
  </div>
 </section>;
}
