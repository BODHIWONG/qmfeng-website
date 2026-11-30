"use client";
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
   <div><p className="text-xs font-semibold tracking-[.2em] text-[#6B5A40]">THE PERSON BEHIND THE PRACTICE</p><h2 id="founder-heading" className="mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">{t("内修其心，外谋其事。","Cultivate clarity within. Act thoughtfully in the world.")}</h2>
   <p className="mt-6 max-w-xl text-base leading-8 text-[#55534F]">{t("黄启明将企业运营与管理经验、东方传统智慧及奇门遁甲实战结合，为个人与企业提供独立的思考视角。我们不替客户作出决定，而是协助厘清问题、审视选择与现实约束。","Huang Qiming combines business operations and management experience with Eastern wisdom and practical Qimen Dunjia. Our role is to help clarify the question, consider options and real constraints, not to make the decision for you.")}</p>
   <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#B8B0A3] py-6"><div><p className="font-serif text-5xl text-[#6B5A40]">18</p><p className="mt-2 text-sm leading-6 text-[#55534F]">{t("约18年企业运营与管理经验","Approx. 18 years in business operations and management")}</p></div><div><p className="font-serif text-5xl text-[#6B5A40]">16+</p><p className="mt-2 text-sm leading-6 text-[#55534F]">{t("年奇门遁甲实战经验","Years of practical Qimen Dunjia experience")}</p></div></div>
   <Link href={href("/founder")} className="mt-7 inline-flex min-h-11 items-center gap-3 border-b border-[#6B5A40] text-sm font-semibold">{t("了解黄启明与顾问理念","Meet Huang Qiming and explore the approach")}<ArrowUpRight size={16}/></Link>
   </div>
  </div>
 </section>;
}
