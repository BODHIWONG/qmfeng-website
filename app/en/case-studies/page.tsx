import type { Metadata } from "next";
import CaseStudiesPage from "@/app/case-studies/page";
import { FixedLanguageProvider } from "@/contexts/language-context";
export const metadata: Metadata = { title: "Selected Corporate Feng Shui Projects | Qiming Dunjia", description: "Selected corporate and commercial Feng Shui projects, including Leoch and a Singapore SME.", alternates: { canonical: "https://www.qmfeng.com/en/case-studies", languages: { "en-SG": "https://www.qmfeng.com/en/case-studies", "zh-SG": "https://www.qmfeng.com/zh/case-studies" } } };
export default function LocalizedCaseStudies(){return <FixedLanguageProvider lang="en"><CaseStudiesPage /></FixedLanguageProvider>;}
