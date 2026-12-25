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
      category: "Career \u00b7 Qimen Decision",
      title: "Career Turning Point: Her Boss Became Her Benefactor",
      zhTitle: "\u804c\u573a\u8f6c\u673a\uff1a\u8001\u677f\u6210\u8d35\u4eba\uff0c\u4e13\u5f00Party\u5f15\u5ba2",
      situation:
        t("8\u6708\u5e95\uff0c\u4e00\u4f4d\u5973\u58eb\u5de5\u4f5c\u538b\u529b\u5927\u3001\u7126\u8651\u4e0d\u5b89\uff0c\u4e0d\u786e\u5b9a\u662f\u7559\u5728\u73b0\u6709\u516c\u53f8\uff0c\u8fd8\u662f\u5e94\u8be5\u53e6\u5bfb\u65b0\u5de5\u4f5c\u3002","In late August, a woman under heavy work pressure and anxiety could not decide whether to stay at her company or look for a new job."),
      observation:
        t("\u9ec4\u542f\u660e\u8001\u5e08\u4ee5\u5947\u95e8\u76d8\u9762\u5bdf\u770b\uff1a\u5979\u7684\u5de5\u4f5c\u5927\u6982\u57289\u67087\u65e5\u540e\u8fce\u6765\u8f6c\u673a\uff0c\u800c\u5979\u7684\u8001\u677f\u6b63\u662f\u5979\u7684\u8d35\u4eba\u3002","Reading the Qimen chart, Master Huang saw her work turning around after 7 September — and her boss was her benefactor."),
      adjustment:
        t("\u5efa\u8bae\u5979\u5148\u5b89\u5fc3\u7559\u4e0b\u3001\u7a33\u4f4f\u5c40\u9762\uff0c\u7b49\u8f6c\u673a\u5230\u6765\u518d\u987a\u52bf\u53d1\u529b\uff0c\u800c\u4e0d\u662f\u5728\u7126\u8651\u4e2d\u8f9e\u804c\u3002","She was advised to stay, steady the situation, and act when the turning point arrived, rather than resigning in anxiety."),
      result:
        t("\u5ba2\u6237\u53cd\u9988\uff1a9\u670817\u65e5\uff0c\u8001\u677f\u4e13\u4e3a\u5979\u5f00\u4e86\u4e00\u4e2a\u6d3e\u5bf9\uff0c\u9080\u8bf7\u4e86\u5f88\u591a\u6f5c\u5728\u987e\u5ba2\uff0c\u4e3a\u5979\u7684\u5de5\u4f5c\u6253\u5f00\u65b0\u5c40\u9762\u3002\u771f\u5b9e\u6848\u4f8b\uff0c\u7ed3\u679c\u56e0\u4eba\u800c\u5f02\uff0c\u4e0d\u4f5c\u6548\u679c\u4fdd\u8bc1\u3002","Client feedback: on 17 September her boss held a party specially for her, inviting many potential customers and opening a new chapter in her work. A real case; results vary by individual and are not guaranteed."),
    },

    {
      category: "Education · Wen Chang",
      title: "Twins' PSLE: From 16/15 in Prelims to 10/13",
      zhTitle: "双胞胎小六会考：预考16/15分，会考10/13分",
      situation:
        t("9月初，一位双胞胎妈妈求助：孩子小六会考预考成绩不理想，一个16分、一个15分（AL分越低越好），时间紧迫。","In early September, a mother of twins sought help: her children's PSLE prelim scores were 16 and 15 (lower AL is better), with little time left."),
      observation:
        t("黄启明老师以奇门局择时，选定9月9日吉时上门，结合孩子情况察看居家布局与文昌位。","Master Huang used a Qimen chart to select an auspicious time on 9 September, then assessed the home layout and the children's Wen Chang (study) positions."),
      adjustment:
        t("按择定吉时调整风水布局与文昌位，为孩子营造更安定、专注的学习环境。","At the selected time, the home Feng Shui layout and Wen Chang positions were adjusted to support a calmer, more focused study environment."),
      result:
        t("客户反馈：小六会考成绩公布，一个10分、一个13分。真实案例，结果因人而异，不作效果保证。","Client feedback: PSLE results came in at 10 and 13. A real case; results vary by individual and are not guaranteed."),
    },
    { category: "Commercial Space · Singapore", title: "Commercial Space & Business Environment", zhTitle: "新加坡中小企业商业空间规划", situation: t("一家新加坡中小企业面临应收账款回收及经营表现方面的挑战。","A Singapore SME faced challenges with outstanding receivables and business performance."), observation: t("从实际经营环境出发进行现场风水评估。","The advisory included an on-site Feng Shui assessment of the business environment."), adjustment: t("提供空间布局调整建议。","Spatial layout recommendations were provided."), result: t("客户反馈应收款项得到回收，经营活动有所改善。","The client reported recovery of outstanding payments and improved business activity.") },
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
      <section className="bg-[#202124] text-[#F5F2EC] px-6 pb-24 pt-32 md:pb-36 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.28em] text-[#C9B58D]">QIMEN STRATEGY FENG SHUI / SELECTED CASES</p>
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
          <h2 className="mt-4 max-w-4xl font-serif text-3xl font-semibold md:text-4xl">{t("办公室调整后客户反馈案例","Client feedback after office layout adjustment")}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#454440]">{t("11月30日，黄启明老师结合奇门遁甲调整老客户的办公室动线。12月6日与17日，客户先后反馈各接到四个大单。本文记录现场分析与客户反馈。","On 30 November, Huang Qiming adjusted a returning client's office layout using the traditional Qimen Feng Shui framework. The client reported four major orders on 6 December and four more on 17 December. Read the account of the site assessment and client feedback.")}</p>
          <Link href={t("/insights/singapore-office-feng-shui-eight-orders-case-zh","/insights/singapore-office-feng-shui-eight-orders-case")} className="mt-5 inline-flex border-b border-[#6B5A40] pb-1 font-semibold text-[#6B5A40]">{t("阅读完整案例","Read the full case study")} →</Link>
        </article>
        <article className="grid gap-6 border-t border-[#B9A37A] py-12 md:grid-cols-2"><figure><Image src="/sme-layout-plants.webp" alt={t("新加坡企业风水现场植物布局","Singapore commercial Feng Shui project plant arrangement")} width={1280} height={720} className="h-auto w-full" /></figure><div><p className="text-xs tracking-widest text-[#6B5A40]">COMMERCIAL FENG SHUI · SINGAPORE</p><h2 className="mt-4 text-3xl font-bold">{t("工厂风水实战：生意好转与回款反馈","Factory Feng Shui: Client Feedback After One Month")}</h2><p className="mt-4 leading-7">{t("2026年9月，结合奇门遁甲与现场风水调整，客户约一个月后反馈经营好转、账款陆续收回。","Following a September 2026 Qimen Dunjia and Feng Shui consultation, the owner reported improved business and incoming payments about a month later.")}</p><Link href={t("/insights/singapore-factory-commercial-feng-shui-case-study-zh","/insights/singapore-factory-commercial-feng-shui-case-study")} className="mt-5 inline-flex border-b border-[#6B5A40] pb-1 font-semibold">{t("阅读完整案例","Read the full case study")} →</Link></div></article>
        {studies.map((study,index)=>(
          <article id={index===0?"singapore-sme":undefined} key={study.title} className="scroll-mt-28 grid gap-8 border-t border-[#B9A37A] py-12 md:grid-cols-[1fr_1.5fr] md:gap-16 md:py-20">
            <header>
              <p className="text-xs tracking-[0.22em] text-[#6B5A40]">{String(index+2).padStart(2,"0")} / {study.category}</p>
              <h3 className="mt-6 text-3xl leading-tight md:text-4xl" style={{fontFamily:"var(--font-cormorant), var(--font-noto-serif), serif"}}>{t(study.zhTitle,study.title)}</h3>
              {index===0 && <figure className="mt-6"><div className="relative aspect-video overflow-hidden bg-[#DAD6CE]"><Image src="/sme-layout-plants.webp" alt={t("新加坡中小企业植物风水布局","Plant arrangement at a Singapore SME Feng Shui project")} fill sizes="(max-width: 767px) 100vw, 40vw" className="object-cover" /></div><figcaption className="mt-3 text-xs text-[#6B5A40]">{t("真实项目现场 · 植物布局","Project photography · Plant arrangement")}</figcaption></figure>}
            </header>
            <div className="grid gap-8 sm:grid-cols-2">
              {[[t("情境","Situation"),study.situation],[t("战略观察","Strategic observation"),study.observation],[t("调整方向","Adjustment"),study.adjustment],[t("案例叙述中的结果","Reported outcome"),study.result]].map(([label,value])=>(
                <div key={label}><h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B5A40]">{label}</h4><p className="mt-3 text-base leading-7 text-[#454440]">{value}</p></div>
              ))}
            </div>
          </article>
        ))}
      </section>
      <section className="bg-[#202124] px-6 py-20 text-[#F5F2EC]">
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
