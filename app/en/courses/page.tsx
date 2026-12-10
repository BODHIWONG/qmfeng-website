import type { Metadata } from "next";
import CoursesPage from "@/app/courses/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "Qi Men Dun Jia Courses Singapore | Master Qiming",
  description: "Learn Qi Men Dun Jia in Singapore with Master Qiming. Two-day beginner course, small-group teaching and 21 days of follow-up practice. Ask about the next intake.",
  openGraph: {title: "Qi Men Dun Jia Courses Singapore | Master Qiming", description: "Learn Qi Men Dun Jia in Singapore with Master Qiming. Two-day beginner course, small-group teaching and 21 days of follow-up practice. Ask about the next intake.", url: "https://www.qmfeng.com/en/courses", type: "website", locale: "en_SG"},
  twitter: {card: "summary_large_image", title: "Qi Men Dun Jia Courses Singapore | Master Qiming", description: "Learn Qi Men Dun Jia in Singapore with Master Qiming. Two-day beginner course, small-group teaching and 21 days of follow-up practice. Ask about the next intake."},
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
