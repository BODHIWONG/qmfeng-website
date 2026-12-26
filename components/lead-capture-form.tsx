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
              {t("一对一咨询", "One-to-one consultation")}
            </p>
            <h2
              className="mb-5 text-3xl font-bold leading-tight text-[var(--brand-ink)] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
            >
              {t(
                "您目前最希望解决什么问题？",
                "What would you like help with?"
              )}
            </h2>
            <p className="max-w-xl text-base leading-8 text-[var(--brand-body)] md:text-lg">
              {t(
                "选择您需要的咨询服务并留下联系方式。我们会先了解您的需求，再确认适合的咨询方式、服务范围及费用。",
                "Choose the service you need and leave your contact details. We will discuss your needs before confirming the consultation, scope and fee."
              )}
            </p>
            <div className="mt-7 space-y-3 border-l-2 border-[var(--brand-bronze)] pl-5 text-sm leading-7 text-[var(--brand-body)]">
              <p>{t("企业及家族企业的咨询需求，将根据实际经营情况和项目范围进行个别评估。", "Corporate and family business enquiries are assessed individually, taking the business context and project scope into account.")}</p>
              <p>{t("预约前明确服务内容与收费。", "Service details and fees are confirmed before booking.")}</p>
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
