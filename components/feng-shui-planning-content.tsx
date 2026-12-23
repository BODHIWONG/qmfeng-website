"use client";

import Link from "next/link";
import SpatialExplorer from "@/components/spatial-explorer";
import { ArrowRight, Compass, MessageCircle } from "lucide-react";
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
    <div className="min-h-screen bg-[var(--brand-forest)] text-[var(--brand-paper)]">
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-[var(--brand-champagne)]/20 px-4 pb-20 pt-36 md:pb-28 md:pt-44">
          <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-[var(--brand-champagne)]/[0.06] blur-3xl" />
          <div className="container relative mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--brand-champagne)]">{t("启明遁甲 · 核心业务", "QIMING DUNJIA · CORE SERVICE")}</p>
            <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-tight text-[var(--brand-paper)] md:text-6xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
              {t("新加坡风水布局：住宅、办公室与企业空间", "Feng Shui Planning in Singapore for Homes and Workplaces")}
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-[var(--brand-stone)] md:text-lg">
              {t("黄启明老师拥有18年奇门遁甲与风水实战经验。以奇门遁甲时空分析为核心，融合传统风水形势与理气，按需要结合居住者八字五行喜忌，因人、因宅、因时而施策，为新加坡住宅、HDB、办公室与企业制定针对性布局建议。", "With 18 years of practical Qimen Dunjia and Feng Shui experience, Huang Qiming combines Qimen time-space analysis, classical Feng Shui form and Li Qi, and where appropriate the occupants’ BaZi Five Element considerations. Recommendations are tailored to homes, HDB flats, offices and commercial premises in Singapore.")}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={enquiry} target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="inline-flex items-center justify-center gap-3 bg-[var(--brand-gold)] px-7 py-4 text-sm font-bold text-[var(--brand-ink)] hover:bg-[var(--brand-stone)]">
                {t("WhatsApp 预约风水咨询","Book a Feng Shui consultation")}<MessageCircle size={17} />
              </a>
              <a href="#space-explorer" className="inline-flex items-center justify-center gap-2 border border-white/20 px-5 py-4 text-sm font-semibold text-[var(--brand-paper)] hover:border-[var(--brand-champagne)]">{t("探索我的空间","Explore my space")}<ArrowRight size={16}/></a>
              <Link href={localizeHref("/case-studies#leoch")} className="inline-flex items-center justify-center gap-2 border border-white/20 px-7 py-4 text-sm font-semibold text-[var(--brand-paper)] hover:border-[var(--brand-champagne)]">
                {t("查看企业风水案例", "Explore Corporate Feng Shui Projects")}<ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-10 grid gap-px border border-[var(--brand-champagne)]/25 bg-[var(--brand-champagne)]/20 sm:grid-cols-3">
              {[t("住宅与家庭空间", "Homes & Living Spaces"), t("办公室与店铺", "Offices & Retail"), t("企业经营场所", "Business Premises")].map((item) => <div key={item} className="bg-[var(--brand-forest-panel)] px-4 py-4 text-center text-xs font-bold tracking-[0.08em] text-[var(--brand-stone)]">{item}</div>)}
            </div>
          </div>
        </section>

        <section className="bg-[var(--brand-paper)] px-5 py-12 text-[var(--brand-ink)] sm:px-8 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-serif text-3xl leading-tight md:text-5xl">{t("风水之道，贵在识气、察势、调局","Understand Qi. Read the Environment. Refine the Layout.")}</h2>
            <p className="mt-4 max-w-3xl leading-7 text-[var(--brand-body)]">{t("我们不只告诉您如何布局，更解释为什么这样布局。传统风水与奇门遁甲相结合，从现实空间出发，寻找适合您的方案。","We explain why a layout is recommended, not just what to change. Classical Feng Shui and Qimen Dunjia are considered alongside your actual space and needs.")}</p>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {[
                [t("识气","Understand qi"),t("观察形势、入口、朝向、动线与空间使用，理解气机聚散的传统分析依据。","Examine form, entrances, orientation, circulation and how the space is used.")],
                [t("察势","Read the situation"),t("结合奇门遁甲时空分析与传统理气，按需要参考八字五行，确定调整重点。","Combine Qimen timing and direction with classical Li Qi and, where relevant, BaZi considerations.")],
                [t("调局","Refine the layout"),t("结合装修、动线、家具朝向和实际使用需求提出可执行建议，不盲目购买物件。","Recommend practical changes to layout, circulation and orientation without unnecessary product purchases.")]
              ].map(([title,body])=><article key={title} className="border-t border-[var(--brand-champagne)] pt-5"><h3 className="font-serif text-2xl">{title}</h3><p className="mt-3 text-sm leading-7 text-[var(--brand-body)]">{body}</p></article>)}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <article className="border border-[var(--brand-champagne)] bg-[#FFFDF8] p-6"><p className="text-sm font-semibold text-[var(--brand-bronze)]">{t("住宅风水布局","Residential Feng Shui")}</p><p className="mt-3 font-serif text-4xl">{t("S$1,988 起","From S$1,988")}</p><p className="mt-3 leading-7 text-[var(--brand-body)]">{t("适合新居装修、搬迁、HDB、公寓及有地住宅；预约前根据物业、实际需求与服务范围确认报价。","For renovations, home moves, HDB flats, condos and landed homes. Final quotation depends on the property and agreed scope.")}</p><a href={enquiry} target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="mt-5 inline-flex min-h-11 items-center bg-[var(--brand-forest-panel)] px-5 text-sm font-semibold text-white">{t("咨询家居风水方案","Enquire about your home")}</a></article>
              <article className="border border-[var(--brand-champagne)] bg-[#FFFDF8] p-6"><p className="text-sm font-semibold text-[var(--brand-bronze)]">{t("企业与商业风水","Commercial Feng Shui")}</p><p className="mt-3 font-serif text-3xl">{t("按项目定制方案","Project-based quotation")}</p><p className="mt-3 leading-7 text-[var(--brand-body)]">{t("办公室、店铺、工厂与企业总部；从经营目标、空间格局、人员动线到现场调整，按项目需求定制。","For offices, shops, factories and corporate headquarters. Scope is tailored to business needs, layout and on-site requirements.")}</p><Link href={localizeHref("/commercial-feng-shui")} className="mt-5 inline-flex min-h-11 items-center bg-[var(--brand-forest-panel)] px-5 text-sm font-semibold text-white">{t("了解企业风水服务","Explore commercial Feng Shui")}</Link></article>
            </div>
            <article className="mt-8 border-l-4 border-[var(--brand-champagne)] bg-[#E9E5DD] p-5 sm:p-7">
              <p className="text-sm font-semibold text-[var(--brand-bronze)]">{t("客户案例 · 新加坡办公室","Client case · Singapore office")}</p>
              <h3 className="mt-2 font-serif text-3xl">{t("17天，两次报喜、八个大单","17 days, two calls, eight major orders")}</h3>
              <p className="mt-3 leading-7 text-[var(--brand-body)]">{t("11月30日现场调整办公空间；12月6日和17日，客户先后反馈各接到四个大单。","After an on-site office adjustment on 30 November, the client reported four major orders on 6 December and another four on 17 December.")}</p>
              <Link href={lang==="zh"?"/insights/singapore-office-feng-shui-eight-orders-case-zh":"/insights/singapore-office-feng-shui-eight-orders-case"} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">{t("阅读完整案例","Read the case")}<ArrowRight size={16}/></Link>
              <Link href={lang==="zh"?"/insights/what-is-qi-feng-shui-sheng-qi-singapore-zh":"/insights/what-is-qi-feng-shui-sheng-qi-singapore"} className="ml-0 mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4 sm:ml-5">{t("了解我们的风水理念","Explore our Feng Shui philosophy")}<ArrowRight size={16}/></Link>
            </article>
          </div>
        </section>

        <SpatialExplorer />

        <section className="bg-[var(--brand-forest-panel)] px-4 py-20 md:py-28">
          <div className="container mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--brand-champagne)]">{t("服务流程", "Our Process")}</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-[var(--brand-paper)] md:text-5xl">{t("清晰的步骤，让建议更容易落地。", "A Clear Process Makes Recommendations Easier to Apply.")}</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step) => <article key={step.no} className="border border-white/10 bg-white/[0.035] p-6"><p className="text-sm font-bold text-[var(--brand-champagne)]">{step.no}</p><h3 className="mt-4 text-xl font-semibold text-[var(--brand-paper)]">{t(step.zh, step.en)}</h3><p className="mt-3 text-sm leading-7 text-[var(--brand-stone)]">{t(step.bodyZh, step.bodyEn)}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-[var(--brand-stone)] px-4 py-20 text-[var(--brand-ink)] md:py-24">
          <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div>
              <Compass size={27} className="text-[var(--brand-bronze)]" />
              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">{t("专业服务，务实落地", "Professional and Practical Service")}</h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-[var(--brand-body)]">
              <p>{t("布局建议会结合空间条件与客户目标；实际可行性仍取决于物业结构、预算、法规及装修限制。", "Recommendations are considered alongside the property's conditions and client goals; feasibility still depends on structure, budget, regulations and renovation constraints.")}</p>
              <p>{t("我们坚持正心正念，不制造焦虑，不强制购买风水物件。具体经营及健康等结果因实际情况而异；建筑、工程、消防、法律和医疗事项应由相应专业人士处理。", "We do not use fear-based selling or require product purchases. Business, health and other outcomes depend on individual circumstances; architectural, engineering, fire-safety, legal and medical matters should be handled by qualified professionals.")}</p>
              <p>{t("是否需要现场评估、具体交付内容与费用，会在了解物业资料及服务范围后确认。", "Whether an on-site assessment is needed, the deliverables and the fee will be confirmed after reviewing the property details and scope.")}</p>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 text-center md:py-24">
          <div className="container mx-auto max-w-4xl">
            <MessageCircle size={28} className="mx-auto text-[var(--brand-champagne)]" />
            <h2 className="mt-6 text-3xl font-semibold leading-tight text-[var(--brand-paper)] md:text-5xl">{t("告诉我们你的空间与主要关注点。", "Tell Us About Your Space and Priorities.")}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--brand-stone)]">{t("初步沟通时可准备物业类型、地点、平面图（如有）、空间用途及希望解决的问题。我们会据此确认适合的评估方式与服务范围。", "For an initial conversation, prepare the property type, location, floor plan if available, how the space is used and your main concerns. We will then clarify the appropriate assessment approach and scope.")}</p>
            <a href={enquiry} data-conversion="enquiry_whatsapp" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 bg-[var(--brand-gold)] px-8 py-4 text-sm font-bold text-[var(--brand-ink)] hover:bg-[var(--brand-stone)]">{t("WhatsApp 咨询风水布局", "Enquire About Feng Shui on WhatsApp")}<MessageCircle size={17} /></a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
