"use client";

import { motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, MessageCircle, UserRound } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function FinalCTA() {
  const { t } = useLanguage();
  const localizeHref = useLocalizedHref();
  const consultationWhatsApp = "https://wa.me/6589418791?text=" + encodeURIComponent(t("黄老师您好，我想预约私密咨询。我的情况是：","Hello Master Qiming, I would like to arrange a private consultation. My situation is:"));

  return (
    <section id="final-consultation" className="relative overflow-hidden border-t border-[#B9A37A]/45 bg-[#4D252A] py-14 md:py-20">
      <div className="container relative">
        <div className="mx-auto max-w-6xl text-center">
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#E2C792]">
            {t("奇门决策 · 风水空间规划 · 私密沟通", "Decision Advisory · Feng Shui Planning · Private Conversation")}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl font-bold leading-tight text-[#FFF4E5] sm:text-4xl md:text-5xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
            {t("重要决定之前，先把真正的问题看清。", "Before the Major Decision, See the Real Problem Clearly.")}
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mt-6 max-w-4xl text-base leading-8 text-[#EADDCF] md:text-lg">
            {t("通过 WhatsApp 简要说明你的情况：个人或商业决策、住宅或企业风水布局。我们先了解需求，再确认适合的咨询方式、范围与费用。", "Share a brief outline on WhatsApp: a personal or business decision, or residential or corporate Feng Shui planning. We will clarify your needs before agreeing the consultation scope and fee.")}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mt-8 grid max-w-5xl gap-3 md:grid-cols-[1.35fr_1fr_1fr]">
            <a href={consultationWhatsApp} data-conversion="final_consultation_whatsapp" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 min-h-14 border border-[#D1B47D] bg-[#D1B47D] px-5 py-4 text-base font-semibold text-[#322025] transition hover:bg-[#E2C792] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF4E5]">
              <MessageCircle size={20} />{t("WhatsApp 预约黄老师", "Book with Huang Qiming via WhatsApp")}<ArrowRight size={18} />
            </a>
            <Link href={localizeHref("/feng-shui-planning")} className="inline-flex items-center justify-center gap-3 min-h-14 border border-[#D1B47D]/70 px-5 py-4 text-base font-semibold text-[#FFF4E5] transition hover:bg-[#603138] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF4E5]">
              <BriefcaseBusiness size={20} />{t("风水空间规划", "Feng Shui Planning")}
            </Link>
            <Link href={localizeHref("/courses")} className="inline-flex items-center justify-center gap-3 min-h-14 border border-[#D1B47D]/70 px-5 py-4 text-base font-semibold text-[#FFF4E5] transition hover:bg-[#603138] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF4E5]">
              <UserRound size={20} />{t("奇门课程报名", "Explore Qimen Courses")}
            </Link>
          </motion.div>
          <p className="mt-7 text-sm font-semibold text-[#E2C792]">WhatsApp: +65 8941 8791 · Singapore</p>
        </div>
      </div>
    </section>
  );
}
