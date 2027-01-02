"use client";

import Link from "next/link";
import SpatialExplorer from "@/components/spatial-explorer";
import { ArrowRight, Building2, Compass, Home, MessageCircle, Store } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingActions from "@/components/floating-actions";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

const WHATSAPP_URL = "https://wa.me/6589418791";

const process = [
  { no: "01", zh: "了解空间与目标", en: "Understand the Space", bodyZh: "确认物业类型、平面图、使用者、日常用途及最希望改善的问题。", bodyEn: "Confirm the property type, floor plan, occupants, daily use and the priorities to address." },
  { no: "02", zh: "评估现有布局", en: "Review the Existing Layout", bodyZh: "结合空间格局、入口、动线、主要功能区域与实际限制进行评估。", bodyEn: "Review the layout, entrances, circulation, functional zones and practical constraints." },
  { no: "03", zh: "提出可执行建议", en: "Provide Practical Recommendations", bodyZh: "按优先顺序提出布局调整建议，并区分可立即处理与需要进一步规划的事项。", bodyEn: "Prioritise recommendations and distinguish immediate adjustments from changes requiring further planning." },
  { no: "04", zh: "确认范围与后续", en: "Agree Scope and Follow-up", bodyZh: "根据项目情况确认交付范围、是否需要现场评估及后续支持安排。", bodyEn: "Confirm deliverables, whether an on-site assessment is needed and any follow-up support." },
];

