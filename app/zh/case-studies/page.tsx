import type { Metadata } from "next";
import CaseStudiesPage from "@/app/case-studies/page";
import { FixedLanguageProvider } from "@/contexts/language-context";
export const metadata: Metadata = { title: "企业风水案例｜启明遁甲", description: "理士电池及新加坡中小企业风水与空间规划项目，真实现场摄影与服务介绍。", alternates: { canonical: "https://www.qmfeng.com/zh/case-studies", languages: { "en-SG": "https://www.qmfeng.com/en/case-studies", "zh-SG": "https://www.qmfeng.com/zh/case-studies" } } };
export default function LocalizedCaseStudies(){return <FixedLanguageProvider lang="zh"><CaseStudiesPage /></FixedLanguageProvider>;}
