import type { Metadata } from "next";
import FengShuiPlanningPage from "@/app/feng-shui-planning/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Feng Shui Planning Singapore | Residential & Commercial | Qimen Strategy Feng Shui",
  description: "Singapore Feng Shui consultant Huang Qiming combines 18 years of Qimen and Feng Shui practice, classical form and Li Qi, and relevant BaZi considerations. Residential projects are quoted according to property, needs and scope; Commercial Feng Shui from S$888.",
  alternates: {
    canonical: "https://www.qmfeng.com/en/feng-shui-planning",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/feng-shui-planning",
      "zh-SG": "https://www.qmfeng.com/zh/feng-shui-planning",
    },
  },
  openGraph: {
    title: "Feng Shui Planning Singapore | Residential & Commercial | Qimen Strategy Feng Shui",
    description: "Singapore Feng Shui consultant Huang Qiming combines 18 years of Qimen and Feng Shui practice, classical form and Li Qi, and relevant BaZi considerations. Residential projects are quoted according to property, needs and scope; Commercial Feng Shui from S$888.",
    url: "https://www.qmfeng.com/en/feng-shui-planning",
    siteName: "Qimen Strategy Feng Shui | 启明遁甲",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Feng Shui Planning Singapore | Residential & Commercial | Qimen Strategy Feng Shui",
    description: "Singapore Feng Shui consultant Huang Qiming combines 18 years of Qimen and Feng Shui practice, classical form and Li Qi, and relevant BaZi considerations. Residential projects are quoted according to property, needs and scope; Commercial Feng Shui from S$888.",
  },
};

export default function EnglishFengShuiPlanningPage() {
  return <FixedLanguageProvider lang="en"><FengShuiPlanningPage /></FixedLanguageProvider>;
}
