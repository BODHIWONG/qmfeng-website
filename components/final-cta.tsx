"use client";

import { motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, MessageCircle, UserRound } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

const CONSULTATION_WHATSAPP =
  "https://wa.me/6589418791?text=Hi%20Qimen%20Strategy%2C%20I%27d%20like%20to%20arrange%20a%20private%20consultation.%20My%20current%20situation%20is%3A";

export default function FinalCTA() {
  const { t } = useLanguage();
  const localizeHref = useLocalizedHref();

  return (
    <section className="relative overflow-hidden bg-[#202124] py-20 md:py-28">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(ellipse at center, oklch(0.72 0.12 70 / 0.12) 0%, transparent 70%)" }} />
      <div className="container relative">
        <div className="mx-auto max-w-6xl text-center">
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#C9B58D]">
            {t("奇门决策 · 风水空间规划 · 私密沟通", "Decision Advisory · Feng Shui Planning · Private Conversation")}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold leading-tight text-[#F5F2EC] sm:text-4xl md:text-6xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
            {t("重要决定之前，先把真正的问题看清。", "Before the Major Decision, See the Real Problem Clearly.")}
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mt-6 max-w-4xl text-base leading-8 text-[#DAD6CE] md:text-lg">
            {t("通过 WhatsApp 简要说明当前情况，我们会根据问题的复杂度与影响范围，协助判断更适合个人决策咨询、企业战略顾问，还是进一步的私密顾问支持。", "Briefly share your current situation on WhatsApp. Based on the complexity and impact of the decision, we will help identify whether a decision consultation, enterprise strategic advisory or a more private advisory engagement is the appropriate next step.")}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-10 grid gap-4 md:grid-cols-3">
            <a href={CONSULTATION_WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 border-2 border-[#B9A37A] bg-[#B9A37A] px-7 py-5 text-sm font-bold uppercase tracking-[0.11em] text-[#202124] transition hover:bg-[#DAD6CE]">
              <MessageCircle size={20} />{t("WhatsApp 私密咨询", "WhatsApp Private Consultation")}<ArrowRight size={18} />
            </a>
            <Link href={localizeHref("/feng-shui-planning")} className="inline-flex items-center justify-center gap-3 border-2 border-[#B9A37A] px-7 py-5 text-sm font-bold uppercase tracking-[0.11em] text-[#C9B58D] transition hover:bg-[#B9A37A] hover:text-[#202124]">
              <BriefcaseBusiness size={20} />{t("风水空间规划", "Feng Shui Planning")}
            </Link>
            <Link href={localizeHref("/personal-advisory")} className="inline-flex items-center justify-center gap-3 border-2 border-[#B9A37A] px-7 py-5 text-sm font-bold uppercase tracking-[0.11em] text-[#C9B58D] transition hover:bg-[#B9A37A] hover:text-[#202124]">
              <UserRound size={20} />{t("个人决策咨询", "Decision Consultation")}
            </Link>
          </motion.div>
          <p className="mt-7 text-sm font-semibold text-[#C9B58D]">WhatsApp: +65 8941 8791 · Singapore</p>
        </div>
      </div>
    </section>
  );
}
