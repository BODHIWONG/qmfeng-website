"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

const offerings = [
  {
    service: "annual",
    tag: "annual_bazi_enquiry",
    price: "S$288",
    zh: {title:"2027 八字流年咨询", scope:"重点了解丁未年的年度趋势，梳理事业、财运、人际与当下关注点。"},
    en: {title:"2027 Annual BaZi Consultation", scope:"Explore the year ahead through traditional BaZi, with a focus on career, finances, relationships and your current concerns."},
  },
  {
    service: "detailed",
    tag: "bazi_detailed_enquiry",
    price: "S$488",
    zh: {title:"八字命理详批", scope:"系统认识个人命局格局、大运变化及长期人生方向。"},
    en: {title:"Detailed BaZi Consultation", scope:"A broader interpretation of your natal chart, major life cycles and longer-term direction."},
  },
  {
    service: "combined",
    tag: "bazi_qimen_enquiry",
    price: "S$698",
    zh: {title:"八字与奇门合参咨询", scope:"结合长期命理趋势与当下具体问题，探讨时机、选择及行动方向。"},
    en: {title:"Combined BaZi & Qimen Consultation", scope:"Combine long-term BaZi themes with Qimen Dunjia for a specific current question, timing and possible next steps."},
  },
] as const;

export default function BaziConsultationContent() {
  const { lang, t } = useLanguage();
  const localizeHref = useLocalizedHref();
  const [attribution, setAttribution] = useState("");
  const [source, setSource] = useState("web");
  useEffect(() => {
    const incoming = new URLSearchParams(window.location.search);
    const src = incoming.get("src");
    if (src && ["fb", "ig", "tt", "yt", "th", "xhs", "shop", "web", "bni", "google"].includes(src)) setSource(src);
    const next = new URLSearchParams();
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid"]) {
      const value = incoming.get(key);
      if (value) next.set(key, value.slice(0, 500));
    }
    setAttribution(next.toString());
  }, []);
  return (
    <div className="min-h-screen bg-[#F4EFE5] text-[#211D1B]">
      <Navbar />
      <main id="main-content" className="pb-16 pt-24 md:pt-32">
        <header className="bg-[#571C24] px-5 py-12 text-[#F4EFE5] md:px-8 md:py-16">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-semibold tracking-[.18em] text-[#E6C58D]">QIMEN STRATEGY FENG SHUI</p>
            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{t("新加坡八字命理咨询","BaZi Consultation in Singapore")}</h1>
            <p className="mt-4 max-w-3xl text-base leading-8">{t("从年度流年、完整命理到八字与奇门合参，选择适合自己实际需求的咨询。黄启明老师亲自咨询，提供中英文服务。","Choose the consultation that matches your needs, from an annual reading to a detailed natal chart or a combined BaZi and Qimen session. Consult with Huang Qiming in Mandarin or English.")}</p>
          </div>
        </header>
        <section aria-labelledby="bazi-compare-heading" className="mx-auto max-w-5xl px-5 pt-10 md:px-8">
          <h2 id="bazi-compare-heading" className="font-serif text-2xl font-semibold md:text-3xl">{t("比较三档咨询服务","Compare consultation options")}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {offerings.map((item) => {
              const content = lang === "en" ? item.en : item.zh;
              const href = "/liunian?src=" + source + "&lang=" + lang + "&service=" + item.service;
              return <article key={item.service} className="flex min-w-0 flex-col border border-[#C5A36A] bg-[#FFF9EF] p-6">
                <h3 className="font-serif text-xl font-semibold">{content.title}</h3>
                <p className="my-4 text-3xl font-semibold text-[#571C24]">{item.price}</p>
                <p className="flex-1 text-sm leading-7">{content.scope}</p>
                <a href={href} data-conversion={item.tag} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-between gap-2 bg-[#571C24] px-4 text-sm font-semibold text-[#FFF9EF] hover:bg-[#3D131A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#571C24]">{t("WhatsApp 预约","Book on WhatsApp")} <ArrowUpRight size={16} aria-hidden="true" /></a>
              </article>;
            })}
          </div>
          <p className="mt-6 text-sm leading-7">{t("以上为三项标准咨询的收费。预约前先确认服务范围与时间；如有其他需求将另行确认。传统命理分析供参考，不替代医疗、法律、财务等专业意见。","Prices shown are for the three standard consultations. We confirm scope and timing before booking; additional requirements are discussed separately. Traditional BaZi guidance does not replace medical, legal or financial advice.")}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href={localizeHref("/") + "?type=bazi" + (attribution ? "&" + attribution : "") + "#enquiry"} className="inline-flex min-h-12 items-center gap-2 border border-[#571C24] px-4 text-sm font-semibold text-[#571C24]"><MessageCircle size={16} aria-hidden="true" />{t("提交八字咨询申请","Request a BaZi consultation")}</Link>
            <Link href={localizeHref("/zodiac-2027")} className="inline-flex min-h-12 items-center gap-2 border-b border-[#571C24] text-sm font-semibold text-[#571C24]">{t("阅读2027十二生肖专题","Explore the 2027 Chinese zodiac")} →</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
