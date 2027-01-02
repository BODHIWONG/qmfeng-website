"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { enquiryMessage } from "@/lib/whatsapp-enquiry";

export default function StickyWhatsApp() {
  const pathname = usePathname();
  const english = /^\/en(?:\/|$)/.test(pathname || "");
  const [enquiryVisible, setEnquiryVisible] = useState(false);
  const [servicesVisible, setServicesVisible] = useState(false);
  const [explorerVisible, setExplorerVisible] = useState(false);
  const [spaceNavigationVisible, setSpaceNavigationVisible] = useState(false);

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
    const explorer = document.getElementById("space-explorer");
    if (!explorer || typeof IntersectionObserver === "undefined") {
      setExplorerVisible(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setExplorerVisible(entry.isIntersecting), { threshold: 0 });
    observer.observe(explorer);
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    const navigation = document.getElementById("feng-shui-service-navigation");
    if (!navigation) {
      setSpaceNavigationVisible(false);
      return;
    }
    const rect = navigation.getBoundingClientRect();
    setSpaceNavigationVisible(rect.top < window.innerHeight && rect.bottom > 0);
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setSpaceNavigationVisible(entry.isIntersecting), { threshold: 0 });
    observer.observe(navigation);
    return () => observer.disconnect();
  }, [pathname]);
  // The homepage cards already offer navigation to each service, and the
  // persistent header retains its WhatsApp CTA. Do not cover card descriptions.
  useEffect(() => {
    const services = document.getElementById("services");
    if (!services || typeof IntersectionObserver === "undefined") {
      setServicesVisible(false);
      return;
    }
    const rect = services.getBoundingClientRect();
    setServicesVisible(rect.top < window.innerHeight && rect.bottom > 0);
    const observer = new IntersectionObserver(([entry]) => setServicesVisible(entry.isIntersecting), { threshold: 0 });
    observer.observe(services);
    return () => observer.disconnect();
  }, [pathname]);
  const label = english ? "Book a consultation on WhatsApp" : "WhatsApp 预约咨询";
  return (
    <a
      data-sticky-whatsapp=""
      data-enquiry-visible={enquiryVisible ? "true" : undefined}
      data-services-visible={servicesVisible ? "true" : undefined}
      data-explorer-visible={explorerVisible ? "true" : undefined}
      data-space-navigation-visible={spaceNavigationVisible ? "true" : undefined}
      data-conversion="general_whatsapp_enquiry"
      href={"https://wa.me/6589418791?text=" + encodeURIComponent(enquiryMessage(english))}
      aria-label={label}
      title={label}
      target="_blank"
      rel="noopener noreferrer"
      className={(explorerVisible || spaceNavigationVisible ? "hidden " : "inline-flex ") + "fixed z-40 h-12 w-12 items-center justify-center rounded-full brand-floating-trigger p-0 shadow-md md:hidden"}
      style={{ right: "max(1rem, env(safe-area-inset-right))", bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <MessageCircle size={21} aria-hidden="true" className="shrink-0" />
    </a>
  );
}
