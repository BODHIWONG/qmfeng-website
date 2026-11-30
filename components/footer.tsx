"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

const CONSULTATION_WHATSAPP =
  "https://wa.me/6589418791?text=Hi%20Qimen%20Strategy%2C%20I%27d%20like%20to%20arrange%20a%20private%20conversation.%20My%20current%20situation%20is%3A";

const advisoryLinks = [
  { href: "/personal-advisory", zh: "奇门遁甲决策分析", en: "Qimen Decision Analysis" },
  { href: "/feng-shui-planning", zh: "个人与企业风水布局", en: "Personal & Business Feng Shui" },
  { href: "/enterprise-strategic-advisory", zh: "企业长期陪跑", en: "Long-term Business Advisory" },
];

const insightLinks = [
  { href: "/insights", zh: "决策与战略洞察", en: "Decision & Strategy Insights" },
  { href: "/#approach", zh: "Reality × Qimen", en: "Reality × Qimen" },
  { href: "/family-business-succession", zh: "家族企业与接班", en: "Family Business & Succession" },
  { href: "/insights", zh: "启明遁甲观点", en: "Qimen Perspectives" },
];

const companyLinks = [
  { href: "/founder", zh: "关于黄启明", en: "About Huang Qiming" },
  { href: "/#decision-models", zh: "我们的方法", en: "Our Approach" },
  { href: "/case-studies", zh: "案例研究", en: "Case Studies" },

];

export default function Footer() {
  const { t } = useLanguage();
  const localizeHref = useLocalizedHref();

  return (
    <footer className="border-t border-[#B9A37A]/20 bg-[#191A1C]">
      <div className="container py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.85fr_0.85fr_0.85fr]">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center border border-[#B9A37A]/45 text-[#B9A37A]">
                <div className="grid h-7 w-7 grid-cols-3 gap-[2px]">
                  {Array.from({ length: 9 }).map((_, index) => (
                    <span key={index} className={index === 4 ? "bg-[#B9A37A]" : "border border-[#B9A37A]/45"} />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-lg font-bold uppercase tracking-[0.12em] text-[#F5F2EC]">Qiming Dunjia</p>
                <p className="mt-1 text-xs tracking-[0.12em] text-[#B9A37A]">{t("奇门决策 · 风水空间规划", "Decision Advisory · Feng Shui Planning")}</p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#DAD6CE]">
              {t(
                "启明遁甲立足新加坡，提供奇门遁甲个人与企业决策分析、住宅及商业空间风水布局，以及企业长期陪跑顾问服务。",
                "Singapore-based advisory offering Qimen Dunjia decision analysis for individuals and businesses, personal and commercial Feng Shui planning, and long-term business advisory."
              )}
            </p>
            <p className="mt-5 text-sm font-semibold text-[#B9A37A]">
              {t("内修其心，外谋其事。", "Eastern wisdom. Strategic clarity. Spatial harmony.")}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#C6C1B8]">Reality × Qimen · Target Theory · Gyroscope Theory</p>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#B9A37A]">{t("顾问服务", "Advisory")}</p>
            <div className="space-y-2.5">
              {advisoryLinks.map((link) => (
                <Link key={link.href} href={localizeHref(link.href)} className="block text-xs leading-5 text-[#DAD6CE] transition hover:text-[#B9A37A]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#B9A37A]">{t("洞察", "Insights")}</p>
            <div className="space-y-2.5">
              {insightLinks.map((link) => (
                <Link key={`${link.href}-${link.en}`} href={localizeHref(link.href)} className="block text-xs leading-5 text-[#DAD6CE] transition hover:text-[#B9A37A]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#B9A37A]">{t("公司", "Company")}</p>
            <div className="space-y-2.5">
              {companyLinks.map((link) => (
                <Link key={`${link.href}-${link.en}`} href={localizeHref(link.href)} className="block text-xs leading-5 text-[#DAD6CE] transition hover:text-[#B9A37A]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-7 border-y border-[#B9A37A]/20 py-8 md:grid-cols-2 md:items-center">
          <div className="text-xs leading-6 text-[#C6C1B8]">
            <p className="font-semibold text-[#B9A37A]">QIMING FENG SHUI WISDOM PTE. LTD.</p>
            <p className="mt-2">Blk 210 New Upper Changi Road #01-729, Singapore 460210</p>
            <p>Singapore · In Person · Online · WhatsApp +65 8941 8791</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <a href={CONSULTATION_WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center bg-[#B9A37A] px-6 py-3 text-sm font-bold uppercase tracking-[0.1em] text-[#202124] hover:bg-[#DAD6CE]">
              {t("预约私密沟通", "Request a Private Conversation")}
            </a>
            <a href={CONSULTATION_WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#C6C1B8] transition hover:text-[#B9A37A]">
              {t("WhatsApp 联系 →", "WhatsApp →")}
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center text-[0.65rem] leading-5 text-[#C6C1B8] md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Qimen Strategy · 启明遁甲 · Qiming Feng Shui Wisdom Pte. Ltd.</p>
          <p className="max-w-2xl md:text-right">
            {t(
              "启明遁甲提供战略决策视角，不替代法律、财务、税务、投资、医疗或其他受监管的专业意见。最终决定由客户自行作出。",
              "Qimen Strategy provides an additional strategic decision-making perspective and does not replace legal, financial, tax, investment, medical or other regulated professional advice. Final decisions remain with the client."
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
