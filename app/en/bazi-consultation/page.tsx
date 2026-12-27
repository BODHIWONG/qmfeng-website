import type { Metadata } from "next";
import BaziConsultationContent from "@/components/bazi-consultation-content";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "BaZi Consultation Singapore | Annual, Detailed & Qimen | Qimen Strategy Feng Shui",
  description: "Compare Huang Qiming's BaZi consultation options in Singapore: 2027 annual S$288, detailed S$488, combined BaZi and Qimen S$698. Mandarin and English.",
  alternates: {
    canonical: "https://www.qmfeng.com/en/bazi-consultation",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/bazi-consultation",
      "zh-SG": "https://www.qmfeng.com/zh/bazi-consultation",
      "x-default": "https://www.qmfeng.com/zh/bazi-consultation",
    },
  },
  openGraph: {
    title: "BaZi Consultation Singapore | Annual, Detailed & Qimen | Qimen Strategy Feng Shui",
    description: "Compare Huang Qiming's BaZi consultation options in Singapore: 2027 annual S$288, detailed S$488, combined BaZi and Qimen S$698. Mandarin and English.",
    url: "https://www.qmfeng.com/en/bazi-consultation",
    siteName: "Qimen Strategy Feng Shui | 启明遁甲",
    locale: "en_SG",
    type: "website",
  },
};

export default function Page() {
  return <FixedLanguageProvider lang="en"><BaziConsultationContent /></FixedLanguageProvider>;
}
