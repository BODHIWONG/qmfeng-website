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
      key:"feng-shui", path:"/commercial-feng-shui", category:"FENG SHUI",
      title:t("企业与居家风水","Commercial & Residential Feng Shui"),
      description:t("核心业务：办公室、工厂、店铺与企业空间实地勘察，传统风水、奇门遁甲、八字合参。企业风水 S$888起，居家风水 S$698起。","Our core practice: on-site assessment for offices, factories, shops and corporate spaces, combining traditional Feng Shui, Qimen Dunjia and BaZi. Commercial from S$888; residential from S$698."),
      topics:t("企业 · 办公室 · 工厂 · 店铺 · 住宅","Corporate · Offices · Factories · Shops · Homes"),
      action:t("了解企业风水","Explore commercial Feng Shui"),
      image:"/enterprise-4619.webp",
      alt:t("理士电池企业空间规划项目现场实景","Actual interior of the Leoch corporate spatial planning project"),
      caption:t("项目实景 · 理士电池","Project photograph · Leoch"),
    },
    {
      key:"decision", path:"/personal-advisory", category:"QIMEN STRATEGY",
      title:t("奇门遁甲咨询","Qimen Dunjia Consultation"),
      description:t("事业转折、商业合作、人生选择。黄启明老师以奇门遁甲结合现实背景，分析局势、时机与行动方向。个人咨询 S$398 起。","Discuss career changes, business partnerships and important life choices with Huang Qiming, combining Qimen Dunjia with real-world context. Personal consultations from S$398."),
      topics:t("个人决策 · 商业决策 · 合作洽谈","Personal decisions · Business · Partnerships"),
      action:t("了解奇门遁甲咨询","Explore Qimen consultation"),
    },
    {
      key:"courses", path:"/courses", category:"QIMEN EDUCATION",
      title:t("奇门遁甲课程","Qimen Dunjia Courses"),
      description:t("黄启明老师亲授，从基础知识、手工排盘与读盘入门，结合实战案例，循序渐进地学习奇门遁甲。","Learn with Huang Qiming, from core principles and manual charting to interpretation and practical case studies, through a structured course pathway."),
      topics:t("零基础入门 · 系统学习 · 实战案例","Beginners · Structured learning · Case studies"),
      action:t("探索课程体系","Explore courses"),
      image:"/images/master-study-luopan.jpg",
      alt:t("启明遁甲导师黄启明","Huang Qiming, Qimen Dunjia instructor"),
      caption:t("黄启明老师亲授","Taught by Huang Qiming"),
    },

  ];
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-[#F5F2EC] px-5 py-12 text-[#202124] sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 grid gap-3 border-b border-[#C9C3B8] pb-6 md:mb-9 md:grid-cols-[1.3fr_.7fr] md:items-end md:gap-8">
          <div>
            <p className="text-xs font-semibold tracking-[.18em] text-[#6B5A40]">OUR EXPERTISE</p>
            <h2 id="services-heading" className="mt-3 max-w-3xl font-serif text-3xl leading-tight tracking-[-.02em] sm:text-4xl xl:text-5xl">{t("明察时势 · 优化空间 · 传承智慧","Clarity in Decisions. Harmony in Spaces. Wisdom in Practice.")}</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#55534F]">{t("从重要决策、生活与经营环境，到系统学习，选择适合您的专业服务。","From important decisions and living or working spaces to structured learning, explore the service that meets your needs.")}</p>
        </header>
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-6 xl:gap-8">
          {services.map(service=>(
            <article key={service.key} className="min-w-0">
              <Link href={localizeHref(service.path)} className="group flex h-full min-w-0 flex-col border border-[#C9C3B8] bg-[#F9F6F0] hover:border-[#A4854F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A4854F] motion-safe:transition-colors">
                <div className="relative isolate flex aspect-[16/10] flex-col justify-between overflow-hidden bg-[#202124]">
                  {service.image ? (
                    <>
                      <Image src={service.image} alt={service.alt || ""} fill sizes="(max-width: 1023px) 100vw, 33vw" className={`brand-photo object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] ${service.key === "courses" ? "object-[center_32%]" : "object-center"}`}/>
                      <span className="absolute bottom-0 left-0 max-w-[calc(100%-3rem)] bg-[#F5F2EC] px-3 py-2 text-xs font-medium text-[#202124]">{service.caption}</span>
                    </>
                  ) : (
                    <div className="flex h-full min-h-0 flex-col justify-center px-4 py-4 text-[#D8C399]">
                      <div className="min-h-0 flex-1 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"><DecisionGraphic/></div>
                      <div className="flex items-center justify-between gap-2 border-t border-[#B9A37A]/30 pt-2 text-xs"><span>{t("观势","Observe")}</span><span>{t("明局","Discern")}</span><span>{t("谋定","Decide")}</span></div>
                    </div>
                  )}
                  <span aria-hidden="true" className="absolute right-0 top-0 grid h-11 w-11 place-items-center bg-[#17372B] text-[#E6C58D]"><ArrowUpRight size={18} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"/></span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[11px] font-semibold tracking-[.13em] text-[#6B5A40]">{service.category}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight xl:text-3xl">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#55534F]">{service.description}</p>
                  <p className="mt-4 border-t border-[#DAD6CE] pt-3 text-xs leading-6 text-[#6B5A40]">{service.topics}</p>
                  <span className="mt-3 flex min-h-11 items-center justify-between gap-3 border-b border-[#A4854F] pb-1 text-sm font-semibold text-[#17372B] group-hover:text-[#6B5A40]">{service.action}<ArrowUpRight size={17} aria-hidden="true" className="shrink-0"/></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
