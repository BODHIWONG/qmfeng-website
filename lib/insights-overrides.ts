import type { InsightPost } from "@/lib/insights-data";

type InsightOverride = Partial<Pick<InsightPost, "title" | "excerpt" | "category" | "keywords">>;

const overrides: Record<string, InsightOverride> = {
  "qi-men-dun-jia-ancient-strategic-wisdom-qiming-feng-shui": {
    title: "What Is Qimen Dunjia? Ancient Chinese Strategy for Modern Decisions",
    excerpt:
      "A modern introduction to Qimen Strategy as an Eastern decision framework for understanding timing, direction, people, environment and strategic clarity before major decisions.",
    category: "Qimen Strategy",
    keywords: ["Qimen Strategy", "Strategic Insight", "Timing and Direction", "Human Decisions", "Huang Qiming"],
  },
  "qi-men-dun-jia-not-fortune-telling-zh-en": {
    title: "Is Qimen Dunjia Fortune-Telling? How It Is Used in Decision Consultations",
    excerpt:
      "A modern Qimen Strategy perspective on why important decisions require clarity in timing, direction, environment and the full situation before taking action.",
    category: "Strategic Clarity",
    keywords: ["Qimen Strategy", "Strategic Clarity", "Timing", "Decision Making", "Huang Qiming"],
  },
  "how-qi-men-dun-jia-helps-business-owners-make-better-decisions": {
    title: "Business at a Crossroads? How Qimen Dunjia Is Used to Assess Timing and Risk",
    excerpt:
      "How Qimen Strategy helps business owners review timing, people dynamics, environment, risk and direction before committing resources.",
    category: "Business Strategy",
    keywords: ["Qimen Strategy", "Business Strategy", "Decision Making", "Timing and Direction", "Singapore Business"],
  },
  "office-feng-shui-for-small-businesses-in-singapore": {
    title: "Office Feng Shui in Singapore: What Small Business Owners Should Look At",
    excerpt:
      "A strategic look at how workplace environment affects focus, authority, client flow, team energy and business clarity for small businesses in Singapore.",
    category: "Environmental Alignment",
    keywords: ["Environmental Alignment", "Business Performance", "Decision Making", "Workplace Energy", "Qimen Strategy"],
  },
  "qi-men-dun-jia-vs-feng-shui-which-one-do-you-need": {
    title: "Qimen Dunjia or Feng Shui: Which Consultation Do You Need?",
    excerpt:
      "A clear explanation of how timing, environment and strategic perspective work together when facing important business, property or life decisions.",
    category: "Strategic Perspective",
    keywords: ["Qimen Strategy", "Timing", "Environment", "Strategic Perspective", "Human Decisions"],
  },
  "qi-men-dun-jia-vs-feng-shui-singapore": {
    title: "Qimen Dunjia vs Feng Shui in Singapore: What's the Difference?",
    excerpt:
      "A modern explanation of why important decisions are shaped by both timing and environment, and how Qimen Strategy brings these layers together.",
    category: "Strategic Perspective",
    keywords: ["Qimen Strategy", "Timing", "Environment", "Human Decisions", "Strategic Insight"],
  },
  "what-is-qi-men-dun-jia-singapore": {
    title: "What Is Qimen Dunjia in Singapore, and When Should You Consult a Practitioner?",
    excerpt:
      "A grounded introduction to Qimen Strategy Singapore as a modern Eastern decision framework for career, business, property, relationship and life clarity.",
    category: "Qimen Strategy Singapore",
    keywords: ["Qimen Strategy Singapore", "Strategic Clarity", "Decision Making", "Huang Qiming", "Singapore"],
  },
  "qi-men-dun-jia-business-decisions-singapore": {
    title: "Qimen Dunjia Business Consultation Singapore: Timing, Partnerships and Risk",
    excerpt:
      "How business owners and leaders use Qimen Strategy to review timing, risk, partnerships, expansion and strategic clarity before major decisions.",
    category: "Business Strategy",
    keywords: ["Qimen Strategy Singapore", "Business Decisions", "Strategic Insight", "Timing", "Singapore Business"],
  },
  "qi-men-dun-jia-career-wealth-direction": {
    title: "Feeling Stuck in Your Career? A Qimen Dunjia Approach to Your Next Move",
    excerpt:
      "A Qimen Strategy perspective on career timing, wealth direction and why effort becomes more effective when timing, direction and environment are aligned.",
    category: "Life Clarity",
    keywords: ["Qimen Strategy", "Career Direction", "Wealth Direction", "Strategic Clarity", "Timing"],
  },
  "when-to-consult-qi-men-dun-jia-singapore": {
    title: "When Should You Book a Qimen Dunjia Consultation in Singapore?",
    excerpt:
      "The key moments when Qimen Strategy can help before major decisions, career changes, business moves, property choices or important relationship turning points.",
    category: "Consultation Guide",
    keywords: ["Qimen Strategy", "Decision Guidance", "Strategic Clarity", "Timing", "Huang Qiming"],
  },
  "qi-men-dun-jia-bto-condo-property-singapore": {
    title: "Buying a BTO or Condo in Singapore? Qimen Dunjia and Feng Shui Considerations",
    excerpt:
      "A modern Qimen Strategy view of property decisions, renovation timing, move-in choices and how environment shapes long-term stability.",
    category: "Environmental Alignment",
    keywords: ["Qimen Strategy", "Property Decisions", "Environmental Alignment", "Timing", "Singapore Property"],
  },
  "qi-men-dun-jia-for-bto-selection-singapore": {
    title: "Singapore BTO Selection: What to Consider Before Choosing Your New Home",
    excerpt:
      "A Qimen Strategy perspective on why home selection, renovation timing and environmental alignment can affect sleep, emotions, family stability and long-term decisions.",
    category: "Environmental Alignment",
    keywords: ["Qimen Strategy", "Home Selection", "Environmental Alignment", "Life Decisions", "Singapore"],
  },
  "qi-men-dun-jia-singapore-when-to-consult-zh-en": {
    title: "Qimen Dunjia Singapore: When Should You Seek a Consultation? | 奇门遁甲咨询指南",
    excerpt:
      "A bilingual Qimen Strategy guide explaining when career, wealth, property, relationship and business decisions need clearer timing, direction and perspective.",
    category: "Strategic Clarity",
    keywords: ["Qimen Strategy", "Strategic Clarity", "Decision Making", "Timing and Direction", "Huang Qiming"],
  },
  "qi-men-dun-jia-singapore-business-timing-risk-zh-en": {
    title: "Qimen Dunjia for Business Timing and Risk in Singapore | 企业决策",
    excerpt:
      "A bilingual Qimen Strategy article for Singapore business owners on timing, risk, partnerships, expansion and decision clarity.",
    category: "Business Strategy",
    keywords: ["Qimen Strategy", "Business Strategy", "Timing", "Risk Review", "Singapore Business"],
  },
  "qi-men-dun-jia-singapore-bto-condo-property-zh-en": {
    title: "BTO and Condo Feng Shui Singapore | 选房、装修与入伙",
    excerpt:
      "A bilingual Qimen Strategy guide to property choices, renovation timing, move-in decisions and environmental alignment in Singapore.",
    category: "Environmental Alignment",
    keywords: ["Qimen Strategy", "Property Decisions", "Strategic Timing", "Environmental Alignment", "Singapore"],
  },
  "qi-men-dun-jia-space-energy-purification-zh-en": {
    title: "Why Some Homes Feel Uncomfortable | 新加坡空间风水",
    excerpt:
      "A bilingual Qimen Strategy and space energy article on why certain homes or offices feel heavy, draining or difficult to settle in.",
    category: "Space Energy",
    keywords: ["Space Energy", "Qimen Strategy", "Environmental Alignment", "Energy Reset", "Huang Qiming"],
  },
  "how-master-huang-qiming-uses-qi-men-dun-jia-in-real-consultations": {
    title: "How Huang Qiming Uses Qimen Dunjia in Real Singapore Consultations",
    excerpt:
      "A closer look at Huang Qiming’s practical consultation style and how Qimen Strategy is applied to real business, property, career and life situations.",
    category: "Huang Qiming",
    keywords: ["Huang Qiming", "Qimen Strategy", "Strategic Consultation", "Decision Making", "Singapore"],
  },
};

