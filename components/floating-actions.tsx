"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/language-context";
import {
  ChevronUp,
  MessageCircle,
  X,
  Sparkles,
  UserRound,
  Briefcase,
  Building2,
  GraduationCap,
} from "lucide-react";

const WA_LINK = "https://wa.me/6589418791";

const quickLinks = [
  {
    icon: UserRound,
    labelZh: "个人专题咨询",
    labelEn: "Personal Consultation",
    message: "你好，启明遁甲，我想咨询个人专题问题。我的情况是：",
    messageEn: "Hello, I would like to enquire about a personal consultation. My situation is:",
  },
  {
    icon: Sparkles,
    labelZh: "商业专题咨询",
    labelEn: "Business Consultation",
    message: "你好，启明遁甲，我想咨询商业专题问题。我的情况是：",
    messageEn: "Hello, I would like to enquire about business consultation. My situation is:",
  },
  {
    icon: Briefcase,
    labelZh: "综合决策咨询",
    labelEn: "Complex Decision Consultation",
    message: "你好，启明遁甲，我想咨询复杂或综合决策问题。我的情况是：",
    messageEn: "Hello, I would like to enquire about complex decision consultation. My situation is:",
  },
  {
    icon: Building2,
    labelZh: "个人与企业风水布局",
    labelEn: "Personal & Business Feng Shui",
    message: "你好，启明遁甲，我想咨询个人或企业风水布局。我的情况是：",
    messageEn: "Hello, I would like to enquire about home or business Feng Shui. My situation is:",
  },
  {
    icon: GraduationCap,
    labelZh: "了解奇门课程",
    labelEn: "Qimen Dunjia Courses",
    message: "你好，启明遁甲，请介绍奇门课程详情。",
    messageEn: "Hello, I would like to learn about the Qimen courses.",
  },
];

export default function FloatingActions({ desktopOnly = false }: { desktopOnly?: boolean }) {
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div data-floating-actions="" data-mobile-floating-actions={desktopOnly ? undefined : ""} className={"fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex-col items-end gap-3 md:bottom-6 md:right-6 " + (desktopOnly ? "hidden md:flex" : "flex")}>
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t("返回顶部", "Back to top")}
            className="hidden h-10 w-10 items-center justify-center md:flex rounded-full border border-[#C5A36A] bg-[#211D1B] text-[#F4EFE5] shadow-md"
          >
            <ChevronUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="max-h-[65dvh] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto border border-[#C5A36A] bg-[#211D1B] p-4 shadow-2xl"
          >
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#C5A36A]"
              style={{ fontFamily: "var(--font-lato), sans-serif" }}
            >
              {t("快速咨询", "Quick Enquiry")}
            </p>
            <p className="mb-3 text-xs text-[#F4EFE5]">
              {t("WhatsApp：", "WhatsApp: ")}<span className="whitespace-nowrap">+65 8941 8791</span>
            </p>
            <div className="space-y-2">
              {quickLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <a
                    key={i}
                    href={`${WA_LINK}?text=${encodeURIComponent(t(link.message, link.messageEn))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="group flex items-center gap-3 border border-[#C5A36A]/30 bg-[#211D1B] p-3 transition-all duration-200 hover:bg-[#571C24]"
                  >
                    <Icon size={16} className="flex-shrink-0 text-[#C5A36A]" />
                    <span
                      className="text-sm text-[#F4EFE5]"
                      style={{ fontFamily: "var(--font-lato), var(--font-noto-sans), sans-serif" }}
                    >
                      {t(link.labelZh, link.labelEn)}
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? t("关闭咨询菜单", "Close consultation menu") : t("选择咨询方向", "Choose consultation type")}
        aria-expanded={isOpen}
        data-floating-consult=""
        className="brand-floating-trigger flex h-12 w-12 items-center justify-center gap-2 rounded-full p-0 shadow-md md:w-auto md:rounded-sm md:px-5"
      >
        {isOpen ? <X size={21} aria-hidden="true" /> : <MessageCircle size={21} aria-hidden="true" />}
        <span className="hidden text-sm font-semibold md:inline">{isOpen ? t("关闭", "Close") : t("选择咨询方向", "Choose consultation type")}</span>
      </button>
    </div>
  );
}
