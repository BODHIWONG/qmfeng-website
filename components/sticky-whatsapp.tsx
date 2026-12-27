"use client";
import { usePathname } from "next/navigation";

export default function StickyWhatsApp(){
  const english = /^\/en(?:\/|$)/.test(usePathname() || "");
  return <a href={"/liunian?src=web&lang="+(english?"en":"zh")} data-conversion="annual_bazi_enquiry" target="_blank" rel="noopener noreferrer" className="fixed bottom-4 left-4 right-4 z-40 flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-3 py-3 text-center text-sm font-semibold text-[#102A1A] shadow-lg md:hidden">{english?"WhatsApp · Annual BaZi consultation":"WhatsApp 年度八字咨询"} +65 8941 8791</a>;
}
