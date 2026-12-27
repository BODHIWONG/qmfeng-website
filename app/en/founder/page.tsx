import type { Metadata } from "next";
import FounderPage from "@/app/founder/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Huang Qiming | Qimen Dunjia Instructor, Feng Shui & Decision Consultant",
  description: "Huang Qiming, founder of Qimen Strategy Feng Shui, brings 18 years of Qimen Dunjia practice to decision consultations, Feng Shui and courses in Singapore, with positive psychology instructor training at Tsinghua University.",
  alternates: {
    canonical: "https://www.qmfeng.com/en/founder",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/founder",
      "zh-SG": "https://www.qmfeng.com/zh/founder",
    },
  },
};

export default function EnglishFounderPage() {
  return <FixedLanguageProvider lang="en"><FounderPage /></FixedLanguageProvider>;
}