const LEGAL_NAME_TOKEN = "__QIMING_FENG_SHUI_WISDOM_PTE_LTD__";

function normaliseBrandText(value: string) {
  return value
    .replace(/6589909257/g, "6589418791")
    .replace(/89909257/g, "89418791")
    .replace(/8990[\s-]+9257/g, "8941 8791")
    .replace(/QIMING FENG SHUI WISDOM PTE\. LTD\./gi, LEGAL_NAME_TOKEN)
    .replace(/启明大师黄启明/g, "黄启明")
    .replace(/黄启明大师/g, "黄启明")
    .replace(/Master Huang Qiming/gi, "Huang Qiming")
    .replace(/Master Qiming/gi, "Huang Qiming")
    .replace(/启明大师/g, "黄启明")
    .replace(/QiMing Feng Shui/gi, "Qimen Strategy")
    .replace(/Qiming Feng Shui/gi, "Qimen Strategy")
    .replace(/奇明風水/g, "启明遁甲")
    .replace(/奇明风水/g, "启明遁甲")
    .replace(new RegExp(LEGAL_NAME_TOKEN, "g"), "QIMING FENG SHUI WISDOM PTE. LTD.");
}

export function applyInsightPostOverrides(post: InsightPost): InsightPost {
  const override = overrides[post.slug];
  const merged = override ? { ...post, ...override } : post;

  return {
    ...merged,
    title: normaliseBrandText(merged.title),
    excerpt: normaliseBrandText(merged.excerpt),
    category: normaliseBrandText(merged.category),
    keywords: merged.keywords.map(normaliseBrandText),
    paragraphs: merged.paragraphs.map(normaliseBrandText),
  };
}
