"use client";

import { LanguageProvider, useLanguage } from "@/contexts/language-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { spaceEnergyBlogPosts } from "@/lib/space-energy-blog-posts";
import { executiveWellnessPosts } from "@/lib/executive-wellness-posts";
import { insightPosts } from "@/lib/insights-data";
import { qimenDiagnosticPosts } from "@/lib/qimen-diagnostic-posts";
import { qimenCaseLibraryPosts } from "@/lib/qimen-case-library-posts";
import { qimenSingaporeBilingualPosts } from "@/lib/qimen-singapore-bilingual-posts";
import { qimenDunJiaFoundationPosts } from "@/lib/qimen-dun-jia-foundation-post";
import { qimenSingaporeSeoPosts } from "@/lib/qimen-singapore-seo-posts";
import { qimenRelationshipSeoPosts } from "@/lib/qimen-relationship-seo-posts";
import { qimenRelationshipCaseReflectionPosts } from "@/lib/qimen-relationship-case-reflections";
import { qimenEmotionalClarityPosts } from "@/lib/qimen-emotional-clarity-posts";
import { qimenBusinessCaseStudyPosts } from "@/lib/qimen-business-case-study-posts";
import { zouShimingBusinessDecisionPosts } from "@/lib/zou-shiming-business-decision-post";
import { qimenStrategyPositioningPosts } from "@/lib/qimen-strategy-positioning-post";
import { qimenStrategyDecisionIntelligencePosts } from "@/lib/qimen-strategy-decision-intelligence-post";
import { qimenStrategyModernDecisionMakingPosts } from "@/lib/qimen-strategy-modern-decision-making-post";
import { qimenWuweiStrategyPosts } from "@/lib/qimen-wuwei-strategy-post";
import { qimenLifeCrossroadsDecisionAdvisoryPosts } from "@/lib/qimen-life-crossroads-decision-advisory-post";
import { applyInsightPostOverrides } from "@/lib/insights-overrides";
import { isRedirectedInsightSlug } from "@/lib/redirected-insight-slugs";
import { useLocalizedHref } from "@/hooks/use-localized-href";

const fengShuiHubs = [
  { titleEn: "Commercial Feng Shui Singapore", titleZh: "新加坡企业与商业风水", descriptionEn: "Offices, factories, warehouses and shops: on-site assessment, layout planning and real business cases.", descriptionZh: "办公室、工厂、仓库与商铺：现场勘察、空间布局与企业实战案例。", href: "/commercial-feng-shui" },
  { titleEn: "Residential Feng Shui Singapore", titleZh: "新加坡居家风水", descriptionEn: "HDB, condominiums and landed homes: selection, renovation and practical layout guidance.", descriptionZh: "HDB、公寓及有地住宅：选房、装修与居家空间布局建议。", href: "/feng-shui-planning" },
];

const contentHubs = [
  { titleEn: "Qi Men Dun Jia Consultation Singapore", titleZh: "新加坡奇门遁甲咨询", descriptionEn: "Consultation pathway, suitability and what to do before booking.", descriptionZh: "了解咨询入口、适合情况与预约前准备。", href: "/decision" },
  { titleEn: "Relationship Decision & Emotional Clarity", titleZh: "感情决策与关系清晰", descriptionEn: "Private advisory for relationship, marriage and next-step decisions.", descriptionZh: "感情、婚姻与下一步选择的私密咨询。", href: "/relationship-clarity-reading-singapore" },
  { titleEn: "Career & Personal Decision Advisory", titleZh: "事业与个人决策咨询", descriptionEn: "Decision consultation for career, relationship and major life choices.", descriptionZh: "面向事业、关系与人生重大选择的决策咨询。", href: "/personal-advisory" },
  { titleEn: "Business Decision Advisory for Founders", titleZh: "企业主商业决策顾问", descriptionEn: "Strategic decision support for business owners and executives.", descriptionZh: "面向企业主与高管的战略决策支持。", href: "/enterprise-strategic-advisory" },
  { titleEn: "Qi Men Dun Jia Courses Singapore", titleZh: "新加坡奇门遁甲课程", descriptionEn: "Practical learning pathways from foundation to advanced study.", descriptionZh: "从基础到高阶的奇门遁甲实战学习路径。", href: "/courses" },
];

const allPosts = [
  ...qimenBusinessCaseStudyPosts.filter(post => post.slug.startsWith('billion-dollar-acquisition-')),
  ...qimenLifeCrossroadsDecisionAdvisoryPosts,
  ...zouShimingBusinessDecisionPosts,
  ...qimenBusinessCaseStudyPosts,
  ...qimenEmotionalClarityPosts,
  ...qimenRelationshipCaseReflectionPosts,
  ...qimenWuweiStrategyPosts,
  ...qimenDiagnosticPosts,
  ...qimenRelationshipSeoPosts,
  ...qimenSingaporeSeoPosts,
  ...qimenStrategyModernDecisionMakingPosts,
  ...qimenStrategyDecisionIntelligencePosts,
  ...qimenCaseLibraryPosts,
  ...qimenStrategyPositioningPosts,
  ...qimenDunJiaFoundationPosts,
  ...qimenSingaporeBilingualPosts,
  ...spaceEnergyBlogPosts,
  ...executiveWellnessPosts,
  ...insightPosts,
]
  .map((post) => applyInsightPostOverrides(post))
  .filter((post) => !isRedirectedInsightSlug(post.slug))
  .filter((post, index, posts) => posts.findIndex((item) => item.slug === post.slug) === index);

