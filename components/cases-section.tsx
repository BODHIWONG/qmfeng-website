"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useLocalizedHref } from "@/hooks/use-localized-href";

export default function CasesSection(){
  const {t}=useLanguage();
  const localizeHref=useLocalizedHref();
  return (
    <section id="cases" className="bg-[#F5F2EC] text-[#202124] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-8 border-b border-[#B9A37A] pb-6 md:mb-12 md:pb-8">
          <p className="text-xs tracking-[0.24em] text-[#6B5A40]">{t("新加坡 · 精选案例","SELECTED CASES / SINGAPORE")}</p>
          <h2 className="mt-3 text-[28px] leading-tight text-balance sm:text-4xl md:text-5xl" style={{fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"}}>{t("真实案例，实战见证。","Real cases. Experience in practice.")}</h2>
          <p className="mt-4 max-w-2xl text-[15px] text-[#55534F] sm:text-base" style={{lineHeight:1.7}}>{t("从大型企业到本地中小企业，以真实项目呈现现场勘察、专业分析与风水布局的实战方法。","From large corporations to local SMEs, explore our practical approach through real projects, on-site assessment and tailored Feng Shui recommendations.")}</p>
        </header>
        <article data-leoch-case="" className="mb-9 border-b border-[#B9A37A] pb-8 md:pb-9">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#DAD6CE] md:aspect-auto md:h-[360px]">
            <Image src="/enterprise-4617.webp" alt={t("理士电池项目内部办公空间与动线实景","Leoch project office interior and circulation")} fill sizes="(max-width: 767px) calc(100vw - 48px), 1100px" className="object-cover object-[center_62%]" />
          </div>
          <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-6">
            <div>
              <p className="text-xs tracking-[0.12em] text-[#6B5A40]">{t("精选项目 / LEOCH","FEATURED PROJECT / LEOCH")}</p>
              <h3 className="mt-2 text-[24px] leading-snug text-balance sm:text-3xl md:text-4xl">{t("理士电池 · 企业空间规划","Leoch · Corporate Spatial Planning")}</h3>
            </div>
            <div>
              <p data-leoch-summary="" className="text-[15px] text-[#55534F] sm:text-base" style={{lineHeight:1.7}}>{t("黄启明老师实地勘察，从建筑外局到办公动线，提出风水与空间布局建议。","Huang Qiming assessed the site, from its surrounding environment to workplace circulation, and provided Feng Shui layout recommendations.")}</p>
              <ul data-leoch-tags="" aria-label={t("项目重点","Project focus")} className="mt-3 flex flex-wrap gap-x-2 gap-y-2 text-xs text-[#6B5A40]">
                {[t("外局环境","Built environment"),t("办公动线","Office circulation"),t("现场实勘","Site assessment")].map(tag=><li key={tag} className="inline-flex items-center gap-1.5 whitespace-nowrap"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#8E6F3E]" />{tag}</li>)}
              </ul>
              <Link href={localizeHref("/case-studies#leoch")} className="mt-4 inline-flex min-h-11 items-center gap-3 border-b border-[#B9A37A] pb-2 text-sm font-semibold text-[#571C24]">{t("阅读项目详情","Read the project")}<ArrowRight size={16} aria-hidden="true"/></Link>
            </div>
          </div>
        </article>
        <article className="border-b border-[#DAD6CE] pb-12">
          <header className="mb-6 md:mb-8">
            <p className="text-xs tracking-[0.2em] text-[#6B5A40]">{t("新加坡中小企业 · 商业空间", "COMMERCIAL SPACE · SINGAPORE SME")}</p>
            <h3 className="mt-3 text-[24px] leading-snug text-balance sm:text-3xl md:text-4xl">{t("商业空间与经营环境","Commercial space & business environment")}</h3>
          </header>
          <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <figure>
              <Image src="/images/office-panorama.jpg" alt={t("商业空间的商务接待与洽谈区实景","Commercial reception and discussion area")} width={1440} height={810} sizes="(max-width: 1023px) calc(100vw - 48px), (max-width: 1152px) 55vw, 615px" className="block h-auto w-full" />
              <figcaption className="mt-2 text-xs text-[#6B5A40]">{t("商业空间实景 · 场景展示","Commercial interior · Illustrative setting")}</figcaption>
            </figure>
            <div className="grid gap-5 lg:gap-6">
              <div><h4 className="text-xs tracking-widest text-[#6B5A40]">{t("项目背景","CONTEXT")}</h4><p className="mt-2 text-[15px] sm:text-base" style={{lineHeight:1.7}}>{t("一家新加坡中小企业面临应收账款回收及经营表现方面的挑战。","A Singapore SME faced challenges with outstanding receivables and business performance.")}</p></div>
              <div><h4 className="text-xs tracking-widest text-[#6B5A40]">{t("专业服务","ADVISORY")}</h4><p className="mt-2 text-[15px] sm:text-base" style={{lineHeight:1.7}}>{t("提供现场风水评估与空间布局调整建议。","On-site Feng Shui assessment and spatial layout recommendations.")}</p></div>
              <div><h4 className="text-xs tracking-widest text-[#6B5A40]">{t("客户反馈","CLIENT FEEDBACK")}</h4><p className="mt-2 text-[15px] sm:text-base" style={{lineHeight:1.7}}>{t("据客户反馈，风水布局调整后，部分应收账款陆续收回，企业经营状况较此前明显好转。","The client reported that, following the Feng Shui layout adjustments, some outstanding receivables were collected and business conditions improved noticeably.")}</p></div>
              <div><Link href={localizeHref("/case-studies#singapore-sme")} className="inline-flex min-h-11 items-center gap-3 border-b border-[#B9A37A] pb-2 text-sm font-semibold">{t("查看实战案例","View case study")}<ArrowRight size={16}/></Link></div>
            </div>
          </div>
        </article>
        <article className="mt-9 overflow-hidden border border-[#B9A37A]/40 border-l-4 border-l-[#B9A37A] bg-[#17372B] text-[#FFF9EF]">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-10 lg:p-10">
            <div>
              <p className="text-sm font-semibold text-[#E6C58D]">{t("新加坡办公室风水实战 · 客户反馈","Singapore office Feng Shui · Client feedback")}</p>
              <h3 className="mt-3 font-serif text-[24px] leading-snug text-balance sm:text-3xl lg:text-[2.75rem]">{t("办公室风水调整后，客户两次报喜","Office Feng Shui: two positive client updates")}</h3>
              <p className="mt-4 max-w-lg text-[15px] text-[#E6DED0] sm:text-base" style={{lineHeight:1.7}}>{t("黄启明老师结合奇门遁甲进行办公室风水动线调整。以下是老客户随后两次反馈的记录。","Huang Qiming assessed and adjusted an office layout using Qimen Feng Shui. Here are the client's two subsequent updates.")}</p>
              <Link href={t("/insights/singapore-office-feng-shui-eight-orders-case-zh","/insights/singapore-office-feng-shui-eight-orders-case")} className="mt-6 inline-flex min-h-11 items-center gap-2 bg-[#D9AF63] px-5 text-sm font-semibold text-[#14251C] transition-colors hover:bg-[#E6C58D]">{t("阅读完整实战案例","Read the full case")}<ArrowRight size={16}/></Link>
            </div>
            <ol className="grid gap-0 border-t border-[#B9A37A]/35 pt-2 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0" aria-label={t("项目与客户反馈时间轴","Project and client feedback timeline")}>
              {[
                {date:"2026-11-30",label:t("11月30日","30 Nov"),detail:t("现场风水动线调整","On-site Feng Shui layout adjustment")},
                {date:"2026-12-06",label:t("12月6日","6 Dec"),detail:t("客户首次报喜：4个大单","First client update: four major orders")},
                {date:"2026-12-17",label:t("12月17日","17 Dec"),detail:t("客户再次报喜：4个大单","Second client update: four major orders")}
              ].map((item,index)=>(
                <li key={item.date} className={"grid grid-cols-[5rem_1fr] items-start gap-4 py-4 sm:grid-cols-[6rem_1fr]"+(index>0?" border-t border-[#B9A37A]/25":"")}>
                  <time dateTime={item.date} className="font-serif text-lg font-medium leading-7 text-[#E6C58D] sm:text-xl">{item.label}</time>
                  <p className="leading-7 text-[#FFF9EF]">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </article>
        <p className="mt-6 text-sm leading-6 text-[#55534F]">{t("案例记录项目经历与客户反馈；经营成果受多种因素影响，不作未来业绩承诺。","Cases record project experience and client feedback; business outcomes depend on many factors and are not guarantees of future performance.")}</p>
        <Link href={localizeHref("/case-studies")} className="mt-6 inline-flex items-center gap-4 border-b border-[#B9A37A] py-3 text-sm font-semibold">{t("查看全部实战案例","View all case studies")}<ArrowRight size={16}/></Link>
      </div>
    </section>
  );
}
