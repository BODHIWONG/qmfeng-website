"use client";

import { LanguageProvider, useLanguage } from "@/contexts/language-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingActions from "@/components/floating-actions";
import Link from "next/link";
import Image from "next/image";
import { useLocalizedHref } from "@/hooks/use-localized-href";

function CaseStudiesContent() {
  const { t } = useLanguage();
  const localizeHref = useLocalizedHref();

  const studies = [
    {
      category: "Timing Alignment",
      title: "When Expansion Created More Friction Than Growth",
      zhTitle: "当扩张带来的不是增长，而是摩擦",
      situation:
        t("企业主推进扩张，但内部经营结构尚未稳定，投入增加反而带来更多压力。","A business owner was pushing expansion, but the internal operating structure was not yet stable. More effort created more pressure instead of momentum."),
      observation:
        t("问题不仅在执行层面，也涉及行动时机：扩张前需要先巩固内部基础。","The challenge was not simply execution. The deeper issue was timing mismatch: the business needed consolidation before expansion."),
      adjustment:
        t("建议将重点从快速扩张转向内部稳定、决策节奏与环境协调。","We shifted the strategic focus from aggressive growth to internal stabilisation, decision rhythm and environmental alignment."),
      result:
        t("案例叙述显示，客户明确了优先事项，减轻决策压力，并以更现实的节奏推进。","The client gained clearer priorities, reduced decision pressure and rebuilt momentum with a more realistic pace."),
    },
    {
      category: "Human Dynamics",
      title: "A Partnership That Looked Strong on Paper",
      zhTitle: "纸面上完美的合伙关系，为何开始内耗",
      situation:
        t("两位合伙人能力互补、协议明确，但压力下沟通日益困难。","Two partners had complementary skills and a clear agreement, yet communication became increasingly heavy under pressure."),
      observation:
        t("表面结构合理，但决策方式与压力应对存在差异。","The visible structure was correct, but the hidden decision styles and stress responses were misaligned."),
      adjustment:
        t("梳理人事关系、明确角色，并建议在进一步承诺前谨慎推进。","We mapped the human dynamics, clarified roles and advised a more cautious decision rhythm before deeper commitment."),
      result:
        t("案例叙述显示，客户避免了冲突进一步加深，并明确合作边界与预期。","The client avoided deeper conflict and approached the partnership with stronger boundaries and clearer expectations."),
    },
    {
      category: "Space Alignment",
      title: "Retail Space, Customer Flow and Environmental Friction",
      zhTitle: "零售空间、客户流动与环境摩擦",
      situation:
        t("零售空间已有产品及经营投入，但客户动线和转化表现不稳定。","A retail space had products and effort, but customer movement and conversion felt inconsistent."),
      observation:
        t("入口、陈列节奏与动线未能清晰引导顾客注意力。","The issue was environmental friction. The entrance, display rhythm and movement flow were not guiding attention clearly."),
      adjustment:
        t("优化布局及重点区域位置，使空间与顾客决策节点更协调。","We refined the layout, repositioned key areas and aligned the space with clearer customer decision points."),
      result:
        t("企业反馈顾客互动更稳定，店内动线感有所改善。","The business reported more stable customer interaction and a stronger sense of flow within the shop."),
    },
  ];

  return (
    <main id="main-content" className="bg-[var(--brand-paper)] text-[var(--brand-ink)]">
      <section className="bg-[var(--brand-forest)] px-5 pb-12 pt-28 text-[var(--brand-paper)] sm:px-8 md:pb-16 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl">{t("奇门遁甲与风水实战案例","Qimen and Feng Shui Case Studies")}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--brand-warm-white)] md:text-lg">{t("从企业经营、办公室与工厂风水，到职业选择与个人决策。通过真实项目记录与案例摘要，了解黄启明老师如何结合实际情况提供咨询与布局建议。","Explore commercial Feng Shui, workplace and factory layouts, career choices and personal decisions through project records and case summaries from Huang Qiming’s practice.")}</p>
          <nav aria-label={t("案例分类","Case categories")} className="mt-7 flex flex-wrap gap-3">
            {[[t("企业风水案例","Commercial Feng Shui"),"#commercial-cases"],[t("奇门决策案例","Decision advisory"),"#decision-cases"],[t("其他应用情境","Further applications"),"#case-summaries"]].map(([label,href])=><a key={href} href={href} className="inline-flex min-h-11 items-center border border-[var(--brand-gold)] px-4 py-2 text-sm font-semibold text-[var(--brand-gold-light)] hover:bg-[var(--brand-forest-panel)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{label} ↓</a>)}
          </nav>
        </div>
      </section>
      <section id="commercial-cases" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-12 sm:px-8 md:py-16">
        <header className="mb-8">
          <h2 className="font-serif text-3xl leading-tight md:text-5xl">{t("企业风水与经营空间","Commercial Feng Shui & Business Spaces")}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-[var(--brand-body)]">{t("办公室、企业总部与工厂的现场评估、布局建议及客户反馈。部分客户名称匿名处理。","On-site assessments, layout recommendations and client feedback across offices, headquarters and factories. Selected client identities are anonymised.")}</p>
        </header>
        <article className="mb-10 bg-[var(--brand-wine)] p-6 text-[var(--brand-warm-white)] md:p-10">
          <div className="grid min-w-0 gap-7 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-10">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[var(--brand-gold-light)]">{t("办公室风水实战 · 客户反馈 · 2026年12月","Office Feng Shui · Client Feedback · December 2026")}</p>
              <h3 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">{t("17天，两次报喜、八个大单","Eight Major Orders Reported in 17 Days")}</h3>
              <p className="mt-4 leading-7">{t("黄启明老师结合奇门遁甲调整老客户的办公室动线。客户随后两次反馈各接到四个大单。","Huang Qiming adjusted a returning client’s office layout using the traditional Qimen Feng Shui framework. The client later reported four major orders on each of two occasions.")}</p>
              <Link href={t("/insights/singapore-office-feng-shui-eight-orders-case-zh","/insights/singapore-office-feng-shui-eight-orders-case")} className="mt-6 inline-flex min-h-11 items-center bg-[var(--brand-gold)] px-5 py-3 text-sm font-semibold text-[var(--brand-ink)] hover:bg-[var(--brand-gold-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{t("阅读完整案例","Read the full case study")} →</Link>
            </div>
            <ol className="min-w-0 space-y-5 border-l border-[var(--brand-gold)] pl-5 md:pl-7" aria-label={t("项目与客户反馈时间轴","Project and client feedback timeline")}>
              {[[t("11月30日","30 Nov"),t("现场风水动线调整","On-site office layout adjustment")],[t("12月6日","6 Dec"),t("客户首次反馈：4个大单","First client update: four major orders")],[t("12月17日","17 Dec"),t("客户再次反馈：4个大单","Second client update: four major orders")]].map(([date,body])=><li key={date}><p className="font-serif text-xl text-[var(--brand-gold-light)]">{date}</p><p className="mt-1 text-sm leading-6">{body}</p></li>)}
            </ol>
          </div>
        </article>
        <article id="leoch" className="scroll-mt-28 border-t border-[var(--brand-champagne)] py-10 md:py-12">
          <header className="mb-8 grid gap-6 md:grid-cols-2 md:items-end">
            <div><p className="text-xs tracking-[0.22em] text-[#6B5A40]">LEOCH · CORPORATE SPACE</p><h3 className="mt-5 text-4xl leading-tight md:text-5xl">{t("理士电池 · 企业风水与空间规划","Leoch · Corporate Feng Shui & Spatial Planning")}</h3></div>
            <p className="leading-7 text-[#454440]">{t("以实际现场为基础，从周边建筑环境到内部办公空间，提供企业风水评估与空间规划建议。","An on-site corporate Feng Shui engagement, considering the surrounding built environment and interior workplace layout.")}</p>
          </header>
          <div className="grid gap-6 sm:grid-cols-2">
            <figure><div className="relative aspect-video overflow-hidden bg-[#DAD6CE]"><Image src="/enterprise-4616.webp" alt={t("理士电池项目外部环境","Leoch project exterior environment")} fill sizes="(max-width: 639px) 100vw, 50vw" className="object-cover" /></div><figcaption className="mt-3 text-xs tracking-wide text-[#6B5A40]">{t("建筑及周边环境","Built environment")}</figcaption></figure>
            <figure><div className="relative aspect-video overflow-hidden bg-[#DAD6CE]"><Image src="/enterprise-4619.webp" alt={t("理士电池项目内部空间","Leoch project interior space")} fill sizes="(max-width: 639px) 100vw, 50vw" className="object-cover" /></div><figcaption className="mt-3 text-xs tracking-wide text-[#6B5A40]">{t("内部办公空间","Workplace interior")}</figcaption></figure>
          </div>
          <div className="mt-9 grid gap-8 border-t border-[#DAD6CE] pt-8 sm:grid-cols-3">
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("外部环境","EXTERNAL ENVIRONMENT")}</h4><p className="mt-3 leading-7">{t("观察建筑形态与周边空间关系。","Consider the building form and its surrounding spatial relationships.")}</p></div>
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("内部空间","INTERIOR SPACE")}</h4><p className="mt-3 leading-7">{t("审视办公环境及内部空间格局。","Review workplace conditions and interior spatial configuration.")}</p></div>
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("专业服务","ADVISORY")}</h4><p className="mt-3 leading-7">{t("结合现场观察提出风水与布局建议。","Provide Feng Shui and spatial recommendations informed by site observations.")}</p></div>
          </div>
        </article>
        <article id="singapore-sme" className="scroll-mt-28 border-t border-[var(--brand-champagne)] py-10 md:py-12">
          <div className="grid min-w-0 gap-8 md:grid-cols-2 md:items-start md:gap-12">
            <figure className="min-w-0">
              <div className="relative aspect-video overflow-hidden bg-[var(--brand-stone)]">
                <Image src="/sme-layout-plants.webp" alt={t("新加坡工厂风水项目现场的植物布局","Plant arrangement at a Singapore factory Feng Shui project")} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-[var(--brand-bronze)]">{t("项目现场 · 植物布局","Project photography · Plant arrangement")}</figcaption>
            </figure>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-widest text-[var(--brand-bronze)]">{t("企业风水 · 新加坡 · 2026年9月","COMMERCIAL FENG SHUI · SINGAPORE · SEPTEMBER 2026")}</p>
              <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">{t("工厂经营遇到卡点：风水布局与回款反馈","Factory Feng Shui: Business Challenges and Client Feedback")}</h2>
              <dl className="mt-6 space-y-4 border-y border-[var(--brand-stone)] py-5">
                <div><dt className="text-sm font-semibold text-[var(--brand-bronze)]">{t("客户背景","Business challenge")}</dt><dd className="mt-1 leading-7 text-[var(--brand-body)]">{t("经营遇到瓶颈，应收账款回收面临压力。","The business faced operational challenges and outstanding receivables.")}</dd></div>
                <div><dt className="text-sm font-semibold text-[var(--brand-bronze)]">{t("专业服务","Advisory")}</dt><dd className="mt-1 leading-7 text-[var(--brand-body)]">{t("结合奇门遁甲与现场风水评估，提出空间布局调整建议。","An on-site Feng Shui assessment informed spatial recommendations using the traditional Qimen Dunjia framework.")}</dd></div>
                <div><dt className="text-sm font-semibold text-[var(--brand-bronze)]">{t("客户反馈","Client feedback")}</dt><dd className="mt-1 leading-7 text-[var(--brand-body)]">{t("约一个月后，客户反馈经营状况有所改善，账款陆续收回。","About a month later, the client reported improved business activity and recovery of outstanding payments.")}</dd></div>
              </dl>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href={t("/insights/singapore-factory-commercial-feng-shui-case-study-zh","/insights/singapore-factory-commercial-feng-shui-case-study")} className="inline-flex min-h-11 items-center break-words bg-[var(--brand-forest)] px-5 py-3 text-sm font-semibold text-[var(--brand-warm-white)] hover:bg-[var(--brand-forest-panel)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{t("阅读完整案例","Read the full case study")} →</Link>
                <Link href={localizeHref("/commercial-feng-shui")} className="inline-flex min-h-11 items-center border-b border-[var(--brand-bronze)] text-sm font-semibold text-[var(--brand-bronze)]">{t("了解企业风水服务","Explore commercial Feng Shui")} →</Link>
              </div>
            </div>
          </div>
        </article>
        <p className="border-t border-[var(--brand-stone)] pt-5 text-sm leading-6 text-[var(--brand-body)]">{t("以上为项目记录及客户反馈，个案结果不代表未来表现。","These are project records and client feedback; individual outcomes do not guarantee future results.")}</p>
      </section>
      <section id="decision-cases" className="scroll-mt-28 border-y border-[var(--brand-stone)] bg-[#EDE9E0] px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <header className="mb-7"><h2 className="font-serif text-3xl leading-tight md:text-5xl">{t("奇门遁甲决策咨询案例","Qimen Dunjia Decision Advisory Cases")}</h2><p className="mt-3 max-w-3xl leading-7 text-[var(--brand-body)]">{t("面对工作去留、事业发展等重要选择，了解案例中的问题、分析与行动建议。","Explore the questions, analysis and recommendations behind career changes and other important decisions.")}</p></header>
          <div className="grid gap-5 md:grid-cols-2">
          <Link href={t("/insights/singapore-qimen-career-consultation-job-search-2027-zh","/insights/singapore-qimen-career-consultation-job-search-2027")} className="flex min-w-0 flex-col border border-[var(--brand-stone)] bg-[#FDFBF7] p-6 transition-colors hover:border-[var(--brand-bronze)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:p-8">
            <span className="text-sm text-[var(--brand-bronze)]">{t("求职与职业方向 · 2026年12月","JOB SEARCH & CAREER DIRECTION · DECEMBER 2026")}</span>
            <h2 className="my-4 font-serif text-2xl leading-snug md:text-3xl">{t("失业两个月，下一份工作何时出现？","Unemployed for two months: when might the next job appear?")}</h2>
            <p className="leading-7 text-[var(--brand-body)]">{t("一位女性通过奇门遁甲了解2027年求职机会、传媒与IT管理方向，以及未来岗位可能带来的压力。","A client sought a Qimen Dunjia perspective on 2027 job opportunities, media and IT management roles, and the pressures a new job might bring.")}</p>
            <span className="mt-auto inline-block pt-5 font-semibold text-[var(--brand-bronze)]">{t("阅读实战案例","Read the case")} →</span>
          </Link>
          <Link href={localizeHref("/case-studies/stay-or-change-jobs")} className="flex min-w-0 flex-col border border-[var(--brand-stone)] bg-[#FDFBF7] p-6 transition-colors hover:border-[var(--brand-bronze)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:p-8">
            <span className="text-sm text-[var(--brand-bronze)]">{t("职业选择 · 新加坡","CAREER DECISIONS · SINGAPORE")}</span>
            <h2 className="my-4 font-serif text-2xl leading-snug md:text-3xl">{t("在一家公司工作了十多年，该走还是该留？","After a decade with one employer, should I stay or move on?")}</h2>
            <p className="leading-7 text-[var(--brand-body)]">{t("同一天，两位客户带来了同一个问题。新工作更有前途吗？留下来就一定更稳吗？","Two clients, one question. Would a new job offer more room to grow, and is staying really safer?")}</p>
            <span className="mt-auto inline-block pt-5 font-semibold text-[var(--brand-bronze)]">{t("阅读案例","Read the case")} →</span>
          </Link>
          </div>
          <Link href={localizeHref("/personal-advisory")} className="mt-6 inline-flex min-h-11 items-center border-b border-[var(--brand-bronze)] font-semibold text-[var(--brand-bronze)]">{t("了解奇门遁甲咨询","Explore Qimen Dunjia consultations")} →</Link>
        </div>
      </section>
      <section id="case-summaries" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-12 sm:px-8 md:py-16">
        <header className="mb-8"><h2 className="font-serif text-3xl leading-tight md:text-4xl">{t("更多商业与空间应用情境","Further Business & Space Applications")}</h2><p className="mt-3 leading-7 text-[var(--brand-body)]">{t("精选案例摘要：扩张节奏、合伙关系与零售空间。","Case summaries covering expansion, partnerships and retail spaces.")}</p></header>
        <div className="grid gap-5 lg:grid-cols-3">
          {studies.map(study=>(
            <article key={study.title} className="min-w-0 border border-[var(--brand-stone)] bg-[#FDFBF7] p-6">
              <h3 className="font-serif text-2xl leading-snug">{t(study.zhTitle,study.title)}</h3>
              <p className="mt-4 leading-7 text-[var(--brand-body)]">{study.situation}</p>
              <details className="mt-5 border-t border-[var(--brand-stone)] pt-4">
                <summary className="min-h-11 cursor-pointer font-semibold leading-7 text-[var(--brand-bronze)]">{t("展开案例摘要","Read case summary")}</summary>
                <dl className="mt-3 space-y-4">
                  {[[t("战略观察","Strategic observation"),study.observation],[t("调整方向","Adjustment"),study.adjustment],[t("案例反馈摘要","Reported outcome"),study.result]].map(([label,value])=><div key={label}><dt className="text-sm font-semibold text-[var(--brand-bronze)]">{label}</dt><dd className="mt-1 leading-7 text-[var(--brand-body)]">{value}</dd></div>)}
                </dl>
              </details>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--brand-stone)] py-6">
          <div><h3 className="font-serif text-2xl">{t("探索更多案例与深度文章","Explore More Cases and Articles")}</h3><p className="mt-2 leading-7 text-[var(--brand-body)]">{t("商业决策、职业选择、合作关系与风水实践。","Business decisions, career choices, partnerships and Feng Shui practice.")}</p></div>
          <Link href={localizeHref("/insights")} className="inline-flex min-h-11 items-center border border-[var(--brand-bronze)] px-5 py-2 font-semibold text-[var(--brand-bronze)]">{t("查看案例与博客","Browse cases and articles")} →</Link>
        </div>
      </section>
      <section className="bg-[var(--brand-forest)] px-5 py-12 text-[var(--brand-paper)] sm:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-3xl font-serif text-3xl leading-tight md:text-5xl">{t("你是否也遇到了类似的经营或决策卡点？","Facing a Similar Business or Decision Challenge?")}</h2>
          <p className="mt-4 max-w-2xl leading-7">{t("告诉黄启明老师你现在的情况，先了解需求，再确认适合的咨询方式与费用。","Share your situation with Huang Qiming, then confirm the appropriate advisory scope and fees.")}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href={"https://wa.me/6589418791?text="+encodeURIComponent(t("黄老师您好，我通过官网实战案例页面了解到启明遁甲，想咨询我的实际情况。","Hello Master Qiming, I found Qiming Dunjia through your website case studies and would like to discuss my situation."))} target="_blank" rel="noopener noreferrer" data-conversion="enquiry_whatsapp" className="inline-flex min-h-12 items-center bg-[var(--brand-gold)] px-6 py-3 text-sm font-semibold text-[var(--brand-ink)] hover:bg-[var(--brand-gold-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{t("WhatsApp 预约咨询","Book a consultation via WhatsApp")} →</a>
            <Link href={localizeHref("/contact")} className="inline-flex min-h-12 items-center border border-[var(--brand-gold)] px-6 py-3 text-sm font-semibold text-[var(--brand-gold-light)]">{t("其他联系方式","Other contact options")} →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function CaseStudiesPage() {
  return (
    <LanguageProvider>
      <Navbar />
      <CaseStudiesContent />
      <Footer />
      <FloatingActions />
    </LanguageProvider>
  );
}