function InsightsContent() {
  const { lang, t } = useLanguage();
  const localizeHref = useLocalizedHref();
  // Match the language used on the existing article detail page. Legacy
  // bilingual articles remain accessible in the Chinese list and by their original URL.
  const visiblePosts = allPosts
    .filter((post) => (/[\u3400-\u9fff]/.test(post.title) ? "zh" : "en") === lang)
    .sort((a, b) => b.date.localeCompare(a.date));
  const otherLanguageHref = lang === "zh" ? "/en/insights" : "/zh/insights";

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#202124]">
      <Navbar />
      <main className="container pb-24 pt-32 md:pb-32 md:pt-40">
        <div className="mb-12 max-w-4xl">
          <div className="mb-6 flex items-center gap-3"><div className="h-px w-8 bg-[#DAD6CE]" /><span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6B5A40]">{t("启明遁甲案例与洞察", "Qimen Strategy Feng Shui Insights")}</span></div>
          <h1 className="mb-5 text-4xl font-bold leading-tight md:text-6xl">{t("企业与居家风水、奇门决策及真实案例", "Feng Shui Insights, Qimen Decision Advisory & Real Cases")}</h1>
          <p className="text-base leading-relaxed text-[#55534F] md:text-lg">{t("了解新加坡企业与居家风水实战、奇门遁甲决策方法，以及黄启明老师的真实案例与专业洞察。", "Explore Singapore commercial and residential Feng Shui, Qimen Dunjia decision methods and real cases from Huang Qiming.")}</p>
        </div>

        <section aria-labelledby="feng-shui-hubs" className="mb-10">
          <h2 id="feng-shui-hubs" className="mb-4 text-2xl font-bold">{t("风水服务与实战", "Feng Shui Services & Cases")}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {fengShuiHubs.map((hub) => (
              <Link key={hub.href} href={localizeHref(hub.href)} className="group flex min-h-40 flex-col justify-between border border-[#B9975B] bg-[#741E32] p-6 text-[#FFF9EF] transition-colors hover:bg-[#5D1728] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#741E32]">
                <div>
                  <h3 className="text-2xl font-bold leading-snug">{t(hub.titleZh, hub.titleEn)}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#F1E5D7]">{t(hub.descriptionZh, hub.descriptionEn)}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F4D9A2]">{t("了解服务", "Explore services")}<ArrowRight size={15} /></span>
              </Link>
            ))}
          </div>
        </section>
        <section aria-labelledby="content-hubs" className="mb-16">
          <h2 id="content-hubs" className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#6B5A40]">{t("奇门决策与课程", "Qimen Advisory & Learning")}</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {contentHubs.map((hub) => (
              <Link key={hub.href} href={localizeHref(hub.href)} className="group flex min-h-48 flex-col border border-[#DAD6CE] bg-[#FDFBF7] p-5 transition hover:border-[#6B5A40]">
                <h3 className="text-lg font-bold leading-snug text-[#202124]">{t(hub.titleZh, hub.titleEn)}</h3>
                <p className="mt-4 flex-1 text-sm leading-6 text-[#55534F]">{t(hub.descriptionZh, hub.descriptionEn)}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#6B5A40] group-hover:gap-3">{t("查看主题", "Explore")}<ArrowRight size={12} /></span>
              </Link>
            ))}
          </div>
        </section>

        <Link href={localizeHref("/zodiac-2027")} className="mb-8 flex min-h-24 flex-wrap items-center justify-between gap-4 border border-[#B9A37A] bg-[#17372B] p-5 text-[#FFF9EF] hover:bg-[#29463A]"><span><span className="block font-serif text-2xl">{t("2027年十二生肖运势专题", "2027 Chinese Zodiac Horoscope")}</span><span className="mt-1 block text-sm text-[#E6DED0]">{t("传统命理 · 决策智慧 · 积极心理学", "Traditional astrology · decision wisdom · positive psychology")}</span></span><span className="font-semibold text-[#E6C58D]">{t("查看专题", "Explore the guide")} →</span></Link>

        <section aria-labelledby="latest-insights">
          <div className="mb-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B5A40]">{t("中文文章库", "English Article Library")}</p><h2 id="latest-insights" className="mt-3 text-3xl font-bold text-[#202124] md:text-4xl">{t("案例分析与博客", "Case Studies & Blog")}</h2></div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#55534F]">
            <p>{t(`共 ${visiblePosts.length} 篇中文及历史双语文章`, `${visiblePosts.length} English articles`)}</p>
            <Link href={otherLanguageHref} lang={lang === "zh" ? "en" : "zh"} className="font-semibold text-[#741E32] underline underline-offset-4">{t("English articles", "中文文章")}</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <article key={post.slug} className="flex flex-col border border-[#DAD6CE] bg-[#FDFBF7] p-6 transition-colors hover:border-[#6B5A40]">
                <div className="mb-4"><span className="bg-[#DAD6CE] px-2 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#202124]">{post.category}</span></div>
                <h3 className="mb-3 text-xl font-bold leading-snug text-[#202124]">{post.title}</h3>
                <div className="mb-4 flex items-center gap-4 text-xs text-[#55534F]"><span className="flex items-center gap-1.5"><Calendar size={12} />{post.date}</span><span className="flex items-center gap-1.5"><Clock size={12} />{post.readTime}</span></div>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-[#55534F]">{post.excerpt}</p>
                <Link href={`/insights/${post.slug}`} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#6B5A40] transition-all hover:gap-3">{t("阅读文章", "Read Insight")}<ArrowRight size={12} /></Link>
              </article>
            ))}
          </div>
          {visiblePosts.length === 0 && <p className="border border-[#DAD6CE] bg-[#FDFBF7] p-6 text-sm leading-7 text-[#55534F]">{t("该语言的精选内容正在整理中。你仍可从上方主题入口了解服务。", "Selected articles in this language are being consolidated. Explore the services above.")}</p>}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function InsightsPage() {
  return <LanguageProvider><InsightsContent /></LanguageProvider>;
}
