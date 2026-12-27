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
  const services = [
    {
      key:"feng-shui", path:"/commercial-feng-shui", category:t("01 / 核心服务","01 / CORE PRACTICE"),
      title:t("企业风水","Commercial Feng Shui"),
      description:t("核心业务：办公室、工厂、店铺与企业空间实地勘察，运用启明遁甲决策风水实战方法，结合奇门遁甲、现场勘察与八字。企业风水 S$888起。","Our core practice: on-site assessment for offices, factories, shops and corporate spaces, using the Qimen Strategy Feng Shui approach, integrating Qimen Dunjia, on-site assessment and BaZi. Commercial from S$888."),
      topics:t("企业 · 办公室 · 工厂 · 店铺","Corporate · Offices · Factories · Shops"),
      action:t("了解企业风水","Explore commercial Feng Shui"),
      image:"/enterprise-4619.webp",
      alt:t("理士电池企业空间规划项目现场实景","Actual interior of the Leoch corporate spatial planning project"),
      caption:t("项目实景 · 理士电池","Project photograph · Leoch"),
    },
    {
      key:"residential", path:"/feng-shui-planning", category:t("02 / 居住空间","02 / RESIDENTIAL"),
      title:t("居家风水","Residential Feng Shui"),
      description:t("住宅选址、空间格局与居住环境，结合实地勘察和家人的实际需要，提供针对性的风水布局建议。居家风水 S$698 起。","On-site assessment and tailored Feng Shui recommendations for home selection, spatial layout and the needs of the household. From S$698."),
      topics:t("公寓 · 组屋 · 有地住宅","Condos · HDB flats · Landed homes"),
      action:t("了解居家风水","Explore residential Feng Shui"),
      image:"/images/villa-exterior.jpg",
      alt:t("新加坡住宅外观","Residential property exterior in Singapore"),
      caption:t("住宅空间","Residential property"),
    },
    {
      key:"decision", path:"/personal-advisory", category:t("03 / 决策咨询","03 / DECISION ADVISORY"),
      title:t("奇门遁甲咨询","Qimen Dunjia Consultation"),
      description:t("事业转折、商业合作、人生选择。黄启明老师结合奇门遁甲与现实条件，分析局势、时机及行动方向。","Discuss career changes, business partnerships and important life choices with Huang Qiming, combining Qimen Dunjia with real-world context."),
      prices:[t("个人 S$398 起","Personal from S$398"),t("商业 S$698 起","Business from S$698")],
      topics:t("个人决策 · 商业决策 · 合作洽谈","Personal decisions · Business · Partnerships"),
      action:t("了解奇门遁甲咨询","Explore Qimen consultation"),
    },

  ];
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-[#F5F2EC] px-5 py-12 text-[#202124] sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 grid gap-3 border-b border-[#C9C3B8] pb-6 md:mb-9 md:grid-cols-[1.3fr_.7fr] md:items-end md:gap-8">
          <div>
            <p className="text-xs font-semibold tracking-[.18em] text-[#6B5A40]">OUR EXPERTISE</p>
            <h2 id="services-heading" className="mt-3 max-w-3xl font-serif text-3xl leading-tight tracking-[-.02em] sm:text-4xl xl:text-5xl">{t("企业风水 · 居家风水 · 奇门决策","Commercial Feng Shui · Residential Feng Shui · Qimen Advisory")}</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#55534F]">{t("从经营空间、居住环境到重要决策，选择适合您的专业服务。","Explore the service that suits your business premises, home or important decision.")}</p>
        </header>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-6 xl:gap-8">
          {services.map(service=>(
            <article key={service.key} data-service-card={service.key} className="min-w-0">
              <Link href={localizeHref(service.path)} className="group flex h-full min-w-0 flex-col border border-[#C9C3B8] bg-[#F9F6F0] hover:border-[#A4854F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4854F] motion-safe:transition-colors">
                <div className="relative isolate flex aspect-[16/10] flex-col justify-between overflow-hidden bg-[#202124]">
                  {service.image ? (
                    <>
                      <Image src={service.image} alt={service.alt || ""} fill sizes="(max-width: 1023px) 100vw, 33vw" className={`brand-photo object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] ${"object-center"}`}/>
                      <span className="absolute bottom-0 left-0 max-w-[calc(100%-3rem)] bg-[#F5F2EC] px-3 py-2 text-xs font-medium text-[#202124]">{service.caption}</span>
                    </>
                  ) : (
                    <div className="flex h-full min-h-0 flex-col justify-center px-4 py-4 text-[#D8C399]">
                      <div className="min-h-0 flex-1 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"><DecisionGraphic/></div>
                      <div className="flex items-center justify-between gap-2 border-t border-[#B9A37A]/30 pt-2 text-xs"><span>{t("观势","Observe")}</span><span>{t("明局","Discern")}</span><span>{t("谋定","Decide")}</span></div>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[11px] font-semibold tracking-[.13em] text-[#6B5A40]">{service.category}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight xl:text-3xl">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#55534F]">{service.description}</p>
                  {service.prices && <div data-service-prices="" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[#571C24]">{service.prices.map(price=><span key={price} className="whitespace-nowrap">{price}</span>)}</div>}
                  <p className="mt-4 border-t border-[#DAD6CE] pt-3 text-xs leading-6 text-[#6B5A40]">{service.topics}</p>
                  <span className="mt-3 flex min-h-11 items-center justify-between gap-3 border-b border-[#A4854F] pb-1 text-sm font-semibold text-[#571C24] group-hover:text-[#6B5A40]">{service.action}<ArrowUpRight size={17} aria-hidden="true" className="shrink-0"/></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
