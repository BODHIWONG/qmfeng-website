import type { Metadata } from "next";
import CoursesPage from "@/app/courses/page";
import { FixedLanguageProvider } from "@/contexts/language-context";

export const metadata: Metadata = {
  title: "新加坡奇门遁甲课程｜零基础班与进阶学习｜启明遁甲",
  description: "黄启明老师亲授新加坡奇门遁甲课程。零基础可从九宫、八门、九星与八神入门，练习读盘。查看基础班与进阶学习路径，咨询中英文授课安排。",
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
