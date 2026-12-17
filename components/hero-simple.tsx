"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import BrandSignature from "@/components/brand-signature";
import QimenIntroduction from "@/components/qimen-introduction";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function HeroSimple(){
  const {t}=useLanguage();const localizeHref=useLocalizedHref();
  return <section aria-labelledby="hero-heading" className="bg-[#0D1511] pt-[72px] text-[#FFF9EF] sm:pt-20">
    <div className="mx-auto grid max-w-[1600px] lg:min-h-[min(760px,calc(100svh-80px))] lg:grid-cols-[1.05fr_1fr]">
      <div className="relative isolate flex flex-col border-t border-[#C8A66B]/35 justify-center overflow-hidden px-6 py-5 sm:px-12 sm:py-20 lg:px-16 xl:px-20">
        <BrandSignature className="pointer-events-none absolute -right-16 -top-16 -z-10 h-[340px] w-[340px] text-[#C8A66B]/[.16]"/>
        <div className="flex items-center gap-3 text-xs font-semibold tracking-[.18em] text-[#D2B67C]"><span className="h-[2px] w-12 bg-[#C8A66B]"/>QIMING DUNJIA · SINGAPORE</div>
        <h1 id="hero-heading" className="mt-5 sm:mt-7 max-w-3xl font-serif text-[clamp(2.25rem,4.6vw,4.5rem)] font-semibold leading-[1.12] tracking-[-.025em]">
          <span className="block">{t("在新加坡学习","Learn Qi Men Dun Jia")}</span>
          <span className="mt-2 block text-[#E2B45F]">{t("奇门遁甲","in Singapore")}</span>
        </h1>
        <QimenIntroduction />
        <p className="mt-4 sm:mt-6 max-w-lg border-l-2 border-[#C8A66B] pl-4 text-base font-semibold leading-7 text-[#FFF9EF] sm:text-lg">{t("奇门遁甲课程 · 奇门决策咨询 · 风水布局","Courses · Decision Advisory · Feng Shui")}</p>
        <p className="mt-3 max-w-lg text-sm leading-6 sm:leading-7 text-[#E6DED0] sm:text-base">{t("18年奇门遁甲实战经验，黄启明老师亲授。从零基础认识九宫、八门、九星到读盘练习，结合真实案例，学习如何用奇门观察时机、局势与选择。","Learn directly from Huang Qiming, with 18 years of practical Qimen Dunjia experience. Start with the Nine Palaces, Eight Gates and Nine Stars, then practise chart reading through real-life and business cases.")}</p>
        <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-y-4">
          <Link href={localizeHref("/courses")} className="inline-flex min-h-14 items-center gap-3 bg-[#D9AF63] px-7 py-4 text-base font-semibold text-[#171B18] transition-colors hover:bg-[#E6DED0]">{t("查看课程与报名","View courses and enrolment")}<ArrowUpRight size={16}/></Link>
          <a href="#services" className="inline-flex min-h-12 items-center gap-2 border-b border-[#D9AF63] text-sm font-medium hover:text-[#D9B574]">{t("探索专业服务","Explore our services")}<ArrowDown size={15}/></a>
        </div>
        <p className="mt-8 hidden sm:block border-t border-[#C8A66B]/25 pt-5 text-xs leading-6 text-[#E6DED0]">{t("新加坡线下学习｜可咨询中文或英文授课安排","In-person learning in Singapore · Ask about Mandarin or English classes")}</p>
      </div>
      <figure className="relative min-h-[340px] overflow-hidden border-t border-[#C8A66B]/35 lg:border-l bg-[#141815] sm:min-h-[480px] lg:min-h-full">
        <Image src="/master-home-hero.png" alt={t("启明遁甲创始人黄启明","Huang Qiming, founder of Qiming Dunjia")} fill priority sizes="(max-width: 1023px) 100vw, 49vw" className="object-cover object-[30%_center]"/>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/>
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8"><div className="border-l-2 border-[#D9AF63] pl-4"><p className="text-xs tracking-[.16em] text-[#D9B574]">{t("创始人／课程导师","FOUNDER / INSTRUCTOR")}</p><p className="mt-2 font-serif text-2xl">{t("黄启明","Huang Qiming")}</p></div><Link href={localizeHref("/founder")} aria-label={t("了解创始人","Meet the founder")} className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D9B574] bg-black/35 text-[#FFF9EF] hover:bg-[#171B18]"><ArrowUpRight size={20}/></Link></figcaption>
      </figure>
    </div>
  </section>;
}
