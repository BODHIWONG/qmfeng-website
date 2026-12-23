import type { Metadata } from "next";
import HomePage from "@/app/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Huang Qiming | Qimen Dunjia Consultation, Feng Shui & Courses in Singapore",
  description: "Qimen Dunjia consultations, residential and commercial Feng Shui, and structured courses in Singapore with Huang Qiming, with 18 years of practical experience.",
  alternates: {
    canonical: "https://www.qmfeng.com/en",
    languages: {
      "en-SG": "https://www.qmfeng.com/en",
      "zh-SG": "https://www.qmfeng.com/zh",
      "x-default": "https://www.qmfeng.com/en",
    },
  },
  openGraph: {
    title: "Huang Qiming | Qimen Dunjia Consultation, Feng Shui & Courses in Singapore",
    description: "Qimen Dunjia consultations, residential and commercial Feng Shui, and structured courses in Singapore with Huang Qiming, with 18 years of practical experience.",
    url: "https://www.qmfeng.com/en",
    siteName: "Qimen Strategy Feng Shui | 启明遁甲",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Huang Qiming | Qimen Dunjia Consultation, Feng Shui & Courses in Singapore",
    description: "Qimen Dunjia consultations, residential and commercial Feng Shui, and structured courses in Singapore with Huang Qiming, with 18 years of practical experience.",
  },
};

export default function EnglishHomePage() {
  return (
    <FixedLanguageProvider lang="en">
      <HomePage />
    </FixedLanguageProvider>
  );
}
