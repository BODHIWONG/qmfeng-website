"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { enquiryMessage } from "@/lib/whatsapp-enquiry";

export default function StickyWhatsApp() {
  const english = /^\/en(?:\/|$)/.test(usePathname() || "");
  const label = english ? "Book a consultation on WhatsApp" : "WhatsApp 预约咨询";
  return (
    <a
      data-sticky-whatsapp=""
      data-conversion="general_whatsapp_enquiry"
      href={"https://wa.me/6589418791?text=" + encodeURIComponent(enquiryMessage(english))}
      aria-label={label}
      title={label}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-40 inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-[#C5A36A] bg-[#571C24] px-3 text-sm font-semibold text-[#F4EFE5] shadow-md transition-colors hover:bg-[#211D1B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A] md:hidden"
      style={{ right: "max(1rem, env(safe-area-inset-right))", bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <MessageCircle size={21} aria-hidden="true" className="shrink-0" />
      <span className="hidden whitespace-nowrap min-[390px]:inline">{english ? "WhatsApp enquiry" : "WhatsApp 预约咨询"}</span>
    </a>
  );
}
