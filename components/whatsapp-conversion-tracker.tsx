"use client";

import { enquiryMessage } from "@/lib/whatsapp-enquiry";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureCampaignAttribution } from "@/lib/consultation/attribution";

const WHATSAPP_CONVERSION_SEND_TO = "AW-17926881970/wGZiCKyN1sscELKFmuRC";

function isWhatsAppLink(href: string) {
  try {
    const url = new URL(href, window.location.href);
    if (url.origin === window.location.origin && url.pathname === "/liunian") {
      return ["annual", "detailed", "combined"].includes(url.searchParams.get("service") || "");
    }
  } catch { /* Leave malformed links to the existing checks. */ }
  try {
    const url = new URL(href, window.location.href);
    const phone = url.hostname === "wa.me" ? url.pathname.slice(1) : url.searchParams.get("phone");
    return ((url.protocol === "https:" && ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) ||
      (url.protocol === "whatsapp:" && url.hostname === "send")) &&
      phone?.replace(/\D/g, "") === "6589418791";
  } catch { return false; }
}

function inferServiceType(link: HTMLAnchorElement) {
  if (link.dataset.conversion) return link.dataset.conversion;

  const path = window.location.pathname;
  let href = link.href.toLowerCase();
  try { href = decodeURIComponent(href); } catch { /* Keep the encoded form for malformed URLs. */ }

  if (path.includes("commercial-feng-shui")) return "commercial_feng_shui_enquiry";
  if (path.includes("feng-shui-planning")) return "residential_feng_shui_enquiry";
  if (path.includes("enterprise-strategic-advisory") || href.includes("founder business advisory")) {
    return "founder_business_advisory";
  }
  if (path.includes("founder-wealth-investment-advisory") || href.includes("wealth") || href.includes("investment")) {
    return "wealth_investment_decision";
  }
  if (path.includes("executive-career-transition-advisory") || href.includes("executive career")) {
    return "executive_career_transition";
  }
  if (path.includes("personal-advisory") || path.includes("personal-life-state-diagnostic")) {
    return "personal_decision_consultation";
  }
  if (path.includes("relationship-clarity") || href.includes("relationship")) {
    return "relationship_decision_advisory";
  }
  if (path.includes("course") || href.includes("course")) {
    return "course_enquiry";
  }
  if (path === "/" || path.includes("decision")) {
    return "general_strategic_advisory";
  }
  return "general_whatsapp_enquiry";
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    oaiq?: (...args: unknown[]) => void;
  }
}

export default function WhatsAppConversionTracker() {
  const pathname = usePathname();
  useEffect(() => { captureCampaignAttribution(); }, [pathname]);
  useEffect(() => {
    const originals = new WeakMap<HTMLAnchorElement, string>();
    function sync(link: HTMLAnchorElement) {
      if (!isWhatsAppLink(link.href)) return;
      const url = new URL(link.href);
      const phone = url.hostname === "wa.me" ? url.pathname.slice(1) : url.searchParams.get("phone");
      if (!["wa.me", "api.whatsapp.com", "send"].includes(url.hostname) ||
          phone?.replace(/\D/g, "") !== "6589418791") return;
      const message = enquiryMessage(document.documentElement.lang.startsWith("en"));
      const existing = url.searchParams.get("text");
      // Preserve each service's localized draft and any enquiry details chosen by the visitor.
      // Only fill an empty draft or re-localize the generic default on a language switch.
      if (existing === message) return;
      if (existing?.trim() && existing !== enquiryMessage(true) && existing !== enquiryMessage(false)) return;
      if (!originals.has(link)) originals.set(link, inferServiceType(link));
      url.searchParams.set("text", message);
      link.href = url.href;
    }
    function scan(root: Element) {
      if (root instanceof HTMLAnchorElement) sync(root);
      root.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(sync);
    }
    scan(document.body);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.attributeName === "lang") scan(document.body);
        else if (record.target instanceof HTMLAnchorElement) sync(record.target);
        record.addedNodes.forEach(node => { if (node instanceof Element) scan(node); });
      }
    });
    observer.observe(document.documentElement, { subtree: true, childList: true, attributeFilter: ["href", "lang"] });
    const handleWhatsAppClick = (event: MouseEvent) => {
      captureCampaignAttribution();
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;

      if (!link || !isWhatsAppLink(link.href)) return;

      sync(link);
      const serviceType = originals.get(link) ?? inferServiceType(link);
      // Only approved, non-personal course dimensions may enter analytics.
      const level = link.dataset.courseLevelId;
      const placement = link.dataset.coursePlacement;
      const courseDimensions = serviceType === "course_enquiry" ? {
        ...(level && ["foundation", "intermediate", "advanced", "disciple"].includes(level) ? { course_level: level } : {}),
        ...(placement && ["hero", "learning_brief", "foundation_overview", "foundation_standard", "foundation_premium", "navigation"].includes(placement) ? { course_placement: placement } : {}),
        page_language: /^\/zh(?:\/|$)/.test(window.location.pathname) ? "zh" : "en",
      } : {};

      // Record a WhatsApp contact-intent conversion in OpenAI Ads.
      if (typeof window.oaiq === "function") {
        window.oaiq("measure", "lead_created", {
          type: "customer_action",
        });
      }

      if (typeof window.gtag === "function") {
        window.gtag("event", "whatsapp_click", {
          send_to: "G-D2Y8103TK2",
          service_type: serviceType,
          page_path: window.location.pathname,
          ...courseDimensions,
        });
      }

      const fireConversion = (callback?: () => void) => {
        if (typeof window.gtag !== "function") {
          callback?.();
          return;
        }

        window.gtag("event", "conversion", {
          send_to: WHATSAPP_CONVERSION_SEND_TO,
          event_category: "contact",
          event_label: serviceType,
          page_path: window.location.pathname,
          event_callback: callback,
          event_timeout: 1000,
        });
      };

      const opensNewContext =
        link.target === "_blank" ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0;

      if (opensNewContext) {
        fireConversion();
        return;
      }

      event.preventDefault();
      let didNavigate = false;
      const navigate = () => {
        if (didNavigate) return;
        didNavigate = true;
        window.location.href = link.href;
      };

      fireConversion(navigate);
      window.setTimeout(navigate, 1000);
    };

    document.addEventListener("click", handleWhatsAppClick, true);
    return () => { observer.disconnect(); document.removeEventListener("click", handleWhatsAppClick, true); };
  }, []);

  return null;
}
