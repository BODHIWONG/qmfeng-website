"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import ConsultationForm from "@/components/consultation-form";
import { useLanguage } from "@/contexts/language-context";

export default function LeadCaptureForm() {
  const { t } = useLanguage();

  return (
    <section id="enquiry" className="relative overflow-hidden bg-[var(--brand-stone)] py-20 md:py-28">
      <div className="container relative">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[var(--brand-bronze)]">
              {t("私密沟通", "Private Conversation")}
            </p>
            <h2
              className="mb-5 text-3xl font-bold leading-tight text-[var(--brand-ink)] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
            >
              {t(
                "从你的情况开始。",
                "Start with your situation."
              )}
            </h2>
            <p className="max-w-xl text-base leading-8 text-[var(--brand-body)] md:text-lg">
              {t(
                "选择决策咨询或风水布局，留下联系方式即可。我们会先了解你的情况，再确认合适的服务范围、方式与费用。",
                "Choose decision advisory or Feng Shui planning and leave your contact details. We will clarify your situation before agreeing the appropriate service, scope and fee."
              )}
            </p>
            <div className="mt-7 space-y-3 border-l-2 border-[var(--brand-bronze)] pl-5 text-sm leading-7 text-[var(--brand-body)]">
              <p>{t("企业、董事长与家族企业需求均按实际范围私密评估。", "Enterprise, Chairman and Family Business engagements are scoped privately.")}</p>
              <p>{t("咨询范围与费用将在了解具体需求后确认。", "Scope and fees are confirmed after an initial enquiry.")}</p>
              <p>{t("如事项紧急，可直接通过 WhatsApp 联系。", "For urgent matters, you may contact us directly on WhatsApp.")}</p>
            </div>
            <a href="https://wa.me/6589418791" target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="mt-7 inline-flex min-h-12 items-center gap-3 border border-[#6B5A40] px-5 py-3 text-sm font-semibold text-[#202124] hover:bg-[#F5F2EC]"><MessageCircle size={18}/>{t("直接 WhatsApp 沟通","Prefer WhatsApp? Start a chat")}</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ConsultationForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
