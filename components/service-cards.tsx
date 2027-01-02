"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

/* Original, compact nine-palace visualisation. This is a conceptual
   decision framework, not a divination chart or a calculated prediction. */
function DecisionGraphic(){
  const {t}=useLanguage();
  const [stage,setStage]=useState(0);
  const phases=[
    {label:t("观势","Observe"),description:t("观察多维条件，理解当下局势。","Understand the situation from multiple perspectives.")},
    {label:t("明局","Discern"),description:t("从复杂信息中识别核心问题。","Identify the pivotal issue within complex information.")},
    {label:t("谋定","Decide"),description:t("围绕关键目标，明确行动方向。","Define the next step around a clear objective.")},
  ];
  const isActive=(i:number)=>stage===0?[0,2,4,6,8].includes(i):stage===1?i===4:i===2;
  return <figure data-decision-stage={stage} className="m-0 bg-[#211D1B] text-[#E5D1A4]">
    <div className="relative isolate aspect-[16/10] overflow-hidden">
      <svg viewBox="0 0 520 300" className="h-full w-full" fill="none" aria-hidden="true">
        <g stroke="#C5A36A" strokeWidth=".7" strokeOpacity=".13">
          {Array.from({length:9},(_,i)=><path key={"v"+i} d={"M"+(44+i*54)+" 18V282"}/>)}
          {Array.from({length:6},(_,i)=><path key={"h"+i} d={"M28 "+(25+i*50)+"H492"}/>)}
        </g>
        <circle cx="260" cy="150" r="136" stroke="#C5A36A" strokeOpacity=".29"/>
        {Array.from({length:72},(_,i)=>{
          const a=i*Math.PI/36;
          return <line key={i} x1={260+Math.cos(a)*128} y1={150+Math.sin(a)*128} x2={260+Math.cos(a)*(i%6===0?136:132)} y2={150+Math.sin(a)*(i%6===0?136:132)} stroke="#C5A36A" strokeOpacity={i%6===0 ? .5 : .24} strokeWidth=".8"/>;
        })}
        {Array.from({length:9},(_,i)=>{
          const x=155+(i%3)*70,y=45+Math.floor(i/3)*70;
          return <g key={i}>
            <rect x={x} y={y} width="70" height="70" fill="#C5A36A" fillOpacity={isActive(i) ? (stage===2 ? .19 : .075) : 0} stroke="#C5A36A" strokeOpacity=".74" className="motion-safe:transition-[fill-opacity] motion-safe:duration-500"/>
            <path d={"M"+(x+6)+" "+(y+15)+"V"+(y+6)+"H"+(x+15)+" M"+(x+55)+" "+(y+6)+"H"+(x+64)+"V"+(y+15)+" M"+(x+64)+" "+(y+55)+"V"+(y+64)+"H"+(x+55)+" M"+(x+15)+" "+(y+64)+"H"+(x+6)+"V"+(y+55)} stroke="#C5A36A" strokeWidth=".7" opacity=".46"/>
            <circle cx={x+35} cy={y+35} r={isActive(i)?2.8:1.5} fill="#E6C58D" opacity={isActive(i) ? .85 : .18} className="motion-safe:transition-opacity motion-safe:duration-500"/>
          </g>;
        })}
        <g stroke="#C5A36A" strokeWidth="1.1" strokeDasharray="4 5" opacity={stage===0?0.74:0} className="motion-safe:transition-opacity motion-safe:duration-500">
          <path d="M190 80L260 150L330 220 M190 220L260 150L330 80 M190 150H330 M260 80V220"/>
        </g>
        <g opacity={stage===1?1:0} className="motion-safe:transition-opacity motion-safe:duration-500">
          <path d="M190 80L260 150 M190 220L260 150 M330 80L260 150 M330 220L260 150" stroke="#C5A36A" strokeWidth="1.3" strokeDasharray="4 5"/>
          <circle cx="260" cy="150" r="22" stroke="#E6C58D" strokeOpacity=".65"/>
          <circle cx="260" cy="150" r="11" stroke="#E6C58D"/>
          <circle cx="260" cy="150" r="4.5" fill="#E6C58D"/>
        </g>
        <g opacity={stage===2?1:0} className="motion-safe:transition-opacity motion-safe:duration-500">
          <path d="M260 150 C292 150 290 109 324 86" stroke="#E6C58D" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M315 86L324 86L322 95" stroke="#E6C58D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="260" cy="150" r="3.5" fill="#E6C58D"/>
          <circle cx="330" cy="80" r="23" stroke="#E6C58D" strokeOpacity=".4"/>
          <circle cx="330" cy="80" r="13" stroke="#E6C58D" strokeOpacity=".85"/>
          <circle cx="330" cy="80" r="4" fill="#E6C58D"/>
        </g>
      </svg>
    </div>
    <figcaption className="border-t border-[#C5A36A]/35 px-3 pb-3 pt-2 sm:px-4">
      <div role="group" aria-label={t("选择决策阶段","Choose a decision stage")} className="grid grid-cols-3 gap-1">
        {phases.map((phase,i)=><button key={i} type="button" aria-pressed={stage===i} data-decision-phase={i} onClick={()=>setStage(i)} className="min-h-11 min-w-0 rounded-sm border border-transparent px-1 py-1 text-xs font-semibold leading-tight text-[#E5D1A4] hover:border-[#C5A36A]/50 aria-pressed:border-[#C5A36A] aria-pressed:bg-[#C5A36A]/15 aria-pressed:text-[#FFF4D7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C58D] motion-safe:transition-colors">{phase.label}</button>)}
      </div>
      <p data-decision-caption="" aria-live="polite" className="mt-2 min-h-[2.5em] text-center text-xs leading-5 text-[#E5D1A4]">{phases[stage].description}</p>
    </figcaption>
  </figure>;
}
export default function ServiceCards(){
  const {t,lang}=useLanguage();
  const localizeHref=useLocalizedHref();
  const services = [
    {
      key:"feng-shui", path:"/commercial-feng-shui", category:t("01 / 核心服务","01 / CORE PRACTICE"),
      title:t("企业风水","Commercial Feng Shui"),
      descriptionEnd:"评估报价。",
      description:t("核心业务：办公室、工厂、店铺与企业空间实地勘察，运用启明遁甲决策风水实战方法，结合奇门遁甲、现场勘察与八字。按物业与项目范围评估报价。","Our core practice: on-site assessment for offices, factories, shops and corporate spaces, using the Qimen Strategy Feng Shui approach, integrating Qimen Dunjia, on-site assessment and BaZi. Scope-based quotation."),
      prices:[t("S$888 起","From S$888")],
      topics:t("企业 · 办公室 · 工厂 · 店铺","Corporate · Offices · Factories · Shops"),
      action:t("了解企业风水","Explore commercial Feng Shui"),
      image:"/enterprise-4619.webp",
      alt:t("理士电池企业空间规划项目现场实景","Actual interior of the Leoch corporate spatial planning project"),
      caption:t("项目实景","Project photograph"),
    },
    {
      key:"residential", path:"/feng-shui-planning", category:t("02 / 居住空间","02 / RESIDENTIAL"),
      title:t("居家风水","Residential Feng Shui"),
      descriptionEnd:"确认报价。",
      description:t("住宅选址、空间格局与居住环境，结合实地勘察和家人的实际需要，提供针对性的风水布局建议。按户型与服务范围确认报价。","On-site assessment and tailored Feng Shui recommendations for home selection, spatial layout and the needs of the household. Quoted according to property type and scope."),
      topics:t("公寓 · 组屋 · 有地住宅","Condos · HDB flats · Landed homes"),
      action:t("了解居家风水","Explore residential Feng Shui"),
      image:"/images/villa-exterior.jpg",
      alt:t("新加坡住宅外观","Residential property exterior in Singapore"),
      caption:t("住宅空间","Residential property"),
    },
    {
      key:"decision", path:"/personal-advisory", category:t("03 / 决策咨询","03 / DECISION ADVISORY"),
      title:t("奇门遁甲咨询","Qimen Dunjia Consultation"),
      descriptionEnd:"行动方向。",
      description:t("事业转折、商业合作、人生选择。黄启明老师结合奇门遁甲与现实条件，分析局势、时机及行动方向。","Discuss career changes, business partnerships and important life choices with Huang Qiming, combining Qimen Dunjia with real-world context."),
      prices:[t("按咨询范围报价","Scope-based quotation")],
      topics:t("个人决策 · 商业决策 · 合作洽谈","Personal decisions · Business · Partnerships"),
      action:t("了解奇门遁甲咨询","Explore Qimen consultation"),
    },

  ];
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-[#F4EFE5] px-5 py-10 text-[#211D1B] sm:px-8 sm:py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 grid gap-3 border-b border-[#C9C3B8] pb-5 sm:mb-8 sm:pb-6 md:mb-9 md:grid-cols-[1.3fr_.7fr] md:items-end md:gap-8">
          <div>
            <p className="text-xs font-semibold tracking-[.18em] text-[#571C24]">{t("专业服务", "OUR EXPERTISE")}</p>
            <h2 id="services-heading" className="mt-3 max-w-3xl font-serif text-[clamp(1.3rem,6.1vw,1.625rem)] font-normal leading-[1.32] text-balance tracking-[-.015em] sm:text-4xl xl:text-5xl">{lang === "zh" ? <><span data-service-heading-phrase="" className="inline-block whitespace-nowrap">企业风水 ·</span>{" "}<span data-service-heading-phrase="" className="inline-block whitespace-nowrap">居家风水 ·</span>{" "}<span data-service-heading-phrase="" className="inline-block whitespace-nowrap">奇门决策</span></> : "Commercial Feng Shui · Residential Feng Shui · Qimen Advisory"}</h2>
          </div>
          <p className="max-w-md text-[15px] leading-7 text-[#55534F] sm:text-sm">{t("从经营空间、居住环境到重要决策，选择适合您的专业服务。","Explore the service that suits your business premises, home or important decision.")}</p>
        </header>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-6 xl:gap-8">
          {services.map(service=>(
            <article id={"homepage-service-"+service.key} key={service.key} data-service-card={service.key} className="group relative flex h-full min-w-0 flex-col border border-[#C9C3B8] bg-[#F9F6F0] hover:border-[#A4854F] motion-safe:transition-colors">
              {service.image ? (
                <div className="relative isolate aspect-[16/10] overflow-hidden bg-[#211D1B]">
                  <Image src={service.image} alt={service.alt || ""} fill sizes="(max-width: 1023px) 100vw, 33vw" className="brand-photo object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"/>
                  <span className="absolute bottom-0 left-0 max-w-[calc(100%-3rem)] bg-[#F4EFE5] px-3 py-2 text-xs font-medium text-[#211D1B]">{service.caption}</span>
                </div>
              ) : <DecisionGraphic/>}
              <Link href={localizeHref(service.path)} className={`flex flex-1 min-w-0 flex-col p-5 sm:p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4854F] ${service.image?"after:absolute after:inset-0 after:content-['']":""}`}>
                  <p className="text-xs font-semibold tracking-[.1em] text-[#571C24]">{service.category}</p>
                  <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-balance xl:text-3xl">{service.title}</h3>
                  <p data-service-description="" className="mt-3 flex-1 text-[15px] leading-7 text-[#55534F] sm:text-sm">{lang === "zh" && service.description.endsWith(service.descriptionEnd) ? <>{service.description.slice(0,-service.descriptionEnd.length)}<span data-service-description-tail="" className="whitespace-nowrap">{service.descriptionEnd}</span></> : service.description}</p>
                  {service.prices && <div data-service-prices="" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[#571C24]">{service.prices.map(price=><span key={price} className="whitespace-nowrap">{price}</span>)}</div>}
                  <p className="mt-4 border-t border-[#DAD6CE] pt-3 text-[13px] leading-6 text-[#571C24] sm:text-xs">{service.topics}</p>
                  <span className="mt-3 flex min-h-11 items-center justify-between gap-3 border-b border-[#A4854F] pb-1 text-sm font-semibold text-[#571C24] group-hover:text-[#571C24]">{service.action}<ArrowUpRight size={17} aria-hidden="true" className="shrink-0"/></span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
