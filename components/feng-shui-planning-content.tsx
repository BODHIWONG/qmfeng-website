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
  const { t } = useLanguage();
  const localizeHref = useLocalizedHref();

  return (
    <div className="min-h-screen bg-[#202124] text-[#F5F2EC]">
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-[#B9A37A]/20 px-4 pb-20 pt-36 md:pb-28 md:pt-44">
          <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-[#B9A37A]/[0.06] blur-3xl" />
          <div className="container relative mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B9A37A]">{t("启明遁甲 · 核心业务", "QIMING DUNJIA · CORE SERVICE")}</p>
            <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-tight text-[#F5F2EC] md:text-6xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
              {t("风水布局，不止看空间，更要理解人在其中如何生活与经营。", "Feng Shui Begins with Understanding How People Live and Work in a Space.")}
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-[#DAD6CE] md:text-lg">
              {t("风水布局是启明遁甲的核心服务。我们为住宅、店铺、办公室及企业经营空间提供专业评估与布局建议，结合空间格局、使用需求和现实条件，协助客户厘清优先事项与可执行的调整方向。", "Feng Shui planning is a core service of Qiming Dunjia. We assess homes, retail units, offices and business premises, considering spatial layout, how the space is used and practical constraints to identify priorities and actionable adjustments.")}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#space-explorer" className="inline-flex items-center justify-center gap-3 bg-[#B9A37A] px-7 py-4 text-sm font-bold text-[#202124] hover:bg-[#DAD6CE]">
                {t("探索我的空间","Explore my space")}<MessageCircle size={17} />
              </a>
              <Link href={localizeHref("/case-studies#leoch")} className="inline-flex items-center justify-center gap-2 border border-white/20 px-7 py-4 text-sm font-semibold text-[#F5F2EC] hover:border-[#B9A37A]">
                {t("查看企业风水案例", "Explore Corporate Feng Shui Projects")}<ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-10 grid gap-px border border-[#B9A37A]/25 bg-[#B9A37A]/20 sm:grid-cols-3">
              {[t("住宅与家庭空间", "Homes & Living Spaces"), t("办公室与店铺", "Offices & Retail"), t("企业经营场所", "Business Premises")].map((item) => <div key={item} className="bg-[#34483F] px-4 py-4 text-center text-xs font-bold tracking-[0.08em] text-[#DAD6CE]">{item}</div>)}
            </div>
          </div>
        </section>

        <SpatialExplorer />

        <section className="bg-[#34483F] px-4 py-20 md:py-28">
          <div className="container mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#B9A37A]">{t("服务流程", "Our Process")}</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#F5F2EC] md:text-5xl">{t("清晰的步骤，让建议更容易落地。", "A Clear Process Makes Recommendations Easier to Apply.")}</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step) => <article key={step.no} className="border border-white/10 bg-white/[0.035] p-6"><p className="text-sm font-bold text-[#B9A37A]">{step.no}</p><h3 className="mt-4 text-xl font-semibold text-[#F5F2EC]">{t(step.zh, step.en)}</h3><p className="mt-3 text-sm leading-7 text-[#DAD6CE]">{t(step.bodyZh, step.bodyEn)}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-[#DAD6CE] px-4 py-20 text-[#202124] md:py-24">
          <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            <div>
              <Compass size={27} className="text-[#6B5A40]" />
              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">{t("风水布局的专业边界", "A Practical and Responsible Approach")}</h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-[#55534F]">
              <p>{t("布局建议会结合空间条件与客户目标；实际可行性仍取决于物业结构、预算、法规及装修限制。", "Recommendations are considered alongside the property's conditions and client goals; feasibility still depends on structure, budget, regulations and renovation constraints.")}</p>
              <p>{t("风水服务不保证财富、健康、客户数量、营业额或其他特定结果，也不替代建筑、工程、消防、法律、医疗或其他受监管专业意见。", "Feng Shui services do not guarantee wealth, health, customer volume, revenue or other specific outcomes, and do not replace architectural, engineering, fire-safety, legal, medical or other regulated professional advice.")}</p>
              <p>{t("是否需要现场评估、具体交付内容与费用，会在了解物业资料及服务范围后确认。", "Whether an on-site assessment is needed, the deliverables and the fee will be confirmed after reviewing the property details and scope.")}</p>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 text-center md:py-24">
          <div className="container mx-auto max-w-4xl">
            <MessageCircle size={28} className="mx-auto text-[#B9A37A]" />
            <h2 className="mt-6 text-3xl font-semibold leading-tight text-[#F5F2EC] md:text-5xl">{t("告诉我们你的空间与主要关注点。", "Tell Us About Your Space and Priorities.")}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#DAD6CE]">{t("初步沟通时可准备物业类型、地点、平面图（如有）、空间用途及希望解决的问题。我们会据此确认适合的评估方式与服务范围。", "For an initial conversation, prepare the property type, location, floor plan if available, how the space is used and your main concerns. We will then clarify the appropriate assessment approach and scope.")}</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 bg-[#B9A37A] px-8 py-4 text-sm font-bold text-[#202124] hover:bg-[#DAD6CE]">{t("WhatsApp 咨询风水布局", "Enquire About Feng Shui on WhatsApp")}<MessageCircle size={17} /></a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
