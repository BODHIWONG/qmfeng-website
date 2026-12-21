import type { Metadata } from "next";
import CaseStudiesPage from "@/app/case-studies/page";
import { FixedLanguageProvider } from "@/contexts/language-context";
export const metadata: Metadata = { title: "奇门遁甲与风水实战案例｜启明遁甲", description: "黄启明老师分享新加坡职业选择、商业决策、企业风水与空间布局案例。", alternates: { canonical: "https://www.qmfeng.com/zh/case-studies", languages: { "en-SG": "https://www.qmfeng.com/en/case-studies", "zh-SG": "https://www.qmfeng.com/zh/case-studies" } } };
export default function LocalizedCaseStudies(){return <FixedLanguageProvider lang="zh"><CaseStudiesPage /></FixedLanguageProvider>;}
