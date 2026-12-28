"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LanguageProvider } from "@/contexts/language-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

function AppointmentThankYouContent() {
  const [whatsAppUrl, setWhatsAppUrl] = useState("https://wa.me/6589418791");
  const [message, setMessage] = useState("");
  const [leadId, setLeadId] = useState("");
  const [emailStatus, setEmailStatus] = useState("");

  useEffect(() => {
    const storedLeadId = window.sessionStorage.getItem("qimenAppointmentLeadId");
    const storedUrl = window.sessionStorage.getItem("qimenAppointmentWhatsAppUrl");
    const storedMessage = window.sessionStorage.getItem("qimenAppointmentMessage");

    if (storedLeadId) setLeadId(storedLeadId);
    if (storedMessage) setMessage(storedMessage);

    if (storedUrl) setWhatsAppUrl(storedUrl);
    setEmailStatus(window.sessionStorage.getItem("qimenAppointmentEmailStatus") || "");
  }, []);

  const copyButtonLabel = useMemo(() => {
    if (!message) return "Prepared Message Saved";
    return "Copy Prepared Message";
  }, [message]);

  async function copyPreparedMessage() {
    if (!message || typeof navigator === "undefined") return;
    await navigator.clipboard.writeText(message);
  }

  return (
    <div className="min-h-screen bg-[oklch(0.97_0.012_75)]">
      <Navbar />
      <main className="pt-28 md:pt-36">
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl border border-[oklch(0.88_0.018_70)] bg-white p-8 text-center shadow-[0_18px_50px_rgba(0,0,0,0.06)] md:p-12">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[oklch(0.96_0.03_85)] text-[oklch(0.60_0.08_65)]">
                <CheckCircle2 size={34} />
              </div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[oklch(0.60_0.08_65)]">
                Appointment Request Saved
              </p>
              <h1 className="mb-5 text-4xl font-bold leading-tight text-[oklch(0.15_0.02_60)] md:text-5xl" style={{ fontFamily: "var(--font-cormorant), var(--font-noto-serif), serif" }}>
                {leadId ? "Thank you. Your request is saved." : "Contact Qimen Strategy"}
              </h1>
              <p className="mx-auto mb-5 max-w-2xl text-base leading-8 text-[oklch(0.42_0.02_60)]">
                {leadId ? "We will contact you using the details provided. Your appointment time is not yet confirmed. You may continue on WhatsApp if you wish." : "If you have an enquiry, please contact us on WhatsApp."}
              </p>

              {leadId && emailStatus === "accepted" && <p className="mb-4 text-sm">A confirmation email has been submitted for delivery. Please check your inbox and spam folder.</p>}
              {leadId && emailStatus === "failed" && <p className="mb-4 text-sm">Your request is saved, but the confirmation email could not be sent. Please keep your reference.</p>}
              {leadId && (
                <p className="mx-auto mb-8 inline-flex border border-[oklch(0.88_0.018_70)] bg-[oklch(0.98_0.006_75)] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[oklch(0.38_0.02_60)]">
                  Reference: {leadId}
                </p>
              )}

              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={whatsAppUrl}
                  className="inline-flex items-center justify-center gap-2 bg-[oklch(0.60_0.08_65)] px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:opacity-90"
                >
                  Open WhatsApp Now
                  <ArrowRight size={16} />
                </a>
                {message && (
                  <button
                    type="button"
                    onClick={copyPreparedMessage}
                    className="inline-flex items-center justify-center border border-[oklch(0.82_0.018_70)] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[oklch(0.35_0.02_60)] transition hover:bg-[oklch(0.98_0.006_75)]"
                  >
                    {copyButtonLabel}
                  </button>
                )}
              </div>

              {message && (
                <details className="mt-8 text-left">
                  <summary className="cursor-pointer text-xs font-bold uppercase tracking-[0.14em] text-[oklch(0.35_0.02_60)]">
                    View Prepared WhatsApp Message
                  </summary>
                  <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap border border-[oklch(0.88_0.018_70)] bg-[oklch(0.98_0.006_75)] p-4 text-xs leading-6 text-[oklch(0.32_0.02_60)]">
                    {message}
                  </pre>
                </details>
              )}

              <div className="mt-8">
                <Link href="/decision" className="text-sm font-semibold text-[oklch(0.42_0.02_60)] underline underline-offset-4">
                  Return to Qimen Strategy page
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

    </div>
  );
}

export default function AppointmentThankYouPage() {
  return (
    <LanguageProvider>
      <AppointmentThankYouContent />
    </LanguageProvider>
  );
}
