import type { Metadata } from "next";
import HomePage from "@/app/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "黄启明｜启明遁甲 · 新加坡奇门遁甲预测破局、风水布局与课程教学",
  description: "黄启明老师18年奇门遁甲实战经验。启明遁甲在新加坡提供个人与商业决策咨询、住宅及企业风水布局、中英文奇门遁甲课程。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh",
    languages: {
      "en-SG": "https://www.qmfeng.com/en",
      "zh-SG": "https://www.qmfeng.com/zh",
      "x-default": "https://www.qmfeng.com/en",
    },
  },
  openGraph: {
    title: "黄启明｜启明遁甲 · 新加坡奇门遁甲预测破局、风水布局与课程教学",
    description: "黄启明老师18年奇门遁甲实战经验。启明遁甲在新加坡提供个人与商业决策咨询、住宅及企业风水布局、中英文奇门遁甲课程。",
    url: "https://www.qmfeng.com/zh",
    siteName: "启明遁甲 Qimen Strategy Feng Shui",
    locale: "zh_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "黄启明｜启明遁甲 · 新加坡奇门遁甲预测破局、风水布局与课程教学",
    description: "黄启明老师18年奇门遁甲实战经验。启明遁甲在新加坡提供个人与商业决策咨询、住宅及企业风水布局、中英文奇门遁甲课程。",
  },
};

export default function ChineseHomePage() {
  return (
    <FixedLanguageProvider lang="zh">
      <HomePage />
    </FixedLanguageProvider>
  );
}
