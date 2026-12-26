"use client";

import Link from "next/link";
import BrandSignature from "@/components/brand-signature";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

 

const advisoryLinks = [
  { href: "/personal-advisory", zh: "奇门遁甲决策分析", en: "Qimen Decision Analysis" },
  { href: "/feng-shui-planning", zh: "个人与企业风水布局", en: "Personal & Business Feng Shui" },
  { href: "/commercial-feng-shui", zh: "企业风水", en: "Corporate Feng Shui" },
];

const insightLinks = [
  { href: "/insights", zh: "决策与战略洞察", en: "Decision & Strategy Insights" },
  { href: "/#approach", zh: "Reality × Qimen", en: "Reality × Qimen" },
  { href: "/family-business-succession", zh: "家族企业与接班", en: "Family Business & Succession" },
  { href: "/#decision-models", zh: "决策模型", en: "Decision Frameworks" },
];

const companyLinks = [
  { href: "/academy", zh: "奇门知识库", en: "Qimen Knowledge Library" },
  { href: "/courses", zh: "奇门遁甲课程", en: "Qimen Dunjia Courses" },
  { href: "/study.html", zh: "免费奇门学堂", en: "Free Qimen Study" },
  { href: "/founder", zh: "关于黄启明", en: "About Huang Qiming" },
  { href: "/#decision-models", zh: "我们的方法", en: "Our Approach" },
  { href: "/feng-shui-lab", zh: "Architecture Studio · 风水空间探索", en: "Architecture Studio · Feng Shui Lab" },
  { href: "/case-studies", zh: "案例研究", en: "Case Studies" },

];

export default function Footer() {
  const { t } = useLanguage();
  const CONSULTATION_WHATSAPP = "https://wa.me/6589418791?text=" + encodeURIComponent(t("黄老师您好，我想预约咨询。","Hello Master Qiming, I would like to arrange a consultation."));
  const localizeHref = useLocalizedHref();

  return (
    <footer className="border-t border-[#D1B47D]/20 bg-[#14271F]">
      <div className="container py-10 md:py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_0.85fr] lg:gap-10">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <BrandSignature className="h-12 w-12 shrink-0 text-[#D1B47D]"/>
              <div>
                <p className="text-lg font-bold uppercase tracking-[0.12em] text-[#F5F2EC]">Qimen Strategy Feng Shui</p>
                <p className="mt-1 text-xs tracking-[0.12em] text-[#D1B47D]">{t("奇门决策 · 风水布局 · 课程传承", "Decision Advisory · Feng Shui · Education")}</p>
              </div>
            </div>
            <p className="mb-4 text-base font-semibold leading-relaxed text-[#F5F2EC]">
              {t("您身边的奇门遁甲决策与风水专家。", "Your Trusted Specialist in Qimen Decision-Making & Feng Shui")}
            </p>
            <p className="max-w-md text-sm leading-7 text-[#E5E1D8]">
              {t(
                "启明遁甲立足新加坡，以奇门遁甲决策咨询、住宅与企业风水布局为核心，并传承奇门遁甲专业课程。",
                "Qimen Strategy Feng Shui specialises in Qimen decision advisory and residential and commercial Feng Shui in Singapore, with structured courses for continued learning."
              )}
            </p>
            <p className="mt-5 text-sm font-semibold text-[#D1B47D]">
              {t("正心正念 · 智慧破局 · 真诚利他", "Integrity in purpose · Wisdom in action · Service to others")}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D3C9B7]">Reality × Qimen · Target Theory · Gyroscope Theory</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D1B47D]">{t("顾问服务", "Advisory")}</p>
            <div className="space-y-2.5">
              {advisoryLinks.map((link) => (
                <Link key={link.href} href={localizeHref(link.href)} className="block text-sm leading-6 text-[#E5E1D8] transition hover:text-[#D1B47D]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D1B47D]">{t("洞察", "Insights")}</p>
            <div className="space-y-2.5">
              {insightLinks.map((link) => (
                <Link key={`${link.href}-${link.en}`} href={localizeHref(link.href)} className="block text-sm leading-6 text-[#E5E1D8] transition hover:text-[#D1B47D]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D1B47D]">{t("课程与品牌", "Courses & About")}</p>
            <div className="space-y-2.5">
              {companyLinks.map((link) => (
                <Link key={`${link.href}-${link.en}`} href={localizeHref(link.href)} className="block text-sm leading-6 text-[#E5E1D8] transition hover:text-[#D1B47D]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-y border-[#D1B47D]/20 py-6 md:grid-cols-2 md:items-center">
          <div className="text-sm leading-6 text-[#D3C9B7]">
            <p className="font-semibold text-[#D1B47D]">QIMING FENG SHUI WISDOM PTE. LTD.</p>
            <p className="mt-2">Blk 210 New Upper Changi Road #01-729, Singapore 460210</p>
            <p>Singapore · In Person · Online · WhatsApp +65 8941 8791</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <a href={CONSULTATION_WHATSAPP} data-conversion="footer_consultation_whatsapp" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center bg-[#D1B47D] px-6 py-3 text-sm font-bold uppercase tracking-[0.1em] text-[#172D24] hover:bg-[#E5E1D8]">
              {t("预约私密沟通", "Request a Private Conversation")}
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center text-xs leading-5 text-[#D3C9B7] md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Qimen Strategy Feng Shui · 启明遁甲 · Qiming Feng Shui Wisdom Pte. Ltd.</p>
          <p className="max-w-2xl md:text-right">
            {t(
              "启明遁甲提供战略决策视角，不替代法律、财务、税务、投资、医疗或其他受监管的专业意见。最终决定由客户自行作出。",
              "Qimen Strategy Feng Shui provides an additional strategic decision-making perspective and does not replace legal, financial, tax, investment, medical or other regulated professional advice. Final decisions remain with the client."
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
