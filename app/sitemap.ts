import type { MetadataRoute } from "next";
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

import { additionalGuides } from "@/lib/zodiac-2027-additional";

const baseUrl = "https://www.qmfeng.com";

const localizedRoutes = [
  "",
  "/enterprise-strategic-advisory",
  "/chairman-founder-advisory",
  "/family-business-succession",
  "/personal-advisory",
  "/bazi-consultation",
  "/feng-shui-planning",
  "/hdb-mop-home-selection-2027",
  "/feng-shui-lab",
  "/case-studies","/case-studies/stay-or-change-jobs",
  "/insights",
  "/zodiac-2027",
  "/zodiac-2027/rabbit",
  "/zodiac-2027/rat",
  "/zodiac-2027/ox",
  "/zodiac-2027/tiger",
  ...Object.keys(additionalGuides).map(slug => `/zodiac-2027/${slug}`),
  "/founder",
  "/courses",
  "/courses/foundation",
  "/academy",
  "/academy/eight-gates",
  "/academy/nine-stars",
  "/academy/eight-deities",
  "/commercial-feng-shui",
  "/relationship-clarity-reading-singapore",
];

const localizedPages = ["en", "zh"].flatMap((locale) => localizedRoutes.map((path) => `/${locale}${path}`));

const supportingPages = ["/privacy", "/terms", "/course-policy"];
const corePages = [...localizedPages, ...supportingPages];

const allPosts = [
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

export default function sitemap(): MetadataRoute.Sitemap {
  const pageEntries = corePages.map((path): MetadataRoute.Sitemap[number] => {
    const entry: MetadataRoute.Sitemap[number] = { url: baseUrl + path };
    const localeMatch = path.match(/^\/(en|zh)(.*)$/);
    if (localeMatch) {
      const pairedPath = localeMatch[2] || "";
      entry.alternates = {
        languages: {
          "en-SG": `${baseUrl}/en${pairedPath}`,
          "zh-SG": `${baseUrl}/zh${pairedPath}`,
          ...(["/personal-advisory", "/bazi-consultation"].includes(pairedPath) ? { "x-default": `${baseUrl}/zh${pairedPath}` } : {}),
        },
      };
    }

    return entry;
  }) satisfies MetadataRoute.Sitemap;

  const insightEntries = allPosts.map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    ...(post.date && Number.isFinite(Date.parse(post.date)) ? { lastModified: new Date(post.date) } : {}),
    changeFrequency: "monthly" as const,
    priority: post.category.toLowerCase().includes("business") ? 0.7 : 0.55,
  })) satisfies MetadataRoute.Sitemap;

  return [...pageEntries, ...insightEntries];
}
