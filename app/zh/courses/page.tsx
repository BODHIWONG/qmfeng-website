import type { Metadata } from "next";
import CoursesPage from "@/app/courses/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "新加坡奇门遁甲课程｜黄启明老师亲授｜启明遁甲",
  description: "黄启明老师亲授新加坡奇门遁甲课程，两天线下精品小班，零基础可学，提供21天课后练习。了解基础至进阶课程，咨询下一期开课及中英文授课安排。",
  openGraph: {title: "新加坡奇门遁甲课程｜黄启明老师亲授｜启明遁甲", description: "黄启明老师亲授新加坡奇门遁甲课程，两天线下精品小班，零基础可学，提供21天课后练习。了解基础至进阶课程，咨询下一期开课及中英文授课安排。", url: "https://www.qmfeng.com/zh/courses", type: "website", locale: "zh_SG"},
  twitter: {card: "summary_large_image", title: "新加坡奇门遁甲课程｜黄启明老师亲授｜启明遁甲", description: "黄启明老师亲授新加坡奇门遁甲课程，两天线下精品小班，零基础可学，提供21天课后练习。了解基础至进阶课程，咨询下一期开课及中英文授课安排。"},
  alternates: {
    canonical: "https://www.qmfeng.com/zh/courses",
    languages: {
      "en-SG": "https://www.qmfeng.com/en/courses",
      "zh-SG": "https://www.qmfeng.com/zh/courses",
    },
  },
};

export default function ChineseCoursesPage() {
  return <FixedLanguageProvider lang="zh"><CoursesPage /></FixedLanguageProvider>;
}
