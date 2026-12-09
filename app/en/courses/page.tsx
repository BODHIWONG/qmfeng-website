import type { Metadata } from "next";
import CoursesPage from "@/app/courses/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Qi Men Dun Jia Course Singapore | Beginner to Advanced",
  description: "Learn Qi Men Dun Jia with Huang Qiming in Singapore. Start with the Nine Palaces, Eight Doors, Nine Stars and Eight Deities. Ask about course dates and teaching language.",
  alternates: {
    canonical: "https://www.qmfeng.com/en/courses",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/courses",
      "zh-SG": "https://www.qmfeng.com/zh/courses",
    },
  },
};

export default function EnglishCoursesPage() {
  return <FixedLanguageProvider lang="en"><CoursesPage /></FixedLanguageProvider>;
}
