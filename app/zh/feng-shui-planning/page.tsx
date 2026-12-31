import type { Metadata } from "next";
import FengShuiPlanningPage from "@/app/feng-shui-planning/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "新加坡风水布局｜住宅、HDB、办公室与企业空间｜启明遁甲",
  description: "黄启明老师18年奇门遁甲与风水实战经验，运用启明遁甲决策风水实战方法，结合奇门时空分析、风水形势与理气及八字五行，为新加坡住宅、HDB、办公室与企业提供针对性布局建议。住宅风水按物业类型、实际需求与服务范围报价；企业风水 S$888 起。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh/feng-shui-planning",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/feng-shui-planning",
      "zh-SG": "https://www.qmfeng.com/zh/feng-shui-planning",
    },
  },
  openGraph: {
    title: "新加坡风水布局｜住宅、HDB、办公室与企业空间｜启明遁甲",
    description: "黄启明老师18年奇门遁甲与风水实战经验，运用启明遁甲决策风水实战方法，结合奇门时空分析、风水形势与理气及八字五行，为新加坡住宅、HDB、办公室与企业提供针对性布局建议。住宅风水按物业类型、实际需求与服务范围报价；企业风水 S$888 起。",
    url: "https://www.qmfeng.com/zh/feng-shui-planning",
    siteName: "启明遁甲 Qimen Strategy Feng Shui",
    locale: "zh_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "新加坡风水布局｜住宅、HDB、办公室与企业空间｜启明遁甲",
    description: "黄启明老师18年奇门遁甲与风水实战经验，运用启明遁甲决策风水实战方法，结合奇门时空分析、风水形势与理气及八字五行，为新加坡住宅、HDB、办公室与企业提供针对性布局建议。住宅风水按物业类型、实际需求与服务范围报价；企业风水 S$888 起。",
  },
};

export default function ChineseFengShuiPlanningPage() {
  return <FixedLanguageProvider lang="zh"><FengShuiPlanningPage /></FixedLanguageProvider>;
}