export default function FengShuiPlanningContent() {
  const { lang, t } = useLanguage();
  const enquiry = WHATSAPP_URL + "?text=" + encodeURIComponent(t("黄老师您好，我想咨询住宅或企业风水布局，了解合适的方案及报价。","Hello Master Qiming, I would like to enquire about residential or commercial Feng Shui planning and the appropriate scope and fee."));
  const localizeHref = useLocalizedHref();

  return (
    <div className="min-h-screen bg-[#211D1B] text-[#F4EFE5]">
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-[#C5A36A]/20 px-4 pb-20 pt-36 md:pb-28 md:pt-44">
          <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-[#C5A36A]/[0.06] blur-3xl" />
          <div className="container relative mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C5A36A]">{t("启明遁甲 · 核心业务", "QIMEN STRATEGY FENG SHUI · CORE SERVICE")}</p>
            <h1 className="mt-6 max-w-5xl text-[clamp(1.875rem,8.5vw,2.25rem)] font-semibold leading-[1.25] text-balance text-[#F4EFE5] md:text-6xl md:leading-tight" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
              {t("风水布局，不止看空间，更要理解人在其中如何生活与经营。", "Feng Shui Begins with Understanding How People Live and Work in a Space.")}
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-[#DAD6CE] md:text-lg">
              {t("黄启明老师拥有18年奇门遁甲与风水实战经验。以奇门遁甲时空分析为核心，运用启明遁甲决策风水实战方法，结合风水形势与理气，按需要结合居住者八字五行喜忌，因人、因宅、因时而施策，为新加坡住宅、HDB、办公室与企业制定针对性布局建议。", "With 18 years of practical Qimen Dunjia and Feng Shui experience, Huang Qiming combines Qimen time-space analysis, Feng Shui form and Li Qi, and where appropriate the occupants’ BaZi Five Element considerations. Recommendations are tailored to homes, HDB flats, offices and commercial premises in Singapore.")}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={enquiry} target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="inline-flex items-center justify-center gap-3 brand-booking-cta px-7 py-4 text-sm font-bold">
                {t("WhatsApp 预约风水咨询","Book a Feng Shui consultation")}<MessageCircle size={17} />
              </a>
              <a href="#space-explorer" className="inline-flex items-center justify-center gap-2 border border-white/20 px-5 py-4 text-sm font-semibold text-[#F4EFE5] hover:border-[#C5A36A]">{t("互动体验空间规划","Try interactive space planning")}<ArrowRight size={16}/></a>
              <Link href={localizeHref("/case-studies#leoch")} className="inline-flex items-center justify-center gap-2 border border-white/20 px-7 py-4 text-sm font-semibold text-[#F4EFE5] hover:border-[#C5A36A]">
                {t("查看企业风水案例", "Explore Corporate Feng Shui Projects")}<ArrowRight size={16} />
              </Link>
            </div>
            <nav id="feng-shui-service-navigation" aria-label={t("选择您的空间类型", "Choose your space type")} className="mt-8 grid gap-2 sm:grid-cols-3">
              {[
                {key:"residential", href:"#residential-feng-shui-service", title:t("住宅与家庭空间","Homes & Living Spaces"), detail:t("HDB、公寓、有地住宅","HDB, condos and landed homes"), Icon:Home},
                {key:"office-retail", href:localizeHref("/commercial-feng-shui#office-feng-shui"), title:t("办公室与店铺","Offices & Retail"), detail:t("办公、商铺与客户动线","Offices, shops and customer flow"), Icon:Store},
                {key:"business", href:localizeHref("/commercial-feng-shui#service-types"), title:t("企业经营场所","Business Premises"), detail:t("工厂、仓储、企业总部","Factories, warehouses and HQs"), Icon:Building2},
              ].map(({key,href,title,detail,Icon}) => (
                <a key={key} href={href} data-feng-shui-space-link={key} className="group flex min-h-16 min-w-0 items-center gap-3 border border-[#C5A36A]/55 bg-[#211D1B] px-4 py-3 text-left text-[#F4EFE5] transition-colors hover:border-[#C5A36A] hover:bg-[#34483F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A]">
                  <Icon size={22} aria-hidden="true" className="shrink-0 text-[#C5A36A]" />
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold leading-snug sm:text-base">{title}</span><span className="mt-1 block text-xs leading-5 text-[#DAD6CE]">{detail}</span></span>
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-[#C5A36A]" />
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="bg-[#F4EFE5] px-5 py-12 text-[#211D1B] sm:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-serif text-3xl leading-tight md:text-5xl">{t("风水之道，贵在识气、察势、调局","Understand Qi. Read the Environment. Refine the Layout.")}</h2>
            <p className="mt-4 max-w-3xl leading-7 text-[#55534F]">{t("我们不只告诉您如何布局，更解释为什么这样布局。运用启明遁甲决策风水实战方法，从现实空间出发，寻找适合您的方案。","We explain why a layout is recommended, not just what to change. Our Qimen Strategy Feng Shui approach considers Qimen Dunjia, site assessment and your actual needs.")}</p>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {[
                [t("识气","Understand qi"),t("观察形势、入口、朝向、动线与空间使用，理解气机聚散的传统分析依据。","Examine form, entrances, orientation, circulation and how the space is used.")],
                [t("察势","Read the situation"),t("结合奇门遁甲时空分析与传统理气，按需要参考八字五行，确定调整重点。","Combine Qimen timing and direction with classical Li Qi and, where relevant, BaZi considerations.")],
                [t("调局","Refine the layout"),t("结合装修、动线、家具朝向和实际使用需求提出可执行建议，不盲目购买物件。","Recommend practical changes to layout, circulation and orientation without unnecessary product purchases.")]
              ].map(([title,body])=><article key={title} className="border-t border-[#C5A36A] pt-5"><h3 className="font-serif text-2xl">{title}</h3><p className="mt-3 text-sm leading-7 text-[#55534F]">{body}</p></article>)}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <article id="residential-feng-shui-service" className="scroll-mt-28 border border-[#C5A36A] bg-[#FFFDF8] p-6 md:scroll-mt-32"><p className="text-sm font-semibold text-[#571C24]">{t("住宅风水布局","Residential Feng Shui")}</p><p className="mt-3 font-serif text-2xl">{t("按户型与服务范围报价","Scope-based quotation")}</p><p className="mt-3 leading-7 text-[#55534F]">{t("适合新居装修、搬迁、HDB、公寓及有地住宅；预约前根据物业、实际需求与服务范围确认报价。","For renovations, home moves, HDB flats, condos and landed homes. Final quotation depends on the property and agreed scope.")}</p><a href={enquiry} target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="mt-5 inline-flex min-h-11 items-center bg-[#34483F] px-5 text-sm font-semibold text-white">{t("咨询家居风水方案","Enquire about your home")}</a><Link data-hdb-screening-link="" href={localizeHref("/hdb-mop-home-selection-2027")} className="mt-3 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-[#571C24] underline underline-offset-4">{t("HDB MOP 换房与户型预筛","HDB MOP home selection & floor plan screening")}<ArrowRight size={16} aria-hidden="true"/></Link></article>
              <article className="border border-[#C5A36A] bg-[#FFFDF8] p-6"><p className="text-sm font-semibold text-[#571C24]">{t("企业与商业风水","Commercial Feng Shui")}</p><p className="mt-3 font-serif text-2xl">{t("S$888 起","From S$888")}</p><p className="mt-3 leading-7 text-[#55534F]">{t("办公室、店铺、工厂与企业总部；从经营目标、空间格局、人员动线到现场调整，按项目需求定制，初评及完整布局分别报价。","For offices, shops, factories and corporate headquarters. Initial assessment and full layout are quoted separately based on business needs, property size and on-site requirements.")}</p><Link href={localizeHref("/commercial-feng-shui")} className="mt-5 inline-flex min-h-11 items-center bg-[#34483F] px-5 text-sm font-semibold text-white">{t("了解企业风水服务","Explore commercial Feng Shui")}</Link></article>
            </div>
            <figure className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-xl border"><img src="/images/balcony-qilin.jpg" alt={t("新加坡住宅阳台风水布局实景", "Residential balcony Feng Shui layout in Singapore")} loading="lazy" className="brand-photo w-full object-cover"/><figcaption className="p-3 text-sm">{t("居家风水实景 · 阳台布局", "Residential Feng Shui · Balcony layout")}</figcaption></figure>
            <article className="mt-8 border-l-4 border-[#C5A36A] bg-[#E9E5DD] p-5 sm:p-7">
              <p className="text-sm font-semibold text-[#571C24]">{t("客户案例 · 新加坡办公室","Client case · Singapore office")}</p>
              <h3 className="mt-2 font-serif text-3xl">{t("办公室风水调整：客户两次订单反馈","Office Feng Shui: two client reports on new orders")}</h3>
              <p className="mt-3 leading-7 text-[#55534F]">{t("11月30日现场调整办公空间；12月6日和17日，客户先后反馈各接到四个大单。","After an on-site office adjustment on 30 November, the client reported four major orders on 6 December and another four on 17 December.")}</p>
              <Link href={lang==="zh"?"/insights/singapore-office-feng-shui-eight-orders-case-zh":"/insights/singapore-office-feng-shui-eight-orders-case"} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">{t("阅读完整案例","Read the case")}<ArrowRight size={16}/></Link>
              <Link href={lang==="zh"?"/insights/what-is-qi-feng-shui-sheng-qi-singapore-zh":"/insights/what-is-qi-feng-shui-sheng-qi-singapore"} className="ml-0 mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4 sm:ml-5">{t("了解我们的风水理念","Explore our Feng Shui philosophy")}<ArrowRight size={16}/></Link>
            </article>
          </div>
        </section>

        <SpatialExplorer />

        <section className="bg-[#34483F] px-4 py-20 md:py-28">
          <div className="container mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C5A36A]">{t("服务流程", "Our Process")}</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#F4EFE5] md:text-5xl">{t("清晰的步骤，让建议更容易落地。", "A Clear Process Makes Recommendations Easier to Apply.")}</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step) => <article key={step.no} className="border border-white/10 bg-white/[0.035] p-6"><p className="text-sm font-bold text-[#C5A36A]">{step.no}</p><h3 className="mt-4 text-xl font-semibold text-[#F4EFE5]">{t(step.zh, step.en)}</h3><p className="mt-3 text-sm leading-7 text-[#DAD6CE]">{t(step.bodyZh, step.bodyEn)}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-[#DAD6CE] px-4 py-20 text-[#211D1B] md:py-24">
          <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div>
              <Compass size={27} className="text-[#571C24]" />
              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">{t("专业服务，务实落地", "Professional and Practical Service")}</h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-[#55534F]">
              <p>{t("布局建议会结合空间条件与客户目标；实际可行性仍取决于物业结构、预算、法规及装修限制。", "Recommendations are considered alongside the property's conditions and client goals; feasibility still depends on structure, budget, regulations and renovation constraints.")}</p>
              <p>{t("我们坚持正心正念，不制造焦虑，不强制购买风水物件。具体经营及健康等结果因实际情况而异；建筑、工程、消防、法律和医疗事项应由相应专业人士处理。", "We do not use fear-based selling or require product purchases. Business, health and other outcomes depend on individual circumstances; architectural, engineering, fire-safety, legal and medical matters should be handled by qualified professionals.")}</p>
              <p>{t("是否需要现场评估、具体交付内容与费用，会在了解物业资料及服务范围后确认。", "Whether an on-site assessment is needed, the deliverables and the fee will be confirmed after reviewing the property details and scope.")}</p>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 text-center md:py-24">
          <div className="container mx-auto max-w-4xl">
            <MessageCircle size={28} className="mx-auto text-[#C5A36A]" />
            <h2 className="mt-6 text-3xl font-semibold leading-tight text-[#F4EFE5] md:text-5xl">{t("您的空间，目前最希望改善什么？", "What would you like to improve about your space?")}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#DAD6CE]">{t("初步沟通时可准备物业类型、地点、平面图（如有）、空间用途及希望解决的问题。我们会据此确认适合的评估方式与服务范围。", "For an initial conversation, prepare the property type, location, floor plan if available, how the space is used and your main concerns. We will then clarify the appropriate assessment approach and scope.")}</p>
            <a href={enquiry} data-conversion="enquiry_whatsapp" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 brand-booking-cta px-8 py-4 text-sm font-bold">{t("WhatsApp 咨询风水布局", "Enquire About Feng Shui on WhatsApp")}<MessageCircle size={17} /></a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions desktopOnly />
    </div>
  );
}
