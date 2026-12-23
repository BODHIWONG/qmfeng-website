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
    <main className="bg-[#F5F2EC] text-[#202124]">
      <section className="bg-[var(--brand-forest)] text-[var(--brand-paper)] px-6 pb-24 pt-32 md:pb-36 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.28em] text-[#C9B58D]">QIMING DUNJIA / SELECTED CASES</p>
          <h1 className="mt-8 max-w-4xl text-5xl leading-tight md:text-7xl" style={{fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"}}>{t("奇门遁甲与风水实战案例","Qimen and Feng Shui case studies")}</h1>
          <Link href={t("/insights/singapore-qimen-career-consultation-job-search-2027-zh","/insights/singapore-qimen-career-consultation-job-search-2027")} className="mt-8 block max-w-3xl border-t border-[#B9A37A] pt-6">
            <span className="text-sm text-[#E2C48A]">{t("求职与职业方向 · 2026年12月","JOB SEARCH & CAREER DIRECTION · DECEMBER 2026")}</span>
            <h2 className="my-4 font-serif text-2xl md:text-3xl">{t("失业两个月，下一份工作何时出现？","Unemployed for two months: when might the next job appear?")}</h2>
            <p className="leading-7">{t("一位女性通过奇门遁甲了解2027年求职机会、传媒与IT管理方向，以及未来岗位可能带来的压力。","A client sought a Qimen Dunjia perspective on 2027 job opportunities, media and IT management roles, and the pressures a new job might bring.")}</p>
            <span className="mt-4 inline-block text-[#E2C48A]">{t("阅读实战案例","Read the case")} →</span>
          </Link>
          <Link href={localizeHref("/case-studies/stay-or-change-jobs")} className="mt-8 block max-w-3xl border-t border-[#B9A37A] pt-6">
            <span className="text-sm text-[#E2C48A]">{t("职业选择 · 新加坡","CAREER DECISIONS · SINGAPORE")}</span>
            <h2 className="my-4 font-serif text-2xl md:text-3xl">{t("在一家公司工作了十多年，该走还是该留？","After a decade with one employer, should I stay or move on?")}</h2>
            <p className="leading-7">{t("同一天，两位客户带来了同一个问题。新工作更有前途吗？留下来就一定更稳吗？","Two clients, one question. Would a new job offer more room to grow, and is staying really safer?")}</p>
            <span className="mt-4 inline-block text-[#E2C48A]">{t("阅读案例","Read the case")} →</span>
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-28">
        <p className="mb-10 max-w-3xl text-sm leading-7 text-[#55534F]">{t("以下为项目现场记录及案例叙述，部分客户名称匿名处理。相关结果不构成未来表现的保证。","Project photography and case narratives, with selected client identities anonymised. Outcomes do not guarantee future performance.")}</p>
        <article id="leoch" className="scroll-mt-28 border-t border-[#B9A37A] pb-16 pt-12 md:pt-16">
          <header className="mb-8 grid gap-6 md:grid-cols-2 md:items-end">
            <div><p className="text-xs tracking-[0.22em] text-[#6B5A40]">01 / LEOCH · CORPORATE SPACE</p><h3 className="mt-5 text-4xl leading-tight md:text-5xl">{t("理士电池 · 企业风水与空间规划","Leoch · Corporate Feng Shui & Spatial Planning")}</h3></div>
            <p className="leading-7 text-[#454440]">{t("以实际现场为基础，从周边建筑环境到内部办公空间，提供企业风水评估与空间规划建议。","An on-site corporate Feng Shui engagement, considering the surrounding built environment and interior workplace layout.")}</p>
          </header>
          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
            <figure><div className="relative aspect-[4/3] overflow-hidden bg-[#DAD6CE]"><Image src="/enterprise-4616.webp" alt={t("理士电池项目外部环境","Leoch project exterior environment")} fill sizes="(max-width: 767px) 100vw, 55vw" className="object-cover" /></div><figcaption className="mt-3 text-xs tracking-wide text-[#6B5A40]">{t("01 · 建筑及周边环境","01 · Built environment")}</figcaption></figure>
            <figure><div className="relative aspect-[4/3] overflow-hidden bg-[#DAD6CE]"><Image src="/enterprise-4619.webp" alt={t("理士电池项目内部空间","Leoch project interior space")} fill sizes="(max-width: 767px) 100vw, 40vw" className="object-cover" /></div><figcaption className="mt-3 text-xs tracking-wide text-[#6B5A40]">{t("02 · 内部办公空间","02 · Workplace interior")}</figcaption></figure>
          </div>
          <div className="mt-9 grid gap-8 border-t border-[#DAD6CE] pt-8 sm:grid-cols-3">
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("外部环境","EXTERNAL ENVIRONMENT")}</h4><p className="mt-3 leading-7">{t("观察建筑形态与周边空间关系。","Consider the building form and its surrounding spatial relationships.")}</p></div>
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("内部空间","INTERIOR SPACE")}</h4><p className="mt-3 leading-7">{t("审视办公环境及内部空间格局。","Review workplace conditions and interior spatial configuration.")}</p></div>
            <div><h4 className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("专业服务","ADVISORY")}</h4><p className="mt-3 leading-7">{t("结合现场观察提出风水与布局建议。","Provide Feng Shui and spatial recommendations informed by site observations.")}</p></div>
          </div>
        </article>
        <div className="mb-10 border border-[#B9A37A] bg-[#FDFBF7] p-6"><h2 className="text-2xl font-bold">{t("奇门遁甲实战案例与深度分析","Qimen Dunjia Cases & In-depth Analysis")}</h2><p className="mt-3 leading-7">{t("阅读完整案例库，了解商业决策、事业选择、合作关系及风水实践。","Explore the complete library of business decisions, career choices, partnerships and Feng Shui cases.")}</p><Link href={localizeHref("/insights")} className="mt-4 inline-flex border-b border-[#6B5A40] pb-1 font-semibold text-[#6B5A40]">{t("查看全部案例与博客","Browse all cases and articles")}</Link></div>
        <article className="border-t border-[#B9A37A] py-12">
          <p className="text-xs font-semibold tracking-widest text-[#6B5A40]">{t("办公室风水实战 · 2026年12月","OFFICE FENG SHUI · DECEMBER 2026")}</p>
          <h2 className="mt-4 max-w-4xl font-serif text-3xl font-semibold md:text-4xl">{t("17天，两次报喜、八个大单","Eight major orders reported in 17 days")}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#454440]">{t("11月30日，黄启明老师结合奇门遁甲调整老客户的办公室动线。12月6日与17日，客户先后反馈各接到四个大单。本文记录现场分析与客户反馈。","On 30 November, Huang Qiming adjusted a returning client's office layout using the traditional Qimen Feng Shui framework. The client reported four major orders on 6 December and four more on 17 December. Read the account of the site assessment and client feedback.")}</p>
          <Link href={t("/insights/singapore-office-feng-shui-eight-orders-case-zh","/insights/singapore-office-feng-shui-eight-orders-case")} className="mt-5 inline-flex border-b border-[#6B5A40] pb-1 font-semibold text-[#6B5A40]">{t("阅读完整案例","Read the full case study")} →</Link>
        </article>
        <article id="singapore-sme" className="scroll-mt-28 border-t border-[var(--brand-champagne)] py-12 md:py-16">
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
        {studies.map((study,index)=>(
          <article key={study.title} className="scroll-mt-28 grid gap-8 border-t border-[#B9A37A] py-12 md:grid-cols-[1fr_1.5fr] md:items-start md:gap-12 md:py-14">
            <header>
              <p className="text-xs tracking-[0.22em] text-[#6B5A40]">{String(index+3).padStart(2,"0")} / {study.category}</p>
              <h3 className="mt-6 text-3xl leading-tight md:text-4xl" style={{fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"}}>{t(study.zhTitle,study.title)}</h3>
            </header>
            <div className="grid content-start gap-x-8 gap-y-6 sm:grid-cols-2">
              {[[t("情境","Situation"),study.situation],[t("战略观察","Strategic observation"),study.observation],[t("调整方向","Adjustment"),study.adjustment],[t("案例叙述中的结果","Reported outcome"),study.result]].map(([label,value])=>(
                <div key={label}><h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B5A40]">{label}</h4><p className="mt-3 text-base leading-7 text-[#454440]">{value}</p></div>
              ))}
            </div>
          </article>
        ))}
      </section>
      <section className="bg-[var(--brand-wine)] px-6 py-20 text-[var(--brand-paper)]">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.24em] text-[#C9B58D]">REALITY × QIMEN</p>
          <h2 className="mt-5 max-w-3xl text-3xl leading-tight md:text-5xl">{t("从另一个角度审视重要决策。","Consider important decisions from another perspective.")}</h2>
          <Link href={localizeHref("/contact")} className="mt-8 inline-flex border border-[#B9A37A] px-6 py-4 text-sm transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2">{t("预约私人咨询","Private consultation")}</Link>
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
