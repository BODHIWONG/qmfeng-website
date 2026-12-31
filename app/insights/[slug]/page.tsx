import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { insightPosts, getInsightPost } from "@/lib/insights-data";
import { qimenDiagnosticPosts, getQimenDiagnosticPost } from "@/lib/qimen-diagnostic-posts";
import { qimenCaseLibraryPosts, getQimenCaseLibraryPost } from "@/lib/qimen-case-library-posts";
import { qimenSingaporeBilingualPosts, getQimenSingaporeBilingualPost } from "@/lib/qimen-singapore-bilingual-posts";
import { qimenDunJiaFoundationPosts, getQimenDunJiaFoundationPost } from "@/lib/qimen-dun-jia-foundation-post";
import { qimenSingaporeSeoPosts, getQimenSingaporeSeoPost } from "@/lib/qimen-singapore-seo-posts";
import { qimenRelationshipSeoPosts, getQimenRelationshipSeoPost } from "@/lib/qimen-relationship-seo-posts";
import { qimenRelationshipCaseReflectionPosts, getQimenRelationshipCaseReflectionPost } from "@/lib/qimen-relationship-case-reflections";
import { qimenEmotionalClarityPosts, getQimenEmotionalClarityPost } from "@/lib/qimen-emotional-clarity-posts";
import { qimenBusinessCaseStudyPosts, getQimenBusinessCaseStudyPost } from "@/lib/qimen-business-case-study-posts";
import { zouShimingBusinessDecisionPosts, getZouShimingBusinessDecisionPost } from "@/lib/zou-shiming-business-decision-post";
import { qimenStrategyDecisionIntelligencePosts, getQimenStrategyDecisionIntelligencePost } from "@/lib/qimen-strategy-decision-intelligence-post";
import { qimenStrategyModernDecisionMakingPosts, getQimenStrategyModernDecisionMakingPost } from "@/lib/qimen-strategy-modern-decision-making-post";
import { spaceEnergyBlogPosts, getSpaceEnergyBlogPost } from "@/lib/space-energy-blog-posts";
import { executiveWellnessPosts, getExecutiveWellnessPost } from "@/lib/executive-wellness-posts";
import { qimenStrategyPositioningPosts, getQimenStrategyPositioningPost } from "@/lib/qimen-strategy-positioning-post";
import { qimenWuweiStrategyPosts, getQimenWuweiStrategyPost } from "@/lib/qimen-wuwei-strategy-post";
import { qimenLifeCrossroadsDecisionAdvisoryPosts, getQimenLifeCrossroadsDecisionAdvisoryPost } from "@/lib/qimen-life-crossroads-decision-advisory-post";
import { applyInsightPostOverrides } from "@/lib/insights-overrides";
import { FixedLanguageProvider } from "@/contexts/language-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ConsultationFaq from "@/components/consultation-faq";

type InsightDetailProps = {
  params: Promise<{ slug: string }>;
};

const factoryCaseSlug = "singapore-factory-commercial-feng-shui-case-study";
const isFactoryCase = (slug: string) => slug === factoryCaseSlug || slug === `${factoryCaseSlug}-zh`;
const commercialCaseSlugs = new Set([factoryCaseSlug, "singapore-office-feng-shui-qimen-method", "singapore-office-feng-shui-eight-orders-case", "singapore-business-feng-shui-wealth-sector-case"]);
const isCommercialCase = (slug: string) => commercialCaseSlugs.has(slug.replace(/-zh$/, ""));

const referralCaseSlugs = ["singapore-qimen-feng-shui-business-bottleneck-site-survey", "google-ai-referral-qimen-dunjia-business-decision-singapore", "gemini-recommended-qiming-dunjia-business-consultation-singapore"];
const referralBase = (slug: string) => slug.replace(/-zh$/, "");
const isReferralCase = (slug: string) => referralCaseSlugs.includes(referralBase(slug));
const isStudentStory = (slug: string) => referralBase(slug) === "from-client-to-student-qimen-dunjia-course-singapore";

const isRecentCase = (slug: string) => qimenBusinessCaseStudyPosts.some(p => p.slug === slug && p.date >= "2026-11-01");

