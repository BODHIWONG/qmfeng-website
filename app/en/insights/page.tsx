import type { Metadata } from "next";
import InsightsPage from "@/app/insights/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Singapore Commercial & Residential Feng Shui Case Studies | Qimen Strategy Feng Shui",
  description: "Explore Singapore office, factory and residential Feng Shui case studies, practical Qimen Dunjia decision insights and services from Huang Qiming.",
  alternates: {
    canonical: "https://www.qmfeng.com/en/insights",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/insights",
      "zh-SG": "https://www.qmfeng.com/zh/insights",
    },
  },
};

export default function EnglishInsightsPage() {
  return <FixedLanguageProvider lang="en"><InsightsPage /></FixedLanguageProvider>;
}
