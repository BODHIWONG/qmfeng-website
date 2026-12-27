import type { Metadata } from "next";
import InsightsPage from "@/app/insights/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "新加坡企业与居家风水案例、奇门决策洞察｜启明遁甲",
  description: "黄启明老师分享新加坡企业与办公室风水、工厂及居家风水真实案例、奇门遁甲决策分析与实用知识。浏览中文文章及专业服务。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh/insights",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/insights",
      "zh-SG": "https://www.qmfeng.com/zh/insights",
    },
  },
};

export default function ChineseInsightsPage() {
  return <FixedLanguageProvider lang="zh"><InsightsPage /></FixedLanguageProvider>;
}
