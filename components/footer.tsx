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
  { href: "/#decision-models", zh: "决策模型", en: "Decision Frameworks" },
];

const companyLinks = [
  { href: "/academy", zh: "奇门知识库", en: "Qimen Knowledge Library" },
  { href: "/courses", zh: "奇门遁甲课程", en: "Qimen Dunjia Courses" },
  { href: "/study.html", zh: "启明奇门学堂", en: "Qimen Study Academy" },
  { href: "/founder", zh: "关于黄启明", en: "About Huang Qiming" },
  { href: "/#decision-models", zh: "我们的方法", en: "Our Approach" },
  { href: "/feng-shui-lab", zh: "风水空间互动模型", en: "Interactive Feng Shui Space Planner" },
  { href: "/case-studies", zh: "案例研究", en: "Case Studies" },

];


const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/qimen-strategy-feng-shui", path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" },
  { name: "Instagram", href: "https://www.instagram.com/qimenstrategysg/", path: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" },
  { name: "Facebook", href: "https://www.facebook.com/QimenStrategy", path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" },
  { name: "Threads", href: "https://www.threads.com/@qimen.strategy", path: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" },
  { name: "YouTube", href: "https://www.youtube.com/@QimenStrategysg", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
  { name: "TikTok", href: "https://www.tiktok.com/@qimenstrategy", path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
];

export default function Footer() {
  const { t } = useLanguage();
  const CONSULTATION_WHATSAPP = "https://wa.me/6589418791?text=" + encodeURIComponent(t("黄老师您好，我想预约咨询。","Hello Master Qiming, I would like to arrange a consultation."));
  const localizeHref = useLocalizedHref();

  return (
    <footer className="border-t border-[#C5A36A]/20 bg-[#211D1B]">
      <div className="container py-10 md:py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_0.85fr] lg:gap-10">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <BrandSignature className="h-12 w-12 shrink-0 text-[#C5A36A]"/>
              <div>
                <p className="text-lg font-bold uppercase tracking-[0.12em] text-[#F4EFE5]">Qimen Strategy Feng Shui</p>
                <p className="mt-1 text-xs tracking-[0.12em] text-[#C5A36A]">{t("奇门决策 · 风水布局 · 课程传承", "Decision Advisory · Feng Shui · Education")}</p>
              </div>
            </div>
            <p className="mb-4 text-base font-semibold leading-relaxed text-[#F4EFE5]">
              {t("您身边的奇门遁甲决策与风水专家。", "Your Trusted Specialist in Qimen Decision-Making & Feng Shui")}
            </p>
            <p className="max-w-md text-sm leading-7 text-[#E5E1D8]">
              {t(
                "启明遁甲立足新加坡，以奇门遁甲决策咨询、住宅与企业风水布局为核心，并传承奇门遁甲专业课程。",
                "Qimen Strategy Feng Shui specialises in Qimen decision advisory and residential and commercial Feng Shui in Singapore, with structured courses for continued learning."
              )}
            </p>
            <p className="mt-5 text-sm font-semibold text-[#C5A36A]">
              {t("正心正念 · 智慧破局 · 真诚利他", "Integrity in purpose · Wisdom in action · Service to others")}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D3C9B7]">{t("现实 × 奇门 · 靶心理论 · 陀螺仪理论", "Reality × Qimen · Target Theory · Gyroscope Theory")}</p>
            <nav aria-label={t("官方社交平台", "Official social profiles")} className="mt-6 flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a key={social.name} href={social.href} target="_blank" rel="me noopener noreferrer" aria-label={`${social.name} · Qimen Strategy Feng Shui`} title={social.name} className="inline-flex h-10 w-10 items-center justify-center border border-[#C5A36A]/30 text-[#E5E1D8] transition hover:border-[#C5A36A] hover:text-[#C5A36A]">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5"><path d={social.path} /></svg>
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#C5A36A]">{t("顾问服务", "Advisory")}</p>
            <div className="space-y-2.5">
              {advisoryLinks.map((link) => (
                <Link key={link.href} href={localizeHref(link.href)} className="block text-sm leading-6 text-[#E5E1D8] transition hover:text-[#C5A36A]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#C5A36A]">{t("洞察", "Insights")}</p>
            <div className="space-y-2.5">
              {insightLinks.map((link) => (
                <Link key={`${link.href}-${link.en}`} href={localizeHref(link.href)} className="block text-sm leading-6 text-[#E5E1D8] transition hover:text-[#C5A36A]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#C5A36A]">{t("课程与品牌", "Courses & About")}</p>
            <div className="space-y-2.5">
              {companyLinks.map((link) => (
                <Link key={`${link.href}-${link.en}`} href={localizeHref(link.href)} className="block text-sm leading-6 text-[#E5E1D8] transition hover:text-[#C5A36A]">
                  {t(link.zh, link.en)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-y border-[#C5A36A]/20 py-6 md:grid-cols-2 md:items-center">
          <div className="text-sm leading-6 text-[#D3C9B7]">
            <p className="font-semibold text-[#C5A36A]">QIMING FENG SHUI WISDOM PTE. LTD.</p>
            <p className="mt-2">Blk 210 New Upper Changi Road #01-729, Singapore 460210</p>
            <p>{t("新加坡 · 线下咨询 · 在线咨询 · WhatsApp", "Singapore · In Person · Online · WhatsApp")} <span className="whitespace-nowrap">+65 8941 8791</span></p>
            <p className="mt-1">{t("官方邮箱：", "Email: ")}<a href="mailto:info@qmfeng.com" className="inline-block font-medium text-[#F4EFE5] underline decoration-[#C5A36A]/70 underline-offset-4 transition hover:text-[#C5A36A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A36A]">info@qmfeng.com</a></p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <a href={CONSULTATION_WHATSAPP} data-conversion="footer_consultation_whatsapp" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center brand-booking-cta px-6 py-3 text-sm font-bold uppercase tracking-[0.1em]">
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
