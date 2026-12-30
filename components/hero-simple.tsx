"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, House, BookOpen, CalendarDays, ChevronDown } from "lucide-react";
import BrandSignature from "@/components/brand-signature";
import { springFestival2027 } from "@/lib/seasonal-theme";

import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function HeroSimple(){
  const {t}=useLanguage();const localizeHref=useLocalizedHref();
  const [selected, setSelected] = useState<string | null>(null);
  const options = [
    { id: "decision", label: t("面临重要选择", "Facing an important decision"), name: t("奇门遁甲咨询", "Qimen Dunjia Consultation"), description: t("适合事业发展、工作选择、合作洽谈等具体问题。","For questions about career, work choices or business collaboration."), href: localizeHref("/personal-advisory") },
    { id: "space", label: t("想改善家居或办公环境", "Improving home or workplace"), name: t("奇门风水布局", "Feng Shui Planning"), description: t("了解住宅、办公室及商业空间的实地勘察与布局服务。","Explore on-site assessments and Feng Shui planning for homes and businesses."), href: localizeHref("/feng-shui-planning") },
    { id: "learning", label: t("想系统学习奇门遁甲", "Learning Qimen Dunjia"), name: t("奇门遁甲课程", "Qimen Courses"), description: t("从基础知识、排盘与读盘开始，了解循序渐进的课程体系。","Explore structured courses starting with the fundamentals, charting and interpretation."), href: localizeHref("/courses") },
    { id: "annual", label: t("想了解2027年流年", "Exploring the year ahead"), name: t("2027 八字命理流年咨询 · S$288", "2027 Annual BaZi Consultation · S$288"), description: t("了解事业、财运、感情及生活方面的传统命理参考。","Explore traditional BaZi guidance on career, wealth, relationships and life."), href: "#annual-bazi" },
  ];
  const recommendation = options.find(option => option.id === selected);
  return <section aria-labelledby="hero-heading" className="bg-[#0D1511] pt-[72px] text-[#FFF9EF] sm:pt-20">
    {springFestival2027 && <aside aria-label={t("新春祝愿","Lunar New Year greeting")} className="spring-festival-ribbon mx-auto max-w-[1600px]">
      <div className="relative z-10 flex max-w-[1600px] flex-col items-start gap-2 px-4 py-5 sm:px-10 md:flex-row md:items-center md:gap-6 md:py-6 xl:px-16">
        <div className="min-w-0 md:max-w-[70%]">
          <p className="text-[10px] font-semibold tracking-[.18em] text-[#F0D39D] sm:text-xs">{t("2027 丁未羊年 · 新春迎福","2027 · YEAR OF THE FIRE GOAT")}</p>
          <p className="mt-1 font-serif text-[clamp(1.25rem,2.4vw,2rem)] font-semibold leading-snug text-[#FFF2DE]">{t("正心启新岁 · 智慧谋新局","A new year, a clearer path.")}</p>
        </div>
        <Link href={localizeHref("/zodiac-2027")} className="inline-flex min-h-11 shrink-0 items-center gap-2 border-b border-[#E5C68E]/70 text-sm font-semibold text-[#FFF0D3] hover:border-[#FFF0D3] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0D39D]">{t("探索十二生肖专题","Explore the 2027 zodiac")}<ArrowUpRight size={15} aria-hidden="true"/></Link>
      </div>
    </aside>}
    <div className="mx-auto grid max-w-[1600px] lg:min-h-[min(760px,calc(100svh-80px))] lg:grid-cols-[1.05fr_1fr]">
      <div className="relative isolate flex flex-col border-t border-[#C8A66B]/35 justify-center overflow-hidden px-4 py-8 sm:px-10 sm:py-14 lg:px-10 xl:px-16">
        <BrandSignature className="pointer-events-none absolute -right-16 -top-16 -z-10 h-[340px] w-[340px] text-[#C8A66B]/[.16]"/>
        <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[.14em] text-[#D2B67C]"><span className="h-[2px] w-7 bg-[#C8A66B]"/>QIMEN STRATEGY FENG SHUI · SINGAPORE</div>
        <h1 id="hero-heading" className="mt-6 font-serif text-[clamp(2.65rem,5.2vw,5.25rem)] font-semibold leading-tight">
          {t("黄启明","Huang Qiming")}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#E2C48A] sm:text-xl xl:text-2xl">{t("奇门遁甲实战派 · 风水与决策顾问","Qimen Dunjia Practitioner · Feng Shui & Decision Consultant")}</p>
        <p className="mt-5 max-w-xl text-sm leading-7 text-[#E7E1D5] sm:text-base sm:leading-8">{t("立足新加坡，黄启明老师拥有18年奇门遁甲与风水实战经验，提供企业与居家空间规划、理性决策咨询。结合实际情况，提出针对性的调整与行动方向。","Based in Singapore, Huang Qiming brings 18 years of practical Qimen Dunjia and Feng Shui experience to commercial and residential space planning and reasoned decision advisory, with recommendations tailored to real circumstances.")}</p>
        <nav aria-label={t("三项专业服务","Services and courses")} className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
          {[
            {path:"/commercial-feng-shui",label:t("企业风水到店奇门盘分析 S$888","In-centre Qimen Chart Analysis · S$888"),Icon:House},
            {path:"/feng-shui-planning",label:t("居家风水 S$698起","Residential Feng Shui · S$698+"),Icon:Compass},
            {path:"/personal-advisory",label:t("奇门遁甲咨询","Qimen Dunjia Consultation"),Icon:BookOpen},
          ].map(({path,label,Icon})=>(
            <Link key={path} href={localizeHref(path)} className="group relative flex min-w-0 flex-col items-center justify-center gap-3 border border-[#C8A66B]/65 bg-[#15251D] px-1 py-5 text-center text-sm font-semibold leading-tight text-[#FFF9EF] transition-colors hover:bg-[#294032] focus-visible:outline-2 focus-visible:outline-[#E2C48A] sm:text-base">
              <ArrowUpRight aria-hidden size={14} className="absolute right-2 top-2 text-[#D9B574]"/>
              <Icon aria-hidden size={26} strokeWidth={1.4} className="text-[#E2C48A]"/>
              <span className="flex min-h-10 max-w-full items-center [overflow-wrap:anywhere]">{label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <a href={"https://wa.me/6589418791?text="+encodeURIComponent(t("黄老师您好，我想预约奇门遁甲或风水咨询。","Hello Master Qiming, I would like to book a Qimen or Feng Shui consultation."))} data-conversion="enquiry_whatsapp" target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center bg-[#D9AF63] px-3 py-3 text-center text-sm font-semibold text-[#171B18] hover:bg-[#E6DED0]">{t("WhatsApp 预约黄老师","Book with Master Qiming")}</a>
          <Link href="/appointment" className="flex min-h-12 items-center justify-center border border-[#C8A66B]/65 px-3 py-3 text-center text-sm font-semibold text-[#FFF9EF] hover:bg-[#294032]">{t("在线预约咨询","Request an appointment online")}</Link>
        </div>
        <a href="#annual-bazi" className={`mt-5 flex min-h-14 items-center gap-2 border-y border-[#C8A66B]/35 py-3 text-sm text-[#E2C48A] hover:text-white sm:text-base ${springFestival2027 ? "spring-festival-hero-link" : ""}`}>
          <CalendarDays size={18} className="shrink-0" aria-hidden/>
          <span>{t("2027 丁未年 · 八字命理流年咨询","2027 Annual BaZi Consultation")}</span>
          <strong className="ml-auto whitespace-nowrap">{t("S$288","S$288")}</strong><ArrowUpRight size={16} aria-hidden className="shrink-0"/>
        </a>
        <details className="group mt-3 rounded-sm border-b border-[#C8A66B]/35">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm text-[#E2C48A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E2C48A] [&::-webkit-details-marker]:hidden">
            <span>{t("不确定选择哪项服务？","Not sure which service suits you?")}</span>
            <ChevronDown aria-hidden size={17} className="shrink-0 motion-safe:transition-transform group-open:rotate-180"/>
          </summary>
          <div className="pb-4 pt-1">
            <p className="mb-3 text-sm text-[#E7E1D5]">{t("您目前最关注什么？","What matters most to you right now?")}</p>
            <div role="group" aria-label={t("选择您的需求","Choose your area of interest")} className="grid gap-2 sm:grid-cols-2">
              {options.map(option => (
                <button key={option.id} type="button" aria-pressed={selected === option.id} onClick={() => setSelected(option.id)} className={`min-h-11 border px-3 py-2 text-left text-sm leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E2C48A] ${selected === option.id ? "border-[#E2C48A] bg-[#E2C48A] text-[#101B16]" : "border-[#C8A66B]/45 bg-[#15251D] text-[#FFF9EF] hover:bg-[#294032]"}`}>
                  {option.label}
                </button>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              {recommendation && (
                <div className="mt-3 border-l-2 border-[#C8A66B] bg-[#15251D] p-3">
                  <p className="text-xs text-[#D2B67C]">{t("建议了解","Suggested service")}</p>
                  <p className="mt-1 font-semibold text-[#FFF9EF]">{recommendation.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#E7E1D5]">{recommendation.description}</p>
                  <Link href={recommendation.href} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#E2C48A] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E2C48A]">{t("查看服务详情","Explore this service")}<ArrowUpRight size={15} aria-hidden/></Link>
                </div>
              )}
            </div>
          </div>
        </details>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1"><Link href={localizeHref("/case-studies")} className="inline-flex min-h-10 items-center gap-2 text-sm text-[#E7E1D5] hover:underline">{t("查看真实案例","Explore real cases")}<ArrowUpRight size={15}/></Link><Link href={localizeHref("/founder")} className="inline-flex min-h-10 items-center gap-2 text-sm text-[#E7E1D5] hover:underline">{t("了解黄老师的专业经历","Meet Huang Qiming")}<ArrowUpRight size={15}/></Link></div>
      </div>
      <figure className="relative min-h-[340px] overflow-hidden border-t border-[#C8A66B]/35 lg:border-l bg-[#141815] sm:min-h-[480px] lg:min-h-full">
        <Image src="/images/master-office-luopan.jpg" alt={t("启明遁甲创始人黄启明","Huang Qiming, founder of Qimen Strategy Feng Shui")} fill priority sizes="(max-width: 1023px) 100vw, 49vw" className="brand-photo object-cover object-[30%_center]"/>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/>
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8"><div className="border-l-2 border-[#D9AF63] pl-4"><p className="text-xs tracking-[.16em] text-[#D9B574]">{t("启明遁甲创始人","FOUNDER · QIMEN STRATEGY FENG SHUI")}</p><p className="mt-2 font-serif text-2xl">{t("黄启明","Huang Qiming")}</p></div><Link href={localizeHref("/founder")} aria-label={t("了解创始人","Meet the founder")} className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D9B574] bg-black/35 text-[#FFF9EF] hover:bg-[#171B18]"><ArrowUpRight size={20}/></Link></figcaption>
      </figure>
    </div>
  </section>;
}
