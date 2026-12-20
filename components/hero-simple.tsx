"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, House, BookOpen, CalendarDays } from "lucide-react";
import BrandSignature from "@/components/brand-signature";

import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function HeroSimple(){
  const {t}=useLanguage();const localizeHref=useLocalizedHref();
  return <section aria-labelledby="hero-heading" className="bg-[#0D1511] pt-[72px] text-[#FFF9EF] sm:pt-20">
    <div className="mx-auto grid max-w-[1600px] lg:min-h-[min(760px,calc(100svh-80px))] lg:grid-cols-[1.05fr_1fr]">
      <div className="relative isolate flex flex-col border-t border-[#C8A66B]/35 justify-center overflow-hidden px-4 py-8 sm:px-10 sm:py-14 lg:px-10 xl:px-16">
        <BrandSignature className="pointer-events-none absolute -right-16 -top-16 -z-10 h-[340px] w-[340px] text-[#C8A66B]/[.16]"/>
        <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[.14em] text-[#D2B67C]"><span className="h-[2px] w-7 bg-[#C8A66B]"/>QIMING DUNJIA · SINGAPORE</div>
        <h1 id="hero-heading" className="mt-6 font-serif text-[clamp(2.65rem,5.2vw,5.25rem)] font-semibold leading-tight">
          {t("黄启明","Huang Qiming")}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#E2C48A] sm:text-xl xl:text-2xl">{t("奇门遁甲实战派导师、风水与决策顾问","Qimen Dunjia Instructor, Feng Shui & Decision Consultant")}</p>
        <p className="mt-5 max-w-xl text-sm leading-7 text-[#E7E1D5] sm:text-base sm:leading-8">{t("18年奇门遁甲实战经验。黄启明老师在新加坡为个人与企业分析时机与选择，实地勘察住宅和商业空间，也将真实案例带进课堂，亲授排盘与读盘。","With 18 years of Qimen Dunjia practice, Huang Qiming advises individuals and businesses in Singapore, visits homes and workplaces for Feng Shui assessments, and teaches chart reading through real cases.")}</p>
        <nav aria-label={t("三项专业服务","Services and courses")} className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
          {[
            {path:"/personal-advisory",label:t("预测破局","Qimen Consultation"),Icon:Compass},
            {path:"/feng-shui-planning",label:t("风水布局","Feng Shui Planning"),Icon:House},
            {path:"/courses",label:t("课程教学","Qimen Courses"),Icon:BookOpen},
          ].map(({path,label,Icon})=>(
            <Link key={path} href={localizeHref(path)} className="group relative flex min-w-0 flex-col items-center justify-center gap-3 border border-[#C8A66B]/65 bg-[#15251D] px-1 py-5 text-center text-sm font-semibold leading-tight text-[#FFF9EF] transition-colors hover:bg-[#294032] focus-visible:outline-2 focus-visible:outline-[#E2C48A] sm:text-base">
              <ArrowUpRight aria-hidden size={14} className="absolute right-2 top-2 text-[#D9B574]"/>
              <Icon aria-hidden size={26} strokeWidth={1.4} className="text-[#E2C48A]"/>
              <span className="flex min-h-10 max-w-full items-center [overflow-wrap:anywhere]">{label}</span>
            </Link>
          ))}
        </nav>
        <a href="#annual-bazi" className="mt-5 flex min-h-14 items-center gap-2 border-y border-[#C8A66B]/35 py-3 text-sm text-[#E2C48A] hover:text-white sm:text-base">
          <CalendarDays size={18} className="shrink-0" aria-hidden/>
          <span>{t("2027 丁未年 · 八字流年咨询","2027 Annual BaZi Consultation")}</span>
          <strong className="ml-auto whitespace-nowrap">S$168</strong><ArrowUpRight size={16} aria-hidden className="shrink-0"/>
        </a>
        <Link href={localizeHref("/founder")} className="mt-4 inline-flex min-h-10 items-center gap-2 self-start text-sm text-[#E7E1D5] hover:underline">{t("了解黄老师的教学与实践","Meet Huang Qiming")}<ArrowUpRight size={15}/></Link>
      </div>
      <figure className="relative min-h-[340px] overflow-hidden border-t border-[#C8A66B]/35 lg:border-l bg-[#141815] sm:min-h-[480px] lg:min-h-full">
        <Image src="/master-home-hero.png" alt={t("启明遁甲创始人黄启明","Huang Qiming, founder of Qiming Dunjia")} fill priority sizes="(max-width: 1023px) 100vw, 49vw" className="object-cover object-[30%_center]"/>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/>
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8"><div className="border-l-2 border-[#D9AF63] pl-4"><p className="text-xs tracking-[.16em] text-[#D9B574]">{t("启明遁甲创始人","FOUNDER · QIMEN STRATEGY")}</p><p className="mt-2 font-serif text-2xl">{t("黄启明","Huang Qiming")}</p></div><Link href={localizeHref("/founder")} aria-label={t("了解创始人","Meet the founder")} className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D9B574] bg-black/35 text-[#FFF9EF] hover:bg-[#171B18]"><ArrowUpRight size={20}/></Link></figcaption>
      </figure>
    </div>
  </section>;
}
