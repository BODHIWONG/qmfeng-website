import type { Metadata } from "next";
import HomePage from "@/app/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "新加坡企业风水｜三术合参破局 · 启明遁甲 Qimen Strategy Feng Shui",
  description: "启明遁甲 Qimen Strategy Feng Shui：新加坡企业、办公室、工厂、店铺与居家风水咨询，黄启明老师18年实战经验，启明遁甲决策风水实战方法，结合奇门遁甲、实地风水勘察与八字。企业风水独立初评S$888，完整布局另行报价；居家风水S$698起。",
  alternates: {
    canonical: "https://www.qmfeng.com/zh",
    languages: {
      "en-SG": "https://www.qmfeng.com/en",
      "zh-SG": "https://www.qmfeng.com/zh",
      "x-default": "https://www.qmfeng.com/en",
    },
  },
  openGraph: {
    title: "新加坡企业风水｜三术合参破局 · 启明遁甲 Qimen Strategy Feng Shui",
    description: "启明遁甲 Qimen Strategy Feng Shui：新加坡企业、办公室、工厂、店铺与居家风水咨询，黄启明老师18年实战经验，启明遁甲决策风水实战方法，结合奇门遁甲、实地风水勘察与八字。企业风水独立初评S$888，完整布局另行报价；居家风水S$698起。",
    url: "https://www.qmfeng.com/zh",
    siteName: "启明遁甲 Qimen Strategy Feng Shui",
    locale: "zh_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "新加坡企业风水｜三术合参破局 · 启明遁甲 Qimen Strategy Feng Shui",
    description: "启明遁甲 Qimen Strategy Feng Shui：新加坡企业、办公室、工厂、店铺与居家风水咨询，黄启明老师18年实战经验，启明遁甲决策风水实战方法，结合奇门遁甲、实地风水勘察与八字。企业风水独立初评S$888，完整布局另行报价；居家风水S$698起。",
  },
};

export default function ChineseHomePage() {
  return (
    <FixedLanguageProvider lang="zh">
      <HomePage />
    </FixedLanguageProvider>
  );
}
