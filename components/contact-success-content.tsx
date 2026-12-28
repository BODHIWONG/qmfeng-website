"use client";

import { CheckCircle2, Home, MessageCircle } from "lucide-react";
import Link from "next/link";
import ContactSuccessTracker from "@/components/contact-success-tracker";
import { useEffect, useState } from "react";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function ContactSuccessContent() {
  const { t } = useLanguage();
  const localizeHref = useLocalizedHref();
  const [receipt, setReceipt] = useState<{ reference?: string; emailStatus?: string }>({});
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reference = params.get("ref") || "";
    if (/^QML-\d{8}-[A-F0-9]{6}$/.test(reference)) {
      const status = params.get("email");
      setReceipt({ reference, emailStatus: status || undefined });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#070604] text-white">
      <ContactSuccessTracker />
      <Navbar />
      <main className="flex min-h-[78vh] items-center px-4 pb-20 pt-32 md:pt-40">
        <section className="container mx-auto max-w-3xl border border-[#d6ad63]/30 bg-[#0d0b09] p-8 text-center shadow-2xl md:p-14">
          <CheckCircle2 className="mx-auto text-emerald-400" size={58} strokeWidth={1.5} />
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.28em] text-[#d6ad63]">
            {t("咨询申请已收到", "Enquiry Received")}
          </p>
          <h1
            className="mt-4 text-4xl font-semibold text-[#f4dfb0] md:text-6xl"
            style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}
          >
            {t("谢谢！", "Thank You!")}
          </h1>
          <div className="mx-auto mt-7 max-w-xl space-y-3 text-base leading-8 text-white/68 md:text-lg">
            <p>{t("感谢您联系启明遁甲，我们将通过您提供的联系方式与您沟通。", "Thank you for contacting Qimen Strategy Feng Shui. We will be in touch using the details you provided.")}</p>
            {receipt.reference && <p className="text-sm text-[#f4dfb0]">{t("申请编号：", "Reference: ")}<span className="whitespace-nowrap">{receipt.reference}</span></p>}
            {receipt.emailStatus === "accepted" && <p className="text-sm">{t("确认邮件已提交发送，请留意收件箱或垃圾邮件。", "A confirmation email has been submitted for delivery. Please check your inbox or spam folder.")}</p>}
            {receipt.emailStatus === "failed" && <p className="text-sm">{t("申请已保存，但确认邮件暂未发出。请保留申请编号。", "Your enquiry is saved, but the confirmation email could not be sent. Please keep your reference.")}</p>}
            <p>{t("如需补充资料，欢迎通过 WhatsApp 联系。", "To add information, contact us on WhatsApp.")}</p>
          </div>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/6589418791?text=Hello%20Qimen%20Strategy%2C%20I%20would%20like%20to%20follow%20up%20on%20my%20website%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#d6ad63] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-black hover:bg-[#f4dfb0]"
            >
              <MessageCircle size={18} />
              {t("WhatsApp 联系", "Contact on WhatsApp")}
            </a>
            <Link
              href={localizeHref("/")}
              className="inline-flex items-center justify-center gap-3 border border-[#d6ad63]/60 px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#f4dfb0] hover:bg-[#d6ad63]/10"
            >
              <Home size={18} />
              {t("返回首页", "Return Home")}
            </Link>
          </div>
        </section>
      </main>
      <Footer />

    </div>
  );
}
