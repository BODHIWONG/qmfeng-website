import type { Metadata } from "next";
import HomePage from "@/app/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Commercial Feng Shui Singapore | Qimen Strategy Feng Shui — Feng Shui + Qimen + BaZi",
  description: "Qimen Strategy Feng Shui: commercial, office, factory, shop and residential Feng Shui in Singapore by Master Huang Qiming, 18 years of practical experience. Commercial initial assessment S$888, full layout separately quoted; residential from S$698.",
  alternates: {
    canonical: "https://www.qmfeng.com/en",
    languages: {
      "en-SG": "https://www.qmfeng.com/en",
      "zh-SG": "https://www.qmfeng.com/zh",
      "x-default": "https://www.qmfeng.com/en",
    },
  },
  openGraph: {
    title: "Commercial Feng Shui Singapore | Qimen Strategy Feng Shui — Feng Shui + Qimen + BaZi",
    description: "Qimen Strategy Feng Shui: commercial, office, factory, shop and residential Feng Shui in Singapore by Master Huang Qiming, 18 years of practical experience. Commercial initial assessment S$888, full layout separately quoted; residential from S$698.",
    url: "https://www.qmfeng.com/en",
    siteName: "Qimen Strategy Feng Shui | 启明遁甲",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial Feng Shui Singapore | Qimen Strategy Feng Shui — Feng Shui + Qimen + BaZi",
    description: "Qimen Strategy Feng Shui: commercial, office, factory, shop and residential Feng Shui in Singapore by Master Huang Qiming, 18 years of practical experience. Commercial initial assessment S$888, full layout separately quoted; residential from S$698.",
  },
};

export default function EnglishHomePage() {
  return (
    <FixedLanguageProvider lang="en">
      <HomePage />
    </FixedLanguageProvider>
  );
}
