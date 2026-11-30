import type { Metadata } from "next";
import HomePage from "@/app/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Qiming Dunjia Singapore | Qimen Decision Advisory & Feng Shui Planning",
  description:
    "Singapore-based Qiming Dunjia offers Qimen Dunjia decision advisory for individuals and businesses, and residential and commercial Feng Shui planning.",
  alternates: {
    canonical: "https://www.qmfeng.com/en",
    languages: {
      "en-SG": "https://www.qmfeng.com/en",
      "zh-SG": "https://www.qmfeng.com/zh",
      "x-default": "https://www.qmfeng.com/en",
    },
  },
  openGraph: {
    title: "Qiming Dunjia Singapore | Qimen Decision Advisory & Feng Shui Planning",
    description: "Singapore-based Qiming Dunjia offers Qimen Dunjia decision advisory for individuals and businesses, and residential and commercial Feng Shui planning.",
    url: "https://www.qmfeng.com/en",
    siteName: "Qiming Dunjia | 启明遁甲",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qiming Dunjia Singapore | Qimen Decision Advisory & Feng Shui Planning",
    description: "Singapore-based Qiming Dunjia offers Qimen Dunjia decision advisory for individuals and businesses, and residential and commercial Feng Shui planning.",
  },
};

export default function EnglishHomePage() {
  return (
    <FixedLanguageProvider lang="en">
      <HomePage />
    </FixedLanguageProvider>
  );
}
