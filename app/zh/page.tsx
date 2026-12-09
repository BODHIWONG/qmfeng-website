import type { Metadata } from "next";
import HomePage from "@/app/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "启明遁甲｜新加坡奇门遁甲课程、决策咨询与风水",
  description: "在新加坡跟黄启明老师学习奇门遁甲，从零基础读盘到案例分析。启明遁甲提供课程、个人与商业奇门决策咨询，以及住宅和企业风水布局。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh",
    languages: {
      "en-SG": "https://www.qmfeng.com/en",
      "zh-SG": "https://www.qmfeng.com/zh",
      "x-default": "https://www.qmfeng.com/en",
    },
  },
  openGraph: {
    title: "启明遁甲｜新加坡奇门遁甲课程、决策咨询与风水",
    description: "在新加坡跟黄启明老师学习奇门遁甲，从零基础读盘到案例分析。启明遁甲提供课程、个人与商业奇门决策咨询，以及住宅和企业风水布局。",
    url: "https://www.qmfeng.com/zh",
    siteName: "启明遁甲 Qiming Dunjia",
    locale: "zh_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "启明遁甲｜新加坡奇门遁甲课程、决策咨询与风水",
    description: "在新加坡跟黄启明老师学习奇门遁甲，从零基础读盘到案例分析。启明遁甲提供课程、个人与商业奇门决策咨询，以及住宅和企业风水布局。",
  },
};

export default function ChineseHomePage() {
  return (
    <FixedLanguageProvider lang="zh">
      <HomePage />
    </FixedLanguageProvider>
  );
}
