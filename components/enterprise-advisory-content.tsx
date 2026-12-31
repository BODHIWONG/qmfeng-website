"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import MethodologySignature from "@/components/methodology-signature";
import { useLanguage } from "@/contexts/language-context";

const decisions = [
  ["企业方向与扩张", "Business Direction & Expansion"],
  ["合作与战略联盟", "Partnerships & Strategic Alliances"],
  ["投资与重大项目", "Investment & Major Projects"],
  ["关键人事与高管任用", "Key People & Executive Appointments"],
  ["市场进入与行动时机", "Market Entry & Timing"],
  ["重组、转向与重大转折", "Restructuring, Pivot & Turning Points"],
];

const steps = [
  ["01", "DEFINE", "定义真正要做的决定", "Define the real decision"],
  ["02", "READ", "同时读取现实条件与奇门局势", "Read practical reality and Qimen dynamics"],
  ["03", "TEST", "比较不同选项与不行动的后果", "Test alternatives and the cost of inaction"],
  ["04", "ALIGN", "对齐人、时机与必要的环境条件", "Align people, timing and relevant environment"],
  ["05", "DECIDE", "由决策者作出最终选择", "The decision-maker makes the final call"],
];

export default function EnterpriseAdvisoryContent() {
  const { t } = useLanguage();
  const enquiryHref = "https://wa.me/6589418791?text=" + encodeURIComponent(t("您好，启明遁甲，我想预约企业战略与经营顾问咨询，探讨目前的决策卡点。","Hello Qimen Strategy Feng Shui, I would like to enquire about business strategy advisory and discuss my current decision bottleneck."));

  return (
    <div className="min-h-screen bg-[#202124] text-white">
      <Navbar />
      <main>
        <section className="px-4 pb-20 pt-36 md:pb-28 md:pt-44">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B9A37A]">{t("企业战略与经营顾问 · 奇门决策", "BUSINESS STRATEGY ADVISORY · QIMEN DECISIONS")}</p>
            <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-tight text-[#F5F2EC] md:text-6xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
              {t("重大经营决定，不应只看眼前答案。", "High-Stakes Business Decisions Deserve a Wider Field of View.")}
            </h1>
            <p className="mt-7 max-w-4xl text-base leading-8 text-[#DAD6CE] md:text-lg">
              {t("启明遁甲为企业主、创始人与领导者提供战略决策支持，将现实商业判断与奇门决策分析结合，用于审视方向、合作、人事、投资、时机与重大经营转折。", "Qimen Strategy Feng Shui supports founders, business owners and leaders by combining practical business judgement with Qimen-based decision analysis across direction, partnerships, people, investment, timing and major business turning points.")}
            </p>
            <div className="mt-8 max-w-3xl border-l-2 border-[#B9A37A] bg-white/[0.025] px-5 py-4 text-sm leading-7 text-[#DAD6CE]">
              {t("我们的目标不是替管理层多做一个分析，而是先找到真正的决策靶心，再判断组织是否围绕同一战略轴心稳定推进。", "The aim is not to add one more layer of analysis. It is to identify the true decision bullseye, then assess whether the organisation can move around one coherent strategic axis.")}
            </div>
            <a href={enquiryHref} target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="mt-9 inline-flex items-center gap-3 brand-booking-cta px-7 py-4 text-sm font-bold uppercase tracking-[0.1em] ">
              {t("预约私密沟通", "Request a Private Conversation")}<ArrowRight size={17} />
            </a>
          </div>
        </section>

        <section className="bg-[#F5F2EC] px-4 py-20 text-[#202124] md:py-28">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#6B5A40]">{t("什么时候适合找我们", "When the Decision Matters")}</p>
            <h2 className="mt-4 max-w-4xl text-3xl font-bold leading-tight md:text-5xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
              {t("问题往往不是缺少信息，而是变量太多、后果太重。", "The Challenge Is Often Not a Lack of Information, but Too Many Variables and Too Much at Stake.")}
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {decisions.map(([zh,en]) => <div key={en} className="flex items-start gap-3 border border-[#DAD6CE] bg-white p-6 text-sm font-semibold leading-6"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#6B5A40]" />{t(zh,en)}</div>)}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 md:py-28">
          <div className="container mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#B9A37A]">Reality × Qimen</p>
            <h2 className="mt-4 max-w-5xl text-3xl font-semibold leading-tight text-[#F5F2EC] md:text-5xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
              {t("奇门不取代商业判断，而是扩展决策者的视野。", "Qimen Does Not Replace Business Judgement. It Expands the Decision-Maker's Field of View.")}
            </h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="border border-white/10 bg-white/5 p-7">
                <p className="text-sm font-bold tracking-[0.18em] text-[#B9A37A]">REALITY</p>
                <p className="mt-5 text-sm leading-8 text-[#DAD6CE]">{t("商业基本面 · 财务条件 · 市场环境 · 人员能力 · 执行约束 · 已知风险", "Business fundamentals · Financial considerations · Market conditions · People & capabilities · Operational constraints · Known risks")}</p>
              </div>
              <div className="border border-[#B9A37A]/45 bg-[#191A1C] p-7">
                <p className="text-sm font-bold tracking-[0.18em] text-[#B9A37A]">QIMEN</p>
                <p className="mt-5 text-sm leading-8 text-[#DAD6CE]">{t("时机 · 隐性关系 · 局势动能 · 阻力 · 人的互动 · 潜在机会", "Timing · Hidden dynamics · Relationships · Momentum · Resistance · Emerging opportunities")}</p>
              </div>
            </div>
            <div className="mt-8 grid gap-px bg-white/10 md:grid-cols-5">
              {steps.map(([n,key,zh,en]) => <div key={key} className="bg-[#191A1C] p-6"><p className="text-xs font-bold text-[#B9A37A]">{n} · {key}</p><p className="mt-3 text-sm leading-6 text-[#DAD6CE]">{t(zh,en)}</p></div>)}
            </div>
          </div>
        </section>

        <MethodologySignature />

        <section className="bg-[#F5F2EC] px-4 py-20 text-[#202124] md:py-24">
          <div className="container mx-auto max-w-6xl grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#6B5A40]">{t("战略环境", "Strategic Environment")}</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">{t("战略环境，也是决策的一部分。", "The Strategic Environment Is Part of the Decision.")}</h2>
            </div>
            <div>
              <p className="text-base leading-8 text-[#55534F]">{t("当企业涉及办公室搬迁、总部选址、商业场所或重要空间决策时，可在必要情况下将环境与风水因素纳入更完整的战略判断。它不替代经营、财务或专业技术分析，而是作为决策中的补充视角。", "When a decision involves office relocation, headquarters, commercial premises or another important spatial choice, environmental and Feng Shui considerations may be incorporated where relevant into the broader strategic review. They do not replace operational, financial or specialist analysis; they provide an additional perspective within the decision process.")}</p>
              <p className="mt-5 text-sm font-semibold leading-7 text-[#6B5A40]">{t("空间不是独立产品逻辑，而是在真正影响经营与决策时被纳入分析。", "Environment is considered when it materially affects the business decision, not as a separate product logic.")}</p>
            </div>
          </div>
        </section>

        <section id="enquiry" style={{ scrollMarginTop: "6rem" }} className="px-4 py-20 md:py-24">
          <div className="container mx-auto max-w-5xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#B9A37A]">Annual Strategic Advisory</p>
            <h2 className="mt-4 text-3xl font-semibold text-[#F5F2EC] md:text-4xl">{t("重大决策，不只发生一次。", "Major Decisions Rarely Happen Only Once.")}</h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[#DAD6CE]">{t("对持续面对战略、投资、合作、关键人员与组织变化的企业主，我们提供长期战略决策顾问关系。长期顾问的价值，不在于重复分析同一个问题，而是在企业不断变化的过程中，持续识别新的决策靶心，并围绕战略轴心校准人、资源、时机与执行。", "For business owners facing recurring decisions across strategy, investment, partnerships, key people and organisational change, we provide ongoing strategic decision advisory. The value is not repeatedly analysing the same question, but continually identifying the next decision bullseye and calibrating people, resources, timing and execution around the strategic axis as the business evolves.")}</p>
            <p className="mx-auto mt-5 max-w-3xl text-sm font-semibold leading-7 text-[#DAD6CE]">{t("因为环境会变，变量会变，但企业需要保持方向。合作范围根据决策复杂度、频率与实际需要私密制定。", "Conditions change and variables change, but the enterprise still needs direction. Engagement scope is structured privately according to the complexity, frequency and nature of the decisions involved.")}</p>
            <a href={enquiryHref} target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="mt-8 inline-flex items-center gap-3 brand-booking-cta px-7 py-4 text-sm font-bold ">{t("预约私密沟通", "Request a Private Conversation")}<ArrowRight size={17} /></a>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#DAD6CE]">We advise. You decide.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
