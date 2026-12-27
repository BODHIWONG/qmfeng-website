import type { Metadata } from "next";
import PersonalAdvisoryPage from "@/app/personal-advisory/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Qimen Dunjia Consultation Singapore | Qimen Strategy Feng Shui",
  description: "Qimen Dunjia consultation for personal matters, business decisions and complex choices in Singapore. Enquire via WhatsApp to discuss the question and relevant context.",
  alternates: {
    canonical: "https://www.qmfeng.com/en/personal-advisory",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/personal-advisory",
      "zh-SG": "https://www.qmfeng.com/zh/personal-advisory",
      "x-default": "https://www.qmfeng.com/zh/personal-advisory",
    },
  },
  openGraph: {
    title: "Qimen Dunjia Consultation Singapore | Qimen Strategy Feng Shui",
    description: "Qimen Dunjia consultation for personal matters, business decisions and complex choices in Singapore. Enquire via WhatsApp to discuss the question and relevant context.",
    url: "https://www.qmfeng.com/en/personal-advisory",
    siteName: "Qimen Strategy Feng Shui | 启明遁甲",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qimen Dunjia Consultation Singapore | Qimen Strategy Feng Shui",
    description: "Qimen Dunjia consultation for personal matters, business decisions and complex choices in Singapore. Enquire via WhatsApp to discuss the question and relevant context.",
  },
};

export default function EnglishPersonalAdvisoryPage() {
  return <FixedLanguageProvider lang="en"><PersonalAdvisoryPage /></FixedLanguageProvider>;
}
