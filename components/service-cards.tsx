"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

/* Original, restrained editorial graphic: a question is considered from
   multiple perspectives. No AI artwork, glow, or rasterised typography. */
function DecisionGraphic(){
  return <svg viewBox="0 0 520 260" className="h-full w-full" fill="none" aria-hidden="true">
    <g stroke="#B9A37A" strokeOpacity=".15" strokeWidth=".7">
      {Array.from({length:8},(_,i)=><path key={"v"+i} d={`M${50+i*60} 24V236`}/>)}
      {Array.from({length:5},(_,i)=><path key={"h"+i} d={`M26 ${34+i*48}H494`}/>)}
    </g>
    <g stroke="#B9A37A" strokeWidth="1.1" strokeLinecap="square">
      <path d="M44 50H126L200 130H286" opacity=".45"/>
      <path d="M44 130H286" opacity=".8"/>
      <path d="M44 210H126L200 130" opacity=".45"/>
      <path d="M286 130L360 70H465" opacity=".42" strokeDasharray="4 5"/>
      <path d="M286 130H465" strokeWidth="1.8"/>
      <path d="M286 130L360 190H465" opacity=".42" strokeDasharray="4 5"/>
      <path d="M457 124L465 130L457 136"/>
      <circle cx="286" cy="130" r="32" strokeOpacity=".38"/>
      <circle cx="286" cy="130" r="18" strokeOpacity=".8"/>
      <circle cx="286" cy="130" r="5" fill="#B9A37A"/>
      {[[44,50],[44,130],[44,210],[126,50],[126,210],[200,130]].map(([x,y],i)=><rect key={i} x={x-2.5} y={y-2.5} width="5" height="5" fill="#202124"/>)}
      <circle cx="465" cy="70" r="3" opacity=".65"/><circle cx="465" cy="190" r="3" opacity=".65"/>
    </g>
  </svg>;
}
export default function ServiceCards(){
  const {t}=useLanguage();
  const localizeHref=useLocalizedHref();
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-[#F5F2EC] px-5 py-16 text-[#202124] sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 grid gap-6 border-b border-[#C9C3B8] pb-9 md:mb-12 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[.2em] text-[#6B5A40]">01—02 / OUR EXPERTISE</p>
            <h2 id="services-heading" className="mt-5 max-w-2xl font-serif text-4xl leading-[1.2] tracking-[-.02em] md:text-5xl lg:text-6xl">{t("于重要选择中，找到清晰方向。","Clarity for the choices that matter.")}</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#55534F] md:text-base md:leading-8">{t("从决策到空间，两项专业服务，都从理解你的实际情况开始。","From decisions to spaces, both disciplines begin with understanding your situation.")}</p>
        </header>
        <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
          <article className="group flex min-w-0 flex-col">
            <Link href={localizeHref("/personal-advisory")} aria-label={t("了解奇门遁甲决策咨询","Explore Qimen Dunjia decision advisory")} className="relative isolate flex aspect-[16/10] flex-col justify-between overflow-hidden bg-[#202124] p-5 text-[#F5F2EC] sm:p-7">
              <div className="flex items-center justify-between gap-4"><span className="text-xs tracking-[.14em] text-[#D8C399]">01 / DECISION</span><ArrowUpRight size={19} className="text-[#D8C399] transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"/></div>
              <div className="min-h-0 flex-1 py-2"><DecisionGraphic/></div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#B9A37A]/30 pt-3 text-[10px] font-medium tracking-[.1em] text-[#D8C399] sm:text-xs"><span>{t("观势","Observe")}</span><span>{t("明局","Discern")}</span><span>{t("谋定","Decide")}</span></div>
            </Link>
            <div className="mt-6 flex flex-1 flex-col">
              <p className="text-xs font-semibold tracking-[.16em] text-[#6B5A40]">QIMEN DUNJIA</p>
              <h3 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{t("奇门遁甲决策咨询","Decision Advisory")}</h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#55534F] md:text-base">{t("面对事业转折、商业合作或重大项目，梳理关键问题、现实约束与行动时机。","When a career, partnership or major project presents a difficult choice, clarify the key question, practical constraints and timing.")}</p>
              <p className="mt-5 border-t border-[#DAD6CE] pt-4 text-xs leading-6 text-[#6B5A40]">{t("个人重大选择 · 商业决策 · 合作与方向","Personal decisions · Business decisions · Partnerships & direction")}</p>
              <Link href={localizeHref("/personal-advisory")} className="mt-auto inline-flex min-h-12 items-center justify-between gap-4 border-b border-[#6B5A40] pt-5 pb-3 text-sm font-semibold hover:text-[#6B5A40]">{t("了解决策咨询","Explore decision advisory")}<ArrowUpRight size={18}/></Link>
            </div>
          </article>
          <article className="group flex min-w-0 flex-col">
            <Link href={localizeHref("/feng-shui-planning")} aria-label={t("了解风水空间规划","Explore Feng Shui and spatial planning")} className="relative isolate block aspect-[16/10] overflow-hidden bg-[#DAD6CE]">
              <Image src="/enterprise-4619.webp" alt={t("理士电池企业空间规划项目现场实景","Actual interior at the Leoch corporate spatial planning project")} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"/>
              <div className="absolute bottom-0 left-0 max-w-[calc(100%-3rem)] bg-[#F5F2EC] px-3 py-2 text-[10px] font-medium tracking-wide text-[#202124] sm:px-4 sm:text-xs">{t("项目实景 · 理士电池","Project photograph · Leoch")}</div>
              <span aria-hidden="true" className="absolute right-0 top-0 grid h-11 w-11 place-items-center bg-[#F5F2EC] text-[#202124]"><ArrowUpRight size={19}/></span>
            </Link>
            <div className="mt-6 flex flex-1 flex-col">
              <p className="text-xs font-semibold tracking-[.16em] text-[#6B5A40]">02 / FENG SHUI</p>
              <h3 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{t("风水空间规划","Feng Shui & Spatial Planning")}</h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#55534F] md:text-base">{t("从建筑环境、空间动线与实际使用需求出发，审视住宅及企业空间，厘清布局优化方向。","Consider architecture, movement and practical needs to identify spatial planning priorities for homes and businesses.")}</p>
              <p className="mt-5 border-t border-[#DAD6CE] pt-4 text-xs leading-6 text-[#6B5A40]">{t("住宅 · 办公室 · 商业与企业空间","Homes · Offices · Commercial & corporate spaces")}</p>
              <Link href={localizeHref("/feng-shui-planning")} className="mt-auto inline-flex min-h-12 items-center justify-between gap-4 border-b border-[#6B5A40] pt-5 pb-3 text-sm font-semibold hover:text-[#6B5A40]">{t("了解空间规划","Explore spatial planning")}<ArrowUpRight size={18}/></Link>
            </div>
          </article>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-[#C9C3B8] pt-7 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-[#55534F]">{t("如需企业专项与长期顾问支持，可进一步沟通。","Specialist and ongoing business advisory is also available by enquiry.")}</p>
          <Link href={localizeHref("/enterprise-strategic-advisory")} className="inline-flex min-h-11 items-center gap-3 self-start text-sm font-semibold text-[#6B5A40] hover:text-[#202124]">{t("探索长期合作","Explore ongoing support")}<ArrowUpRight size={15}/></Link>
        </div>
      </div>
    </section>
  );
}