const businessCaseStudySlug = "business-sales-no-profit-qimen-strategy-singapore";

const allDynamicPosts = [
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
  ...qimenCaseLibraryPosts,
  ...qimenStrategyDecisionIntelligencePosts,
  ...qimenStrategyPositioningPosts,
  ...executiveWellnessPosts,
  ...qimenDunJiaFoundationPosts,
  ...spaceEnergyBlogPosts,
  ...qimenSingaporeBilingualPosts,
  ...insightPosts,
].map((post) => applyInsightPostOverrides(post));

const isQiPhilosophy = (slug: string) => referralBase(slug) === "what-is-qi-feng-shui-sheng-qi-singapore";

function hasAuthoredBilingualPair(slug: string) {
  return (isRecentCase(slug) || isQiPhilosophy(slug)) &&
    allDynamicPosts.some(p => p.slug === (slug.endsWith("-zh") ? referralBase(slug) : slug + "-zh"));
}

function findPost(slug: string) {
  const post =
    getQimenLifeCrossroadsDecisionAdvisoryPost(slug) ??
    getZouShimingBusinessDecisionPost(slug) ??
    getQimenBusinessCaseStudyPost(slug) ??
    getQimenEmotionalClarityPost(slug) ??
    getQimenRelationshipCaseReflectionPost(slug) ??
    getQimenWuweiStrategyPost(slug) ??
    getQimenDiagnosticPost(slug) ??
    getQimenRelationshipSeoPost(slug) ??
    getQimenSingaporeSeoPost(slug) ??
    getQimenStrategyModernDecisionMakingPost(slug) ??
    getQimenCaseLibraryPost(slug) ??
    getQimenStrategyDecisionIntelligencePost(slug) ??
    getQimenStrategyPositioningPost(slug) ??
    getExecutiveWellnessPost(slug) ??
    getQimenDunJiaFoundationPost(slug) ??
    getSpaceEnergyBlogPost(slug) ??
    getQimenSingaporeBilingualPost(slug) ??
    getInsightPost(slug);

  return post ? applyInsightPostOverrides(post) : undefined;
}

export function generateStaticParams() {
  return allDynamicPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: InsightDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);

  if (!post) {
    return { title: "Article Not Found | Qimen Strategy Feng Shui Singapore" };
  }

  const url = `https://www.qmfeng.com/insights/${post.slug}`;
  const isChinese = /[\u3400-\u9fff]/.test(post.title);
  const metadataTitle =
    post.slug === businessCaseStudySlug
      ? "Business Has Sales but No Profit? | Qimen Strategy Feng Shui Singapore"
      : `${post.title} | Qimen Strategy Feng Shui Singapore`;

  return {
    title: metadataTitle,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: url, ...(hasAuthoredBilingualPair(slug) ? { languages: { "en-SG": `https://www.qmfeng.com/insights/${referralBase(slug)}`, "zh-SG": `https://www.qmfeng.com/insights/${referralBase(slug)}-zh` } } : {}) },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      siteName: "Qimen Strategy Feng Shui Singapore",
      locale: isChinese ? "zh_SG" : "en_SG",
      publishedTime: post.date,
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

