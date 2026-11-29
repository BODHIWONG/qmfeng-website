"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function CasesSection(){
  const {t}=useLanguage();
  const localizeHref=useLocalizedHref();
  return (
    <section id="cases" className="bg-[#F5F2EC] text-[#202124] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-12 border-b border-[#B9A37A] pb-8">
          <p className="text-xs tracking-[0.24em] text-[#756344]">SELECTED CASES / SINGAPORE</p>
          <h2 className="mt-5 text-4xl md:text-6xl" style={{fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"}}>{t("战略实践档案","The Strategic Archive")}</h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#55534F]">{t("从实际经营情境出发，记录专业服务过程与客户反馈。","Real business contexts, advisory practice and client-reported outcomes.")}</p>
        </header>
        <article className="grid gap-8 border-b border-[#DAD6CE] pb-12 md:grid-cols-[0.85fr_1.15fr]">
          <div className="flex min-h-[260px] flex-col justify-between bg-[#202124] p-8 text-[#F5F2EC] md:p-12">
            <p className="text-xs tracking-[0.2em] text-[#C9B58D]">01 / COMMERCIAL SPACE</p>
            <div><p className="text-xs tracking-widest text-[#C9B58D]">SINGAPORE · SME</p><h3 className="mt-4 text-3xl leading-tight md:text-4xl">{t("商业空间与经营环境","Commercial space & business environment")}</h3></div>
          </div>
          <div className="grid content-center gap-6">
            <div><h4 className="text-xs tracking-widest text-[#756344]">{t("项目背景","CONTEXT")}</h4><p className="mt-2 leading-7">{t("一家新加坡中小企业面临应收账款回收及经营表现方面的挑战。","A Singapore SME faced challenges with outstanding receivables and business performance.")}</p></div>
            <div><h4 className="text-xs tracking-widest text-[#756344]">{t("专业服务","ADVISORY")}</h4><p className="mt-2 leading-7">{t("提供现场风水评估与空间布局调整建议。","On-site Feng Shui assessment and spatial layout recommendations.")}</p></div>
            <div><h4 className="text-xs tracking-widest text-[#756344]">{t("客户反馈","CLIENT FEEDBACK")}</h4><p className="mt-2 leading-7">{t("客户反馈部分应收款项得到回收，经营活动较此前有所改善。","The client reported recovery of outstanding payments and improved business activity.")}</p><p className="mt-3 text-xs leading-5 text-[#55534F]">{t("以上为客户反馈，未经独立核实，不代表因果关系或未来结果保证。","Client-reported outcomes, not independently verified; no causal relationship or future results are guaranteed.")}</p></div>
          </div>
        </article>
        <Link href={localizeHref("/case-studies")} className="mt-9 inline-flex items-center gap-4 border-b border-[#B9A37A] py-3 text-sm font-semibold">{t("探索更多案例","Explore the archive")}<ArrowRight size={16}/></Link>
      </div>
    </section>
  );
}
