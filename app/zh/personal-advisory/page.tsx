import type { Metadata } from "next";
import PersonalAdvisoryPage from "@/app/personal-advisory/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "新加坡奇门遁甲咨询｜个人与商业决策 · 启明遁甲",
  description: "启明遁甲结合奇门遁甲与现实条件，为个人及企业提供事业方向、合作、人事、投资项目与重大选择的决策分析；具体服务范围与费用在初步沟通后确认。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh/personal-advisory",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/personal-advisory",
      "zh-SG": "https://www.qmfeng.com/zh/personal-advisory",
      "x-default": "https://www.qmfeng.com/zh/personal-advisory",
    },
  },
  openGraph: {
    title: "新加坡奇门遁甲咨询｜个人与商业决策 · 启明遁甲",
    description: "启明遁甲结合奇门遁甲与现实条件，为个人及企业提供事业方向、合作、人事、投资项目与重大选择的决策分析；具体服务范围与费用在初步沟通后确认。",
    url: "https://www.qmfeng.com/zh/personal-advisory",
    siteName: "启明遁甲 Qimen Strategy Feng Shui",
    locale: "zh_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "新加坡奇门遁甲咨询｜个人与商业决策 · 启明遁甲",
    description: "启明遁甲结合奇门遁甲与现实条件，为个人及企业提供事业方向、合作、人事、投资项目与重大选择的决策分析；具体服务范围与费用在初步沟通后确认。",
  },
};

export default function ChinesePersonalAdvisoryPage() {
  return <FixedLanguageProvider lang="zh"><PersonalAdvisoryPage /></FixedLanguageProvider>;
}