function renderParagraph(content: string, index: number, category: string) {
  if (content.startsWith("PHOTO:")) {
    const [src, caption, width = "1280", height = "720"] = content.slice(6).split("|");
    if (!src?.startsWith("/") || !caption) return null;
    return <figure key={index} className="my-8"><Image src={src} alt={caption} width={Number(width) || 1280} height={Number(height) || 720} className="h-auto w-full" /><figcaption className="mt-2 text-sm text-[#55534F]">{caption}</figcaption></figure>;
  }
  if (content.startsWith("## ")) {
    return (
      <h2
        key={index}
        className="pt-7 text-2xl font-bold leading-tight text-[#202124] md:text-3xl"
      >
        {content.slice(3)}
      </h2>
    );
  }

  if (content.startsWith("> ")) {
    return (
      <blockquote
        key={index}
        className="my-7 border-l-2 border-[#6B5A40] bg-[#E9E5DD] px-5 py-4 text-lg font-semibold leading-relaxed text-[#202124]"
      >
        {content.slice(2)}
      </blockquote>
    );
  }

  if (content.startsWith("- ")) {
    return (
      <div key={index} className="flex items-start gap-3 pl-1">
        <span className="mt-1 font-bold text-[#6B5A40]">•</span>
        <p>{content.slice(2)}</p>
      </div>
    );
  }

  if (content.startsWith("LINK:")) {
    const [label, href] = content.slice(5).split("|");

    if (!label || !href) return <p key={index}>{content}</p>;

    return (
      <Link
        key={index}
        href={href}
        className="flex items-center justify-between gap-4 border border-[#DAD6CE] bg-[#E9E5DD] px-5 py-4 font-semibold text-[#6B5A40] transition-colors hover:border-[#6B5A40] hover:text-[#202124]"
      >
        <span>{label}</span>
        <span aria-hidden="true">→</span>
      </Link>
    );
  }

  if (content.startsWith("📩 ")) {
    const categoryName = category.toLowerCase();
    const isRelationshipPost = categoryName.includes("relationship");
    const isBusinessPost = categoryName.includes("business");
    const whatsappText = isRelationshipPost
      ? "Hello Qimen Strategy Feng Shui, I would like to book a private relationship consultation."
      : isBusinessPost
        ? "Hello Qimen Strategy Feng Shui, I would like to enquire about a private Qimen Dunjia business decision consultation in Singapore."
        : "Hello Qimen Strategy Feng Shui, I would like to book a confidential Qimen Dunjia Strategic Decision Advisory consultation.";

    return (
      <a
        key={index}
        href={`https://wa.me/6589418791?text=${encodeURIComponent(whatsappText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center justify-center border border-[#6B5A40] bg-[#DAD6CE] px-6 py-3 text-sm font-bold uppercase tracking-[0.1em] text-[#202124] transition-colors hover:bg-transparent hover:text-[#6B5A40]"
      >
        {content}
      </a>
    );
  }

  return <p key={index}>{content}</p>;
}

export default async function InsightDetail({ params }: InsightDetailProps) {
  const { slug } = await params;
  const post = findPost(slug);

  if (!post) return notFound();

  const url = `https://www.qmfeng.com/insights/${post.slug}`;
  const isChinese = /[\u3400-\u9fff]/.test(post.title);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: isRecentCase(slug) && post.date < "2026-12-20" ? "2026-12-20" : post.date,
      mainEntityOfPage: url,
      author: hasAuthoredBilingualPair(slug) ? { "@type": "Person", name: "Huang Qiming", url: `https://www.qmfeng.com/${isChinese ? "zh" : "en"}/founder` } : {
        "@type": "Organization",
        name: "Qimen Strategy Feng Shui Singapore",
        url: "https://www.qmfeng.com",
      },
      ...(isFactoryCase(slug) ? { image: "https://www.qmfeng.com/sme-layout-plants.webp" } : {}),
      publisher: {
        "@type": "Organization",
        name: "Qimen Strategy Feng Shui Singapore",
        url: "https://www.qmfeng.com",
      },
      ...(isQiPhilosophy(slug) ? {
        citation: post.paragraphs
          .filter(p => p.startsWith("LINK:") && /\|https:\/\/(zh\.wikisource\.org|ctext\.org|www\.shidianguji\.com)\//.test(p))
          .map(p => p.slice(p.lastIndexOf("|") + 1)),
      } : {}),
      keywords: post.keywords.join(", "),
      articleSection: post.category,
      inLanguage: isChinese ? "zh-SG" : "en-SG",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.qmfeng.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Insights",
          item: "https://www.qmfeng.com/insights",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: url,
        },
      ],
    },
  ];

  return (
    <FixedLanguageProvider lang={isChinese ? "zh" : "en"}>
    <div className="min-h-screen bg-[#F5F2EC] text-[#202124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <div className="mx-auto max-w-3xl px-6 pb-20 pt-32 md:pt-40">
        <div className="mb-4 inline-block bg-[#DAD6CE] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#202124]">
          {post.category}
        </div>
        <h1 className="mb-4 text-3xl font-bold leading-tight md:text-4xl">{post.title}</h1>
        <div className="mb-8 text-sm text-[#55534F]">{post.date} · {post.readTime}{hasAuthoredBilingualPair(slug) ? ` · ${isChinese ? "黄启明" : "Huang Qiming"}` : ""}</div>
        <ul aria-label={isChinese ? "文章主题" : "Article topics"} className="mb-10 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#55534F]">
          {post.keywords.map((keyword) => (
            <li key={keyword} className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#8E6F3E]" />{keyword}</li>
          ))}
        </ul>
        <p className="mb-8 border-l-2 border-[#A4854F] pl-4 text-lg leading-8 text-[#55534F]">{post.excerpt}</p>
        <div className="space-y-6 text-base leading-8 text-[#202124] md:text-lg">
          {post.paragraphs.map((paragraph, index) => renderParagraph(paragraph, index, post.category))}
        </div>
        {isReferralCase(slug) && <ConsultationFaq isChinese={isChinese} />}
        {(() => {
          const locale = isChinese ? "zh" : "en";
          const student = isStudentStory(slug) || /course|学员|课程/.test(post.category.toLowerCase());
          const feng = /feng-shui|wealth-sector|factory/.test(slug) && !student;
          const commercial = isCommercialCase(slug);
          const label = student ? (isChinese ? "了解奇门遁甲课程" : "Explore Qimen Dunjia courses")
            : isFactoryCase(slug) ? (isChinese ? "了解新加坡工厂风水服务" : "Factory Feng Shui services in Singapore")
            : commercial ? (isChinese ? "了解企业及办公室风水服务" : "Explore commercial Feng Shui services")
            : feng ? (isChinese ? "了解奇门风水布局" : "Explore Feng Shui services")
            : (isChinese ? "了解奇门遁甲咨询 · S$398起" : "Qimen Dunjia consultation · from S$398");
          const service = student ? "/courses" : commercial ? "/commercial-feng-shui" + (isFactoryCase(slug) ? "#factory-feng-shui" : "") : feng ? "/feng-shui-planning" : "/personal-advisory";
          const message = referralBase(slug) === "singapore-qimen-career-consultation-job-search-2027"
            ? (isChinese ? "黄老师您好，我想预约奇门遁甲求职与职业方向咨询。" : "Hello Master Qiming, I would like to enquire about a Qimen Dunjia job search and career direction consultation.")
            : (isChinese ? "您好，我想咨询。" : "Hello, I’d like to make an enquiry.");
          return <aside aria-label={isChinese ? "预约咨询" : "Book a consultation"} className="mt-12 border border-[#B9975B] bg-[#17372B] p-6 text-[#FFF9EF] sm:p-8">
            <p className="text-xs font-semibold tracking-widest text-[#D9BD83]">QIMEN STRATEGY FENG SHUI · SINGAPORE</p>
            <h2 className="mt-3 font-serif text-2xl">{isChinese ? "您是否也正在面对类似的问题？" : "Facing a similar challenge?"}</h2>
            <p className="mt-3 text-sm leading-7 text-[#E6DED0]">{isChinese ? "黄启明老师 · 18年奇门遁甲实战经验 · 中英文咨询与教学。欢迎沟通您的实际需求。" : "Huang Qiming · 18 years of practical Qimen Dunjia experience · English and Mandarin consultations and teaching."}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link href={"/"+locale+service} className="inline-flex min-h-12 items-center border border-[#D9BD83] px-4 text-sm font-semibold text-[#FFF9EF]">{label} ↗</Link>
              <a href={"https://wa.me/6589418791?text="+encodeURIComponent(message)} data-conversion="article_enquiry" data-article-slug={slug} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center bg-[#D9AF63] px-4 text-sm font-semibold text-[#171B18]">{isChinese ? "WhatsApp 预约黄老师" : "Enquire on WhatsApp"} ↗</a>
            </div>
          </aside>;
        })()}
      </div>
      <Footer />
    </div>
    </FixedLanguageProvider>
  );
}
