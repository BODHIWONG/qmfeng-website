import type { Metadata } from "next";
import HomePage from "@/app/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Qiming Dunjia Singapore | Qi Men Dun Jia Courses & Advisory",
  description: "Study Qi Men Dun Jia in Singapore with Huang Qiming, from beginner chart reading to case analysis. Explore decision advisory and residential or business Feng Shui.",
  alternates: {
    canonical: "https://www.qmfeng.com/en",
    languages: {
      "en-SG": "https://www.qmfeng.com/en",
      "zh-SG": "https://www.qmfeng.com/zh",
      "x-default": "https://www.qmfeng.com/en",
    },
  },
  openGraph: {
    title: "Qiming Dunjia Singapore | Qi Men Dun Jia Courses & Advisory",
    description: "Study Qi Men Dun Jia in Singapore with Huang Qiming, from beginner chart reading to case analysis. Explore decision advisory and residential or business Feng Shui.",
    url: "https://www.qmfeng.com/en",
    siteName: "Qiming Dunjia | 启明遁甲",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qiming Dunjia Singapore | Qi Men Dun Jia Courses & Advisory",
    description: "Study Qi Men Dun Jia in Singapore with Huang Qiming, from beginner chart reading to case analysis. Explore decision advisory and residential or business Feng Shui.",
  },
};

export default function EnglishHomePage() {
  return (
    <FixedLanguageProvider lang="en">
      <HomePage />
    </FixedLanguageProvider>
  );
}
