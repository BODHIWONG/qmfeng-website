"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import BrandSignature from "@/components/brand-signature";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function HeroSimple(){
  const {t}=useLanguage();const localizeHref=useLocalizedHref();
  const whatsapp="https://wa.me/6589418791?text="+encodeURIComponent(t("您好，启明遁甲。我希望就以下情况预约咨询：","Hello Qiming Dunjia, I would like to enquire about a consultation regarding:"));
  return <section aria-labelledby="hero-heading" className="bg-[#202124] pt-[72px] text-[#F5F2EC] sm:pt-20">
    <div className="mx-auto grid max-w-[1600px] lg:min-h-[min(760px,calc(100svh-80px))] lg:grid-cols-[1.05fr_1fr]">
      <div className="relative isolate flex flex-col justify-center overflow-hidden px-6 py-8 sm:px-12 sm:py-20 lg:px-16 xl:px-20">
        <BrandSignature className="pointer-events-none absolute -right-16 -top-16 -z-10 h-[340px] w-[340px] text-[#B9A37A]/[.065]"/>
        <div className="flex items-center gap-3 text-xs font-semibold tracking-[.18em] text-[#C9B58D]"><span className="h-px w-9 bg-[#B9A37A]"/>QIMING DUNJIA · SINGAPORE</div>
        <h1 id="hero-heading" className="mt-5 sm:mt-7 max-w-3xl font-serif text-[clamp(2.25rem,4.6vw,4.5rem)] font-medium leading-[1.12] tracking-[-.025em]">
          <span className="block">{t("观势明局，","Clarity in uncertainty.")}</span>
          <span className="mt-2 block text-[#E0C89C]">{t("谋定而行。","Wisdom in every decision.")}</span>
        </h1>
        <p className="mt-4 sm:mt-6 max-w-lg text-base font-semibold leading-7 text-[#F5F2EC] sm:text-lg">{t("奇门遁甲决策咨询 · 风水空间规划","Qimen Dunjia Decision Advisory · Feng Shui Planning")}</p>
        <p className="mt-3 max-w-lg text-sm leading-6 sm:leading-7 text-[#DAD6CE] sm:text-base">{t("面对事业转折、商业选择或空间规划，以现实条件为基础，引入东方智慧的另一重观察视角。","For personal choices, business decisions and spatial planning, consider practical reality alongside Eastern wisdom.")}</p>
        <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-y-4">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-conversion="hero_consultation" className="inline-flex min-h-12 items-center gap-3 bg-[#B9A37A] px-5 py-3 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#DAD6CE]"><MessageCircle size={18}/>{t("预约私人咨询","Book a consultation")}<ArrowUpRight size={16}/></a>
          <a href="#services" className="inline-flex min-h-12 items-center gap-2 border-b border-[#B9A37A] text-sm hover:text-[#E0C89C]">{t("探索专业服务","Explore our services")}<ArrowDown size={15}/></a>
        </div>
        <p className="mt-8 hidden sm:block border-t border-[#B9A37A]/25 pt-5 text-xs leading-6 text-[#DAD6CE]">{t("个人与企业｜新加坡面谈及线上咨询｜服务范围先沟通确认","Individuals & businesses · Singapore and online · Scope agreed before engagement")}</p>
      </div>
      <figure className="relative min-h-[340px] overflow-hidden bg-[#191A1C] sm:min-h-[480px] lg:min-h-full">
        <Image src="/master-home-hero.png" alt={t("启明遁甲创始人黄启明","Huang Qiming, founder of Qiming Dunjia")} fill priority sizes="(max-width: 1023px) 100vw, 49vw" className="object-cover object-[30%_center]"/>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/>
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8"><div><p className="text-xs tracking-[.16em] text-[#E0C89C]">FOUNDER / STRATEGIC ADVISOR</p><p className="mt-2 font-serif text-2xl">{t("黄启明","Huang Qiming")}</p></div><Link href={localizeHref("/founder")} aria-label={t("了解创始人","Meet the founder")} className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#E0C89C] bg-black/35 text-[#F5F2EC] hover:bg-[#202124]"><ArrowUpRight size={20}/></Link></figcaption>
      </figure>
    </div>
  </section>;
}
