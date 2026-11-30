import type { Metadata } from "next";
import HomePage from "@/app/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "启明遁甲｜新加坡奇门决策咨询与风水空间规划",
  description:
    "启明遁甲立足新加坡，提供个人与商业奇门遁甲决策咨询、住宅与企业风水空间规划。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh",
    languages: {
      "en-SG": "https://www.qmfeng.com/en",
      "zh-SG": "https://www.qmfeng.com/zh",
      "x-default": "https://www.qmfeng.com/en",
    },
  },
  openGraph: {
    title: "启明遁甲｜新加坡奇门决策咨询与风水空间规划",
    description: "启明遁甲立足新加坡，提供个人与商业奇门遁甲决策咨询、住宅与企业风水空间规划。",
    url: "https://www.qmfeng.com/zh",
    siteName: "启明遁甲 Qiming Dunjia",
    locale: "zh_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "启明遁甲｜新加坡奇门决策咨询与风水空间规划",
    description: "奇门遁甲决策咨询、住宅与企业风水空间规划。",
  },
};

export default function ChineseHomePage() {
  return (
    <FixedLanguageProvider lang="zh">
      <HomePage />
    </FixedLanguageProvider>
  );
}
