"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { enquiryMessage } from "@/lib/whatsapp-enquiry";

export default function StickyWhatsApp() {
  const pathname = usePathname();
  const english = /^\/en(?:\/|$)/.test(pathname || "");
  const [enquiryVisible, setEnquiryVisible] = useState(false);
  const [floorplanVisible, setFloorplanVisible] = useState(false);

  useEffect(() => {
    const enquiry = document.getElementById("enquiry");
    if (!enquiry) {
      setEnquiryVisible(false);
      return;
    }
    const rect = enquiry.getBoundingClientRect();
    setEnquiryVisible(rect.top < window.innerHeight && rect.bottom > 0);
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      setEnquiryVisible(entry.isIntersecting);
    }, { threshold: 0 });
    observer.observe(enquiry);
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    const floorplan = document.querySelector("[data-space-floorplan]");
    if (!floorplan) {
      setFloorplanVisible(false);
      return;
    }
    const rect = floorplan.getBoundingClientRect();
    setFloorplanVisible(rect.top < window.innerHeight && rect.bottom > 0);
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setFloorplanVisible(entry.isIntersecting), { threshold: 0 });
    observer.observe(floorplan);
    return () => observer.disconnect();
  }, [pathname]);
  const label = english ? "Book a consultation on WhatsApp" : "WhatsApp 预约咨询";
  return (
    <a
      data-sticky-whatsapp=""
      data-enquiry-visible={enquiryVisible ? "true" : undefined}
      data-floorplan-visible={floorplanVisible ? "true" : undefined}
      data-conversion="general_whatsapp_enquiry"
      href={"https://wa.me/6589418791?text=" + encodeURIComponent(enquiryMessage(english))}
      aria-label={label}
      title={label}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A36A] bg-[#571C24] p-0 text-[#F4EFE5] shadow-md transition-colors hover:bg-[#211D1B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36A] md:hidden"
      style={{ right: "max(1rem, env(safe-area-inset-right))", bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <MessageCircle size={21} aria-hidden="true" className="shrink-0" />
    </a>
  );
}
